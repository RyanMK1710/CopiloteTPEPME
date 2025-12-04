import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useCompanyInfo, AutoFollowUpSettings } from '../../context/CompanyInfoContext';

const ToggleSwitch: React.FC<{ enabled: boolean, onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => {
    return (
        <button
            type="button"
            className={`${enabled ? 'bg-green-500' : 'bg-slate-300'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
            onClick={() => onChange(!enabled)}
            aria-pressed={enabled}
        >
            <span
                className={`${enabled ? 'translate-x-5' : 'translate-x-0'} inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
            />
        </button>
    );
};

interface AutoFollowUpModalProps {
  onClose: () => void;
}

const AutoFollowUpModal: React.FC<AutoFollowUpModalProps> = ({ onClose }) => {
  const { companyInfo, updateAutoFollowUp } = useCompanyInfo();
  const [settings, setSettings] = useState<AutoFollowUpSettings>(companyInfo.autoFollowUp);

  const handleToggleMainSwitch = (enabled: boolean) => {
    setSettings(prev => ({ ...prev, enabled }));
  };
  
  const handleRuleChange = (index: number, field: string, value: any) => {
      const newRules = [...settings.rules];
      (newRules[index] as any)[field] = value;
      setSettings(prev => ({ ...prev, rules: newRules }));
  };

  const handleSave = () => {
    updateAutoFollowUp(settings);
    onClose();
  };

  const placeholders = [
      { key: '{{quoteNumber}}', desc: 'N° du devis' },
      { key: '{{clientName}}', desc: 'Nom du client' },
      { key: '{{companyName}}', desc: 'Nom de votre entreprise' },
      { key: '{{expiryDate}}', desc: "Date d'expiration" },
  ];

  const ruleTitles = ['Première relance', 'Seconde relance', 'Troisième relance'];

  return (
    <Modal isOpen={true} onClose={onClose} title="Configurer la relance automatique des devis">
        <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <label htmlFor="main-toggle" className="font-semibold text-slate-800">Activer les relances automatiques</label>
                <ToggleSwitch enabled={settings.enabled} onChange={handleToggleMainSwitch} />
            </div>

            <div className={`space-y-6 transition-opacity ${settings.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                {settings.rules.map((rule, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-slate-700">
                                {ruleTitles[index] || `Relance N°${index + 1}`}
                            </h4>
                            <ToggleSwitch enabled={rule.enabled} onChange={(value) => handleRuleChange(index, 'enabled', value)} />
                        </div>
                        <div className={`space-y-4 ${rule.enabled ? '' : 'opacity-50 pointer-events-none'}`}>
                            <div>
                                <label className="block text-sm font-medium text-slate-600">Condition d'envoi</label>
                                <div className="flex items-center space-x-2 mt-1">
                                    <input type="number" value={rule.days} onChange={(e) => handleRuleChange(index, 'days', parseInt(e.target.value, 10) || 0)} className="w-16 p-2 border border-slate-300 rounded-md" />
                                    <select value={rule.condition} onChange={(e) => handleRuleChange(index, 'condition', e.target.value)} className="p-2 border border-slate-300 rounded-md">
                                        <option value="before_expiry">jours avant la date d'expiration</option>
                                        <option value="after_expiry_if_sent">jours après expiration (si non-traité)</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-600">Sujet de l'email</label>
                                <input type="text" value={rule.subject} onChange={(e) => handleRuleChange(index, 'subject', e.target.value)} className="mt-1 block w-full p-2 border border-slate-300 rounded-md" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-600">Message</label>
                                <textarea value={rule.message} onChange={(e) => handleRuleChange(index, 'message', e.target.value)} rows={5} className="mt-1 block w-full p-2 border border-slate-300 rounded-md" />
                                <div className="mt-2 text-xs text-slate-500">
                                    Variables disponibles : {placeholders.map(p => <code key={p.key} title={p.desc} className="cursor-help bg-slate-200 p-1 rounded mx-1">{p.key}</code>)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
             <div className="flex justify-end pt-6 mt-4 border-t">
                 <button onClick={onClose} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-slate-300">Annuler</button>
                 <button onClick={handleSave} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Enregistrer</button>
            </div>
        </div>
    </Modal>
  );
};
export default AutoFollowUpModal;
