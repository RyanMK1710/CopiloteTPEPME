import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { ExpenseCategory } from '../../types';

// Icons
const InformationCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
);
const PlusCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const DocumentHandIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M24 12H12C10.8954 12 10 12.8954 10 14V50C10 51.1046 10.8954 52 12 52H38C39.1046 52 40 51.1046 40 50V32" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 12V8C22 6.89543 22.8954 6 24 6H30L38 14V20" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M47 28C47 26.88 47.5 24.5 49 23.5C50.5 22.5 54 22 55 22C56.5 22 58 22.5 59 24C60 25.5 60 27 60 29C60 31 59 33.5 57.5 34.5C56 35.5 54.5 35 53.5 35C52 35 51 34.5 50 33.5C49 32.5 47 31 47 28Z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M51.5 22V19.5C51.5 17.5 49.5 16 47.5 16C45.5 16 43 17 42 18.5C41 20 41 21.5 41 21.5V31.5C41 33 41.5 34.5 42.5 35.5C43.5 36.5 45 37 46.5 37H50C51 37 52.5 36.5 53.5 35.5C54.5 34.5 55 33 55 31.5V26.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
const PaperClipIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3.375 3.375 0 1112.81 8.42l-7.693 7.693a1.125 1.125 0 01-1.591-1.591l7.693-7.693a3.375 3.375 0 014.774 4.774l-10.94 10.94a4.5 4.5 0 11-6.364-6.364l.808-.808" />
    </svg>
);


const PilotageAdministratif: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Opérations diverses');
    const tabs = ['TVA', 'Opérations diverses', 'Compte courant d\'associé', 'k-bis, documents, ...'];
    
    // State for date pickers
    const [startDate, setStartDate] = useState('2025-06-01');
    const [endDate, setEndDate] = useState('2025-10-05');

    // State for k-bis document form (now in a modal)
    const [isDocModalOpen, setIsDocModalOpen] = useState(false);
    const [fileName, setFileName] = useState('Aucun fichier choisi');
    const [docName, setDocName] = useState('');
    
    const { expenses } = useData();

    const diverseOperations = useMemo(() => {
        return expenses.filter(e => e.type === ExpenseCategory.OTHER);
    }, [expenses]);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName('Aucun fichier choisi');
        }
    };

    const handleDocSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Document "${docName}" avec le fichier "${fileName}" soumis pour validation. La logique de sauvegarde est à implémenter.`);
        setIsDocModalOpen(false); // Close modal on submit
        setDocName('');
        setFileName('Aucun fichier choisi');
    };

    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const handleFilterClick = () => {
        // In a real application, this would trigger data refetching or filtering
        console.log('Applying date filter:', { start: startDate, end: endDate });
        alert(`Filtre appliqué pour la période du ${new Date(startDate).toLocaleDateString('fr-FR')} au ${new Date(endDate).toLocaleDateString('fr-FR')}. La logique de filtrage des données réelles est à implémenter.`);
    };
    
    // Function to format date from 'YYYY-MM-DD' to 'DD/MM/YYYY' for display in text input
    const formatDateForDisplay = (dateString: string) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };

    return (
        <div className="space-y-6">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                <span className="text-slate-400 font-medium">Pilotage &gt;</span> Administratif
            </h1>

            {/* Tabs */}
            <div>
                <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`${
                                activeTab === tab
                                    ? 'border-brand-500 text-brand-600 bg-white shadow-sm -mb-px rounded-t-lg'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                            } whitespace-nowrap py-4 px-3 border-b-2 font-medium text-sm disabled:opacity-50 disabled:hover:border-transparent disabled:text-slate-400`}
                            disabled={!['TVA', 'Opérations diverses', 'k-bis, documents, ...'].includes(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="bg-white p-6 rounded-b-lg rounded-tr-lg shadow-sm border border-slate-200 border-t-0 min-h-[60vh]">
                {/* Content for Opérations diverses tab */}
                {activeTab === 'Opérations diverses' && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <label className="text-sm font-medium text-slate-700">Du</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        readOnly
                                        value={formatDateForDisplay(startDate)}
                                        className="bg-white border border-slate-300 rounded-md p-2 text-sm w-32 cursor-pointer"
                                    />
                                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <CalendarDaysIcon className="w-5 h-5" />
                                    </span>
                                </div>
                                <label className="text-sm font-medium text-slate-700">au</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        readOnly
                                        value={formatDateForDisplay(endDate)}
                                        className="bg-white border border-slate-300 rounded-md p-2 text-sm w-32 cursor-pointer"
                                    />
                                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <CalendarDaysIcon className="w-5 h-5" />
                                    </span>
                                </div>
                                <button onClick={handleFilterClick} className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-md text-sm hover:bg-slate-100">
                                    OK
                                </button>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Link to="/pilotage/administratif/operation-diverse/creation" className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-blue-600 flex items-center">
                                    <PlusCircleIcon className="w-5 h-5 mr-2" />
                                    Ajouter une opération diverse
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="relative flex-grow max-w-sm">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                    <MagnifyingGlassIcon className="w-5 h-5 text-slate-400" />
                                </span>
                                <input type="search" placeholder="Rechercher dans le tableau" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                            </div>
                            <a href="#" className="text-sm text-brand-600 hover:underline">Filtres avancés</a>
                            <a href="#" className="text-sm text-brand-600 hover:underline">Export</a>
                            <button className="flex items-center space-x-2 text-sm bg-blue-500 text-white font-semibold rounded-full px-4 py-2 hover:bg-blue-600 ml-auto">
                                <ArrowDownTrayIcon className="w-5 h-5" />
                                <span>Exporter</span>
                            </button>
                        </div>

                        <div className="overflow-x-auto border border-slate-200 rounded-md">
                            <table className="min-w-full">
                                <thead className="bg-slate-50">
                                    <tr>
                                        {['Date', 'Titre', 'Montant', 'Justif.', 'Paiement(s)', 'Reste TTC'].map((header, index) => (
                                            <th key={header} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                                <div className="flex items-center">
                                                    <span>{header}</span>
                                                    {index === 0 && <ChevronDownIcon className="w-4 h-4 ml-1 text-slate-400" />}
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {diverseOperations.length > 0 ? (
                                        diverseOperations.map(op => (
                                            <tr key={op.id} className="hover:bg-slate-50">
                                                <td className="px-4 py-3 text-sm text-slate-600">{new Date(op.date).toLocaleDateString('fr-FR')}</td>
                                                <td className="px-4 py-3 text-sm font-medium text-slate-800">{op.description}</td>
                                                <td className="px-4 py-3 text-sm text-slate-600">{formatCurrency(op.amountTTC)}</td>
                                                <td className="px-4 py-3 text-sm text-slate-600">
                                                    {op.attachmentName ? (
                                                        <div className="flex items-center text-green-600" title={op.attachmentName}>
                                                            <PaperClipIcon className="w-5 h-5" />
                                                        </div>
                                                    ) : (
                                                        <span className="text-slate-400">-</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-slate-600">{formatCurrency(op.paidAmount)}</td>
                                                <td className="px-4 py-3 text-sm font-semibold text-slate-800">{formatCurrency(op.amountTTC - op.paidAmount)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="text-center py-16 text-slate-500">
                                                Aucune opération diverse enregistrée.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                            <span>Ligne 1-{diverseOperations.length} sur {diverseOperations.length}</span>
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
                )}
                
                {/* Content for TVA tab */}
                {activeTab === 'TVA' && (
                    <div className="space-y-6">
                        {/* Info banner */}
                        <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-800 p-4 rounded-r-md flex items-start">
                            <InformationCircleIcon className="w-6 h-6 mr-3 flex-shrink-0" />
                            <p className="text-sm">
                                Les éléments présentés dans les tableaux sont donnés à titre indicatif et doivent faire l'objet d'une vérification auprès de votre expert-comptable avant toute déclaration de TVA.
                            </p>
                        </div>

                        {/* Estimated VAT */}
                        <div className="text-right">
                            <span className="text-lg font-semibold text-slate-800">Montant estimatif de TVA à payer : </span>
                            <span className="text-lg font-bold text-brand-600">{formatCurrency(0)}</span>
                        </div>

                        {/* Main grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Left column: Taxable Operations */}
                            <div className="space-y-4">
                                <h2 className="text-lg font-semibold text-slate-800">Opérations taxables</h2>
                                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                                    <div className="flex justify-between font-bold text-sm text-slate-500 bg-slate-50 p-2 rounded-t-md">
                                        <span></span>
                                        <span>Chiffre d'Affaires</span>
                                        <span>Montant TVA</span>
                                    </div>
                                    <div className="space-y-2 p-2 text-sm">
                                        <div className="flex justify-between items-center font-semibold">
                                            <span>Taux 20.00%</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span>{formatCurrency(0)}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-600 pl-4">
                                            <span>- dont ventes</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span></span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-600 pl-4">
                                            <span>- dont achats intracommunautaires</span>
                                            <span></span>
                                            <span>{formatCurrency(0)}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-semibold pt-2">
                                            <span>Taux 10.00%</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span>{formatCurrency(0)}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-semibold pt-2">
                                            <span>Taux 5.50%</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span>{formatCurrency(0)}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-bold pt-4 border-t mt-4">
                                            <span>Total des ventes</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span></span>
                                        </div>
                                        <div className="flex justify-between items-center font-bold">
                                            <span>Total des TVA brutes dues</span>
                                            <span></span>
                                            <span>{formatCurrency(0)}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-semibold pt-2">
                                            <span>Achats intracommunautaires</span>
                                            <span>{formatCurrency(0)}</span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-lg font-semibold text-slate-800">Opérations non taxables</h2>
                                    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                                        <div className="font-bold text-sm text-slate-500 bg-slate-50 p-2 rounded-t-md text-right">
                                            <span>Chiffre d'Affaires</span>
                                        </div>
                                        <div className="space-y-2 p-2 text-sm">
                                            <div className="flex justify-between items-center font-semibold">
                                                <span>Exportations hors UE</span>
                                                <span>{formatCurrency(0)}</span>
                                            </div>
                                            <div className="flex justify-between items-center font-semibold">
                                                <span className="flex items-center">
                                                    Ventes intracommunautaires
                                                    <span className="ml-1 w-4 h-4 bg-slate-400 text-white text-xs flex items-center justify-center rounded-full cursor-pointer" title="Information">?</span>
                                                </span>
                                                <span>{formatCurrency(0)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h2 className="text-lg font-semibold text-slate-800">TVA déductible</h2>
                                    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                                        <div className="font-bold text-sm text-slate-500 bg-slate-50 p-2 rounded-t-md text-right">
                                            <span>Montant TVA</span>
                                        </div>
                                        <div className="space-y-2 p-2 text-sm">
                                            <div className="flex justify-between items-center font-semibold">
                                                <span className="flex items-center">
                                                    Total des TVA sur immobilisations
                                                    <span className="ml-1 w-4 h-4 bg-slate-400 text-white text-xs flex items-center justify-center rounded-full cursor-pointer" title="Information">?</span>
                                                </span>
                                                <span>{formatCurrency(0)}</span>
                                            </div>
                                            <div className="flex justify-between items-center font-semibold">
                                                <span>Total des TVA sur biens et services</span>
                                                <span>{formatCurrency(0)}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-slate-600 pl-4">
                                                <span>- dont achats intracommunautaires</span>
                                                <span>{formatCurrency(0)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                 {/* Content for k-bis, documents, ... tab */}
                {activeTab === 'k-bis, documents, ...' && (
                    <>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                               <div className="flex items-center space-x-4">
                                    <div className="relative flex-grow max-w-sm">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                                        <input type="search" placeholder="Rechercher dans le tableau" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                                    </div>
                                    <a href="#" className="text-sm text-slate-500 hover:underline">Filtres avancés</a>
                                    <a href="#" className="text-sm text-slate-500 hover:underline">Export</a>
                                </div>
                                <button onClick={() => setIsDocModalOpen(true)} className="bg-cyan-500 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-cyan-600 flex items-center shadow">
                                    <PlusIcon className="w-5 h-5 mr-1" />
                                    Ajouter un document
                                </button>
                            </div>

                            <div className="overflow-x-auto border border-slate-200 rounded-md">
                                <table className="min-w-full">
                                    <thead className="bg-sky-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                                                <div className="flex items-center">
                                                    <span>Date</span>
                                                    <ChevronDownIcon className="w-4 h-4 ml-1 text-slate-400" />
                                                </div>
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Titre</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Télécharger</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white">
                                        <tr>
                                            <td colSpan={3} className="text-center py-16 px-4 text-slate-500">
                                                Aucune donnée correspondante.<br/>
                                                Vérifiez l'intervalle de temps de la sélection (en haut à droite)
                                            </td>
                                        </tr>
                                    </tbody>
                                    <tfoot className="bg-white">
                                        <tr className="border-t-2 border-dashed">
                                            <td colSpan={3} className="text-right px-4 py-3">
                                                <a href="#" className="text-sm text-cyan-500 hover:underline font-semibold">Télécharger tout</a>
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>

                            <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                                <span>Ligne 1 - 1 sur 1</span>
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
                        
                        {isDocModalOpen && (
                            <Modal isOpen={isDocModalOpen} onClose={() => setIsDocModalOpen(false)} title="Création d'un document">
                                <form onSubmit={handleDocSubmit} className="space-y-8">
                                    <div className="flex flex-wrap gap-8 items-start">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Glissez/Déposez un fichier ici</label>
                                            <div className="mt-1 flex items-center p-6 border-2 border-blue-400 border-dashed rounded-md">
                                                <div className="flex items-center space-x-4">
                                                    <DocumentHandIcon className="w-12 h-12 text-blue-500 flex-shrink-0" />
                                                    <div className="flex text-sm text-slate-600 items-center">
                                                        <label htmlFor="file-upload-modal" className="relative cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 font-medium shadow-sm">
                                                            <span>Choisir un fichier</span>
                                                            <input id="file-upload-modal" name="file-upload-modal" type="file" className="sr-only" onChange={handleFileChange} />
                                                        </label>
                                                        <span className="ml-3 self-center text-slate-500 truncate max-w-[150px]">{fileName}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-8">
                                            <label htmlFor="document-name-modal" className="block text-sm font-medium text-slate-700 mb-1">Nom *</label>
                                            <input 
                                                type="text" 
                                                id="document-name-modal" 
                                                name="document-name-modal" 
                                                value={docName}
                                                onChange={(e) => setDocName(e.target.value)}
                                                required 
                                                className="block w-full p-2 border border-slate-300 rounded-md shadow-sm" 
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end pt-5 border-t">
                                        <button type="button" onClick={() => setIsDocModalOpen(false)} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-slate-300">Annuler</button>
                                        <button type="submit" className="bg-lime-500 hover:bg-lime-600 text-white font-bold py-2 px-6 rounded-lg">Valider</button>
                                    </div>
                                </form>
                            </Modal>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default PilotageAdministratif;