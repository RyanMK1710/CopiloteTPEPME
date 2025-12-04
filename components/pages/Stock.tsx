import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import ProductForm from '../forms/ProductForm';
import { Product, StockItem } from '../../types';

// ICONS
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>);
const ExportListIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h7.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h7.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 17.25h7.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12h6m0 0l-3.75-3.75M15 12l3.75 3.75" /></svg>);
const ArrowUpIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);

// Icons for Export Modal
const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
    </svg>
);
const ExportActionIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5 4.5V3M9 6h9" />
    </svg>
);
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ArrowPathIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.18-3.182m-3.181-4.991v4.99" /></svg>);


const ExportInventoryModal: React.FC<{ isOpen: boolean; onClose: () => void; }> = ({ isOpen, onClose }) => {
    const { stockItems } = useData();
    const [exportDate, setExportDate] = useState('09/10/2025');

    if (!isOpen) return null;

    const handleExport = () => {
        const headers = ['Référence', 'Nom', 'Type', 'Stock', 'CMUP', 'Valorisation'];
        const rows = stockItems.map(item => {
            const valorisation = item.stock * item.cmup;
            return [
                item.reference || '',
                `"${item.name.replace(/"/g, '""')}"`, // Handle quotes in name
                item.type,
                item.stock.toString().replace('.', ','),
                item.cmup.toFixed(2).replace('.', ','),
                valorisation.toFixed(2).replace('.', ',')
            ].join(';');
        });

        const csvContent = "\uFEFF" + headers.join(';') + '\n' + rows.join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        const formattedDate = exportDate.split('/').join('-');
        link.setAttribute("href", url);
        link.setAttribute("download", `inventaire_au_${formattedDate}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onClose();
    };
    
    const displayDate = exportDate;
    const inputDate = exportDate.split('/').reverse().join('-');

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 bg-cyan-600 text-white rounded-t-lg">
                    <h2 className="text-xl font-semibold">Exporter un inventaire</h2>
                    <button onClick={onClose} className="text-white/80 hover:text-white">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-8 flex flex-col items-center justify-center space-y-8 min-h-[200px]">
                     <div className="flex items-center space-x-3">
                        <label htmlFor="export-date" className="text-slate-700 font-medium">Obtenir l'inventaire au :</label>
                        <div className="relative">
                            <input
                                id="export-date-display"
                                type="text"
                                value={displayDate}
                                readOnly
                                className="w-40 p-2 border border-slate-300 rounded-md shadow-sm text-center"
                            />
                             <input
                                id="export-date"
                                type="date"
                                value={inputDate}
                                onChange={(e) => {
                                    const [year, month, day] = e.target.value.split('-');
                                    setExportDate(`${day}/${month}/${year}`);
                                }}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <CalendarIcon className="w-5 h-5" />
                            </span>
                        </div>
                    </div>
                    <button onClick={handleExport} className="bg-blue-500 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:bg-blue-600 transition-colors flex items-center">
                        <ExportActionIcon className="w-5 h-5 mr-2" />
                        Exporter un inventaire
                    </button>
                </div>
                 <div className="flex justify-end p-4 border-t bg-slate-50 rounded-b-lg">
                    <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100">
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    );
};


const StockStatusPage: React.FC = () => {
    const { stockItems, products, addStockItem } = useData();
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const [isProductFormOpen, setIsProductFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const handleSaveProduct = (savedProduct: Product, initialStock?: number) => {
        if (typeof initialStock === 'number' && !editingProduct) { // Only for new products
            const newStockItem: Omit<StockItem, 'id'> = {
                productId: savedProduct.id,
                reference: savedProduct.reference,
                name: savedProduct.name,
                type: 'Marchandise',
                stock: initialStock,
                cmup: savedProduct.costPriceHT || 0,
            };
            addStockItem({ ...newStockItem, id: `stock-${Date.now()}` });
        }
    };

    const handleEditClick = (e: React.MouseEvent, item: StockItem) => {
        e.stopPropagation();
        const productToEdit = products.find(p => p.id === item.productId);
        if (productToEdit) {
            setEditingProduct(productToEdit);
            setIsProductFormOpen(true);
        } else {
            alert("Produit associé non trouvé.");
        }
    };


    return (
        <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-800 mb-4">
                <span className="text-slate-400 font-medium">Gestion de stock &gt;</span> Etat des stocks
            </h1>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 p-6">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <MagnifyingGlassIcon className="w-5 h-5 text-slate-400" />
                            </span>
                            <input type="search" placeholder="Rechercher dans le tableau" className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600">Filtres avancés</a>
                        <a href="#" className="text-sm text-slate-600 hover:text-brand-600">Export</a>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button onClick={() => setIsExportModalOpen(true)} className="bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-200 flex items-center border border-slate-300">
                           <ExportListIcon className="w-5 h-5 mr-2"/> Exporter un inventaire
                        </button>
                        <button className="bg-sky-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-sky-600 flex items-center">
                            <ArrowDownTrayIcon className="w-5 h-5 mr-2" /> Importer
                        </button>
                        <button onClick={() => { setEditingProduct(null); setIsProductFormOpen(true); }} className="bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-600 transition duration-300 flex items-center">
                            <PlusIcon className="w-5 h-5 mr-2" /> Ajouter un produit
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-100/70">
                            <tr>
                                {['Référence', 'Nom', 'Type', 'Stock', 'CMUP', 'Dernière sortie', 'Dernière entrée', ''].map(header => (
                                     <th key={header} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        <div className="flex items-center">
                                            <span>{header}</span>
                                            {header === 'Nom' && <ArrowUpIcon className="w-3 h-3 ml-1 text-slate-400" />}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                           {stockItems.map(item => (
                                <React.Fragment key={item.id}>
                                    <tr onClick={() => setExpandedRow(prev => prev === item.id ? null : item.id)} className="cursor-pointer hover:bg-slate-50">
                                        <td className="px-4 py-3 text-sm text-slate-600">{item.reference}</td>
                                        <td className="px-4 py-3 text-sm font-medium text-blue-600 hover:underline"><Link to={`/produits`}>{item.name}</Link></td>
                                        <td className="px-4 py-3 text-sm text-slate-600">{item.type}</td>
                                        <td className="px-4 py-3 text-sm">
                                            {item.stock < 0 ? (
                                                <span className="px-2 py-1 font-semibold text-xs bg-red-100 text-red-700 rounded-md">{item.stock}</span>
                                            ) : (
                                                <span className="font-semibold">{item.stock}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-slate-600">{formatCurrency(item.cmup)}</td>
                                        <td className="px-4 py-3 text-sm text-slate-600">
                                            {item.lastExitDate && `${new Date(item.lastExitDate).toLocaleDateString('fr-FR')} (${item.lastExitQty})`}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-slate-600">
                                            {item.lastEntryDate && `${new Date(item.lastEntryDate).toLocaleDateString('fr-FR')} (${item.lastEntryQty})`}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button onClick={(e) => handleEditClick(e, item)} className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"><PencilIcon className="w-4 h-4" /></button>
                                                <button className="p-1.5 bg-slate-100 text-slate-600 rounded hover:bg-slate-200"><TrashIcon className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                    {expandedRow === item.id && (
                                        <tr className="bg-slate-50 border-y border-dashed border-slate-300">
                                            <td colSpan={8} className="px-4 py-2 text-right">
                                                <span className="font-semibold text-slate-700">{formatCurrency(item.stock * item.cmup)}</span>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                           ))}
                        </tbody>
                    </table>
                </div>
                 <div className="flex justify-between items-center text-sm text-slate-600 pt-4">
                    <span>Ligne 1-{stockItems.length} sur {stockItems.length}</span>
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
            {isProductFormOpen && (
                <ProductForm 
                    product={editingProduct}
                    onClose={() => setIsProductFormOpen(false)}
                    onSaveSuccess={handleSaveProduct}
                    showInitialStockField={!editingProduct} // Show only for new products
                />
            )}
            {isExportModalOpen && <ExportInventoryModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />}
        </div>
    );
}

const LivraisonsPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                <Link to="/stock" className="text-brand-500 hover:underline">Gestion de stock</Link>
                <span className="text-slate-400 font-medium"> &gt; </span>
                Bons de livraison
            </h1>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 flex items-center justify-between min-h-[200px]">
                <p className="text-slate-500">Aucune livraison</p>
                <button className="flex items-center space-x-2 text-sm text-blue-500 font-semibold bg-white border border-blue-300 rounded-full px-4 py-2 hover:bg-blue-50 transition-colors">
                    <ArrowPathIcon className="w-5 h-5 transform -scale-x-100" />
                    <span>Voir les livraisons déjà effectuées</span>
                </button>
            </div>
        </div>
    );
};

const ReceptionsPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                    <Link to="/stock" className="text-brand-500 hover:underline">Gestion de stock</Link>
                    <span className="text-slate-400 font-medium"> &gt; </span>
                    Réceptions de marchandises
                </h1>
                <Link
                    to="/commandes-achat/choisir-fournisseur"
                    className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300 flex items-center shadow-sm"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Ajouter un achat
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 space-y-4">
                <div className="flex items-center space-x-4">
                    <div className="relative flex-grow max-w-sm">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <MagnifyingGlassIcon className="w-5 h-5 text-slate-400" />
                        </span>
                        <input type="search" placeholder="Rechercher dans le tableau" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                    </div>
                    <a href="#" className="text-sm text-slate-500 hover:underline">Filtres avancés</a>
                    <a href="#" className="text-sm text-slate-500 hover:underline">Export</a>
                </div>

                <div className="overflow-x-auto border rounded-lg">
                    <table className="min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    <div className="flex items-center">
                                        Commande
                                        <ChevronDownIcon className="w-4 h-4 ml-1 text-slate-400" />
                                    </div>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Référence du produit</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Référence fournisseur du produit</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fournisseur</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Produit</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Justif.</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Bon de cmde</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Réception</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            <tr>
                                <td colSpan={8} className="text-center py-16 text-slate-500 border-t">
                                    Aucune réception marchandise à valider.
                                </td>
                            </tr>
                        </tbody>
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

            <div className="text-center pt-4">
                 <button className="flex items-center space-x-2 text-sm text-blue-500 font-semibold bg-white border border-blue-300 rounded-full px-4 py-2 hover:bg-blue-50 transition-colors mx-auto">
                    <ArrowPathIcon className="w-5 h-5 transform -scale-x-100" />
                    <span>Voir tous les achats passés</span>
                </button>
            </div>
        </div>
    );
};


const PlaceholderContent: React.FC<{ title: string, content?: string }> = ({ title, content }) => (
    <div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-800">
            <span className="text-slate-400 font-medium">Gestion de stock &gt;</span> {title}
        </h1>
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Bientôt disponible</h2>
            {content && <p className="mt-4 text-gray-600">{content}</p>}
        </div>
    </div>
);

const Stock: React.FC = () => {
    const { subpage } = useParams<{ subpage: string }>();

    switch(subpage) {
        case 'etat':
            return <StockStatusPage />;
        case 'fabrications':
            return <PlaceholderContent 
                title="Fabrications" 
                content="Gérez vos ordres de fabrication, suivez la consommation de matières premières et la production de produits finis." 
            />;
        case 'livraisons':
            return <LivraisonsPage />;
        case 'receptions':
            return <ReceptionsPage />;
        case 'inventaires':
            return <PlaceholderContent 
                title="Inventaires" 
                content="Planifiez et réalisez vos inventaires de stock pour assurer l'exactitude de vos données." 
            />;
        default:
             return <Navigate to="/stock/etat" replace />;
    }
};

export default Stock;