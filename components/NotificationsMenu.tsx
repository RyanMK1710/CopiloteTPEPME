import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ExpenseStatus, InvoiceStatus, QuoteStatus, TaskStatus, TicketStatus } from '../types';

// Icons
const TrendingUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-.625m3.75.625V3.375" />
    </svg>
);

const BriefcaseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
);

const CheckBadgeIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const TagIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
);

const NewspaperIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-13.5c-.621 0-1.125-.504-1.125-1.125V6.75c0-.621.504-1.125 1.125-1.125H6.75" />
    </svg>
);

const EnvelopeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

// Helper to format dates
const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    const hours = String(date.getUTCHours()).padStart(2, '0');
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const NotificationsMenu: React.FC = () => {
    const { expenses, invoices, quotes, tasks, tickets, newsFeedItems } = useData();

    // Use a fixed "today" for consistent filtering based on mock data
    const today = new Date('2025-10-01T00:00:00Z');

    const pendingExpensesCount = expenses.filter(e => e.status === ExpenseStatus.TO_PAY).length;
    const overdueInvoicesCount = invoices.filter(i => i.status === InvoiceStatus.SENT && new Date(i.dueDate) < today).length;
    const expiredQuotesCount = quotes.filter(q => q.status === QuoteStatus.SENT && new Date(q.expiryDate) < today).length;
    const tasksToDoCount = tasks.filter(t => t.status !== TaskStatus.DONE).length;
    const openTicketsCount = tickets.filter(t => t.status === TicketStatus.OPEN).length;
    
    const recentNews = [...newsFeedItems].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 4);

    return (
        <div className="absolute top-full right-0 mt-3 w-96 bg-white rounded-lg shadow-2xl border border-slate-200 z-50">
            {/* Pointer */}
            <div className="absolute -top-2 right-6 w-4 h-4 bg-white transform rotate-45 border-t border-l border-slate-200"></div>

            <div className="p-4 space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto">
                {/* Pilotage */}
                {pendingExpensesCount > 0 && (
                    <div className="space-y-2">
                         <h4 className="flex items-center text-sm font-semibold text-slate-600"><TrendingUpIcon className="w-5 h-5 mr-2" /> Pilotage</h4>
                         <Link to="/depenses" className="block text-sm text-slate-700 hover:bg-slate-100 p-2 rounded-md">
                            {pendingExpensesCount} Dépense prévue à valider
                         </Link>
                         <hr/>
                    </div>
                )}

                {/* Commercial */}
                {(overdueInvoicesCount > 0 || expiredQuotesCount > 0) && (
                     <div className="space-y-2">
                        <h4 className="flex items-center text-sm font-semibold text-slate-600"><BriefcaseIcon className="w-5 h-5 mr-2" /> Commercial</h4>
                        {overdueInvoicesCount > 0 && <Link to="/factures" className="block text-sm text-slate-700 hover:bg-slate-100 p-2 rounded-md">{overdueInvoicesCount} facture(s) à relancer</Link>}
                        {expiredQuotesCount > 0 && <Link to="/devis" className="block text-sm text-slate-700 hover:bg-slate-100 p-2 rounded-md">{expiredQuotesCount} devis échu(s) resté(s) sans réponse</Link>}
                        <hr/>
                    </div>
                )}
                
                {/* Tâches */}
                {tasksToDoCount > 0 && (
                    <div className="space-y-2">
                        <h4 className="flex items-center text-sm font-semibold text-slate-600"><CheckBadgeIcon className="w-5 h-5 mr-2" /> Tâches</h4>
                         <Link to="/projets/taches" className="block text-sm text-slate-700 hover:bg-slate-100 p-2 rounded-md">{tasksToDoCount} tâche(s) à réaliser</Link>
                         <hr/>
                    </div>
                )}

                 {/* Service client */}
                {openTicketsCount > 0 && (
                    <div className="space-y-2">
                        <h4 className="flex items-center text-sm font-semibold text-slate-600"><TagIcon className="w-5 h-5 mr-2" /> Service client</h4>
                         <Link to="#" className="block text-sm text-slate-700 hover:bg-slate-100 p-2 rounded-md">{openTicketsCount} ticket(s) ouvert(s)</Link>
                         <hr/>
                    </div>
                )}

                {/* Fil d'actualités */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <h4 className="flex items-center text-sm font-semibold text-slate-600"><NewspaperIcon className="w-5 h-5 mr-2" /> Fil d'actualités</h4>
                        <Link to="#" className="text-xs text-blue-500 hover:underline">Tout voir</Link>
                    </div>
                     <ul className="space-y-3">
                        {recentNews.map(item => (
                            <li key={item.id} className="flex items-start space-x-3">
                                <EnvelopeIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                                <div className="text-sm">
                                    <p className="text-xs text-slate-500">{formatDate(item.timestamp)} {item.user}</p>
                                    <p>
                                        <Link to={item.targetLink} className="text-blue-500 hover:underline">
                                          {item.action}{!item.clientName && item.target && ` ${item.target}`}
                                        </Link>
                                        {item.clientName && (
                                            <span className="text-blue-500"> ({item.clientName})</span>
                                        )}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default NotificationsMenu;
