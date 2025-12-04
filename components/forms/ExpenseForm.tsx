import React, { useState, useEffect, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { Expense, ExpenseCategory, ExpenseStatus } from '../../types';

// Icons
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CalculatorIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19,3H5C3.9,3,3,3.9,3,5v14c0,1.1,0.9,2,2,2h14c1.1,0,2-0.9,2-2V5C21,3.9,20.1,3,19,3z M7,7h10v2H7V7z M12.5,18h-2v-2h2V18z M12.5,15h-2v-2h2V15z M9.5,18h-2v-2h2V18z M9.5,15h-2v-2h2V15z M15.5,18h-2v-2h2V18z M15.5,15h-2v-2h2V15z M18.5,18h-2v-2h2V18z M18.5,15h-2v-2h2V15z"/>
    </svg>
);

const PhotoIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>);
const CogIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);
const ChevronUpDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
    </svg>
);


interface ExpenseFormProps {
  expense: Expense | Omit<Expense, 'id'> | null;
  onClose: () => void;
  defaultCategory?: ExpenseCategory;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense, onClose, defaultCategory }) => {
    const { suppliers, addExpense, updateExpense } = useData();
    const [isAdvancedMode, setIsAdvancedMode] = useState(false);
    
    const [formData, setFormData] = useState<Omit<Expense, 'id'>>(() => {
        if (expense) return { ...expense };
        return {
            description: '',
            date: new Date().toISOString().split('T')[0],
            amountHT: 0,
            tva: 20, 
            amountTTC: 0,
            type: defaultCategory || ExpenseCategory.OTHER,
            status: ExpenseStatus.TO_PAY,
            paidAmount: 0,
            supplierId: '',
            comments: '',
            projectName: '',
            dueDate: '',
        };
    });
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const categoryDropdownRef = useRef<HTMLDivElement>(null);

    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [categoryFilter, setCategoryFilter] = useState('');

    useEffect(() => {
        const amountTTC = formData.amountTTC || 0;
        const tvaRate = (formData.tva || 0) / 100;
        const amountHT = amountTTC / (1 + tvaRate);
        setFormData(prev => ({ ...prev, amountHT: Number(amountHT.toFixed(2)) }));
    }, [formData.amountTTC, formData.tva]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
                setIsCategoryOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [categoryDropdownRef]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isNumber = e.target.type === 'number';
        setFormData(prev => ({ ...prev, [name]: isNumber ? parseFloat(value) || 0 : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const finalData = {
            ...formData,
            status: ExpenseStatus.PAID,
            paidAmount: formData.amountTTC,
        };

        if (expense && 'id' in expense) {
            updateExpense({ ...finalData, id: expense.id });
        } else {
            addExpense({ ...finalData, id: `exp-${Date.now()}` });
        }
        onClose();
    };
    
    const filteredCategories = Object.values(ExpenseCategory).filter(cat =>
        cat.toLowerCase().includes(categoryFilter.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-center p-4 border-b">
                        <div className="flex items-center space-x-2">
                           <button onClick={onClose} type="button" className="text-gray-400 hover:text-gray-600">
                               <XMarkIcon className="w-6 h-6" />
                           </button>
                           <CalculatorIcon className="w-6 h-6 text-gray-700" />
                           <h2 className="text-xl font-semibold text-gray-800">Ajouter une dépense</h2>
                        </div>
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="advanced-mode"
                                checked={isAdvancedMode}
                                onChange={(e) => setIsAdvancedMode(e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                            />
                            <label htmlFor="advanced-mode" className="ml-2 text-sm font-medium text-gray-700">mode avancé</label>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-8 flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto">
                        {/* Left: Justificatif */}
                        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-300 rounded-lg bg-blue-50/30 text-center">
                            <h3 className="font-semibold text-blue-600 text-lg">Ajouter un justificatif</h3>
                            <p className="text-sm text-gray-500 mb-4">(.jpg, .png, .pdf)</p>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept=".jpg,.jpeg,.png,.pdf"
                            />
                            <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-blue-500 text-white font-semibold py-2 px-6 rounded-md shadow-sm hover:bg-blue-600 transition-colors flex items-center">
                                <PhotoIcon className="w-5 h-5 mr-2" />
                                Ajouter
                            </button>
                        </div>

                        {/* Right: Form fields */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Description *</label>
                                <input 
                                    type="text" 
                                    name="description" 
                                    value={formData.description} 
                                    onChange={handleInputChange} 
                                    required 
                                    className="mt-1 block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm" 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Date de la dépense *</label>
                                <div className="relative mt-1">
                                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm" />
                                     <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                        <CalendarDaysIcon className="h-5 w-5 text-gray-400" />
                                    </span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Type de dépense</label>
                                 <div className="flex items-center mt-1">
                                    <div ref={categoryDropdownRef} className="relative w-full">
                                        <button type="button" onClick={() => setIsCategoryOpen(prev => !prev)} className="relative block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-left text-sm">
                                            {formData.type}
                                            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                                <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
                                            </span>
                                        </button>
                                        {isCategoryOpen && (
                                            <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-md shadow-lg">
                                                <div className="p-1 border-b">
                                                    <input
                                                        type="text"
                                                        placeholder=""
                                                        autoFocus
                                                        value={categoryFilter}
                                                        onChange={(e) => setCategoryFilter(e.target.value)}
                                                        className="w-full px-2 py-1 border border-black rounded-sm text-sm"
                                                    />
                                                </div>
                                                <ul className="max-h-56 overflow-y-auto">
                                                    {filteredCategories.map(cat => (
                                                        <li
                                                            key={cat}
                                                            onClick={() => {
                                                                handleInputChange({ target: { name: 'type', value: cat } } as any);
                                                                setIsCategoryOpen(false);
                                                                setCategoryFilter('');
                                                            }}
                                                            className={`px-3 py-2 text-sm cursor-pointer hover:bg-blue-100 ${formData.type === cat ? 'bg-slate-200' : ''}`}
                                                        >
                                                            {cat}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                    <button type="button" className="ml-2 text-blue-500 hover:text-blue-700"><CogIcon className="w-5 h-5"/></button>
                                </div>
                            </div>
                             {isAdvancedMode && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400">Fournisseur</label>
                                        <select name="supplierId" value={formData.supplierId} onChange={handleInputChange} className="mt-1 block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm">
                                            <option value="">-</option>
                                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                        </select>
                                    </div>
                                     <div>
                                        <label className="block text-sm font-medium text-gray-400">Projet</label>
                                        <input 
                                            type="text" 
                                            name="projectName" 
                                            value={formData.projectName || ''} 
                                            onChange={handleInputChange} 
                                            className="mt-1 block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400">Date d'échéance</label>
                                        <input 
                                            type="date" 
                                            name="dueDate" 
                                            value={formData.dueDate || ''} 
                                            onChange={handleInputChange} 
                                            className="mt-1 block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400">Montant payé</label>
                                        <div className="relative">
                                            <input 
                                                type="number" 
                                                name="paidAmount" 
                                                value={formData.paidAmount || ''} 
                                                onChange={handleInputChange} 
                                                step="0.01"
                                                className="w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm text-right pr-6" 
                                            />
                                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">€</span>
                                        </div>
                                    </div>
                                </>
                            )}

                            <div className="space-y-2 pt-4">
                                <div className="bg-blue-100/50 p-4 rounded-lg flex justify-between items-center border-t-2 border-dashed border-white">
                                    <label className="font-semibold text-gray-700">Montant TTC</label>
                                    <div className="relative">
                                        <input type="number" name="amountTTC" value={formData.amountTTC || ''} onChange={handleInputChange} step="0.01" required className="w-32 p-2 border border-gray-300 rounded-md shadow-sm text-right pr-6 bg-white" />
                                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">€</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="pt-4 space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        name="comments"
                                        value={formData.comments || ''}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full p-2 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 bg-transparent text-sm"
                                        placeholder="Commentaires (optionnel)"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end p-6 border-t">
                        <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100 mr-2">Fermer</button>
                        <button type="submit" className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Valider</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ExpenseForm;