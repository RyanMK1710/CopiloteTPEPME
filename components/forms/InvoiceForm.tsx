import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { Invoice, InvoiceStatus, LineItem, Client, ClientStage } from '../../types';

interface InvoiceFormProps {
  invoice: Invoice | Omit<Invoice, 'id'> | null;
  onClose: () => void;
}

const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);

const InvoiceForm: React.FC<InvoiceFormProps> = ({ invoice, onClose }) => {
  const { clients, addInvoice, updateInvoice, invoices } = useData();
  const [formData, setFormData] = useState<Omit<Invoice, 'id'>>(() => {
    if (invoice) {
        const initialData = { ...invoice };
        // If invoice number is missing (e.g., when creating from a quote), generate one.
        if (!initialData.invoiceNumber) { 
            const nextInvoiceNumber = invoices.length + 1;
            initialData.invoiceNumber = `FAC2024-${String(nextInvoiceNumber).padStart(3, '0')}`;
        }
        return initialData as Omit<Invoice, 'id'>;
    }
    // New invoice from scratch
    const nextInvoiceNumber = invoices.length + 1;
    const today = new Date().toISOString().split('T')[0];
    return {
      invoiceNumber: `FAC2024-${String(nextInvoiceNumber).padStart(3, '0')}`,
      client: clients.length > 0 ? clients[0] : { id: '', name: 'No client', address: '', email: '', phone: '', createdAt: today, lastInteraction: today, stage: ClientStage.NEW, potentialValue: 0 },
      date: today,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lineItems: [],
      status: InvoiceStatus.DRAFT,
      tva: 20,
    };
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCreditNote = formData.invoiceNumber.startsWith('AVOIR-');
    let dataToSave = { ...formData };

    if (isCreditNote) {
        dataToSave.lineItems = dataToSave.lineItems.map(li => ({
            ...li,
            quantity: -Math.abs(li.quantity)
        }));
    }

    if (invoice && 'id' in invoice) {
      updateInvoice({ ...dataToSave, id: invoice.id });
    } else {
      addInvoice({ ...dataToSave, id: `${isCreditNote ? 'avoir' : 'fac'}-${Date.now()}` });
    }
    onClose();
  };

  const subtotal = formData.lineItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const tvaAmount = subtotal * (formData.tva / 100);
  const total = subtotal + tvaAmount;
  
  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  
  const isCreditNote = formData.invoiceNumber.startsWith('AVOIR-');
  const originalInvoiceNumberForTitle = isCreditNote ? formData.invoiceNumber.replace(/^AVOIR-/, '') : '';
  const modalTitle = isCreditNote
      ? `Créer un avoir pour la facture ${originalInvoiceNumberForTitle}`
      : (invoice && 'id' in invoice ? 'Modifier la facture' : 'Créer une facture');


  return (
    <Modal isOpen={true} onClose={onClose} title={modalTitle}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Client</label>
            <select name="client" value={formData.client.id} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Numéro de document</label>
            <input type="text" name="invoiceNumber" value={formData.invoiceNumber} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date d'échéance</label>
            <input type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Lignes de prestation</h3>
          {formData.lineItems.map((item, index) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <input type="text" placeholder="Description" value={item.description} onChange={e => handleLineItemChange(index, 'description', e.target.value)} className="col-span-5 p-2 border border-gray-300 rounded-md" />
              <input type="number" placeholder="Qté" value={item.quantity} onChange={e => handleLineItemChange(index, 'quantity', parseFloat(e.target.value))} className="col-span-2 p-2 border border-gray-300 rounded-md" />
              <input type="number" placeholder="Prix U." value={item.unitPrice} onChange={e => handleLineItemChange(index, 'unitPrice', parseFloat(e.target.value))} className="col-span-2 p-2 border border-gray-300 rounded-md" />
              <div className="col-span-2 p-2 text-right">{formatCurrency(item.quantity * item.unitPrice)}</div>
              <button type="button" onClick={() => removeLineItem(index)} className="col-span-1 text-red-500 hover:text-red-700">
                <TrashIcon className="w-5 h-5"/>
              </button>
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

export default InvoiceForm;