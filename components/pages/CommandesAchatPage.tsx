import React from 'react';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

// Icons
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>);
const ArrowPathIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0011.664 0l3.18-3.182m-3.181-4.991v4.99" /></svg>);


const CommandesAchatPage: React.FC = () => {
    const { supplierOrders, suppliers } = useData();

    const getSupplierName = (supplierId: string) => {
        return suppliers.find(s => s.id === supplierId)?.name || 'Inconnu';
    };

    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
    
    const totalHT = supplierOrders.reduce((sum, order) => sum + order.amountHT, 0);
    const totalTTC = supplierOrders.reduce((sum, order) => sum + order.amountTTC, 0);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-semibold text-slate-800">Commandes fournisseurs en cours</h1>

            <div className="bg-white rounded-xl shadow-lg border border-slate-200/80 p-6 space-y-4">
                {/* Header with search and add button */}
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <div className="flex items-center space-x-4">
                         <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                            <input type="search" placeholder="Rechercher dans le tableau" className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                        </div>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600">Filtres avancés</a>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600">Export</a>
                    </div>
                    <Link
                        to="/commandes-achat/choisir-fournisseur"
                        className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold py-2 px-4 rounded-full hover:from-sky-500 hover:to-blue-600 transition duration-300 flex items-center shadow-sm"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Ajouter une commande fournisseur
                    </Link>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-100/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                                    <div className="flex items-center">
                                        Fournisseur
                                        <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Fin</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Récurrence</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Nom</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">HT</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">TTC</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Bons de cmde</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {supplierOrders.map(order => (
                                <tr key={order.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm"><Link to={`/fournisseurs/${order.supplierId}`} className="text-blue-600 font-semibold hover:underline">{getSupplierName(order.supplierId)}</Link></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{new Date(order.date).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{order.endDate ? new Date(order.endDate).toLocaleDateString('fr-FR') : ''}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{order.recurrence}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm"><Link to="#" className="text-blue-600 hover:underline">{order.name}</Link></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{order.amountHT.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{order.amountTTC.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700"></td>
                                </tr>
                            ))}
                             <tr className="border-t-2 border-slate-200">
                                <td colSpan={5}></td>
                                <td className="px-6 py-4 font-semibold text-slate-800 text-sm">{formatCurrency(totalHT)}</td>
                                <td className="px-6 py-4 font-semibold text-slate-800 text-sm">{formatCurrency(totalTTC)}</td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                 <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                    <span>Ligne 1 - {supplierOrders.length} sur {supplierOrders.length}</span>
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
            
            <div className="text-center py-4">
                 <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 py-2 px-4 rounded-full border border-blue-200 bg-white hover:bg-blue-50 transition-colors flex items-center mx-auto shadow-sm">
                    <ArrowPathIcon className="w-5 h-5 mr-2" />
                    Voir toutes les commandes fournisseurs
                 </button>
            </div>
        </div>
    );
};

export default CommandesAchatPage;