
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { Client, ClientStage } from '../../types';

interface ClientFormProps {
  client: Client | null;
  onClose: () => void;
  defaultStage?: ClientStage;
  onSaveSuccess?: (client: Client) => void;
}

// --- ICONS ---
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);
const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const ClientForm: React.FC<ClientFormProps> = ({ client, onClose, defaultStage, onSaveSuccess }) => {
  const { addClient, updateClient } = useData();
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);
  
  const [formData, setFormData] = useState(() => {
    const defaults = {
        firstName: '', lastName: '', email: '', phone: '',
        contactType: 'individual' as 'individual' | 'company',
        address: '', postalCode: '', city: '', country: 'France',
        isProspect: true, isClient: false,
        notes: '',
    };
    if (client) {
        const nameParts = client.name.split(' ');
        return {
            ...defaults,
            firstName: nameParts[0] || '',
            lastName: nameParts.slice(1).join(' '),
            email: client.email,
            phone: client.phone,
            address: client.address,
            isProspect: client.stage !== ClientStage.WON,
            isClient: client.stage === ClientStage.WON,
            notes: client.notes || '',
        };
    }
    return {
        ...defaults,
        isProspect: defaultStage ? defaultStage !== ClientStage.WON : true,
        isClient: defaultStage ? defaultStage === ClientStage.WON : false,
    };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, checked } = e.target;
      setFormData({ ...formData, [name]: checked });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    const combinedName = `${formData.firstName} ${formData.lastName}`.trim();

    // A simple heuristic to avoid duplicating address parts
    let combinedAddress = formData.address;
    if (formData.postalCode || formData.city) {
        combinedAddress += `\n${formData.postalCode} ${formData.city}`.trim();
    }
    if (formData.country && formData.country !== 'France') { // Assuming France is default and doesn't need to be stated
         combinedAddress += `\n${formData.country}`;
    }

    let stage = formData.isClient ? ClientStage.WON : (formData.isProspect ? ClientStage.NEW : ClientStage.NEW);

    const clientData = {
        name: combinedName,
        email: formData.email,
        phone: formData.phone,
        address: combinedAddress.trim(),
        notes: formData.notes,
        stage: stage,
    };
    
    if (client) {
      const updatedClient = { ...client, ...clientData, lastInteraction: today };
      updateClient(updatedClient);
      onSaveSuccess?.(updatedClient);
    } else {
      const newClient: Client = { 
          ...clientData, 
          id: `cli-${Date.now()}`,
          createdAt: today,
          lastInteraction: today,
          potentialValue: 0,
      };
      addClient(newClient);
      onSaveSuccess?.(newClient);
    }

    onClose();
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Custom Header */}
        <div className="flex justify-between items-center -mt-4 mb-4">
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="w-8 h-8" />
            </button>
            <h2 className="text-2xl font-semibold text-gray-800">Ajouter <span className="font-bold">Contact</span></h2>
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

        {/* Top Section */}
        <div className="flex items-center gap-8">
            <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full border-2 border-dashed border-blue-300 flex items-center justify-center bg-blue-50">
                    <UserIcon className="w-24 h-24 text-blue-400" />
                </div>
            </div>
            <div className="flex-grow space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="firstName" placeholder="Prénom" value={formData.firstName} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    <input type="text" name="lastName" placeholder="Nom" value={formData.lastName} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    <input type="tel" name="phone" placeholder="Téléphone" value={formData.phone} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                 </div>
                 <button type="button" className="text-sm text-blue-600 hover:underline flex items-center">
                    <PlusIcon className="w-4 h-4 mr-1" />
                    Ajoutez vos champs personnalisés
                 </button>
            </div>
        </div>

        <hr />

        {/* Address Section */}
        <div className="flex items-start gap-8">
             <div className="flex-shrink-0 w-32 flex justify-center pt-8">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                    <MapPinIcon className="w-16 h-16 text-gray-400" />
                </div>
            </div>
             <div className="flex-grow space-y-4">
                <div className="flex space-x-2">
                    <button type="button" onClick={() => setFormData(f => ({...f, contactType: 'company'}))} className={`px-4 py-2 rounded-md font-semibold text-sm w-full ${formData.contactType === 'company' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-300'}`}>Entreprise</button>
                    <button type="button" onClick={() => setFormData(f => ({...f, contactType: 'individual'}))} className={`px-4 py-2 rounded-md font-semibold text-sm w-full ${formData.contactType === 'individual' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-300'}`}>Particulier</button>
                </div>
                <textarea name="address" placeholder="Adresse" value={formData.address} onChange={handleInputChange} rows={2} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="postalCode" placeholder="Code postal" value={formData.postalCode} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    <input type="text" name="city" placeholder="Ville" value={formData.city} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
                 <select name="country" value={formData.country} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                    <option>France</option>
                    <option>Belgique</option>
                    <option>Suisse</option>
                    <option>Luxembourg</option>
                </select>
            </div>
        </div>

        {/* Category Section */}
        <div className="space-y-4">
            <button type="button" className="text-sm text-blue-600 hover:underline flex items-center">
                <PlusIcon className="w-4 h-4 mr-1" />
                Ajoutez vos champs personnalisés
            </button>
            <div className="flex items-center space-x-6">
                <label className="flex items-center"><input type="checkbox" name="isProspect" checked={formData.isProspect} onChange={handleCheckboxChange} className="h-5 w-5 rounded border-gray-300 text-brand-600 focus:ring-brand-500" /> <span className="ml-2">Prospect</span></label>
                <label className="flex items-center"><input type="checkbox" name="isClient" checked={formData.isClient} onChange={handleCheckboxChange} className="h-5 w-5 rounded border-gray-300 text-brand-600 focus:ring-brand-500" /> <span className="ml-2">Client</span></label>
            </div>
            <button type="button" className="text-sm text-blue-600 hover:underline flex items-center">
                <PlusIcon className="w-4 h-4 mr-1" />
                Ajoutez vos catégories de contacts
            </button>
        </div>

        <div className="space-y-2">
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes</label>
            <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                className="block w-full p-2 border border-gray-300 rounded-md shadow-sm"
                placeholder="Ajoutez des notes sur ce contact..."
            />
        </div>

        <div className="flex justify-end pt-6 border-t">
          <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100 mr-2">Annuler</button>
          <button type="submit" className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Valider</button>
        </div>
      </form>
    </Modal>
  );
};

export default ClientForm;
