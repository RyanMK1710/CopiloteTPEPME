import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { Supplier, SupplierCategory } from '../../types';

interface SupplierFormProps {
  supplier: Supplier | null;
  onClose: () => void;
}

const SupplierForm: React.FC<SupplierFormProps> = ({ supplier, onClose }) => {
  const { addSupplier, updateSupplier } = useData();
  const [formData, setFormData] = useState<Omit<Supplier, 'id'>>(() => {
    if (supplier) return { ...supplier };
    return {
      name: '',
      contactName: '',
      email: '',
      phone: '',
      address: '',
      category: SupplierCategory.OTHER,
      createdAt: new Date().toISOString().split('T')[0],
    };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (supplier) {
      updateSupplier({ ...formData, id: supplier.id });
    } else {
      addSupplier({ ...formData, id: `sup-${Date.now()}` });
    }
    onClose();
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={supplier ? 'Modifier le fournisseur' : 'Ajouter un fournisseur'}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom du fournisseur *</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label htmlFor="contactName" className="block text-sm font-medium text-gray-700">Nom du contact</label>
            <input type="text" id="contactName" name="contactName" value={formData.contactName || ''} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email *</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Téléphone</label>
            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
          </div>
        </div>

        <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Adresse</label>
            <textarea id="address" name="address" value={formData.address} onChange={handleInputChange} rows={3} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
        </div>

        <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Catégorie</label>
            <select id="category" name="category" value={formData.category} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                {Object.values(SupplierCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
        </div>

        <div className="flex justify-end pt-4 border-t">
          <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Annuler</button>
          <button type="submit" className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Enregistrer</button>
        </div>
      </form>
    </Modal>
  );
};

export default SupplierForm;
