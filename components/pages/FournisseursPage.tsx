
import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { Supplier } from '../../types';
import { Link } from 'react-router-dom';
import SupplierForm from '../forms/SupplierForm';
import Modal from '../ui/Modal';
import StatCard from '../ui/StatCard';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 3.375c-3.418 0-6.167 2.749-6.167 6.167s2.749 6.167 6.167 6.167 6.167-2.749 6.167-6.167S15.418 3.375 12 3.375z" /></svg>);
const CurrencyEuroIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);


const FournisseursPage: React.FC = () => {
  const { suppliers, expenses, deleteSupplier } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const supplierExpenses = useMemo(() => {
    const expenseMap = new Map<string, number>();
    expenses.forEach(expense => {
      if (expense.supplierId) {
        const currentTotal = expenseMap.get(expense.supplierId) || 0;
        expenseMap.set(expense.supplierId, currentTotal + expense.amountTTC);
      }
    });
    return expenseMap;
  }, [expenses]);

  // FIX: Explicitly type the parameters of the reduce function to avoid type inference issues where `sum` and `amount` could be treated as `unknown`.
  const totalSpent = useMemo(() => Array.from(supplierExpenses.values()).reduce((sum: number, amount: number) => sum + amount, 0), [supplierExpenses]);
  
  const filteredSuppliers = useMemo(() => {
      return suppliers.filter(supplier => 
          supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (supplier.contactName && supplier.contactName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
  }, [suppliers, searchTerm]);

  const handleOpenForm = (supplier: Supplier | null = null) => {
    setEditingSupplier(supplier);
    setIsFormOpen(true);
  };
  const handleCloseForm = () => {
    setEditingSupplier(null);
    setIsFormOpen(false);
  };

  const handleOpenDeleteModal = (supplier: Supplier) => {
    setSupplierToDelete(supplier);
    setIsDeleteModalOpen(true);
  };
  const handleCloseDeleteModal = () => {
    setSupplierToDelete(null);
    setIsDeleteModalOpen(false);
  };

  const confirmDelete = () => {
    if (supplierToDelete) {
      deleteSupplier(supplierToDelete.id);
      handleCloseDeleteModal();
    }
  };

  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">Fournisseurs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatCard title="Fournisseurs Actifs" value={suppliers.length.toString()} icon={<UsersIcon className="w-6 h-6" />} />
          <StatCard title="Total Dépensé" value={formatCurrency(totalSpent)} icon={<CurrencyEuroIcon className="w-6 h-6" />} />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                <input 
                    type="search" 
                    placeholder="Rechercher un fournisseur..." 
                    className="w-full sm:w-80 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <button
                onClick={() => handleOpenForm()}
                className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center shadow-sm"
            >
                <PlusIcon className="w-5 h-5 mr-2" />
                Nouveau Fournisseur
            </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Catégorie</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total Dépensé</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredSuppliers.map(supplier => (
                <tr key={supplier.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900"><Link to={`/fournisseurs/${supplier.id}`} className="text-brand-600 hover:underline">{supplier.name}</Link></td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    <div>{supplier.contactName}</div>
                    <div className="text-xs">{supplier.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{supplier.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-semibold">{formatCurrency(supplierExpenses.get(supplier.id) || 0)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                    <div className="flex items-center justify-end space-x-4">
                      <Link to={`/commandes-achat/creer/${supplier.id}`} className="text-green-600 hover:text-green-900" title="Créer une commande">
                        <PlusIcon className="w-5 h-5" />
                      </Link>
                      <button onClick={() => handleOpenForm(supplier)} className="text-brand-600 hover:text-brand-900" title="Modifier">
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleOpenDeleteModal(supplier)} className="text-red-600 hover:text-red-900" title="Supprimer">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
               {filteredSuppliers.length === 0 && (
                    <tr>
                        <td colSpan={5} className="text-center py-10 text-slate-500">
                            {suppliers.length > 0 ? "Aucun fournisseur ne correspond à votre recherche." : "Vous n'avez pas encore ajouté de fournisseur."}
                        </td>
                    </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>
      
      {isFormOpen && <SupplierForm supplier={editingSupplier} onClose={handleCloseForm} />}

      <Modal isOpen={isDeleteModalOpen} onClose={handleCloseDeleteModal} title="Confirmer la suppression">
        {supplierToDelete && (
          <div className="space-y-4">
            <p>Êtes-vous sûr de vouloir supprimer le fournisseur <span className="font-semibold">{supplierToDelete.name}</span> ?</p>
            <p className="text-sm text-red-600">Cette action est irréversible.</p>
            <div className="flex justify-end pt-4 border-t mt-4">
              <button type="button" onClick={handleCloseDeleteModal} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-slate-300">Annuler</button>
              <button type="button" onClick={confirmDelete} className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">Supprimer</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default FournisseursPage;
