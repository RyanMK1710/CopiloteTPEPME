import React, { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { Client, ExpenseCategory, InvoiceStatus } from '../../types';
import { Area, Bar, BarChart, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const formatCurrencyShort = (value: number) => {
    if (value === 0) return '0';
    return new Intl.NumberFormat('fr-FR', {
      notation: 'compact',
      compactDisplay: 'short'
    }).format(value);
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-lg border border-slate-200">
        <p className="font-bold text-slate-800">{`Mois : ${label}`}</p>
        {payload.map((pld: any) => (
          <p key={pld.dataKey} style={{ color: pld.color || pld.stroke || pld.fill }}>
            {`${pld.name} : ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(pld.value)}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const stringToColor = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xFF;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
};


const PilotageStatsCaDepenses: React.FC = () => {
    const { invoices, expenses } = useData();
    
    const [frequency, setFrequency] = useState('Mensuel');
    const [startDate, setStartDate] = useState('2025-01-01');
    const [endDate, setEndDate] = useState('2025-10-31');
    const [expenseDisplayMode, setExpenseDisplayMode] = useState<'Valeur' | '%'>('Valeur');
    const [clientDisplayMode, setClientDisplayMode] = useState<'Valeur' | '%'>('Valeur');
    const [productDisplayMode, setProductDisplayMode] = useState<'Valeur' | '%'>('Valeur');

    const TABS = ['Revenus/Dépenses', 'Dépenses', 'CA par produit/service', 'CA par clients'];
    const [activeTab, setActiveTab] = useState(TABS[2]);

    const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
        </svg>
    );
    const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
    );


    const revenueChartData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        let cumulativeCA = 0;
        let cumulativeDepenses = 0;

        const data = [];
        const currentDate = new Date(start);
        currentDate.setDate(1);

        while (currentDate <= end) {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            const fullMonthName = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(currentDate);

            const factures = invoices
                .filter(i => {
                    const iDate = new Date(i.date);
                    return i.status === InvoiceStatus.PAID && iDate.getFullYear() === year && iDate.getMonth() === month;
                })
                .reduce((sum, i) => sum + i.lineItems.reduce((acc, li) => acc + li.quantity * li.unitPrice, 0), 0);

            const depenses = expenses
                .filter(e => {
                    const eDate = new Date(e.date);
                    return eDate.getFullYear() === year && eDate.getMonth() === month;
                })
                .reduce((sum, e) => sum + e.amountHT, 0);

            cumulativeCA += factures;
            cumulativeDepenses += depenses;

            data.push({
                name: fullMonthName,
                Facturés: factures,
                'Dépenses reçues': depenses,
                'CA facturé HT cumulé': cumulativeCA,
                'Dépenses reçues HT cumulées': cumulativeDepenses,
            });

            currentDate.setMonth(currentDate.getMonth() + 1);
        }
        return data;

    }, [invoices, expenses, startDate, endDate]);
    
    const { data: expensesChartData, categories: expenseCategories } = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const monthData: { [key: string]: { name: string; [key: string]: number | string } } = {};
        const categories = new Set<ExpenseCategory>();

        const currentDate = new Date(start);
        currentDate.setDate(1);

        while (currentDate <= end) {
            const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(currentDate);
            monthData[monthKey] = { name: monthKey };
            currentDate.setMonth(currentDate.getMonth() + 1);
        }
        
        expenses
            .filter(e => {
                const eDate = new Date(e.date);
                return eDate >= start && eDate <= end;
            })
            .forEach(expense => {
                const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(new Date(expense.date));
                if (monthData[monthKey]) {
                    categories.add(expense.type);
                    monthData[monthKey][expense.type] = (monthData[monthKey][expense.type] as number || 0) + expense.amountHT;
                }
            });

        return { data: Object.values(monthData), categories: Array.from(categories) };
    }, [expenses, startDate, endDate]);

    const { data: clientRevenueChartData, clients: clientsInPeriod } = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const monthData: { [key: string]: { name: string; [key: string]: number | string } } = {};
        const clients = new Set<string>();

        const currentDate = new Date(start);
        currentDate.setDate(1);

        while (currentDate <= end) {
            const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(currentDate);
            monthData[monthKey] = { name: monthKey };
            currentDate.setMonth(currentDate.getMonth() + 1);
        }
        
        invoices
            .filter(i => {
                const iDate = new Date(i.date);
                return i.status === InvoiceStatus.PAID && iDate >= start && iDate <= end;
            })
            .forEach(invoice => {
                const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(new Date(invoice.date));
                const clientName = invoice.client.name;
                if (monthData[monthKey]) {
                    clients.add(clientName);
                    const invoiceTotalHT = invoice.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0);
                    monthData[monthKey][clientName] = (monthData[monthKey][clientName] as number || 0) + invoiceTotalHT;
                }
            });

        return { data: Object.values(monthData), clients: Array.from(clients) };
    }, [invoices, startDate, endDate]);

    const { data: productRevenueChartData, products: productsInPeriod } = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const monthData: { [key: string]: { name: string; [key: string]: number | string } } = {};
        const products = new Set<string>();

        const currentDate = new Date(start);
        currentDate.setDate(1);

        while (currentDate <= end) {
            const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(currentDate);
            monthData[monthKey] = { name: monthKey };
            currentDate.setMonth(currentDate.getMonth() + 1);
        }
        
        invoices
            .filter(i => {
                const iDate = new Date(i.date);
                return i.status === InvoiceStatus.PAID && iDate >= start && iDate <= end;
            })
            .forEach(invoice => {
                const monthKey = new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(new Date(invoice.date));
                if (monthData[monthKey]) {
                    invoice.lineItems.forEach(lineItem => {
                        const productName = lineItem.description;
                        products.add(productName);
                        const lineItemTotal = lineItem.quantity * lineItem.unitPrice;
                        monthData[monthKey][productName] = (monthData[monthKey][productName] as number || 0) + lineItemTotal;
                    });
                }
            });

        return { data: Object.values(monthData), products: Array.from(products) };
    }, [invoices, startDate, endDate]);


    const expenseCategoryColors: { [key in ExpenseCategory]?: string } = {
        [ExpenseCategory.SUPPLIES]: '#93c5fd',
        [ExpenseCategory.SUBCONTRACTOR]: '#84cc16',
        [ExpenseCategory.RENT]: '#f97316',
        [ExpenseCategory.UTILITIES]: '#14b8a6',
        [ExpenseCategory.COMM_MARKETING]: '#d946ef',
        [ExpenseCategory.VOYAGES_DEPLACEMENTS]: '#a855f7',
        [ExpenseCategory.MEALS]: '#ec4899',
        [ExpenseCategory.OTHER]: '#64748b',
        [ExpenseCategory.LOCAUX]: '#fbbf24',
        [ExpenseCategory.MATERIEL]: '#a78bfa',
        [ExpenseCategory.IMMOBILISATIONS]: '#2dd4bf',
        [ExpenseCategory.MARCHANDISES_STOCKEES]: '#f472b6'
    };
    
    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                    <span className="text-slate-400 font-medium">Pilotage &gt;</span> Statistiques
                </h1>
            </div>
             <div className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <select value={frequency} onChange={e => setFrequency(e.target.value)} className="appearance-none bg-white border border-slate-300 rounded-md py-2 pl-3 pr-8 text-sm leading-5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500">
                            <option>Hebdomadaire</option>
                            <option>Mensuel</option>
                            <option>Annuel</option>
                        </select>
                        <ChevronDownIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <span className="text-sm text-slate-600">Du</span>
                    <div className="relative">
                         <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                         <CalendarIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <span className="text-sm text-slate-600">au</span>
                     <div className="relative">
                        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                        <CalendarIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                </div>
                <button className="bg-brand-600 text-white font-semibold px-4 py-2 rounded-md text-sm hover:bg-brand-700">
                    OK
                </button>
            </div>


            {/* Tabs & Chart Container */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <nav className="flex space-x-1 px-4 border-b">
                    {TABS.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-3 font-medium text-sm -mb-px border-b-2 ${activeTab === tab ? 'text-brand-600 border-brand-500' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
                <div className="p-6">
                    {activeTab === 'Revenus/Dépenses' && (
                        <>
                            <h2 className="text-lg font-semibold text-center text-slate-800 mb-6">Revenus/Dépenses HT</h2>
                            <div style={{ width: '100%', height: 450 }}>
                                <ResponsiveContainer>
                                    <ComposedChart data={revenueChartData} margin={{ top: 5, right: 30, left: 20, bottom: 50 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-35} textAnchor="end" interval={0} />
                                        <YAxis yAxisId="left" label={{ value: '€', angle: -90, position: 'insideLeft' }} tickFormatter={formatCurrencyShort} />
                                        <YAxis yAxisId="right" orientation="right" label={{ value: '€ cumulés', angle: 90, position: 'insideRight' }} tickFormatter={formatCurrencyShort} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '40px' }} />
                                        
                                        <Area yAxisId="right" type="monotone" dataKey="CA facturé HT cumulé" fill="#a7f3d0" stroke="#16a34a" name="CA facturé HT cumulé" />
                                        <Line yAxisId="right" type="monotone" dataKey="Dépenses reçues HT cumulées" stroke="#ef4444" strokeWidth={2} name="Dépenses reçues HT cumulées" dot={false} />
                                        <Bar yAxisId="left" dataKey="Facturés" fill="#16a34a" name="Facturés" />
                                        <Bar yAxisId="left" dataKey="Dépenses reçues" fill="#dc2626" name="Dépenses reçues" />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </>
                    )}
                    {activeTab === 'Dépenses' && (
                        <div className="space-y-6">
                            <div className="flex">
                                <button
                                    onClick={() => setExpenseDisplayMode('Valeur')}
                                    className={`px-4 py-2 text-sm font-semibold border ${expenseDisplayMode === 'Valeur' ? 'bg-blue-500 text-white border-blue-500 rounded-md' : 'bg-white text-slate-700 border-slate-300 rounded-md'}`}
                                >
                                    Valeur
                                </button>
                                <button
                                     onClick={() => setExpenseDisplayMode('%')}
                                    className={`px-4 py-2 text-sm font-semibold rounded-md border ml-2 ${expenseDisplayMode === '%' ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-slate-700 border-slate-300'}`}
                                >
                                    %
                                </button>
                            </div>

                            <h2 className="text-lg font-semibold text-center text-slate-800">Part de chaque type de dépenses</h2>
                            
                            <div style={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer>
                                    <BarChart 
                                        data={expensesChartData} 
                                        margin={{ top: 5, right: 20, left: 10, bottom: 50 }}
                                        stackOffset={expenseDisplayMode === '%' ? 'expand' : 'none'}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-35} textAnchor="end" interval={0} />
                                        <YAxis 
                                            label={{ value: expenseDisplayMode === '%' ? '%' : '€', angle: -90, position: 'insideLeft' }}
                                            tickFormatter={expenseDisplayMode === '%' ? (v) => `${(v * 100).toFixed(0)}` : formatCurrencyShort}
                                        />
                                        <Tooltip 
                                            content={<CustomTooltip />} 
                                            formatter={expenseDisplayMode === '%' 
                                                ? (value: number, name: string, props: any) => {
                                                    const total = Object.keys(props.payload)
                                                        .filter(k => typeof props.payload[k] === 'number')
                                                        .reduce((acc, key) => acc + (props.payload[key] || 0), 0);
                                                    const percent = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
                                                    return [`${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)} (${percent}%)`, name];
                                                }
                                                : undefined
                                            }
                                        />
                                        <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '40px' }} />
                                        {expenseCategories.map((cat) => (
                                            <Bar
                                                key={cat}
                                                dataKey={cat}
                                                stackId="a"
                                                name={cat}
                                                fill={expenseCategoryColors[cat] || '#8884d8'}
                                            />
                                        ))}
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                    {activeTab === 'CA par produit/service' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <div className="flex">
                                    <button
                                        onClick={() => setProductDisplayMode('Valeur')}
                                        className={`px-4 py-2 text-sm font-semibold border ${productDisplayMode === 'Valeur' ? 'bg-blue-500 text-white border-blue-500 rounded-md' : 'bg-white text-slate-700 border-slate-300 rounded-md'}`}
                                    >
                                        Valeur
                                    </button>
                                    <button
                                        onClick={() => setProductDisplayMode('%')}
                                        className={`px-4 py-2 text-sm font-semibold rounded-md border ml-2 ${productDisplayMode === '%' ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-slate-700 border-slate-300'}`}
                                    >
                                        %
                                    </button>
                                </div>
                                <button className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-blue-600">
                                    Exporter les statistiques
                                </button>
                            </div>
                            <h2 className="text-lg font-semibold text-center text-slate-800">Evolution du CA par produit/service</h2>
                            <div style={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer>
                                    <BarChart
                                        data={productRevenueChartData}
                                        margin={{ top: 5, right: 20, left: 10, bottom: 80 }}
                                        stackOffset={productDisplayMode === '%' ? 'expand' : 'none'}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-35} textAnchor="end" interval={0} />
                                        <YAxis
                                            label={{ value: productDisplayMode === '%' ? '%' : '€', angle: -90, position: 'insideLeft' }}
                                            tickFormatter={productDisplayMode === '%' ? (v) => `${(v * 100).toFixed(0)}` : formatCurrencyShort}
                                        />
                                        <Tooltip
                                            content={<CustomTooltip />}
                                            formatter={productDisplayMode === '%'
                                                ? (value: number, name: string, props: any) => {
                                                    const total = Object.keys(props.payload)
                                                        .filter(k => typeof props.payload[k] === 'number')
                                                        .reduce((acc, key) => acc + (props.payload[key] || 0), 0);
                                                    const percent = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
                                                    return [`${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)} (${percent}%)`, name];
                                                }
                                                : undefined
                                            }
                                        />
                                        <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '60px' }} />
                                        {productsInPeriod.map((productName) => (
                                            <Bar
                                                key={productName}
                                                dataKey={productName}
                                                stackId="a"
                                                name={productName}
                                                fill={stringToColor(productName)}
                                            />
                                        ))}
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                    {activeTab === 'CA par clients' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <div className="flex">
                                    <button
                                        onClick={() => setClientDisplayMode('Valeur')}
                                        className={`px-4 py-2 text-sm font-semibold border ${clientDisplayMode === 'Valeur' ? 'bg-blue-500 text-white border-blue-500 rounded-md' : 'bg-white text-slate-700 border-slate-300 rounded-md'}`}
                                    >
                                        Valeur
                                    </button>
                                    <button
                                        onClick={() => setClientDisplayMode('%')}
                                        className={`px-4 py-2 text-sm font-semibold rounded-md border ml-2 ${clientDisplayMode === '%' ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-slate-700 border-slate-300'}`}
                                    >
                                        %
                                    </button>
                                </div>
                                <button className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-blue-600">
                                    Exporter les statistiques
                                </button>
                            </div>
                             <h2 className="text-lg font-semibold text-center text-slate-800">Evolution du CA par client</h2>
                            <div style={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer>
                                    <BarChart 
                                        data={clientRevenueChartData} 
                                        margin={{ top: 5, right: 20, left: 10, bottom: 80 }}
                                        stackOffset={clientDisplayMode === '%' ? 'expand' : 'none'}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-35} textAnchor="end" interval={0} />
                                        <YAxis 
                                            label={{ value: clientDisplayMode === '%' ? '%' : '€', angle: -90, position: 'insideLeft' }}
                                            tickFormatter={clientDisplayMode === '%' ? (v) => `${(v * 100).toFixed(0)}` : formatCurrencyShort}
                                        />
                                        <Tooltip 
                                            content={<CustomTooltip />} 
                                            formatter={clientDisplayMode === '%' 
                                                ? (value: number, name: string, props: any) => {
                                                    const total = Object.keys(props.payload)
                                                        .filter(k => typeof props.payload[k] === 'number')
                                                        .reduce((acc, key) => acc + (props.payload[key] || 0), 0);
                                                    const percent = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
                                                    return [`${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)} (${percent}%)`, name];
                                                }
                                                : undefined
                                            }
                                        />
                                        <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '60px' }} />
                                        {clientsInPeriod.map((clientName) => (
                                            <Bar
                                                key={clientName}
                                                dataKey={clientName}
                                                stackId="a"
                                                name={clientName}
                                                fill={stringToColor(clientName)}
                                            />
                                        ))}
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PilotageStatsCaDepenses;