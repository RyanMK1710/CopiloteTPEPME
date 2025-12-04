import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { Quote, QuoteStatus, LineItem } from '../../types';
import { generateLineItemsFromPrompt } from '../../services/geminiService';

interface QuoteFormProps {
  quote: Quote | Omit<Quote, 'id'> | null;
  onClose: () => void;
}

const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.5 21.75l-.398-1.188a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.188-.398a2.25 2.25 0 001.423-1.423L16.5 15.75l.398 1.188a2.25 2.25 0 001.423 1.423l1.188.398-1.188.398a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
);

const DocumentDuplicateIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
);


const QuoteForm: React.FC<QuoteFormProps> = ({ quote, onClose }) => {
  const { clients, addQuote, updateQuote, quotes } = useData();
  const [formData, setFormData] = useState<Omit<Quote, 'id'>>(() => {
    if (quote) return { ...quote } as Omit<Quote, 'id'>;
    const nextQuoteNumber = quotes.length + 1;
    return {
      quoteNumber: `DEV2024-${String(nextQuoteNumber).padStart(3, '0')}`,
      client: clients[0],
      date: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lineItems: [],
      status: QuoteStatus.DRAFT,
      tva: 20,
    };
  });
  
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'client') {
        const selectedClient = clients.find(c => c.id === value);
        if (selectedClient) {
            setFormData({ ...formData, client: selectedClient });
        }
    } else {
        setFormData({ ...formData, [name]: value });
    }
  };
  
  const handleLineItemChange = (index: number, field: keyof Omit<LineItem, 'id'>, value: string | number) => {
    const newLineItems = [...formData.lineItems];
    (newLineItems[index] as any)[field] = value;
    setFormData({ ...formData, lineItems: newLineItems });
  };

  const addLineItem = () => {
    setFormData({
      ...formData,
      lineItems: [...formData.lineItems, { id: `new-${Date.now()}`, description: '', quantity: 1, unitPrice: 0 }],
    });
  };

  const removeLineItem = (index: number) => {
    const newLineItems = formData.lineItems.filter((_, i) => i !== index);
    setFormData({ ...formData, lineItems: newLineItems });
  };

  const duplicateLineItem = (index: number) => {
    const lineToDuplicate = formData.lineItems[index];
    const newLineItems = [...formData.lineItems];
    const duplicatedLine: LineItem = {
        ...lineToDuplicate,
        id: `new-${Date.now()}-${Math.random()}`
    };
    newLineItems.splice(index + 1, 0, duplicatedLine);
    setFormData({ ...formData, lineItems: newLineItems });
  };
  
  const handleGenerateItems = async () => {
      if (!aiPrompt) return;
      setIsGenerating(true);
      try {
          const generatedItems = await generateLineItemsFromPrompt(aiPrompt);
          const newLineItems: LineItem[] = generatedItems.map(item => ({ ...item, id: `gen-${Date.now()}-${Math.random()}` }));
          setFormData(prev => ({ ...prev, lineItems: [...prev.lineItems, ...newLineItems]}));
          setAiPrompt('');
      } catch (error) {
          console.error("Failed to generate items:", error);
          alert("Une erreur est survenue lors de la génération des lignes.");
      } finally {
          setIsGenerating(false);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quote && 'id' in quote && quote.id) {
      updateQuote({ ...formData, id: quote.id });
    } else {
      addQuote({ ...formData, id: `dev-${Date.now()}` });
    }
    onClose();
  };

  const subtotal = formData.lineItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const tvaAmount = subtotal * (formData.tva / 100);
  const total = subtotal + tvaAmount;
  
  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

  return (
    <Modal isOpen={true} onClose={onClose} title={quote && 'id' in quote ? 'Modifier le devis' : 'Créer un devis'}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Client</label>
            <select name="client" value={formData.client.id} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Numéro de devis</label>
            <input type="text" name="quoteNumber" value={formData.quoteNumber} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date d'expiration</label>
            <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
        </div>

        <div className="space-y-2 p-4 border border-brand-200 rounded-lg bg-brand-50">
            <label className="block text-sm font-medium text-brand-700">Assistant IA</label>
            <p className="text-sm text-brand-600">Décrivez le travail à faire, et l'IA génèrera les lignes du devis pour vous.</p>
            <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ex: Peinture salon 30m2 deux couches, pose parquet flottant..."
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
                rows={2}
            />
            <button
                type="button"
                onClick={handleGenerateItems}
                disabled={isGenerating || !aiPrompt}
                className="mt-2 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300"
            >
                <SparklesIcon className="w-5 h-5 mr-2"/>
                {isGenerating ? 'Génération...' : 'Générer les lignes'}
            </button>
        </div>


        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Lignes de prestation</h3>
          {formData.lineItems.map((item, index) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <input type="text" placeholder="Description" value={item.description} onChange={e => handleLineItemChange(index, 'description', e.target.value)} className="col-span-5 p-2 border border-gray-300 rounded-md" />
              <input type="number" placeholder="Qté" value={item.quantity} onChange={e => handleLineItemChange(index, 'quantity', parseFloat(e.target.value))} className="col-span-2 p-2 border border-gray-300 rounded-md" />
              <input type="number" placeholder="Prix U." value={item.unitPrice} onChange={e => handleLineItemChange(index, 'unitPrice', parseFloat(e.target.value))} className="col-span-2 p-2 border border-gray-300 rounded-md" />
              <div className="col-span-1 p-2 text-right">{formatCurrency(item.quantity * item.unitPrice)}</div>
              <div className="col-span-2 flex items-center justify-end space-x-2">
                    <button type="button" onClick={() => duplicateLineItem(index)} className="text-blue-500 hover:text-blue-700" title="Dupliquer la ligne">
                        <DocumentDuplicateIcon className="w-5 h-5"/>
                    </button>
                    <button type="button" onClick={() => removeLineItem(index)} className="text-red-500 hover:text-red-700" title="Supprimer la ligne">
                        <TrashIcon className="w-5 h-5"/>
                    </button>
              </div>
            </div>
          ))}
          <button type="button" onClick={addLineItem} className="mt-2 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-600 rounded-md hover:bg-brand-50">
            Ajouter une ligne
          </button>
        </div>
        
        <div className="flex justify-end">
            <div className="w-1/2 space-y-2 text-right">
                <div className="flex justify-between"><span className="font-medium">Sous-total HT:</span><span>{formatCurrency(subtotal)}</span></div>
                <div className="flex justify-between items-center">
                    <span className="font-medium">TVA:</span>
                    <div className="flex items-center">
                        <input type="number" name="tva" value={formData.tva} onChange={handleInputChange} className="w-20 p-1 mr-1 border border-gray-300 rounded-md text-right" /> %
                        <span className="ml-4">{formatCurrency(tvaAmount)}</span>
                    </div>
                </div>
                <div className="flex justify-between border-t pt-2 mt-2">
                    <span className="text-lg font-bold">Total TTC:</span>
                    <span className="text-lg font-bold">{formatCurrency(total)}</span>
                </div>
            </div>
        </div>

        <div className="flex justify-end pt-4 border-t">
          <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Annuler</button>
          <button type="submit" className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Enregistrer</button>
        </div>
      </form>
    </Modal>
  );
};

export default QuoteForm;
