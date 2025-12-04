import React, { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import StatCard from '../ui/StatCard';
import { Personnel } from '../../types';
import PersonnelForm from '../forms/PersonnelForm';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>);
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 3.375c-3.418 0-6.167 2.749-6.167 6.167s2.749 6.167 6.167 6.167 6.167-2.749 6.167-6.167S15.418 3.375 12 3.375z" /></svg>);
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const CurrencyEuroIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);


const PersonnelPage: React.FC = () => {
    const { personnel, absences } = useData();
    const today = new Date('2025-10-05'); // Using a fixed date for demo consistency
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingPersonnel, setEditingPersonnel] = useState<Personnel | null>(null);

    const handleEdit = (person: Personnel) => {
        setEditingPersonnel(person);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingPersonnel(null);
    };

    const calculateSeniorityInMonths = (p: Personnel): number => {
        const start = new Date(p.startDate);
        const end = p.endDate ? new Date(p.endDate) : today;
        let months = (end.getFullYear() - start.getFullYear()) * 12;
        months -= start.getMonth();
        months += end.getMonth();
        return months <= 0 ? 0 : months;
    };

    const averageSeniorityInMonths = useMemo(() => {
        if (personnel.length === 0) return 0;
        const totalMonths = personnel.reduce((sum, p) => sum + calculateSeniorityInMonths(p), 0);
        return totalMonths / personnel.length;
    }, [personnel]);
    
    const formatSeniorityFromMonths = (totalMonths: number): string => {
        if (totalMonths < 1) return "Moins d'un mois";
        const years = Math.floor(totalMonths / 12);
        const months = Math.round(totalMonths % 12);
        let result = '';
        if (years > 0) result += `${years} an${years > 1 ? 's' : ''}`;
        if (months > 0) result += `${years > 0 ? ', ' : ''}${months} mois`;
        return result || "N/A";
    };
    
    const averageSeniority = formatSeniorityFromMonths(averageSeniorityInMonths);

    const monthlyPayroll = useMemo(() => {
        return personnel.reduce((sum, p) => sum + (p.grossMonthlySalary || 0), 0);
    }, [personnel]);
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const calculateSeniority = (startDateStr: string, endDateStr?: string | null): string => {
        const start = new Date(startDateStr);
        const end = endDateStr ? new Date(endDateStr) : today;
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        let days = end.getDate() - start.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        if (years === 0 && months === 0) {
            return `${days} jour(s)`;
        }
        
        let result = '';
        if (years > 0) result += `${years} an${years > 1 ? 's' : ''}`;
        if (months > 0) result += `${years > 0 ? ', ' : ''}${months} mois`;
        
        return result || "N/A";
    };

    const calculateRemainingLeave = (person: Personnel): number => {
        const monthsWorked = calculateSeniorityInMonths(person);
        const accruedLeave = monthsWorked * 2.5;

        const takenLeave = absences
            .filter(a => a.personnelId === person.id && a.type === 'Congés payés' && a.status === 'Validée')
            .reduce((sum, a) => sum + a.days, 0);
            
        return person.remainingLeave + accruedLeave - takenLeave;
    };


    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">
                    Ressources humaines <span className="text-slate-400 font-medium">&gt;</span> Personnel
                </h1>
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <button className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-100 flex items-center">
                            <ArrowDownTrayIcon className="w-5 h-5 mr-2"/>
                            Exporter
                             <ChevronDownIcon className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                    <Link
                        to="/rh/personnel/creer"
                        className="bg-gradient-to-r from-sky-400 to-cyan-400 text-white font-bold py-2 px-4 rounded-lg hover:from-sky-500 hover:to-cyan-500 transition duration-300 flex items-center shadow-sm"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Ajouter du personnel
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Nombre de salariés" value={personnel.length.toString()} icon={<UsersIcon className="w-6 h-6"/>} />
                <StatCard title="Ancienneté moyenne" value={averageSeniority} icon={<ClockIcon className="w-6 h-6"/>} />
                <StatCard title="Masse salariale mensuelle" value={formatCurrency(monthlyPayroll)} icon={<CurrencyEuroIcon className="w-6 h-6"/>} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                        <input
                            type="search"
                            placeholder="Rechercher dans le tableau"
                            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm"
                        />
                    </div>
                    <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800">Filtres avancés</a>
                    <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800">Export</a>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead className="bg-slate-50/70">
                            <tr>
                                {['Prénom', 'Nom', 'Poste', 'Statut', 'Entrée', 'Ancienneté', 'Sortie', 'Documents', 'Dernier bulletin', 'Congés restants', ''].map(header => (
                                    <th key={header} className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {header}
                                            {header === 'Prénom' && <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {personnel.map(p => (
                                <tr key={p.id} className="border-t">
                                    <td className="px-4 py-3 font-medium text-slate-700">{p.firstName}</td>
                                    <td className="px-4 py-3 text-slate-600">{p.lastName}</td>
                                    <td className="px-4 py-3 text-slate-600">{p.position}</td>
                                    <td className="px-4 py-3 text-slate-600">{p.contractType}</td>
                                    <td className="px-4 py-3 text-slate-600">{new Date(p.startDate).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-4 py-3 text-slate-600">{calculateSeniority(p.startDate, p.endDate)}</td>
                                    <td className="px-4 py-3 text-slate-600">{p.endDate ? new Date(p.endDate).toLocaleDateString('fr-FR') : ''}</td>
                                    <td className="px-4 py-3">
                                        <a href="#" className="text-blue-600 hover:underline">⊕ Ajouter un document</a>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center space-x-2">
                                            <span>Aucun bulletin</span>
                                            <button className="text-blue-600 hover:text-blue-800 text-lg font-bold">+</button>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-semibold">{calculateRemainingLeave(p).toFixed(2).replace('.', ',')} j</span>
                                            <button className="text-xs border border-slate-300 rounded px-2 py-0.5 hover:bg-slate-100">Réinitialiser</button>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <button onClick={() => handleEdit(p)} className="p-1.5 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200">
                                            <PencilIcon className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-between items-center text-sm text-slate-600 pt-4">
                    <span>Ligne 1 - {personnel.length} sur {personnel.length}</span>
                    <div className="flex items-center space-x-2">
                        <button className="p-1 disabled:opacity-50" disabled>&laquo;</button>
                        <button className="p-1 disabled:opacity-50" disabled>&lsaquo;</button>
                        <span>Page</span>
                        <select className="border border-slate-300 rounded-md p-1">
                            <option>1</option>
                        </select>
                        <span>sur 1</span>
                        <button className="p-1 disabled:opacity-50" disabled>&rsaquo;</button>
                        <button className="p-1 disabled:opacity-50" disabled>&raquo;</button>
                    </div>
                </div>
            </div>
             {isFormOpen && (
                <PersonnelForm personnel={editingPersonnel} onClose={handleCloseForm} />
            )}
        </div>
    );
};

export default PersonnelPage;