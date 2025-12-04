
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Expense, ExpenseCategory, ExpenseStatus } from '../../types';

// Icons
const CogIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5" /></svg>);
const DocumentHandIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M24 12H12C10.8954 12 10 12.8954 10 14V50C10 51.1046 10.8954 52 12 52H38C39.1046 52 40 51.1046 40 50V32" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 12V8C22 6.89543 22.8954 6 24 6H30L38 14V20" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M47 28C47 26.88 47.5 24.5 49 23.5C50.5 22.5 54 22 55 22C56.5 22 58 22.5 59 24C60 25.5 60 27 60 29C60 31 59 33.5 57.5 34.5C56 35.5 54.5 35 53.5 35C52 35 51 34.5 50 33.5C49 32.5 47 31 47 28Z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M51.5 22V19.5C51.5 17.5 49.5 16 47.5 16C45.5 16 43 17 42 18.5C41 20 41 21.5 41 21.5V31.5C41 33 41.5 34.5 42.5 35.5C43.5 36.5 45 37 46.5 37H50C51 37 52.5 36.5 53.5 35.5C54.5 34.5 55 33 55 31.5V26.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const OperationDiverseCreation: React.FC = () => {
    const [fileName, setFileName] = useState('Aucun fichier choisi');
    const [title, setTitle] = useState('');
    const [total, setTotal] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const { addExpense } = useData();
    const navigate = useNavigate();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName('Aucun fichier choisi');
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const amount = parseFloat(total);
        if (isNaN(amount) || amount <= 0) {
            alert("Veuillez entrer un montant valide.");
            return;
        }

        const newOperation: Expense = {
            id: `op-div-${Date.now()}`,
            description: title,
            date: date,
            amountHT: amount, // Assuming TTC = HT for simplicity in this context
            tva: 0,
            amountTTC: amount,
            type: ExpenseCategory.OTHER, // Use 'Other' to categorize as a diverse operation
            status: ExpenseStatus.PAID, // Assume it's paid immediately
            paidAmount: amount,
            attachmentName: fileName !== 'Aucun fichier choisi' ? fileName : undefined,
        };

        addExpense(newOperation);
        alert('Opération diverse créée avec succès.');
        navigate('/pilotage/administratif');
    };

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">
                <Link to="/pilotage/administratif" className="text-slate-400 font-medium hover:text-slate-600">Opération diverse</Link>
                <span className="text-slate-400 font-medium"> &gt; </span>
                Création
            </h1>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label htmlFor="titre" className="block text-sm font-medium text-slate-700 mb-1">Titre *</label>
                                    <input
                                        type="text"
                                        id="titre"
                                        value={title}
                                        onChange={e => setTitle(e.target.value)}
                                        required
                                        className="block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="total" className="block text-sm font-medium text-slate-700 mb-1">Total (TTC) *</label>
                                    <input
                                        type="number"
                                        id="total"
                                        value={total}
                                        onChange={e => setTotal(e.target.value)}
                                        required
                                        step="0.01"
                                        className="block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">Date *</label>
                                <input
                                    type="date"
                                    id="date"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    required
                                    className="block w-full md:w-auto p-2 border border-slate-300 rounded-md shadow-sm focus:ring-brand-500 focus:border-brand-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Glissez/Déposez le fichier justificatif</label>
                                <div className="mt-1 flex items-center p-6 border-2 border-blue-400 border-dashed rounded-md">
                                    <div className="flex items-center space-x-4">
                                        <DocumentHandIcon className="w-12 h-12 text-blue-500 flex-shrink-0" />
                                        <div className="flex text-sm text-slate-600 items-center">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 font-medium shadow-sm">
                                                <span>Choisir un fichier</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                                            </label>
                                            <span className="ml-3 self-center text-slate-500 truncate max-w-[150px]">{fileName}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div>
                                <label htmlFor="code-comptable" className="block text-sm font-medium text-slate-700 mb-1">Code comptable éventuel</label>
                                <div className="relative">
                                    <select
                                        id="code-comptable"
                                        className="appearance-none block w-full p-2 pr-10 border border-slate-300 rounded-md shadow-sm bg-white focus:ring-brand-500 focus:border-brand-500"
                                    >
                                        <option value=""></option>
                                    </select>
                                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                        <CogIcon className="h-5 w-5 text-blue-400" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8">
                        <button
                            type="submit"
                            className="w-full bg-lime-500 hover:bg-lime-600 text-white font-bold py-4 px-4 rounded-full text-lg shadow-lg transition-colors"
                        >
                            Valider
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OperationDiverseCreation;