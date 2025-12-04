import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';

const ChoisirFournisseurPage: React.FC = () => {
    const { suppliers } = useData();
    const navigate = useNavigate();

    const handleSelectSupplier = (supplierId: string) => {
        navigate(`/commandes-achat/creer/${supplierId}`);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">Choisir un fournisseur</h1>
            <p className="text-slate-600">Sélectionnez un fournisseur pour créer une nouvelle commande d'achat.</p>
            
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nom</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Catégorie</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {suppliers.map(supplier => (
                                <tr key={supplier.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{supplier.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        <div>{supplier.contactName}</div>
                                        <div className="text-xs">{supplier.email}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{supplier.category}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                                        <button 
                                            onClick={() => handleSelectSupplier(supplier.id)}
                                            className="bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300"
                                        >
                                            Sélectionner
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ChoisirFournisseurPage;
