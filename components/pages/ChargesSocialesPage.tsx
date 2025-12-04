import React, { useState } from 'react';
import { ExpenseCategory } from '../../types';
import ExpenseForm from '../forms/ExpenseForm';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const ChevronDoubleLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>);
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const ChevronDoubleRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>);


const ChargesSocialesPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const chargesSociales: any[] = []; // No data as per the screenshot

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-800">
                Ressources humaines <span className="text-slate-400 font-medium">&gt;</span> Charges sociales
            </h1>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 p-6">
                <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <MagnifyingGlassIcon className="w-5 h-5 text-slate-400" />
                            </span>
                            <input
                                type="search"
                                placeholder="Rechercher dans le tableau"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-full text-sm focus:ring-brand-500 focus:border-brand-500"
                            />
                        </div>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600 underline">Filtres avancés</a>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600 underline">Export</a>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold py-2.5 px-5 rounded-full hover:from-sky-500 hover:to-blue-600 transition duration-300 flex items-center shadow-sm text-sm"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Ajouter une charge sociale
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead className="bg-slate-100/70">
                            <tr>
                                <th className="px-4 py-3 text-left font-medium text-slate-500 tracking-wider">
                                    <div className="flex items-center">
                                        Date
                                        <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />
                                    </div>
                                </th>
                                <th className="px-4 py-3 text-left font-medium text-slate-500 tracking-wider">Intitulé</th>
                                <th className="px-4 py-3 text-left font-medium text-slate-500 tracking-wider">TTC</th>
                                <th className="px-4 py-3 text-left font-medium text-slate-500 tracking-wider">Justificatif</th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {chargesSociales.length === 0 ? (
                                <tr className="border-t">
                                    <td colSpan={5} className="text-center py-16 text-slate-500">
                                        Pas de résultats
                                    </td>
                                </tr>
                            ) : (
                                // Map over data here if it exists
                                <></>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-between items-center text-sm text-slate-600 pt-4">
                    <span>Ligne 1 - 1 sur 1</span>
                    <div className="flex items-center space-x-2">
                        <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleLeftIcon className="w-5 h-5" /></button>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronLeftIcon className="w-5 h-5" /></button>
                        <div className="flex items-center space-x-1">
                            <span>Page</span>
                            <select className="border border-slate-300 rounded-md p-1" disabled>
                                <option>1</option>
                            </select>
                            <span>sur 1</span>
                        </div>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronRightIcon className="w-5 h-5" /></button>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleRightIcon className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>
            
            {isModalOpen && (
                <ExpenseForm
                    expense={null}
                    onClose={() => setIsModalOpen(false)}
                    defaultCategory={ExpenseCategory.SOCIAL_CHARGES}
                />
            )}
        </div>
    );
};

export default ChargesSocialesPage;
