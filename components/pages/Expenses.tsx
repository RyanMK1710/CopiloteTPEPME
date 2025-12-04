import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { Expense, ExpenseStatus } from '../../types';
import ExpenseForm from '../forms/ExpenseForm';
import AddExpenseChoiceModal from '../modals/AddExpenseChoiceModal';
import Modal from '../ui/Modal';
import { Link } from 'react-router-dom';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);


const Expenses: React.FC = () => {
    const { expenses, suppliers, deleteExpense } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isChoiceModalOpen, setIsChoiceModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);

    const getSupplierName = (id?: string) => {
        if (!id) return '-';
        return suppliers.find(s => s.id === id)?.name || 'Inconnu';
    };

    const handleOpenForm = (expense: Expense | null = null) => {
        setEditingExpense(expense);
        setIsFormOpen(true);
        setIsChoiceModalOpen(false);
    };

    const handleOpenDeleteModal = (expense: Expense) => {
        setExpenseToDelete(expense);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (expenseToDelete) {
            deleteExpense(expenseToDelete.id);
            setIsDeleteModalOpen(false);
            setExpenseToDelete(null);
        }
    };
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
    
    const getStatusClasses = (status: ExpenseStatus) => {
        const statusClasses = {
            [ExpenseStatus.TO_PAY]: "bg-yellow-100 text-yellow-800",
            [ExpenseStatus.PAID]: "bg-green-100 text-green-800",
            [ExpenseStatus.LATE]: "bg-red-100 text-red-800",
        };
        return statusClasses[status] || "bg-slate-100 text-slate-800";
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Dépenses</h1>
                <button
                    onClick={() => setIsChoiceModalOpen(true)}
                    className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center shadow-sm"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Ajouter une dépense
                </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-center mb-4">
                     <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                        <input type="search" placeholder="Rechercher une dépense..." className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fournisseur</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Total TTC</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Statut</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {expenses.map(expense => (
                                <tr key={expense.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(expense.date).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{expense.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{getSupplierName(expense.supplierId)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(expense.amountTTC)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(expense.status)}`}>
                                            {expense.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                                        <div className="flex items-center justify-end space-x-4">
                                            <button onClick={() => handleOpenForm(expense)} className="text-brand-600 hover:text-brand-900" title="Modifier"><PencilIcon className="w-5 h-5"/></button>
                                            <button onClick={() => handleOpenDeleteModal(expense)} className="text-red-600 hover:text-red-900" title="Supprimer"><TrashIcon className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {isChoiceModalOpen && <AddExpenseChoiceModal onClose={() => setIsChoiceModalOpen(false)} onSelectSimple={() => handleOpenForm(null)} />}
            
            {isFormOpen && <ExpenseForm expense={editingExpense} onClose={() => setIsFormOpen(false)} />}
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Confirmer la suppression">
                {expenseToDelete && (
                    <div>
                        <p>Êtes-vous sûr de vouloir supprimer la dépense <span className="font-semibold">{expenseToDelete.description}</span> ?</p>
                        <p className="text-sm text-red-600">Cette action est irréversible.</p>
                        <div className="flex justify-end pt-4 mt-4 border-t">
                            <button onClick={() => setIsDeleteModalOpen(false)} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Annuler</button>
                            <button onClick={confirmDelete} className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">Supprimer</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Expenses;
