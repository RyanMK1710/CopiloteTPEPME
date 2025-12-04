import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ExpenseReport, ExpenseReportStatus } from '../../types';
import ExpenseReportForm from '../forms/ExpenseReportForm';
import Modal from '../ui/Modal';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);


const ExpenseReports: React.FC = () => {
    const { expenseReports, deleteExpenseReport } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingReport, setEditingReport] = useState<ExpenseReport | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [reportToDelete, setReportToDelete] = useState<ExpenseReport | null>(null);

    const handleOpenForm = (report: ExpenseReport | null = null) => {
        setEditingReport(report);
        setIsFormOpen(true);
    };

    const handleOpenDeleteModal = (report: ExpenseReport) => {
        setReportToDelete(report);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (reportToDelete) {
            deleteExpenseReport(reportToDelete.id);
            setIsDeleteModalOpen(false);
            setReportToDelete(null);
        }
    };
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const getStatusClasses = (status: ExpenseReportStatus) => {
        const statusClasses = {
            [ExpenseReportStatus.DRAFT]: "bg-slate-100 text-slate-800",
            [ExpenseReportStatus.SUBMITTED]: "bg-blue-100 text-blue-800",
            [ExpenseReportStatus.APPROVED]: "bg-green-100 text-green-800",
            [ExpenseReportStatus.REJECTED]: "bg-red-100 text-red-800",
        };
        return statusClasses[status] || "bg-slate-100 text-slate-800";
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Notes de frais</h1>
                <button
                    onClick={() => handleOpenForm()}
                    className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center shadow-sm"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Ajouter une note de frais
                </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Numéro</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date de soumission</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Montant Total</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Statut</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {expenseReports.map(report => {
                                const total = report.items.reduce((sum, item) => sum + item.amount, 0);
                                return (
                                <tr key={report.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{report.reportNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(report.submissionDate).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(total)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(report.status)}`}>
                                            {report.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                                        <div className="flex items-center justify-end space-x-4">
                                            <button onClick={() => handleOpenForm(report)} className="text-brand-600 hover:text-brand-900" title="Modifier"><PencilIcon className="w-5 h-5"/></button>
                                            <button onClick={() => handleOpenDeleteModal(report)} className="text-red-600 hover:text-red-900" title="Supprimer"><TrashIcon className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {isFormOpen && <ExpenseReportForm report={editingReport} onClose={() => setIsFormOpen(false)} />}
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Confirmer la suppression">
                {reportToDelete && (
                    <div>
                        <p>Êtes-vous sûr de vouloir supprimer la note de frais <span className="font-semibold">{reportToDelete.reportNumber}</span> ?</p>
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

export default ExpenseReports;
