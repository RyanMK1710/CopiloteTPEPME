import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Personnel } from '../../types';
import Modal from '../ui/Modal';

// A reusable form section component
const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">{title}</h2>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

// A reusable form field component
const FormField: React.FC<{ label: string; children: React.ReactNode; required?: boolean; helperText?: string }> = ({ label, children, required, helperText }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div>
            {children}
            {helperText && <p className="mt-1 text-xs text-slate-500">{helperText}</p>}
        </div>
    </div>
);

// Toggle component stylized as a button
const ToggleButton: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => (
     <button type="button" onClick={() => onChange(!enabled)} className={`px-4 py-1.5 rounded-md text-sm font-semibold w-20 ${enabled ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-800'}`}>
        {enabled ? 'Oui' : 'Non'}
    </button>
);

interface PersonnelFormProps {
    personnel: Personnel | null;
    onClose: () => void;
}

const PersonnelForm: React.FC<PersonnelFormProps> = ({ personnel, onClose }) => {
    const { addPersonnel, updatePersonnel, personnel: existingPersonnel } = useData();
    
    // This state now holds the full Personnel object structure for simplicity,
    // though id and remainingLeave are handled separately on submit.
    const [formData, setFormData] = useState<Omit<Personnel, 'id' | 'remainingLeave'>>(() => {
        if (personnel) {
            const { id, remainingLeave, ...data } = personnel;
            return data;
        }
        return {
            firstName: '', lastName: '', gender: 'Homme',
            address: '', postalCode: '', city: '',
            email: '', phone: '', socialSecurityNumber: '',
            birthDate: null, nationality: '',
            startDate: new Date().toISOString().split('T')[0],
            endDate: null, iban: '', comments: '',
            position: '', jobTitle: '', level: '',
            coefficient: undefined, managerId: '',
            monthlyHours: undefined, dailyHoursToTrack: undefined,
            averageHourlyCost: undefined, grossMonthlySalary: undefined,
            contractType: 'CDI', isExecutive: false,
            isPartner: false, isPartTime: false,
        };
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isNumber = type === 'number';
        setFormData(prev => ({ ...prev, [name]: isNumber ? (value ? parseFloat(value) : undefined) : (value || null) }));
    };

    const handleToggleChange = (name: keyof Omit<Personnel, 'id' | 'remainingLeave'>, value: boolean) => {
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (personnel) { // We are editing
            updatePersonnel({ ...formData, id: personnel.id, remainingLeave: personnel.remainingLeave });
        } else { // We are creating
             const newPersonnel: Personnel = {
                ...formData,
                id: `pers-${Date.now()}`,
                remainingLeave: 0,
            };
            addPersonnel(newPersonnel);
        }
        onClose();
    };

    return (
        <Modal isOpen={true} onClose={onClose} title={personnel ? 'Modifier la fiche du salarié' : 'Créer un salarié'}>
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Administratif Column */}
                    <FormSection title="Administratif">
                        <FormField label="Genre">
                            <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                                <option>Homme</option>
                                <option>Femme</option>
                                <option>Autre</option>
                            </select>
                        </FormField>
                        <FormField label="Prénom" required>
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Nom" required>
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Adresse">
                            <div className="space-y-2">
                                 <input type="text" name="address" placeholder="Adresse" value={formData.address || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                                 <div className="flex space-x-2">
                                    <input type="text" name="postalCode" placeholder="Code postal" value={formData.postalCode || ''} onChange={handleInputChange} className="w-1/2 p-2 border border-slate-300 rounded-md" />
                                    <input type="text" name="city" placeholder="Ville" value={formData.city || ''} onChange={handleInputChange} className="w-1/2 p-2 border border-slate-300 rounded-md" />
                                 </div>
                            </div>
                        </FormField>
                         <FormField label="Email" helperText="Axonaut enverra les bulletins à cette adresse">
                            <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Téléphone">
                            <input type="tel" name="phone" value={formData.phone || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="N° sécurité sociale">
                            <input type="text" name="socialSecurityNumber" value={formData.socialSecurityNumber || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Date de naissance">
                            <input type="date" name="birthDate" value={formData.birthDate || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Nationalité">
                            <input type="text" name="nationality" value={formData.nationality || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Date d'entrée" required helperText="Pour les bulletins de salaire et les congés">
                            <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} required className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="IBAN" helperText="Pour faire les virements salaires et notes de frais depuis Axonaut">
                            <input type="text" name="iban" value={formData.iban || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Date de sortie" helperText="Pour les bulletins de salaire">
                            <input type="date" name="endDate" value={formData.endDate || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Commentaires">
                            <textarea name="comments" value={formData.comments || ''} onChange={handleInputChange} rows={4} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                    </FormSection>

                    {/* Poste Column */}
                    <FormSection title="Poste">
                        <FormField label="Poste">
                            <input type="text" name="position" value={formData.position} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Position">
                            <input type="text" name="jobTitle" value={formData.jobTitle || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Niveau">
                            <input type="text" name="level" value={formData.level || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Coefficient">
                            <input type="number" name="coefficient" value={formData.coefficient || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                        <FormField label="Manager du salarié" helperText="Le manager recevra les demandes de congés du personnel et devra les accepter ou les refuser">
                            <select name="managerId" value={formData.managerId || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                                 <option value="">-- Aucun --</option>
                                 {existingPersonnel.filter(p => p.id !== personnel?.id).map(p => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
                            </select>
                        </FormField>
                         <FormField label="Nombre d'heures/mois" helperText="Pour les bulletins de salaire">
                            <input type="number" name="monthlyHours" value={formData.monthlyHours || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Nombre d'heures à tracker/jour" helperText="Pour les feuilles de temps">
                            <input type="number" name="dailyHoursToTrack" value={formData.dailyHoursToTrack || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Coût moyen horaire" helperText="Pour la marge sur les projets">
                            <input type="number" name="averageHourlyCost" step="0.01" value={formData.averageHourlyCost || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Montant brut mensuel" helperText="Pour les bulletins de salaire">
                            <input type="number" name="grossMonthlySalary" step="0.01" value={formData.grossMonthlySalary || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md" />
                        </FormField>
                         <FormField label="Type du contrat">
                             <select name="contractType" value={formData.contractType} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                                <option>CDI</option>
                                <option>CDD</option>
                                <option>Stage</option>
                                <option>Alternance</option>
                                <option>Autre</option>
                            </select>
                        </FormField>
                        <FormField label="Salarié Cadre" helperText="Pour les bulletins de salaire">
                            <ToggleButton enabled={formData.isExecutive} onChange={(val) => handleToggleChange('isExecutive', val)} />
                        </FormField>
                         <FormField label="Associé" helperText="Pour le compte courant d'associé">
                            <ToggleButton enabled={formData.isPartner} onChange={(val) => handleToggleChange('isPartner', val)} />
                        </FormField>
                         <FormField label="Temps partiel">
                             <ToggleButton enabled={formData.isPartTime} onChange={(val) => handleToggleChange('isPartTime', val)} />
                        </FormField>
                    </FormSection>
                </div>
                <div className="flex justify-end pt-6 mt-4 border-t">
                    <button type="button" onClick={onClose} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-slate-300">Annuler</button>
                    <button type="submit" className="bg-lime-500 hover:bg-lime-600 text-white font-bold py-2 px-6 rounded-lg">Valider</button>
                </div>
            </form>
        </Modal>
    );
};

export default PersonnelForm;