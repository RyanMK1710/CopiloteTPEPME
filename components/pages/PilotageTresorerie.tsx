
import React, { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { InvoiceStatus, Expense } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Icons
const ArrowTrendingUpIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0-3.75-.625m3.75.625V3.375" /></svg>);
const ArrowTrendingDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.511L-5.511 3.182" /></svg>);
const ScaleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.036.243c-2.132 0-4.14-.352-6.044-.962l-1.543-.463m12.458-12.458-1.543-.463m-10.915 13.373-1.543-.463" /></svg>);

const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
const formatCurrencyShort = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', notation: 'compact', compactDisplay: 'short' }).format(amount);

const CashFlowHealthGauge: React.FC<{ score: number }> = ({ score }) => {
    let color = 'bg-green-500';
    let text = 'Sain';
    if (score < 50) { color = 'bg-yellow-500'; text = 'À surveiller'; }
    if (score < 20) { color = 'bg-red-500'; text = 'Risqué'; }

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Santé de la trésorerie</h3>
            <div className="w-full bg-slate-200 rounded-full h-4 mb-2">
                <div className={`${color} h-4 rounded-full`} style={{ width: `${score}%` }}></div>
            </div>
            <p className="text-center font-semibold text-slate-700">{text}</p>
        </div>
    );
};


const PilotageTresorerie: React.FC = () => {
    const { invoices, expenses } = useData();
    const [initialBalance, setInitialBalance] = useState(15000);

    const { chartData, inflows, outflows, transactions } = useMemo(() => {
        const today = new Date();
        const projectionMonths = 6;
        const data = [];
        const monthlyTransactions: { month: string, type: 'in' | 'out', description: string, amount: number }[] = [];

        let currentBalance = initialBalance;

        // Find recurring expenses (e.g., rent)
        const recurringExpenses = expenses.filter(e => e.description.toLowerCase().includes('loyer'));
        const monthlyRecurringAmount = recurringExpenses.reduce((sum, e) => sum + e.amountTTC, 0);

        for (let i = 0; i < projectionMonths; i++) {
            const monthDate = new Date(today.getFullYear(), today.getMonth() + i, 1);
            const nextMonthDate = new Date(today.getFullYear(), today.getMonth() + i + 1, 1);
            const monthName = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: '2-digit' }).format(monthDate);

            let monthInflows = 0;
            let monthOutflows = monthlyRecurringAmount; // Start with recurring expenses

            if (monthlyRecurringAmount > 0) {
                 monthlyTransactions.push({ month: monthName, type: 'out', description: "Dépenses récurrentes (loyer, etc.)", amount: monthlyRecurringAmount });
            }

            // Inflows from invoices due this month
            invoices.forEach(invoice => {
                if ([InvoiceStatus.SENT, InvoiceStatus.OVERDUE].includes(invoice.status)) {
                    const dueDate = new Date(invoice.dueDate);
                    if (dueDate >= monthDate && dueDate < nextMonthDate) {
                        const total = invoice.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0) * (1 + invoice.tva / 100);
                        monthInflows += total;
                        monthlyTransactions.push({ month: monthName, type: 'in', description: `Facture #${invoice.invoiceNumber}`, amount: total });
                    }
                }
            });

            // Outflows from one-time expenses for this month
            expenses.forEach(expense => {
                const expenseDate = new Date(expense.date);
                if (!expense.description.toLowerCase().includes('loyer') && expenseDate >= monthDate && expenseDate < nextMonthDate) {
                    monthOutflows += expense.amountTTC;
                    monthlyTransactions.push({ month: monthName, type: 'out', description: expense.description, amount: expense.amountTTC });
                }
            });

            currentBalance += monthInflows - monthOutflows;
            data.push({ name: monthName, Entrées: monthInflows, Sorties: monthOutflows, Solde: currentBalance });
        }
        
        const totalInflows = data.reduce((sum, d) => sum + d.Entrées, 0);
        const totalOutflows = data.reduce((sum, d) => sum + d.Sorties, 0);

        return { chartData: data, inflows: totalInflows, outflows: totalOutflows, transactions: monthlyTransactions };
    }, [invoices, expenses, initialBalance]);
    
    const minBalance = Math.min(...chartData.map(d => d.Solde), initialBalance);
    const maxBalance = Math.max(...chartData.map(d => d.Solde), initialBalance);
    const healthScore = maxBalance > 0 ? Math.max(0, (minBalance / maxBalance) * 100) : 0;

    return (
        <div className="space-y-6">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                <span className="text-slate-400 font-medium">Pilotage &gt;</span> Trésorerie prévisionnelle
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                    <label htmlFor="initialBalance" className="block text-sm font-medium text-slate-600">Solde de départ</label>
                    <input
                        type="number"
                        id="initialBalance"
                        value={initialBalance}
                        onChange={e => setInitialBalance(Number(e.target.value))}
                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                    />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex items-center">
                    <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4"><ArrowTrendingUpIcon className="w-6 h-6"/></div>
                    <div><p className="text-sm text-slate-500">Encaissements prévus</p><p className="text-2xl font-semibold text-slate-800">{formatCurrency(inflows)}</p></div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex items-center">
                    <div className="bg-red-100 text-red-600 p-3 rounded-full mr-4"><ArrowTrendingDownIcon className="w-6 h-6"/></div>
                    <div><p className="text-sm text-slate-500">Décaissements prévus</p><p className="text-2xl font-semibold text-slate-800">{formatCurrency(outflows)}</p></div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex items-center">
                    <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4"><ScaleIcon className="w-6 h-6"/></div>
                    <div><p className="text-sm text-slate-500">Solde final prévisionnel</p><p className="text-2xl font-semibold text-slate-800">{formatCurrency(chartData.length > 0 ? chartData[chartData.length - 1].Solde : initialBalance)}</p></div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Projection sur 6 mois</h2>
                <div className="h-96 w-full">
                    <ResponsiveContainer>
                        <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <defs>
                                <linearGradient id="colorSolde" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                                <linearGradient id="colorEntrees" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient>
                                <linearGradient id="colorSorties" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis tickFormatter={formatCurrencyShort} />
                            <Tooltip formatter={(value: number) => formatCurrency(value)} />
                            <Legend />
                            <Area type="monotone" dataKey="Entrées" stroke="#22c55e" fillOpacity={1} fill="url(#colorEntrees)" />
                            <Area type="monotone" dataKey="Sorties" stroke="#ef4444" fillOpacity={1} fill="url(#colorSorties)" />
                            <Area type="monotone" dataKey="Solde" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSolde)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Détail des flux prévisionnels</h3>
                    <div className="max-h-96 overflow-y-auto">
                        <table className="min-w-full">
                            <thead className="bg-slate-50 sticky top-0">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Mois</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Description</th>
                                    <th className="px-4 py-2 text-right text-xs font-medium text-slate-500 uppercase">Montant</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {transactions.map((t, i) => (
                                    <tr key={i} className="hover:bg-slate-50">
                                        <td className="px-4 py-3 text-sm text-slate-500">{t.month}</td>
                                        <td className="px-4 py-3 text-sm text-slate-800">{t.description}</td>
                                        <td className={`px-4 py-3 text-sm font-semibold text-right ${t.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>
                                            {t.type === 'in' ? '+' : '-'} {formatCurrency(t.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div>
                     <CashFlowHealthGauge score={healthScore} />
                </div>
            </div>
        </div>
    );
};

export default PilotageTresorerie;
