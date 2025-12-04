import React, { useState, useMemo } from 'react';
import { AreaChart, Area, BarChart, Bar, Line, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../../context/DataContext';
import { QuoteStatus, InvoiceStatus, ClientStage } from '../../types';

// Icons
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

const FunnelIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.1 0-2 .9-2 2v8.586a1 1 0 01-.293.707l-4.414 4.414A1 1 0 006 20h12a1 1 0 00.707-1.707l-4.414-4.414A1 1 0 0114 13.586V5c0-1.1-.9-2-2-2z" />
  </svg>
);

const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-2 border border-gray-300 shadow-sm rounded-md">
                <p className="font-bold">{label}</p>
                {payload.map((pld: any) => (
                    <div key={pld.dataKey} style={{ color: pld.color || pld.stroke }}>
                        {`${pld.name}: ${pld.dataKey.includes('€') || pld.dataKey.toLowerCase().includes('ca') ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(pld.value) : pld.value}`}
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

const PilotageStatsCommerciales: React.FC = () => {
    const { quotes, invoices, clients } = useData();
    const [activeTab, setActiveTab] = useState('Commandes, devis et activités');
    const [frequency, setFrequency] = useState('Hebdomadaire');
    const [startDate, setStartDate] = useState('2025-06-09');
    const [endDate, setEndDate] = useState('2025-10-12');

    // --- HELPER FUNCTIONS ---
    const getPeriodKey = (d: Date, freq: string): string => {
        const date = new Date(d.getTime());
        if (freq === 'Hebdomadaire') {
            const day = date.getDay();
            const diff = date.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday to get Monday
            const monday = new Date(date.setDate(diff));
            return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(monday);
        }
        if (freq === 'Mensuel') {
            return new Intl.DateTimeFormat('fr-FR', { month: '2-digit', year: 'numeric' }).format(date);
        }
        if (freq === 'Annuel') {
            return date.getFullYear().toString();
        }
        if (freq === 'Quotidien') {
            return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
        }
        return '';
    };

    const incrementDate = (d: Date, freq: string): Date => {
        const date = new Date(d.getTime());
        if (freq === 'Hebdomadaire') {
            date.setDate(date.getDate() + 7);
        } else if (freq === 'Mensuel') {
            date.setMonth(date.getMonth() + 1);
        } else if (freq === 'Annuel') {
            date.setFullYear(date.getFullYear() + 1);
        } else if (freq === 'Quotidien') {
            date.setDate(date.getDate() + 1);
        }
        return date;
    };

    const parseDateFromKey = (key: string) => {
        if (/^\d{4}$/.test(key)) { // Annuel (YYYY)
            return new Date(parseInt(key), 0, 1);
        }
        if (/^\d{2}\/\d{4}$/.test(key)) { // Mensuel (MM/YYYY)
            const [month, year] = key.split('/');
            return new Date(parseInt(year), parseInt(month) - 1, 1);
        }
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(key)) { // Quotidien/Hebdo (DD/MM/YYYY)
            const [day, month, year] = key.split('/');
            return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        }
        return new Date(0); // Fallback for sorting
    };

    // --- DATA PROCESSING HOOKS ---
    const nouvellesVentesData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const dataMap: { [key: string]: { qte: number, amount: number } } = {};

        // 1. Initialize periods based on frequency
        let currentDate = new Date(start);
        while (currentDate <= end) {
            let key = getPeriodKey(currentDate, frequency);
            if (!dataMap[key]) dataMap[key] = { qte: 0, amount: 0 };
            currentDate = incrementDate(currentDate, frequency);
        }

        // 2. Aggregate sales data
        const sales = [
            ...quotes.filter(q => q.status === QuoteStatus.APPROVED).map(q => ({
                date: q.validationDate ? new Date(q.validationDate) : new Date(q.date),
                amount: q.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
            })),
            ...invoices.filter(i => !i.quoteId).map(i => ({
                date: new Date(i.date),
                amount: i.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
            }))
        ];

        sales.forEach(sale => {
            if (sale.date >= start && sale.date <= end) {
                const key = getPeriodKey(sale.date, frequency);
                if (dataMap[key]) {
                    dataMap[key].qte += 1;
                    dataMap[key].amount += sale.amount;
                }
            }
        });

        // 3. Format for chart with cumulative amount
        let cumulativeAmount = 0;
        const sortedKeys = Object.keys(dataMap).sort((a, b) => parseDateFromKey(a).getTime() - parseDateFromKey(b).getTime());

        return sortedKeys.map(key => {
            cumulativeAmount += dataMap[key].amount;
            return {
                name: key,
                'Ryan Maak Qte': dataMap[key].qte,
                'Ryan Maak €': cumulativeAmount,
            };
        });
    }, [quotes, invoices, startDate, endDate, frequency]);

    const devisCommandesData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);

        const result = quotes.filter(q => {
            const qDate = new Date(q.date);
            return qDate >= start && qDate <= end;
        }).reduce((acc, q) => {
            const amount = q.lineItems.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
            if (q.status === QuoteStatus.APPROVED) {
                acc.acceptedCount += 1;
                acc.acceptedAmount += amount;
            } else if (q.status === QuoteStatus.REJECTED) {
                acc.rejectedCount += 1;
                acc.rejectedAmount += amount;
            }
            return acc;
        }, { acceptedCount: 0, acceptedAmount: 0, rejectedCount: 0, rejectedAmount: 0 });

        return [{
            name: 'Ryan Maak',
            'Accepté': result.acceptedCount,
            '€ commandés': result.acceptedAmount,
            'Refusé': result.rejectedCount,
            '€ refusés': result.rejectedAmount,
        }];
    }, [quotes, startDate, endDate]);

    const devisEnAttenteData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const pendingQuotes = quotes.filter(q => {
            const qDate = new Date(q.date);
            return qDate >= start && qDate <= end && q.status === QuoteStatus.SENT;
        });

        const totalAmount = pendingQuotes.reduce((sum, q) => sum + q.lineItems.reduce((acc, i) => acc + i.quantity * i.unitPrice, 0), 0);
        
        return [{
            name: 'Ryan Maak',
            'Devis en attente': pendingQuotes.length,
            '€ en attente': totalAmount
        }];
    }, [quotes, startDate, endDate]);

    const caParCommercialData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const dataMap: { [key: string]: { amount: number } } = {};

        let currentDate = new Date(start);
        while (currentDate <= end) {
            let key = getPeriodKey(currentDate, frequency);
            if (!dataMap[key]) dataMap[key] = { amount: 0 };
            currentDate = incrementDate(currentDate, frequency);
        }
        
        invoices.forEach(i => {
            const invoiceDate = new Date(i.date);
            if (i.status === InvoiceStatus.PAID && invoiceDate >= start && invoiceDate <= end) {
                const key = getPeriodKey(invoiceDate, frequency);
                if (dataMap[key]) {
                    dataMap[key].amount += i.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
                }
            }
        });
        
        const sortedKeys = Object.keys(dataMap).sort((a, b) => parseDateFromKey(a).getTime() - parseDateFromKey(b).getTime());
        
        return sortedKeys.map(key => ({
            name: key,
            'Ryan Maak': dataMap[key].amount
        }));
    }, [invoices, startDate, endDate, frequency]);

    const cycleCommercialData = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const dataMap: { [key: string]: { [key in ClientStage]?: number } } = {};

        let currentDate = new Date(start);
        while (currentDate <= end) {
            let key = getPeriodKey(currentDate, frequency);
            if (!dataMap[key]) dataMap[key] = {};
            currentDate = incrementDate(currentDate, frequency);
        }

        clients.forEach(c => {
            const createdDate = new Date(c.createdAt);
            if (createdDate >= start && createdDate <= end) {
                const key = getPeriodKey(createdDate, frequency);
                if (dataMap[key]) {
                    dataMap[key][c.stage] = (dataMap[key][c.stage] || 0) + 1;
                }
            }
        });

        const sortedKeys = Object.keys(dataMap).sort((a, b) => parseDateFromKey(a).getTime() - parseDateFromKey(b).getTime());

        return sortedKeys.map(key => ({
            name: key,
            'Prospect ciblé': dataMap[key][ClientStage.NEW] || 0,
            'Prospect contacté': dataMap[key][ClientStage.CONTACTED] || 0,
            'Contact établi': dataMap[key][ClientStage.NEGOTIATION] || 0,
            'Proposition': dataMap[key][ClientStage.PROPOSAL] || 0,
        }));
    }, [clients, startDate, endDate, frequency]);

    return (
        <div className="space-y-6">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                <span className="text-slate-400 font-medium">Pilotage &gt;</span> Commercial
            </h1>

            <div className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <select
                            value={frequency}
                            onChange={(e) => setFrequency(e.target.value)}
                            className="appearance-none bg-white border border-slate-300 rounded-md py-2 pl-3 pr-8 text-sm leading-5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                        >
                            <option>Hebdomadaire</option>
                            <option>Mensuel</option>
                            <option>Annuel</option>
                            <option>Quotidien</option>
                        </select>
                        <ChevronDownIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                        <span>Du</span>
                        <div className="relative">
                            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                            <CalendarIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <span>au</span>
                        <div className="relative">
                            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                            <CalendarIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>
                 <button className="bg-brand-600 text-white font-semibold px-4 py-2 rounded-md text-sm hover:bg-brand-700">
                    OK
                </button>
            </div>

            <div className="flex space-x-1 border-b">
                <button
                    onClick={() => setActiveTab('Commandes, devis et activités')}
                    className={`px-6 py-3 text-sm font-medium rounded-t-md ${activeTab === 'Commandes, devis et activités' ? 'bg-white border-x border-t border-b-white -mb-px text-slate-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                >
                    Commandes, devis et activités
                </button>
                <button
                    onClick={() => setActiveTab('Cycle commercial')}
                    className={`px-6 py-3 text-sm font-medium rounded-t-md ${activeTab === 'Cycle commercial' ? 'bg-white border-x border-t border-b-white -mb-px text-slate-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                >
                    Cycle commercial
                </button>
            </div>
            
            <div className="bg-white p-6 rounded-b-lg rounded-tr-lg shadow-sm border border-t-0 -mt-px">
                {activeTab === 'Commandes, devis et activités' && (
                    <div className="space-y-12">
                        {/* Nouvelles ventes par commerciaux */}
                        <div className="h-[350px]">
                            <h3 className="text-center font-semibold text-slate-700 text-lg">Nouvelles ventes par commerciaux depuis le {new Date(startDate).toLocaleDateString('fr-FR')}</h3>
                            <p className="text-center text-sm text-slate-500 mb-4">Devis acceptés/Commandes + factures sans commande</p>
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={nouvellesVentesData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                    <YAxis yAxisId="left" orientation="left" stroke="#4b5563" label={{ value: 'Quantité', angle: -90, position: 'insideLeft' }} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#f97316" label={{ value: '€ HT Cumulés', angle: 90, position: 'insideRight' }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }} />
                                    <Bar yAxisId="left" dataKey="Ryan Maak Qte" barSize={20} fill="#f97316" name="Ryan Maak Qte" />
                                    <Line yAxisId="right" type="step" dataKey="Ryan Maak €" stroke="#ff7300" name="Ryan Maak €" strokeWidth={2} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                        
                         {/* Devis, commandes et factures */}
                        <div className="h-[350px]">
                            <h3 className="text-center font-semibold text-slate-700 text-lg">Devis, commandes et factures sans commande depuis le {new Date(startDate).toLocaleDateString('fr-FR')}</h3>
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={devisCommandesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                     <XAxis dataKey="name" />
                                     <YAxis yAxisId="left" orientation="left" stroke="#4b5563" label={{ value: 'Quantité', angle: -90, position: 'insideLeft' }} />
                                     <YAxis yAxisId="right" orientation="right" stroke="#16a34a" label={{ value: '€ HT', angle: 90, position: 'insideRight' }} />
                                     <Tooltip content={<CustomTooltip />} />
                                     <Legend />
                                     <Bar yAxisId="left" dataKey="Accepté" fill="#16a34a" />
                                     <Bar yAxisId="right" dataKey="€ commandés" fill="#86efac" />
                                 </BarChart>
                             </ResponsiveContainer>
                        </div>

                         {/* Nouveaux devis créés */}
                        <div className="h-[350px]">
                             <h3 className="text-center font-semibold text-slate-700 text-lg">Nouveaux devis créés sur la période encore en attente</h3>
                             <ResponsiveContainer width="100%" height="100%">
                                 <BarChart data={devisEnAttenteData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                     <XAxis dataKey="name" />
                                     <YAxis yAxisId="left" orientation="left" stroke="#4b5563" label={{ value: 'Quantité', angle: -90, position: 'insideLeft' }} />
                                     <YAxis yAxisId="right" orientation="right" stroke="#0ea5e9" label={{ value: '€ HT', angle: 90, position: 'insideRight' }} />
                                     <Tooltip content={<CustomTooltip />} />
                                     <Legend />
                                     <Bar yAxisId="left" dataKey="Devis en attente" fill="#0ea5e9" />
                                     <Bar yAxisId="right" dataKey="€ en attente" fill="#7dd3fc" />
                                 </BarChart>
                             </ResponsiveContainer>
                        </div>
                        
                         {/* CA par commercial */}
                        <div className="h-[350px]">
                            <h3 className="text-center font-semibold text-slate-700 text-lg">CA par commercial depuis le {new Date(startDate).toLocaleDateString('fr-FR')}</h3>
                            <p className="text-center text-sm text-slate-500 mb-4">Cumul des factures HT payées</p>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={caParCommercialData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                    <YAxis label={{ value: '€ HT', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }} />
                                    <Bar dataKey="Ryan Maak" fill="#f97316" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
                {activeTab === 'Cycle commercial' && (
                    <div className="space-y-8">
                        <div className="flex justify-end">
                            <div className="flex items-center">
                                <label htmlFor="commercial-filter" className="text-sm mr-2 text-slate-600">Afficher pour</label>
                                <select id="commercial-filter" className="border border-slate-300 rounded-md p-2 text-sm focus:ring-brand-500 focus:border-brand-500">
                                    <option>Tout le monde</option>
                                    <option>Ryan Maak</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex rounded-lg overflow-hidden shadow">
                                <div className="bg-purple-800 p-4 flex items-center justify-center"><FunnelIcon className="w-8 h-8 text-white"/></div>
                                <div className="bg-purple-600 flex-grow p-4 text-white">
                                    <p className="text-4xl font-bold">0 %</p>
                                    <p>Conversion</p>
                                </div>
                            </div>
                            <div className="flex rounded-lg overflow-hidden shadow">
                                <div className="bg-teal-600 p-4 flex items-center justify-center"><CalendarIcon className="w-8 h-8 text-white"/></div>
                                <div className="bg-teal-500 flex-grow p-4 text-white">
                                    <p className="text-4xl font-bold">0</p>
                                    <p>jours</p>
                                </div>
                            </div>
                            <div className="flex rounded-lg overflow-hidden shadow">
                                <div className="bg-pink-700 p-4 flex items-center justify-center"><PhoneIcon className="w-8 h-8 text-white"/></div>
                                <div className="bg-pink-600 flex-grow p-4 text-white">
                                    <p className="text-4xl font-bold">0</p>
                                    <p>échanges</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <h3 className="text-center font-semibold text-slate-700 text-lg mb-4">Taux de conversion par étape du pipe</h3>
                            <div className="flex justify-center">
                                <div className="w-1/5 text-right pr-4 space-y-8 text-sm text-slate-600 font-medium pt-4">
                                    <p>Prospect ciblé</p>
                                    <p>Prospect contacté</p>
                                    <p>Contact établi</p>
                                </div>
                                <div className="w-4/5 border-l border-slate-200 min-h-[150px]">
                                    {/* Empty space to match mockup */}
                                </div>
                            </div>
                        </div>

                        <div className="h-[350px] pt-8">
                            <h3 className="text-center font-semibold text-slate-700 text-lg mb-4">Tout le monde depuis le {new Date(startDate).toLocaleDateString('fr-FR')}</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={cycleCommercialData}>
                                     <defs>
                                        <linearGradient id="colorProspectCible" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                    <YAxis label={{ value: 'Nombre de prospects', angle: -90, position: 'insideLeft' }} allowDecimals={false} />
                                    <Tooltip />
                                    <Legend payload={[
                                        { value: 'Prospect ciblé', type: 'line', color: '#3b82f6' },
                                        { value: 'Prospect contacté', type: 'line', color: '#f97316' },
                                        { value: 'Contact établi', type: 'line', color: '#16a34a' },
                                        { value: 'Proposition', type: 'line', color: '#ef4444' },
                                    ]} verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }}/>
                                    <Area type="monotone" dataKey="Prospect ciblé" stroke="#3b82f6" fillOpacity={1} fill="url(#colorProspectCible)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default PilotageStatsCommerciales;
