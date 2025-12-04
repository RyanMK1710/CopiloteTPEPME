import React, { useState, useMemo } from 'react';
import AddAbsenceModal from '../modals/AddAbsenceModal';
import { useData } from '../../context/DataContext';
import { Absence, AbsenceType } from '../../types';

// Icons
const TableauIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M9.33301 2.3335V5.8335" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.667 2.3335V5.8335" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.08301 10.6042H23.9163" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 15.75C15.29 15.75 16.3333 16.7933 16.3333 18.0833C16.3333 19.3733 15.29 20.4167 14 20.4167C12.71 20.4167 11.6667 19.3733 11.6667 18.0833C11.6667 16.7933 12.71 15.75 14 15.75Z" stroke="#A8B3C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.6667 23.9167C18.6667 21.3617 16.5883 19.25 14 19.25C11.4117 19.25 9.33334 21.3617 9.33334 23.9167" stroke="#A8B3C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.5 9.9165V19.8332C24.5 23.3332 22.75 25.6665 18.6667 25.6665H9.33333C5.25 25.6665 3.5 23.3332 3.5 19.8332V9.9165C3.5 6.4165 5.25 4.08317 9.33333 4.08317H18.6667C22.75 4.08317 24.5 6.4165 24.5 9.9165Z" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
const CalendrierIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M9.33301 2.3335V5.8335" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.667 2.3335V5.8335" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.08301 10.6042H23.9163" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.5 9.9165V19.8332C24.5 23.3332 22.75 25.6665 18.6667 25.6665H9.33333C5.25 25.6665 3.5 23.3332 3.5 19.8332V9.9165C3.5 6.4165 5.25 4.08317 9.33333 4.08317H18.6667C22.75 4.08317 24.5 6.4165 24.5 9.9165Z" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="11" y="14" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
        <rect x="15" y="14" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
        <rect x="19" y="14" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
        <rect x="11" y="18" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
        <rect x="15" y="18" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
        <rect x="7" y="18" width="2" height="2" rx="1" fill={props.stroke || "#A8B3C2"}/>
    </svg>
);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const ArrowUpTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);
const InformationCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>);
const ChevronDoubleLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>);
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const ChevronDoubleRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>);
const DiamondIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="m12 4 4 4-4 4-4-4 4-4zM8 12l4 4 4-4-4-4-4 4z" /></svg>);

const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDate = new Date(year, month, i);
        days.push({
            date: dayDate,
            dayName: dayDate.toLocaleDateString('fr-FR', { weekday: 'short' }).toUpperCase().substring(0, 2),
            dayNumber: i,
            isWeekend: dayDate.getDay() === 0 || dayDate.getDay() === 6,
        });
    }
    return days;
};

const AbsencesPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'Tableau' | 'Calendrier'>('Tableau');
    const [currentDate, setCurrentDate] = useState(new Date('2025-10-01'));
    const [isAddAbsenceModalOpen, setIsAddAbsenceModalOpen] = useState(false);
    const { personnel, absences } = useData();
    const [startDate, setStartDate] = useState('14/07/2025');
    const [endDate, setEndDate] = useState('14/10/2026');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAbsences = useMemo(() => {
        return absences; // No data to filter yet
    }, [absences, searchTerm, startDate, endDate]);

    const monthDays = useMemo(() => getDaysInMonth(currentDate), [currentDate]);

    const handlePrevMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

    const monthName = currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    const capitalizedMonthName = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const getAbsenceForDay = (personnelId: string, date: Date): Absence | undefined => {
        return absences.find(a => {
            const startDate = new Date(a.startDate);
            const endDate = new Date(a.endDate);
            const checkDate = new Date(date);
            startDate.setHours(0,0,0,0);
            endDate.setHours(0,0,0,0);
            checkDate.setHours(0,0,0,0);
            return a.personnelId === personnelId && checkDate >= startDate && checkDate <= endDate;
        });
    };

    const absenceTypeColors: { [key in AbsenceType]: string } = {
        'Congés payés': 'bg-blue-500',
        'RTT': 'bg-green-500',
        'Maladie': 'bg-red-500',
        'Sans solde': 'bg-yellow-500',
        'Autre': 'bg-gray-500',
    };

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold text-slate-800">
                Ressources humaines <span className="text-slate-400 font-medium">&gt;</span> Absences
            </h1>

            <div className="flex">
                <button
                    onClick={() => setActiveTab('Tableau')}
                    className={`flex items-center space-x-2 px-4 py-2 font-semibold text-sm transition-colors rounded-t-lg shadow-sm ${activeTab === 'Tableau' ? 'bg-white text-slate-800 border-b-0' : 'bg-slate-200/80 text-slate-500 hover:bg-slate-200'}`}
                >
                    <TableauIcon className="w-6 h-6" stroke={activeTab === 'Tableau' ? '#334155' : "#A8B3C2"} />
                    <span>Tableau</span>
                </button>
                <button
                    onClick={() => setActiveTab('Calendrier')}
                    className={`flex items-center space-x-2 px-4 py-2 font-semibold text-sm transition-colors rounded-t-lg shadow-sm ml-1 ${activeTab === 'Calendrier' ? 'bg-white text-slate-800 border-b-0' : 'bg-slate-200/80 text-slate-500 hover:bg-slate-200'}`}
                >
                     <CalendrierIcon className="w-6 h-6" stroke={activeTab === 'Calendrier' ? '#334155' : "#A8B3C2"}/>
                    <span>{`Calendrier ${capitalizedMonthName}`}</span>
                </button>
            </div>

            <div className="bg-white p-6 rounded-b-lg rounded-tr-lg shadow-sm border border-slate-200 -mt-2">
                {activeTab === 'Tableau' && (
                    <div className="space-y-4">
                        <div className="flex justify-end items-center space-x-2 mb-4">
                            <span className="text-sm font-medium text-slate-600">Du</span>
                            <div className="relative">
                                <input type="text" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-32 pl-3 pr-8 py-2 border border-slate-300 rounded-md text-sm" />
                                <CalendarDaysIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2" />
                            </div>
                            <span className="text-sm font-medium text-slate-600">au</span>
                            <div className="relative">
                                <input type="text" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-32 pl-3 pr-8 py-2 border border-slate-300 rounded-md text-sm" />
                                <CalendarDaysIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2" />
                            </div>
                            <button className="px-4 py-2 border border-slate-300 rounded-md text-sm font-semibold hover:bg-slate-100 text-slate-700">OK</button>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="search"
                                        placeholder="Rechercher dans le tableau"
                                        value={searchTerm}
                                        onChange={e => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm w-56"
                                    />
                                </div>
                                <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800 underline">Filtres avancés</a>
                                <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800 underline">Export</a>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="bg-sky-100 text-sky-700 font-semibold px-4 py-2 rounded-full text-sm hover:bg-sky-200 flex items-center">
                                    <ArrowUpTrayIcon className="w-5 h-5 mr-2 transform rotate-180" />
                                    Exporter
                                </button>
                                <button onClick={() => setIsAddAbsenceModalOpen(true)} className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-blue-600 flex items-center shadow">
                                    <PlusIcon className="w-5 h-5 mr-1 stroke-2" />
                                    Ajouter une absence
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto border border-slate-200 rounded-lg mt-4">
                            <table className="min-w-full text-sm">
                                <thead className="bg-slate-50">
                                    <tr>
                                        {['Salarié', 'Nb jours', 'Début', 'Fin', 'Type', 'Validation', '', 'Télécharger'].map(header => (
                                            <th key={header} className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    {header === '' ? <InformationCircleIcon className="w-5 h-5 text-slate-400"/> : <span>{header}</span>}
                                                    {header === 'Début' && <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />}
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-slate-200">
                                        <td colSpan={8} className="text-center py-16 text-slate-500 bg-white">
                                            Pas de résultats
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                            <span>Ligne 0 sur 0</span>
                            <div className="flex items-center space-x-2">
                                <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleLeftIcon className="w-5 h-5"/></button>
                                <button className="p-1 disabled:opacity-50" disabled><ChevronLeftIcon className="w-5 h-5"/></button>
                                <span>Page</span>
                                <select className="border border-slate-300 rounded-md p-1" disabled>
                                    <option>1</option>
                                </select>
                                <span>sur 1</span>
                                <button className="p-1 disabled:opacity-50" disabled><ChevronRightIcon className="w-5 h-5"/></button>
                                <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleRightIcon className="w-5 h-5"/></button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'Calendrier' && (
                     <div className="bg-white rounded-md overflow-x-auto">
                        <div className="flex justify-between items-center p-4 border-b">
                            <div className="flex items-center space-x-2">
                                <button onClick={handlePrevMonth} className="p-1 rounded-full hover:bg-slate-100 text-2xl font-bold">&lt;</button>
                                <button onClick={handleNextMonth} className="p-1 rounded-full hover:bg-slate-100 text-2xl font-bold">&gt;</button>
                            </div>
                            <div className="flex items-center space-x-4 text-sm">
                                {Object.entries(absenceTypeColors).map(([type, color]) => (
                                    <div key={type} className="flex items-center">
                                        <DiamondIcon className={`w-4 h-4 mr-1 ${color.replace('bg-', 'text-')}`} />
                                        <span>{type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="sticky left-0 bg-slate-50 p-2 border-r text-left text-sm font-semibold text-slate-600 z-10 w-48">Salarié</th>
                                    {monthDays.map(day => (
                                        <th key={day.dayNumber} className={`p-2 w-10 text-center text-sm font-medium ${day.isWeekend ? 'text-slate-400' : 'text-slate-600'}`}>
                                            <div>{day.dayName}</div>
                                            <div>{day.dayNumber}</div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {personnel.map(p => (
                                    <tr key={p.id} className="border-t">
                                        <td className="sticky left-0 bg-white hover:bg-slate-50 p-2 border-r text-sm font-medium text-slate-800 z-10">
                                            {p.firstName} {p.lastName}
                                        </td>
                                        {monthDays.map(day => {
                                            const absence = getAbsenceForDay(p.id, day.date);
                                            return (
                                                <td key={day.dayNumber} className={`h-12 border-l ${day.isWeekend ? 'bg-slate-50' : 'bg-white'}`}>
                                                    {absence && (
                                                        <div className={`h-full w-full flex items-center justify-center ${absenceTypeColors[absence.type]}`} title={`${absence.type} - ${absence.days} jour(s)`}>
                                                            <DiamondIcon className="w-4 h-4 text-white" />
                                                        </div>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {isAddAbsenceModalOpen && <AddAbsenceModal onClose={() => setIsAddAbsenceModalOpen(false)} />}
        </div>
    );
};

export default AbsencesPage;
