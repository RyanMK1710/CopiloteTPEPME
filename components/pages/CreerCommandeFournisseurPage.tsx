import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Supplier, SupplierOrderLineItem, ExpenseCategory, Product } from '../../types';
import ProductForm from '../forms/ProductForm';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);


const CreerCommandeFournisseurPage: React.FC = () => {
    const { supplierId } = useParams<{ supplierId: string }>();
    const { suppliers, addSupplierOrder, products } = useData();
    const navigate = useNavigate();

    const [supplier, setSupplier] = useState<Supplier | null>(null);

    const [title, setTitle] = useState('');
    const [isRecurring, setIsRecurring] = useState(false);
    const [expenseDate, setExpenseDate] = useState('2025-10-09');
    const [lineItems, setLineItems] = useState<Omit<SupplierOrderLineItem, 'id'>[]>([
        { isStocked: false, description: '', expenseCategory: ExpenseCategory.SUPPLIES, unitPriceHT: 0, quantity: 1, tvaRate: 20.00 }
    ]);
    const [comments, setComments] = useState('');

    const [suggestions, setSuggestions] = useState<Product[]>([]);
    const [activeSuggestionIndex, setActiveSuggestionIndex] = useState<number | null>(null);
    const suggestionsRef = useRef<HTMLUListElement>(null);
    
    const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);
    const [productModalInitialName, setProductModalInitialName] = useState('');
    const [editingLineItemIndex, setEditingLineItemIndex] = useState<number | null>(null);

    useEffect(() => {
        if (!supplierId) {
            navigate('/fournisseurs');
            return;
        }
        const foundSupplier = suppliers.find(s => s.id === supplierId);
        if (foundSupplier) {
            setSupplier(foundSupplier);
        } else {
            console.error("Supplier not found");
            navigate('/fournisseurs');
        }
    }, [supplierId, suppliers, navigate]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (suggestionsRef.current && !suggestionsRef.current.contains(target) && !target.closest('.description-input-container')) {
                setActiveSuggestionIndex(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLineItemChange = (index: number, field: keyof Omit<SupplierOrderLineItem, 'id'>, value: string | number | boolean) => {
        const newItems = [...lineItems];
        (newItems[index] as any)[field] = value;
        setLineItems(newItems);
    };

    const handleDescriptionInputChange = (index: number, value: string) => {
        const newItems = [...lineItems];
        newItems[index].description = value;
        setLineItems(newItems);

        if (value.length > 1) {
            const getMatchScore = (productName: string, searchTerm: string): number => {
                const name = productName.toLowerCase();
                const search = searchTerm.toLowerCase();

                if (name === search) return 100;
                if (name.startsWith(search)) return 90;

                const searchTerms = search.split(' ').filter(Boolean);
                let score = 0;
                
                if (name.includes(search)) score += 20;

                const allTermsFound = searchTerms.every(term => name.includes(term));
                if (allTermsFound) score += 30;

                searchTerms.forEach(term => {
                    if (name.split(' ').some(word => word.startsWith(term))) {
                        score += 10;
                    }
                });
                
                return score;
            };

            const sortedProducts = products
                .map(p => ({ product: p, score: getMatchScore(p.name, value) }))
                .filter(item => item.score > 0)
                .sort((a, b) => b.score - a.score)
                .map(item => item.product);

            setSuggestions(sortedProducts.slice(0, 5));
            setActiveSuggestionIndex(index);
        } else {
            setSuggestions([]);
            setActiveSuggestionIndex(null);
        }
    };
    
    const handleSuggestionClick = (index: number, product: Product) => {
        const newItems = [...lineItems];
        newItems[index].description = product.name;
        newItems[index].unitPriceHT = product.unitPriceHT;
        setLineItems(newItems);
        
        setSuggestions([]);
        setActiveSuggestionIndex(null);
    };

    const handleAddNewProduct = (name: string) => {
        if (editingLineItemIndex === null) return;
        setProductModalInitialName(name);
        setIsNewProductModalOpen(true);
        // Close suggestions
        setSuggestions([]);
        setActiveSuggestionIndex(null);
    };

    const handleProductSaveSuccess = (newProduct: Product) => {
        if (editingLineItemIndex !== null) {
            const newItems = [...lineItems];
            newItems[editingLineItemIndex].description = newProduct.name;
            newItems[editingLineItemIndex].unitPriceHT = newProduct.unitPriceHT;
            setLineItems(newItems);
        }
        setIsNewProductModalOpen(false);
        setProductModalInitialName('');
        setEditingLineItemIndex(null);
    };

    const addLineItem = () => {
        setLineItems(prev => [...prev, { isStocked: false, description: '', expenseCategory: ExpenseCategory.SUPPLIES, unitPriceHT: 0, quantity: 1, tvaRate: 20.00 }]);
    };

    const removeLineItem = (index: number) => {
        setLineItems(prev => prev.filter((_, i) => i !== index));
    };

    const { totalHT, totalTVA, totalTTC } = useMemo(() => {
        const ht = lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPriceHT), 0);
        const tva = lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPriceHT * (item.tvaRate / 100)), 0);
        const ttc = ht + tva;
        return { totalHT: ht, totalTVA: tva, totalTTC: ttc };
    }, [lineItems]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!supplier) return;
        
        const finalLineItems = lineItems.map((li, index) => ({...li, id: `li-${Date.now()}-${index}`}));
        
        const calculatedTvaDetails: { [rate: string]: number } = {};
        finalLineItems.forEach(item => {
            const lineTVAAmount = (item.quantity * item.unitPriceHT) * (item.tvaRate / 100);
            const rateKey = item.tvaRate.toFixed(2);
            calculatedTvaDetails[rateKey] = (calculatedTvaDetails[rateKey] || 0) + lineTVAAmount;
        });

        addSupplierOrder({
            id: `so-${Date.now()}`,
            supplierId: supplier.id,
            name: title,
            date: expenseDate,
            isRecurring,
            lineItems: finalLineItems,
            comments,
            tvaDetails: calculatedTvaDetails,
            amountHT: totalHT,
            amountTTC: totalTTC
        });
        
        navigate('/commandes-achat');
    };

    if (!supplier) {
        return <div className="text-center py-10">Chargement du fournisseur...</div>;
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
             <h1 className="text-2xl font-semibold text-slate-800">
                <Link to={`/fournisseurs/${supplier.id}`} className="text-blue-600 hover:underline">{supplier.name}</Link>
                <span className="text-slate-400 mx-2">&gt;</span>
                Création d'une commande fournisseur
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <label htmlFor="title" className="block text-sm font-medium text-slate-600 mb-1">Titre</label>
                    <input id="title" type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md" />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Dépense récurrente ?</label>
                            <button type="button" onClick={() => setIsRecurring(!isRecurring)} className={`w-full p-2 rounded-md border text-sm font-semibold ${isRecurring ? 'bg-blue-500 text-white border-blue-500' : 'bg-slate-100 text-slate-700 border-slate-300'}`}>
                                {isRecurring ? 'Oui' : 'Non'}
                            </button>
                        </div>
                        <div>
                             <label htmlFor="expenseDate" className="block text-sm font-medium text-slate-600 mb-1">Date de la dépense</label>
                             <div className="relative">
                                <input id="expenseDate" type="date" value={expenseDate} onChange={e => setExpenseDate(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md pr-10" />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"><CalendarDaysIcon className="w-5 h-5"/></span>
                             </div>
                        </div>
                     </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Ligne(s) de dépense</h2>
                <div className="space-y-4">
                    {lineItems.map((item, index) => (
                        <div key={index} className="bg-blue-50/50 p-4 rounded-lg border border-blue-200 grid grid-cols-12 gap-x-4 gap-y-2 relative">
                             <div className="absolute top-3 right-3">
                                <button type="button" onClick={() => removeLineItem(index)} className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-full">
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>

                            <div className="col-span-12 flex items-center space-x-2">
                                <label className="text-sm font-medium text-slate-600">Produit stocké ?</label>
                                 <button type="button" onClick={() => handleLineItemChange(index, 'isStocked', !item.isStocked)} className={`w-16 h-8 rounded-full flex items-center px-1 transition-colors ${item.isStocked ? 'bg-blue-500' : 'bg-slate-300'}`}>
                                    <span className={`w-6 h-6 bg-white rounded-full shadow transform transition-transform ${item.isStocked ? 'translate-x-8' : ''}`}></span>
                                </button>
                                <span className="text-sm font-semibold">{item.isStocked ? 'Oui' : 'Non'}</span>
                            </div>
                           
                            <div className="col-span-7 description-input-container relative">
                                <label className="block text-xs font-medium text-slate-500">Description de la dépense</label>
                                <input
                                  type="text"
                                  value={item.description}
                                  onChange={e => handleDescriptionInputChange(index, e.target.value)}
                                  onFocus={() => {
                                      handleDescriptionInputChange(index, item.description);
                                      setEditingLineItemIndex(index);
                                  }}
                                  className="w-full p-2 border border-slate-300 rounded-md"
                                  autoComplete="off"
                                />
                                {activeSuggestionIndex === index && (
                                    <ul ref={suggestionsRef} className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                        {suggestions.map(p => (
                                            <li
                                                key={p.id}
                                                onMouseDown={() => handleSuggestionClick(index, p)}
                                                className="px-4 py-2 text-sm text-slate-700 cursor-pointer hover:bg-slate-100"
                                            >
                                                {p.name}
                                            </li>
                                        ))}
                                        {item.description && !suggestions.some(s => s.name.toLowerCase() === item.description.toLowerCase()) && (
                                            <li
                                                onMouseDown={() => handleAddNewProduct(item.description)}
                                                className="px-4 py-2 text-sm text-blue-600 cursor-pointer hover:bg-blue-50 font-semibold flex items-center"
                                            >
                                                <PlusIcon className="w-4 h-4 mr-2" />
                                                Ajouter "{item.description}" comme nouveau produit
                                            </li>
                                        )}
                                    </ul>
                                )}
                            </div>
                             <div className="col-span-5">
                                <label className="block text-xs font-medium text-slate-500">&nbsp;</label>
                                <select value={item.expenseCategory} onChange={e => handleLineItemChange(index, 'expenseCategory', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                                    {Object.values(ExpenseCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                             <div className="col-span-3">
                                <label className="block text-xs font-medium text-slate-500">Prix unitaire HT</label>
                                <div className="relative">
                                  <input type="number" step="0.01" value={item.unitPriceHT} onChange={e => handleLineItemChange(index, 'unitPriceHT', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-slate-300 rounded-md text-right pr-6" />
                                   <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500">€</span>
                                </div>
                            </div>
                             <div className="col-span-2">
                                <label className="block text-xs font-medium text-slate-500">Quantité</label>
                                <input type="number" value={item.quantity} onChange={e => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-slate-300 rounded-md" />
                            </div>
                             <div className="col-span-3">
                                <label className="block text-xs font-medium text-slate-500">Taux TVA</label>
                                <div className="relative">
                                    <select value={item.tvaRate} onChange={e => handleLineItemChange(index, 'tvaRate', parseFloat(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md bg-white appearance-none text-right pr-8">
                                        <option value="20">20.00%</option>
                                        <option value="10">10.00%</option>
                                        <option value="5.5">5.50%</option>
                                        <option value="0">0.00%</option>
                                    </select>
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">%</span>
                                </div>
                            </div>
                             <div className="col-span-4">
                                <label className="block text-xs font-medium text-slate-500">Total TTC</label>
                                <div className="relative">
                                    <input type="text" readOnly value={((item.quantity * item.unitPriceHT) * (1 + item.tvaRate / 100)).toFixed(2)} className="w-full p-2 border border-slate-300 rounded-md bg-slate-100 text-right pr-6" />
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500">€</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-4">
                    <button type="button" onClick={addLineItem} className="bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-300 flex items-center">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Ajouter une ligne de dépense
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <label htmlFor="comments" className="block text-lg font-semibold text-slate-800 mb-2">Commentaires</label>
                    <textarea id="comments" value={comments} onChange={e => setComments(e.target.value)} rows={5} className="w-full p-2 border border-slate-300 rounded-md"></textarea>
                </div>
                 <div className="flex justify-end">
                    <div className="w-full max-w-sm bg-white p-4 rounded-lg shadow-sm border space-y-2 self-start">
                        <div className="flex justify-between text-sm"><span className="text-slate-600">Total HT</span><span className="font-semibold">{totalHT.toFixed(2)} €</span></div>
                        <div className="flex justify-between text-sm"><span className="text-slate-600">Total TVA</span><span className="font-semibold">{totalTVA.toFixed(2)} €</span></div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2"><span className="text-slate-800">Total TTC</span><span className="text-slate-800">{totalTTC.toFixed(2)} €</span></div>
                    </div>
                </div>
            </div>
            
            <div className="flex justify-end pt-4">
                <Link to="/commandes-achat" className="bg-white text-slate-700 font-semibold py-2 px-6 rounded-lg border border-slate-300 hover:bg-slate-100 mr-4">Annuler</Link>
                <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600">Enregistrer</button>
            </div>

            {isNewProductModalOpen && (
                <ProductForm
                    product={{ name: productModalInitialName }}
                    onClose={() => setIsNewProductModalOpen(false)}
                    onSaveSuccess={handleProductSaveSuccess}
                />
            )}
        </form>
    );
};

export default CreerCommandeFournisseurPage;