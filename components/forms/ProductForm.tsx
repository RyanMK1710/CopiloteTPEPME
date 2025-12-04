
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { Product } from '../../types';
import { generateProductDescription } from '../../services/geminiService';

// Icons
const BoxIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 16.5l9-5.25 9 5.25M21 12l-9-5.25L3 12" />
    </svg>
);

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.5 21.75l-.398-1.188a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.188-.398a2.25 2.25 0 001.423-1.423L16.5 15.75l.398 1.188a2.25 2.25 0 001.423 1.423l1.188.398-1.188.398a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
);

const InformationCircleIcon = (props: React.SVGProps<SVGSVGElement> & { title?: string }) => {
    const { title, ...rest } = props;
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...rest}>
            {title && <title>{title}</title>}
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
        </svg>
    );
};

interface ProductFormProps {
  product: Partial<Product> | null;
  onClose: () => void;
  onSaveSuccess?: (savedProduct: Product, initialStock?: number) => void;
  showInitialStockField?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onClose, onSaveSuccess, showInitialStockField }) => {
  const { addProduct, updateProduct } = useData();
  const [isAdvancedMode, setIsAdvancedMode] = useState(true); // Default to true to show price fields
  const [isGenerating, setIsGenerating] = useState(false);
  const [initialStock, setInitialStock] = useState(0);
  
  const [formData, setFormData] = useState<Omit<Product, 'id'>>(() => {
    const defaults = {
      name: '',
      productType: 'Produit (Vente)' as 'Service (Vente)' | 'Produit (Vente)',
      reference: '',
      unitOfMeasure: '',
      description: '',
      unitPriceHT: 0,
      costPriceHT: 0,
      image: '',
    };
    if (product) {
        const { id, ...initialValues } = product;
        return { ...defaults, ...initialValues };
    }
    return defaults;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({ ...formData, [name]: type === 'number' ? parseFloat(value) || 0 : value });
  };

  const handleGenerateDescription = async () => {
      if (!formData.name) {
          alert("Veuillez d'abord entrer un nom de produit.");
          return;
      }
      setIsGenerating(true);
      try {
          const description = await generateProductDescription(formData.name);
          setFormData(prev => ({ ...prev, description }));
      } catch (error) {
          console.error("Failed to generate product description", error);
          alert("Une erreur est survenue lors de la génération de la description.");
      } finally {
          setIsGenerating(false);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product && 'id' in product && product.id) {
      const updatedProduct = { ...formData, id: product.id };
      updateProduct(updatedProduct);
      onSaveSuccess?.(updatedProduct);
    } else {
      const newProduct = { ...formData, id: `prod-${Date.now()}` };
      addProduct(newProduct);
      onSaveSuccess?.(newProduct, showInitialStockField ? initialStock : undefined);
    }
    onClose();
  };
  
  const modalTitle = (product && 'id' in product && product.id) ? 'Modifier Produit/Service' : 'Ajouter Produit/Service';

  return (
    <Modal isOpen={true} onClose={onClose} title={modalTitle}>
        <form onSubmit={handleSubmit}>
            <div className="text-right -mt-4 mb-4">
                <div className="flex items-center justify-end">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 flex justify-center items-start pt-8">
                    <div className="w-40 h-40 rounded-full border-2 border-dashed border-blue-400 flex items-center justify-center bg-blue-50">
                        <BoxIcon className="w-20 h-20 text-blue-500" />
                    </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom du produit *</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                      <label htmlFor="productType" className="block text-sm font-medium text-gray-700 mb-1">Type du produit *</label>
                      <select id="productType" name="productType" value={formData.productType} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                        <option value="Produit (Vente)">Marchandise (Achat et revente)</option>
                        <option value="Service (Vente)">Service (Vente)</option>
                      </select>
                    </div>
                     <div>
                      <label htmlFor="reference" className="block text-sm font-medium text-gray-700 mb-1">Référence (optionnel)</label>
                      <input type="text" id="reference" name="reference" value={formData.reference} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                      <label htmlFor="unitOfMeasure" className="block text-sm font-medium text-gray-700 mb-1">Unité de mesure (optionnel)</label>
                      <input type="text" id="unitOfMeasure" name="unitOfMeasure" value={formData.unitOfMeasure || ''} onChange={handleInputChange} placeholder="kg, jours, m², ..." className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <div className="flex justify-between items-center mb-1">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description du produit (optionnel)</label>
                    <button
                        type="button"
                        onClick={handleGenerateDescription}
                        disabled={isGenerating}
                        className="flex items-center justify-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full shadow-sm text-blue-700 bg-blue-100 hover:bg-blue-200 disabled:bg-blue-50 disabled:text-blue-400 transition-colors"
                    >
                        <SparklesIcon className="w-4 h-4 mr-1.5"/>
                        {isGenerating ? 'Génération...' : 'Générer par IA'}
                    </button>
                </div>
                <textarea id="description" name="description" value={formData.description || ''} onChange={handleInputChange} rows={4} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                <p className="text-xs text-right text-gray-400 mt-1">Style</p>
            </div>

            <div className="text-left mt-4">
                <a href="#" className="text-sm text-blue-600 hover:underline">+ Ajoutez vos champs personnalisés</a>
            </div>

            {showInitialStockField && (
                <div className="mt-6">
                    <label htmlFor="initialStock" className="block text-sm font-medium text-gray-700">Initialiser le stock à</label>
                    <input
                        type="number"
                        id="initialStock"
                        name="initialStock"
                        value={initialStock}
                        onChange={(e) => setInitialStock(parseInt(e.target.value, 10) || 0)}
                        className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
                    />
                </div>
            )}
            
            <div className="mt-8 pt-6 border-t">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Prix</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prix de vente HT (€)</label>
                    <input type="number" step="0.01" name="unitPriceHT" value={formData.unitPriceHT} onChange={handleInputChange} required className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Taux de taxe</label>
                    <select className="block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                        <option>Taux normal (20,00%)</option>
                        <option>Taux intermédiaire (10,00%)</option>
                        <option>Taux réduit (5,50%)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                        Coût de revient HT (optionnel)
                        <InformationCircleIcon className="w-4 h-4 ml-2 text-gray-400" title="Le coût de revient est utilisé pour calculer votre marge."/>
                    </label>
                    <input type="number" step="0.01" name="costPriceHT" value={formData.costPriceHT || ''} onChange={handleInputChange} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                  </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end pt-4 border-t">
              <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100 mr-2">Fermer</button>
              <button type="submit" className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Valider</button>
            </div>
        </form>
    </Modal>
  );
};

export default ProductForm;
