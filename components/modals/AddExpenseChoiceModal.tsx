import React from 'react';
import Modal from '../ui/Modal';
import { useNavigate } from 'react-router-dom';

// Icons
const DocumentPlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const BuildingStorefrontIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5c0-.934.666-1.742 1.55-2.031A9.755 9.755 0 0118 10.5c.934 0 1.838.169 2.69.469.883.289 1.55.997 1.55 1.931V21M13.5 21H3.75A1.875 1.875 0 012.25 19.125V5.625A1.875 1.875 0 014.125 3.75h15.75A1.875 1.875 0 0121.75 5.625v13.5A1.875 1.875 0 0119.875 21h-6.375M9 21V9.75A2.25 2.25 0 0111.25 7.5h1.5A2.25 2.25 0 0115 9.75V21" /></svg>);

interface AddExpenseChoiceModalProps {
  onClose: () => void;
  onSelectSimple: () => void;
}

const AddExpenseChoiceModal: React.FC<AddExpenseChoiceModalProps> = ({ onClose, onSelectSimple }) => {
    const navigate = useNavigate();

    const handleSelectSupplierOrder = () => {
        onClose();
        navigate('/commandes-achat/choisir-fournisseur');
    };
    
    return (
        <Modal isOpen={true} onClose={onClose} title="Ajouter une dépense">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
                <button
                    onClick={onSelectSimple}
                    className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50 transition-all"
                >
                    <DocumentPlusIcon className="w-12 h-12 text-slate-500 mb-4" />
                    <h3 className="font-semibold text-slate-800">Dépense simple</h3>
                    <p className="text-sm text-slate-500 text-center mt-2">Pour une facture d'achat ponctuelle ou un ticket de caisse.</p>
                </button>

                <button
                    onClick={handleSelectSupplierOrder}
                    className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50 transition-all"
                >
                    <BuildingStorefrontIcon className="w-12 h-12 text-slate-500 mb-4" />
                    <h3 className="font-semibold text-slate-800">Commande fournisseur</h3>
                    <p className="text-sm text-slate-500 text-center mt-2">Pour les achats récurrents ou les commandes planifiées.</p>
                </button>
            </div>
        </Modal>
    );
};

export default AddExpenseChoiceModal;
