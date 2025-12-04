import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Client, Opportunity, OpportunityStage, ClientStage } from '../../types';
import ClientForm from './ClientForm';

interface OpportunityFormProps {
  onClose: () => void;
  defaultStage?: OpportunityStage;
}

const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const OpportunityIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 4.5l7.5 7.5-7.5 7.5-7.5-7.5L12 4.5z"/>
      <path d="M4.5 12l7.5 7.5 7.5-7.5-7.5-7.5L4.5 12z"/>
    </svg>
);

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);


const OpportunityForm: React.FC<OpportunityFormProps> = ({ onClose, defaultStage }) => {
    const { clients, addOpportunity } = useData();
    const [isClientFormOpen, setIsClientFormOpen] = useState(false);
    
    const [formData, setFormData] = useState({
        clientId: '',
        amount: '',
        probability: '',
        targetSignatureDate: '',
        name: '',
        salesperson: 'Ryan Maak',
        stage: defaultStage || OpportunityStage.TARGETED,
        comment: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleClientSave = (newClient: Client) => {
        setFormData(prev => ({ ...prev, clientId: newClient.id }));
        setIsClientFormOpen(false);
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const client = clients.find(c => c.id === formData.clientId);
        if (!client) {
            alert('Veuillez sélectionner un client valide.');
            return;
        }

        const newOpportunity: Opportunity = {
            id: `opp-${Date.now()}`,
            name: formData.name,
            client: client,
            amount: parseFloat(formData.amount) || 0,
            probability: parseInt(formData.probability, 10) || 0,
            targetSignatureDate: formData.targetSignatureDate,
            salesperson: formData.salesperson,
            stage: formData.stage,
            comment: formData.comment,
            createdAt: new Date().toISOString().split('T')[0],
        };

        addOpportunity(newOpportunity);
        onClose();
    };

    const opportunityStages = Object.values(OpportunityStage);

    const getStageButtonStyle = (stage: OpportunityStage) => {
        const isSelected = formData.stage === stage;
        if (isSelected) {
            return 'bg-blue-500 text-white border-blue-500';
        }
        
        const stageColors: { [key in OpportunityStage]: string } = {
            [OpportunityStage.TARGETED]: 'border-blue-500 text-blue-500',
            [OpportunityStage.CONTACTED]: 'border-orange-500 text-orange-500',
            [OpportunityStage.ESTABLISHED]: 'border-green-500 text-green-500',
            [OpportunityStage.PROPOSAL]: 'border-red-500 text-red-500',
        };
        return `bg-white ${stageColors[stage]}`;
    };

    return (
        <>
            <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
                <div className="bg-white h-full w-full max-w-3xl shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
                    {/* Header */}
                    <div className="flex justify-between items-center p-6 bg-slate-50 border-b">
                        <div className="flex items-center space-x-4">
                            <button onClick={onClose} type="button" className="text-gray-500 hover:text-gray-800">
                               <XMarkIcon className="w-6 h-6" />
                            </button>
                            <div className="bg-blue-100 p-3 rounded-lg">
                               <OpportunityIcon className="w-6 h-6 text-blue-500"/>
                            </div>
                            <h2 className="text-2xl font-semibold text-gray-800">Ajouter <span className="font-bold">une opportunité</span></h2>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8">
                        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-200 space-y-8">
                            {/* Client Info */}
                            <section>
                                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Informations du client</h3>
                                 <div className="relative">
                                    <select name="clientId" value={formData.clientId} onChange={handleInputChange} required className="w-full p-3 border border-gray-300 rounded-md shadow-sm bg-white appearance-none">
                                        <option value="" disabled>Saisir un prospect/client*</option>
                                        {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                    </div>
                                </div>
                                <button type="button" onClick={() => setIsClientFormOpen(true)} className="text-sm text-blue-600 hover:underline mt-2 flex items-center">
                                    <PlusIcon className="w-4 h-4 mr-1" />
                                    Ajouter un nouveau prospect
                                </button>
                            </section>
                            
                            {/* Key Indicators */}
                            <section>
                                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Indicateurs clés de l'opportunité</h3>
                                 <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Montant</label>
                                        <div className="relative mt-1">
                                            <input type="number" name="amount" value={formData.amount} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md pr-8" placeholder="0"/>
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">€</span>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Probabilité</label>
                                        <div className="relative mt-1">
                                            <input type="number" name="probability" value={formData.probability} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md pr-8" placeholder="0"/>
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Date de signature visée</label>
                                        <input type="date" name="targetSignatureDate" value={formData.targetSignatureDate} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md" />
                                    </div>
                                 </div>
                            </section>
                            
                            {/* Internal Info */}
                            <section>
                                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Informations internes</h3>
                                 <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nom de l'opportunité *</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 w-full p-3 border border-gray-300 rounded-md" />
                                    </div>
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700">Commercial responsable</label>
                                        <select name="salesperson" value={formData.salesperson} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md bg-white">
                                            <option>Ryan Maak</option>
                                        </select>
                                    </div>
                                 </div>
                            </section>
                        </div>

                        <div className="mt-8 space-y-6">
                            {/* Stage selection */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-800 mb-4">Choisir une étape du cycle : Cycle commercial</h3>
                                 <div className="flex items-center space-x-2">
                                    {opportunityStages.map((stage, index) => (
                                        <React.Fragment key={stage}>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, stage }))}
                                                className={`px-4 py-2 rounded-md font-semibold text-sm border-2 ${getStageButtonStyle(stage)}`}
                                            >
                                                {stage}
                                            </button>
                                            {index < opportunityStages.length - 1 && <span className="text-gray-300 mx-2 text-xl">&gt;</span>}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </section>
                            
                            {/* Comment */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-800 mb-2">Ajouter un commentaire</h3>
                                 <textarea name="comment" value={formData.comment} onChange={handleInputChange} rows={4} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Style"></textarea>
                            </section>
                        </div>
                    </form>

                     {/* Footer buttons */}
                    <div className="flex justify-end p-6 bg-white border-t mt-auto">
                        <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100 mr-4">Annuler</button>
                        <button type="button" onClick={handleSubmit} className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Valider</button>
                    </div>
                </div>
            </div>
            {isClientFormOpen && (
                <ClientForm
                    client={null}
                    onClose={() => setIsClientFormOpen(false)}
                    onSaveSuccess={handleClientSave}
                    defaultStage={ClientStage.NEW}
                />
            )}
        </>
    );
};
export default OpportunityForm;