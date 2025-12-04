import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompanyInfo, CompanyInfo } from '../../context/CompanyInfoContext';

const Settings: React.FC = () => {
  const { companyInfo, updateCompanyInfo } = useCompanyInfo();
  const [formData, setFormData] = useState<CompanyInfo>(companyInfo);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    updateCompanyInfo(formData);
    // Simulate a save operation for better UX feedback before redirecting
    setTimeout(() => {
      navigate('/'); // Redirect to dashboard after "saving"
    }, 1000); 
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-800">Paramètres</h1>
      
      <div className="mt-8 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b pb-4">Informations de l'entreprise</h2>
            <p className="text-sm text-gray-500">
                Ces informations apparaîtront sur vos devis, factures et dans les e-mails envoyés depuis l'application.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom de l'entreprise</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                  <label htmlFor="siret" className="block text-sm font-medium text-gray-700">N° SIRET</label>
                  <input type="text" id="siret" name="siret" value={formData.siret} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>

             <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Adresse</label>
                <textarea id="address" name="address" value={formData.address} onChange={handleInputChange} rows={3} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email de contact</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
          
            <div className="flex justify-end items-center pt-4 border-t">
              <button 
                type="submit" 
                disabled={isSaving} 
                className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition-colors duration-200 disabled:bg-brand-400 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
              </button>
            </div>
        </form>
      </div>

    </div>
  );
};

export default Settings;