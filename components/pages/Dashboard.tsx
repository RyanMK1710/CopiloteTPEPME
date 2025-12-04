import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area, Line } from 'recharts';
import StatCard from '../ui/StatCard';
import { useData } from '../../context/DataContext';
import { InvoiceStatus, Expense, ClientStage } from '../../types';
import ForecastModal from '../modals/ForecastModal';

// Icons
const CurrencyEuroIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const ArrowTrendingDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 014.306 6.43l.776 2.898m0 0l3.182-5.511m-3.182 5.511L18.318 5.25" /></svg>);
const ScaleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.036.243c-2.132 0-4.14-.352-6.044-.962l-1.543-.463m12.458-12.458-1.543-.463m-10.915 13.373-1.543-.463" /></svg>);
const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.5 21.75l-.398-1.188a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.188-.398a2.25 2.25 0 001.423-1.423L16.5 15.75l.398 1.188a2.25 2.25 0 001.423 1.423l1.188.398-1.188.398a2.25 2.25 0 00-1.423 1.423z" /></svg>);
const FunnelIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.1 0-2 .9-2 2v8.586a1 1 0 01-.293.707l-4.414 4.414A1 1 0 006 20h12a1 1 0 00.707-1.707l-4.414-4.414A1 1 0 0114 13.586V5c0-1.1-.9-2-2-2z" /></svg>);
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>);
const UserPlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" /></svg>);


const formatCurrency = (amount: number) => {
    if (Math.abs(amount) >= 1000) {
        return `${(amount / 1000).toFixed(1).replace('.', ',')}k €`;
    }
    return `${amount.toFixed(0)} €`;
};

// Helper to format dates
const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-gray-300 shadow-sm rounded-md">
        <p className="font-bold">{label}</p>
        {payload.map((pld: any) => (
          <div key={pld.dataKey} style={{ color: pld.color || pld.stroke }}>
            {`${pld.name}: ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(pld.value)}`}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard: React.FC = () => {
    const { invoices, expenses, clients, newsFeedItems } = useData();
    const [isCaForecastModalOpen, setIsCaForecastModalOpen] = useState(false);
    const [isTresorerieForecastModalOpen, setIsTresorerieForecastModalOpen] = useState(false);
    
    // --- Data processing for charts ---
    const monthlyData = useMemo(() => {
        const data: { [key: string]: { name: string, CA: number, Depenses: number } } = {};
        const monthNames = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"];
        
        invoices.forEach(invoice => {
            if (invoice.status === InvoiceStatus.PAID) {
                const date = new Date(invoice.date);
                const month = monthNames[date.getMonth()];
                const year = date.getFullYear();
                const key = `${month} ${year}`;
                if (!data[key]) data[key] = { name: key, CA: 0, Depenses: 0 };
                data[key].CA += invoice.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
            }
        });

        expenses.forEach(expense => {
            const date = new Date(expense.date);
            const month = monthNames[date.getMonth()];
            const year = date.getFullYear();
            const key = `${month} ${year}`;
            if (!data[key]) data[key] = { name: key, CA: 0, Depenses: 0 };
            data[key].Depenses += expense.amountHT;
        });

        return Object.values(data).sort((a,b) => {
            const [monthA, yearA] = a.name.split(' ');
            const [monthB, yearB] = b.name.split(' ');
            return new Date(`${monthA} 1, ${yearA}`).getTime() - new Date(`${monthB} 1, ${yearB}`).getTime();
        }).slice(-6); // Keep last 6 months
    }, [invoices, expenses]);
    
    const totals = useMemo(() => {
        const totalCA = invoices
            .filter(i => i.status === InvoiceStatus.PAID)
            .reduce((sum, i) => sum + i.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0), 0);
        
        const totalExpenses = expenses.reduce((sum, e) => sum + e.amountHT, 0);
        
        const resultat = totalCA - totalExpenses;

        return { totalCA, totalExpenses, resultat };
    }, [invoices, expenses]);
    
    // --- CRM Data Processing ---
    const crmStats = useMemo(() => {
        const today = new Date('2025-10-01T00:00:00Z');
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();

        const wonClients = clients.filter(c => c.stage === ClientStage.WON);
        const conversionRate = clients.length > 0 ? (wonClients.length / clients.length) * 100 : 0;
        
        const signatureDelays = wonClients
            .map(c => new Date(c.lastInteraction).getTime() - new Date(c.createdAt).getTime())
            .filter(delay => delay >= 0);
        const avgSignatureDelayMs = signatureDelays.length > 0 ? signatureDelays.reduce((a, b) => a + b, 0) / signatureDelays.length : 0;
        const avgSignatureDelayDays = avgSignatureDelayMs / (1000 * 3600 * 24);

        const totalWonValue = wonClients.reduce((sum, c) => sum + c.potentialValue, 0);
        const avgClientValue = wonClients.length > 0 ? totalWonValue / wonClients.length : 0;
        
        const newProspectsThisMonth = clients.filter(c => {
            const createdDate = new Date(c.createdAt);
            return c.stage !== ClientStage.WON && createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear;
        }).length;

        return {
            conversionRate: `${conversionRate.toFixed(0)} %`,
            avgSignatureDelay: `${avgSignatureDelayDays.toFixed(0)} jours`,
            avgClientValue: formatCurrency(avgClientValue),
            newProspectsThisMonth: newProspectsThisMonth.toString(),
        };

    }, [clients]);

    // --- News Feed Data ---
    const sortedNews = useMemo(() => {
        return [...newsFeedItems]
            .sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
            .slice(0, 5); // show latest 5 items on dashboard
    }, [newsFeedItems]);

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Chiffre d'affaires (HT)" value={formatCurrency(totals.totalCA)} icon={<CurrencyEuroIcon className="w-6 h-6"/>} />
        <StatCard title="Dépenses (HT)" value={formatCurrency(totals.totalExpenses)} icon={<ArrowTrendingDownIcon className="w-6 h-6"/>} />
        <StatCard title="Résultat (HT)" value={formatCurrency(totals.resultat)} icon={<ScaleIcon className="w-6 h-6"/>} />
      </div>

       {/* CRM Stat Cards */}
      <div className="space-y-4">
        <h3 className="font-semibold text-slate-800">Statistiques Commerciales (CRM)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Taux de conversion" value={crmStats.conversionRate} icon={<FunnelIcon className="w-6 h-6"/>} />
            <StatCard title="Délai moyen de signature" value={crmStats.avgSignatureDelay} icon={<ClockIcon className="w-6 h-6"/>} />
            <StatCard title="Valeur moyenne d'un client" value={crmStats.avgClientValue} icon={<StarIcon className="w-6 h-6"/>} />
            <StatCard title="Nouveaux prospects ce mois-ci" value={crmStats.newProspectsThisMonth} icon={<UserPlusIcon className="w-6 h-6"/>} />
        </div>
      </div>

      {/* Charts & News Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-800">CA vs Dépenses (6 derniers mois)</h3>
              <div className="flex space-x-2">
                  <button onClick={() => setIsCaForecastModalOpen(true)} className="flex items-center text-sm text-blue-600 hover:underline">
                      <SparklesIcon className="w-4 h-4 mr-1"/> Prévisionnel CA
                  </button>
                  <button onClick={() => setIsTresorerieForecastModalOpen(true)} className="flex items-center text-sm text-blue-600 hover:underline">
                      <SparklesIcon className="w-4 h-4 mr-1"/> Prévisionnel Trésorerie
                  </button>
              </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="CA" fill="#8884d8" stroke="#8884d8" name="Chiffre d'affaires" />
                <Line type="monotone" dataKey="Depenses" stroke="#ff7300" name="Dépenses" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-800">Fil d'actualité</h3>
                <Link to="/crm/agenda" className="text-sm text-blue-600 hover:underline">Tout voir</Link>
            </div>
            <ul className="space-y-4 h-80 overflow-y-auto pr-2">
                {sortedNews.map(item => (
                    <li key={item.id} className="flex items-start space-x-3 pb-3 border-b border-slate-100 last:border-b-0">
                        <div className="bg-slate-100 p-2 rounded-full mt-1">
                            <ClockIcon className="w-5 h-5 text-slate-500" />
                        </div>
                        <div className="text-sm flex-1">
                            <p className="text-xs text-slate-500">{formatDate(item.timestamp)}</p>
                            <p className="text-slate-700">
                                <span className="font-semibold">{item.user}</span> a effectué l'action :{' '}
                                <Link to={item.targetLink} className="text-blue-600 hover:underline font-medium">
                                  {item.action}{!item.clientName && item.target && ` ${item.target}`}
                                </Link>
                                {item.clientName && (
                                    <span className="text-slate-600"> pour {item.clientName}</span>
                                )}
                            </p>
                        </div>
                    </li>
                ))}
                {sortedNews.length === 0 && (
                    <p className="text-slate-500 text-sm text-center py-8">Aucune activité récente.</p>
                )}
            </ul>
        </div>
      </div>
       <ForecastModal isOpen={isCaForecastModalOpen} onClose={() => setIsCaForecastModalOpen(false)} forecastType="ca" />
       <ForecastModal isOpen={isTresorerieForecastModalOpen} onClose={() => setIsTresorerieForecastModalOpen(false)} forecastType="tresorerie" />
    </div>
  );
};

export default Dashboard;