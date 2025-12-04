import React from 'react';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

// Icons
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

// Helper to format dates
const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    // Adjust for timezone if needed, assuming timestamps are UTC
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const Agenda: React.FC = () => {
  const { newsFeedItems } = useData();

  // Sort news feed items by most recent first
  const sortedNews = [...newsFeedItems].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">Agenda</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-slate-200 min-h-[60vh] flex items-center justify-center">
          <p className="text-slate-500 text-center">La fonctionnalité Calendrier est en cours de développement.</p>
        </div>

        {/* News Feed */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Fil d'actualité</h2>
            <ul className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {sortedNews.map(item => (
                    <li key={item.id} className="flex items-start space-x-3 pb-4 border-b border-slate-100 last:border-b-0">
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
    </div>
  );
};

export default Agenda;
