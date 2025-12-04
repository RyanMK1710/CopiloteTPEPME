import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCompanyInfo, ThemeSettings } from '../../context/CompanyInfoContext';
import Modal from '../ui/Modal';
import AutoFollowUpModal from '../modals/AutoFollowUpModal';

// Icons
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const FolderIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>);
const EnvelopeIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>);
const ArrowsRightLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h18m-7.5-12L21 9m0 0L16.5 4.5M21 9H3" /></svg>);
const Cog6ToothIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.95.548.056 1.04.515 1.04 1.083 0 .524-.37.97-1.02.99-1.29.04-2.32.96-2.58 2.15-.17.85-.24 1.72-.24 2.62 0 .82.06 1.6.17 2.36.25 1.25.79 2.33 1.6 3.14.8 1 1.8 1.8 2.8 2.45 1.2.6 2.5.95 3.8.95 1.4 0 2.7-.4 3.8-1.1.9-.6 1.8-1.4 2.5-2.4.8-1 1.3-2.1 1.6-3.3.1-.7.2-1.5.2-2.3 0-.9-.08-1.77-.25-2.65-.25-1.2-.78-2.17-1.58-3.15-.8-1-1.8-1.8-2.8-2.45-1.2-.6-2.5-.9-3.8-.95a4.5 4.5 0 00-1.42.23l-.33-1.12c-.2-.67-.83-1.12-1.5-1.12zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" /></svg>);
const WrenchScrewdriverIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.528-1.036.92-2.166 1.056-3.372a4.5 4.5 0 00-4.5-4.5c-1.206.136-2.336.528-3.372 1.056l-3.03 2.496m5.877 5.877L5.88 18.057a2.18 2.18 0 01-2.18 2.18h-.38a2.18 2.18 0 01-2.18-2.18v-.38c0-.98.632-1.813 1.5-2.062a7.48 7.48 0 015.356-2.253z" /></svg>);
const PaintBrushIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17 17.25 21" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.43 2.43a4.5 4.5 0 0 0 8.642-1.141 3.375 3.375 0 0 0-1.432-3.418z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 7.5l-1.875 2.25L13.5 7.5v4.5l3-3 3 3V7.5l-1.875 2.25L16.5 7.5zM19.5 7.5h.008v.008H19.5V7.5z" /></svg>);
const TextesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8.5 16V8h1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.5 8v5c0 1.6569 1.3431 3 3 3h.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
const StructureIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 8h14M5 12h14M5 16h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const PencilSquareIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>);
const CreditCardIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.5 3.75h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>);
const CurrencyEuroIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const DocumentArrowUpIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);
const PhotoIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>);
const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>);
const CheckboxIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>);


const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => {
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

const LegalMentionsModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { companyInfo, visibility, updateInfoField, updateVisibilityField } = useCompanyInfo();

    const contactInfoFields = [
        { key: 'address', label: 'Adresse complète', type: 'textarea' },
        { key: 'email', label: 'Email de contact', type: 'email' },
        { key: 'phone', label: 'Téléphone', type: 'tel' },
    ] as const;

    const legalInfoFields = [
        { key: 'name', label: 'Nom de votre entreprise' },
        { key: 'legalForm', label: 'Forme juridique' },
        { key: 'shareCapital', label: 'Capital social' },
        { key: 'siret', label: 'Siret' },
        { key: 'apeCode', label: 'Code APE' },
        { key: 'vatNumber', label: 'TVA intracommunautaire' },
        { key: 'rcsCity', label: 'Ville RCS' },
        { key: 'rcsNumber', label: 'N° RCS' },
    ] as const;

    return (
         <Modal isOpen={true} onClose={onClose} title="Gestion des informations de votre entreprise">
            <div className="space-y-6">
                 <div>
                    <h4 className="text-md font-semibold text-slate-800 mb-2 border-b pb-2">Coordonnées principales</h4>
                    <div className="space-y-4 pt-2">
                        {contactInfoFields.map(field => (
                            <div key={field.key}>
                                <label htmlFor={field.key} className="block text-sm font-medium text-slate-700">{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        id={field.key}
                                        rows={3}
                                        value={companyInfo[field.key]}
                                        onChange={(e) => updateInfoField(field.key as 'address' | 'email' | 'phone', e.target.value)}
                                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                                    />
                                ) : (
                                    <input
                                        id={field.key}
                                        type={field.type}
                                        value={companyInfo[field.key]}
                                        onChange={(e) => updateInfoField(field.key as 'address' | 'email' | 'phone', e.target.value)}
                                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="text-md font-semibold text-slate-800 mb-2 border-b pb-2">Mentions légales (visibilité sur les documents)</h4>
                    <div className="space-y-4 pt-2">
                        {legalInfoFields.map(field => (
                            <div key={field.key} className="flex items-center justify-between space-x-4 p-2 rounded-md hover:bg-slate-50">
                                <div className="flex-grow">
                                    <label htmlFor={field.key} className="block text-sm font-medium text-slate-700">{field.label}</label>
                                    <input
                                        id={field.key}
                                        type="text"
                                        value={companyInfo[field.key]}
                                        onChange={(e) => updateInfoField(field.key, e.target.value)}
                                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                                    />
                                </div>
                                <ToggleSwitch
                                    enabled={!!visibility[field.key]}
                                    onChange={(value) => updateVisibilityField(field.key, value)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex justify-end pt-6 mt-4 border-t">
                 <button onClick={onClose} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Valider</button>
            </div>
        </Modal>
    );
};

const NumberingModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { companyInfo, updateDocumentNumbering } = useCompanyInfo();

    return (
        <Modal isOpen={true} onClose={onClose} title="Gérer la numérotation">
            <div className="space-y-6 p-2">
                <div>
                    <label htmlFor="invoicePrefix" className="block text-sm font-medium text-slate-700">Préfixe Factures</label>
                    <input
                        id="invoicePrefix"
                        type="text"
                        value={companyInfo.documentNumbering.invoicePrefix}
                        onChange={(e) => updateDocumentNumbering('invoicePrefix', e.target.value.toUpperCase())}
                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                        placeholder="Ex: FAC"
                    />
                    <p className="mt-1 text-xs text-slate-500">Exemple : {companyInfo.documentNumbering.invoicePrefix}2024-0001</p>
                </div>
                <div>
                    <label htmlFor="quotePrefix" className="block text-sm font-medium text-slate-700">Préfixe Devis</label>
                    <input
                        id="quotePrefix"
                        type="text"
                        value={companyInfo.documentNumbering.quotePrefix}
                        onChange={(e) => updateDocumentNumbering('quotePrefix', e.target.value.toUpperCase())}
                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
                        placeholder="Ex: DEV"
                    />
                    <p className="mt-1 text-xs text-slate-500">Exemple : {companyInfo.documentNumbering.quotePrefix}2024-0001</p>
                </div>
            </div>
            <div className="flex justify-end pt-6 mt-4 border-t">
                <button onClick={onClose} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Valider</button>
            </div>
        </Modal>
    );
};

const ThemeCustomizationPanel: React.FC<{
    activeTool: 'couleur' | 'textes' | 'structure';
    onClose: () => void;
    anchorRef: React.RefObject<HTMLDivElement>;
}> = ({ activeTool, onClose, anchorRef }) => {
    const { companyInfo, updateThemeSetting } = useCompanyInfo();
    const panelRef = useRef<HTMLDivElement>(null);

    const FONT_OPTIONS = [
        { name: "Moderne", value: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" },
        { name: "Classique", value: "'Georgia', serif" },
        { name: "Simple", value: "'Courier New', monospace" },
    ];
    const COLOR_OPTIONS = ['#3b82f6', '#ef4444', '#22c55e', '#f97316', '#8b5cf6', '#475569'];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (panelRef.current && !panelRef.current.contains(event.target as Node) && anchorRef.current && !anchorRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose, anchorRef]);

    const panelStyle: React.CSSProperties = {};
    if (anchorRef.current) {
        const rect = anchorRef.current.getBoundingClientRect();
        panelStyle.position = 'absolute';
        panelStyle.top = `${rect.bottom + window.scrollY + 10}px`;
        panelStyle.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
        panelStyle.transform = 'translateX(-50%)';
    }

    const renderOption = (
        category: keyof ThemeSettings,
        value: ThemeSettings[typeof category],
        preview: React.ReactNode
    ) => (
        <button
            onClick={() => updateThemeSetting(category, value)}
            className={`w-24 h-24 p-2 border-2 rounded-md transition-all ${companyInfo.theme[category] === value ? 'border-brand-500 shadow-md scale-105' : 'border-slate-200 hover:border-slate-400'}`}
        >
            {preview}
        </button>
    );

    return (
        <div ref={panelRef} style={panelStyle} className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-lg border border-slate-200 z-50">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 capitalize">{activeTool}</h3>
                <button onClick={onClose} className="text-slate-500 hover:text-slate-800"><XMarkIcon className="w-6 h-6" /></button>
            </div>
            <div className="space-y-6">
                {activeTool === 'couleur' && (
                    <div>
                        <h4 className="font-semibold text-sm mb-2 text-slate-600">Couleur d'accentuation</h4>
                        <div className="grid grid-cols-6 gap-2">
                            {COLOR_OPTIONS.map(color => (
                                <button
                                    key={color}
                                    onClick={() => updateThemeSetting('accentColor', color)}
                                    className={`w-10 h-10 rounded-md border-2 flex items-center justify-center transition-all ${companyInfo.theme.accentColor === color ? 'border-blue-500' : 'border-transparent'}`}
                                    style={{ backgroundColor: color }}
                                >
                                    {companyInfo.theme.accentColor === color && <CheckIcon className="w-5 h-5 text-white" />}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {activeTool === 'textes' && (
                    <div>
                        <h4 className="font-semibold text-sm mb-2 text-slate-600">Police de caractères</h4>
                        <div className="flex space-x-2">
                            {FONT_OPTIONS.map(font => (
                                <button
                                    key={font.name}
                                    onClick={() => updateThemeSetting('fontFamily', font.value)}
                                    className={`px-4 py-2 rounded-md text-sm font-semibold border ${companyInfo.theme.fontFamily === font.value ? 'bg-brand-500 text-white border-brand-500' : 'bg-white text-slate-700 border-slate-300'}`}
                                    style={{ fontFamily: font.value }}
                                >
                                    {font.name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {activeTool === 'structure' && (
                    <>
                        <div>
                            <h4 className="font-semibold text-sm mb-2 text-slate-600">Style des tableaux</h4>
                            <div className="grid grid-cols-4 gap-2">
                                {renderOption('tableStyle', 'header', <div className="w-full h-full bg-white p-1 space-y-1 border-2 border-slate-200 rounded"><div className="h-4 bg-slate-700 rounded-t-sm"></div><div className="flex-1"></div></div>)}
                                {renderOption('tableStyle', 'full', <div className="w-full h-full bg-white p-1 space-y-0.5 border-2 border-slate-400 rounded flex flex-col"><div className="h-4 bg-slate-200 border-b-2 border-slate-400"></div><div className="h-4 border-b-2 border-slate-400"></div><div className="h-4"></div></div>)}
                                {renderOption('tableStyle', 'modern', <div className="w-full h-full bg-white p-1 space-y-0.5 border-2 border-slate-300 rounded flex flex-col"><div className="h-4 bg-slate-800"></div><div className="h-3 border-b border-slate-200"></div><div className="h-3 border-b border-slate-200"></div></div>)}
                                {renderOption('tableStyle', 'minimal', <div className="w-full h-full bg-white p-1 space-y-0.5 flex flex-col"><div className="h-4 border-b-2 border-slate-700"></div><div className="h-3 border-b border-slate-200"></div><div className="h-3 border-b border-slate-200"></div></div>)}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm mb-2 text-slate-600">Angles</h4>
                            <div className="grid grid-cols-4 gap-2">
                                {renderOption('cornerRadius', 'rounded', <div className="w-full h-full border-4 border-slate-800 rounded-md"></div>)}
                                {renderOption('cornerRadius', 'sharp', <div className="w-full h-full bg-slate-800"></div>)}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm mb-2 text-slate-600">Lignes</h4>
                            <div className="grid grid-cols-4 gap-2">
                                {renderOption('lineStyle', 'solid', <div className="w-full h-full flex items-center"><div className="w-full h-0.5 bg-black"></div></div>)}
                                {renderOption('lineStyle', 'dotted', <div className="w-full h-full flex items-center"><div className="w-full border-t-2 border-dotted border-black"></div></div>)}
                                {renderOption('lineStyle', 'dashed', <div className="w-full h-full flex items-center"><div className="w-full border-t-2 border-dashed border-black"></div></div>)}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm mb-2 text-slate-600">Images des produits</h4>
                            <div className="grid grid-cols-4 gap-2">
                                {renderOption('showProductImages', true, <div className="w-full h-full flex items-center p-1 bg-slate-100"><div className="w-8 h-8 bg-blue-300 rounded-sm mr-2"></div><div className="flex-1 h-8 bg-slate-300"></div></div>)}
                                {renderOption('showProductImages', false, <div className="w-full h-full flex items-center p-1 bg-slate-100"><div className="w-full h-8 bg-slate-300"></div></div>)}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const PlaceholderContent: React.FC<{ title: string }> = ({ title }) => (
    <div className="flex items-center justify-center h-full text-slate-500 text-lg">
        <p>Le contenu pour "{title}" est en cours de développement.</p>
    </div>
);

const ConfigurationPage: React.FC = () => {
    const navigate = useNavigate();
    const [activeSubPage, setActiveSubPage] = useState('Devis & Factures');
    const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
    const [isNumberingModalOpen, setIsNumberingModalOpen] = useState(false);
    const [isAutoFollowUpModalOpen, setIsAutoFollowUpModalOpen] = useState(false);
    
    const [isThemePanelOpen, setIsThemePanelOpen] = useState(true);
    const [activeThemeTool, setActiveThemeTool] = useState<'couleur' | 'textes' | 'structure'>('structure');
    const themeOptionsContainerRef = useRef<HTMLDivElement>(null);
    
    const { companyInfo, visibility, updateCompanyInfo } = useCompanyInfo();
    const logoInputRef = useRef<HTMLInputElement>(null);


    const handleLogoClick = () => {
        logoInputRef.current?.click();
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                updateCompanyInfo({ logoUrl: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const [paymentOptions, setPaymentOptions] = useState({
        cb: false, sepa: false, paypal: false, wire: false, signature: false,
    });

    const handlePaymentOptionChange = (option: keyof typeof paymentOptions) => {
        setPaymentOptions(prev => ({...prev, [option]: !prev[option]}));
    };

    const handleValidateAndClose = () => {
        // Changes are already saved via context.
        // Just need to navigate away to "close the window".
        navigate(-1); // Go back to previous page
    };

    const navItems = [
        { text: 'Devis & Factures', icon: DocumentTextIcon },
        { text: 'Mes documents', icon: FolderIcon },
        { text: 'Catégories', icon: FolderIcon },
        { text: 'Synchro emails', icon: EnvelopeIcon },
        { text: 'Champs personnalisés', icon: ArrowsRightLeftIcon },
        { text: 'Avancée', icon: Cog6ToothIcon },
        { text: 'Facturation électronique PA/PDP', icon: WrenchScrewdriverIcon }
    ];

    const themeOptions = [
        { id: 'couleur', text: 'Couleur', icon: PaintBrushIcon },
        { id: 'textes', text: 'Textes', icon: TextesIcon },
        { id: 'structure', text: 'Structure', icon: StructureIcon },
    ];
    
    const LegalMentionsPreview = () => {
        const mentions = [
            visibility.name && companyInfo.name,
            visibility.legalForm && companyInfo.legalForm,
            visibility.shareCapital && `au capital de ${companyInfo.shareCapital}`,
        ].filter(Boolean);

        const mentions2 = [
             visibility.siret && `N° Siret : ${companyInfo.siret}`,
             visibility.rcsCity && visibility.rcsNumber && `R.C.S. ${companyInfo.rcsCity} ${companyInfo.rcsNumber}`,
             visibility.apeCode && `Code APE : ${companyInfo.apeCode}`,
             visibility.vatNumber && companyInfo.vatNumber && `TVA intracommunautaire : ${companyInfo.vatNumber}`,
        ].filter(Boolean);
        
        return (
            <div className="text-xs text-slate-500 mt-4 leading-relaxed">
                <p>{mentions.join(' - ')}</p>
                <p>{mentions2.join(' - ')}</p>
            </div>
        );
    };
    
    // Preview classes based on theme
    const { theme } = companyInfo;
    const cornerClass = theme.cornerRadius === 'rounded' ? 'rounded-md' : '';
    const isHeaderStyled = theme.tableStyle !== 'minimal';
    const tableContainerClass = theme.tableStyle === 'full' ? `border border-slate-300 ${cornerClass}` : '';

    const tbodyClass = theme.tableStyle !== 'minimal' ? 'divide-y' : '';
    const tbodyDivideClass = {
        solid: 'divide-slate-200 divide-solid',
        dotted: 'divide-slate-200 divide-dotted',
        dashed: 'divide-slate-200 divide-dashed',
    }[theme.lineStyle];

    const tableRowClass = theme.tableStyle === 'minimal' ? 'border-b ' + {
        solid: 'border-slate-200 border-solid',
        dotted: 'border-slate-200 border-dotted',
        dashed: 'border-slate-200 border-dashed',
    }[theme.lineStyle] : '';


  return (
    <div className="bg-white rounded-lg shadow-md flex min-h-[calc(100vh-10rem)]">
        {isLegalModalOpen && <LegalMentionsModal onClose={() => setIsLegalModalOpen(false)} />}
        {isNumberingModalOpen && <NumberingModal onClose={() => setIsNumberingModalOpen(false)} />}
        {isAutoFollowUpModalOpen && <AutoFollowUpModal onClose={() => setIsAutoFollowUpModalOpen(false)} />}
        {isThemePanelOpen && <ThemeCustomizationPanel activeTool={activeThemeTool} onClose={() => setIsThemePanelOpen(false)} anchorRef={themeOptionsContainerRef} />}

        {/* Left Sidebar */}
        <nav className="w-64 bg-slate-50/70 p-4 border-r border-slate-200">
            <ul className="space-y-2">
                {navItems.map(item => {
                    const isActive = activeSubPage === item.text;
                    return (
                        <li key={item.text}>
                            <button
                                onClick={() => setActiveSubPage(item.text)}
                                className={`w-full flex items-center p-2 text-sm rounded-md text-left ${isActive ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:bg-slate-200'}`}
                            >
                                <item.icon className="w-5 h-5 mr-3" />
                                <span>{item.text}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto pb-24">
            {activeSubPage === 'Devis & Factures' && (
                <>
                    <div className="flex items-center justify-between">
                        <div className="relative">
                            <button className="flex items-center text-xl font-bold text-slate-800 bg-slate-100 px-4 py-2 rounded-md">
                                Thème principal
                                <ChevronDownIcon className="w-5 h-5 ml-2" />
                            </button>
                        </div>
                        <div ref={themeOptionsContainerRef} className="flex items-center space-x-2">
                            {themeOptions.map(opt => (
                                <div key={opt.id} className="flex flex-col items-center">
                                    <button
                                        onClick={() => {
                                            if (activeThemeTool === opt.id && isThemePanelOpen) {
                                                setIsThemePanelOpen(false);
                                            } else {
                                                setActiveThemeTool(opt.id as 'couleur' | 'textes' | 'structure');
                                                setIsThemePanelOpen(true);
                                            }
                                        }}
                                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${activeThemeTool === opt.id && isThemePanelOpen ? 'bg-primary-600 text-white ring-4 ring-primary-200' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
                                        <opt.icon className="w-8 h-8"/>
                                    </button>
                                    <span className={`mt-2 text-sm ${activeThemeTool === opt.id && isThemePanelOpen ? 'font-semibold text-primary-600' : 'text-slate-600'}`}>{opt.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Document Preview */}
                    <div className="mt-8 p-8 bg-slate-100 rounded-lg">
                        <div className={`bg-white p-10 shadow-lg max-w-4xl mx-auto ${cornerClass}`} style={{ fontFamily: theme.fontFamily }}>
                            {/* Preview Header */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <input
                                        type="file"
                                        ref={logoInputRef}
                                        onChange={handleLogoChange}
                                        className="hidden"
                                        accept="image/png, image/jpeg"
                                    />
                                    <button
                                        onClick={handleLogoClick}
                                        className={`w-32 h-20 bg-primary-700 text-white flex items-center justify-center text-slate-500 overflow-hidden ${cornerClass} hover:bg-primary-800 transition-colors`}
                                        aria-label="Changer le logo"
                                    >
                                        {companyInfo.logoUrl ? (
                                            <img src={companyInfo.logoUrl} alt="Logo de l'entreprise" className="object-contain h-full w-full" />
                                        ) : (
                                            <span className="flex flex-col items-center text-xs font-semibold">
                                                Votre Logo
                                            </span>
                                        )}
                                    </button>
                                     <div className={`mt-4 text-sm text-slate-700 space-y-2`}>
                                        <div className="font-bold">{companyInfo.name}</div>
                                        {companyInfo.address.split('\n').map((line, i) => (
                                            line.trim() && <div key={i}><span className="border border-dashed border-orange-300 bg-orange-50 px-2 py-1 rounded inline-block">{line}</span></div>
                                        ))}
                                        <div className="mt-2">
                                                <button onClick={() => setIsLegalModalOpen(true)} className="flex items-center text-xs text-blue-600 hover:underline">
                                                <CheckboxIcon />
                                                Gérer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                     <h2 className="text-3xl font-bold" style={{ color: theme.accentColor }}>Devis / Facture</h2>
                                     <div className={`mt-2 p-2 border border-dashed border-orange-400 bg-yellow-50 inline-block ${cornerClass}`}>
                                         <span className="text-slate-700">F20251013-10002</span>
                                         <button onClick={() => setIsNumberingModalOpen(true)} className="ml-2 text-blue-500"><PencilIcon className="w-4 h-4" /></button>
                                     </div>
                                </div>
                            </div>
                             {/* Client placeholder */}
                            <div className="mt-8 w-1/2">
                                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                                <div className="h-4 bg-slate-200 rounded w-1/2 mt-2"></div>
                            </div>
                            {/* Line Items Table placeholder */}
                            <div className={`mt-8 -mx-10 ${tableContainerClass}`}>
                                <table className="w-full">
                                    <thead style={{ backgroundColor: isHeaderStyled ? theme.accentColor : 'transparent' }} className={`${isHeaderStyled ? 'text-white' : ''} ${theme.tableStyle === 'modern' && cornerClass === 'rounded-md' ? 'rounded-t-md' : ''}`}>
                                        <tr>
                                            {theme.showProductImages && <th className={`p-3 text-left w-1/12 ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}><div className={`w-8 h-8 bg-slate-300 ${cornerClass}`}></div></th>}
                                            <th className={`p-3 text-left w-2/12 ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>
                                                <div className="flex items-center">
                                                    <div className="w-10 h-5 bg-slate-400 rounded-full mr-2 relative p-0.5 flex items-center">
                                                        <div className="w-4 h-4 bg-white rounded-full"></div>
                                                    </div>
                                                    Référence
                                                </div>
                                            </th>
                                            <th className={`p-3 text-left w-3/12 ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>Description</th>
                                            <th className={`p-3 text-right ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>Prix unitaire</th>
                                            <th className={`p-3 text-right ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>Quantité</th>
                                            <th className={`p-3 text-right ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>Montant</th>
                                            <th className={`p-3 text-right ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>
                                                <div className="flex items-center justify-end">
                                                    HT
                                                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                                                </div>
                                            </th>
                                            <th className={`p-3 text-right ${isHeaderStyled ? 'text-white' : 'text-slate-800'}`}>
                                                <div className="flex items-center justify-end">
                                                    TVA
                                                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className={`${tbodyClass} ${tbodyDivideClass}`}>
                                        <tr className={tableRowClass} style={{ 
                                            backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(0,0,0,0.03) 5px, rgba(0,0,0,0.03) 10px)'
                                        }}>
                                            {theme.showProductImages && <td className="p-3"><div className={`w-full h-8 bg-slate-200/70 ${cornerClass}`}></div></td>}
                                            <td className="p-3"><div className="h-4 bg-slate-200/70 rounded w-full"></div></td>
                                            <td className="p-3"><div className="h-4 bg-slate-200/70 rounded w-full"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                        </tr>
                                         <tr className={tableRowClass}>
                                            {theme.showProductImages && <td className="p-3"><div className={`w-full h-8 bg-slate-200 ${cornerClass}`}></div></td>}
                                            <td className="p-3"><div className="h-4 bg-slate-200 rounded w-full"></div></td>
                                            <td className="p-3"><div className="h-4 bg-slate-200 rounded w-full"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200 rounded w-8 ml-auto"></div></td>
                                        </tr>
                                         <tr className={tableRowClass} style={{ 
                                            backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(0,0,0,0.03) 5px, rgba(0,0,0,0.03) 10px)'
                                        }}>
                                            {theme.showProductImages && <td className="p-3"><div className={`w-full h-8 bg-slate-200/70 ${cornerClass}`}></div></td>}
                                            <td className="p-3"><div className="h-4 bg-slate-200/70 rounded w-full"></div></td>
                                            <td className="p-3"><div className="h-4 bg-slate-200/70 rounded w-full"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-12 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                            <td className="p-3 text-right"><div className="h-4 bg-slate-200/70 rounded w-8 ml-auto"></div></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                             {/* Totals & Mentions */}
                            <div className="mt-8 grid grid-cols-2 gap-8 items-start">
                                <div className={`p-4 border border-dashed border-orange-400 bg-orange-50/50 ${cornerClass}`}>
                                   <button onClick={() => setIsLegalModalOpen(true)} className="bg-blue-500 text-white px-4 py-2 rounded-full flex items-center shadow-md hover:bg-blue-600">
                                       <PencilSquareIcon className="w-5 h-5 mr-2" />
                                       Modifier les mentions légales
                                   </button>
                                   <LegalMentionsPreview />
                                </div>
                                <div className="flex justify-end">
                                    <div className="w-full max-w-xs">
                                        <div className="flex justify-between"><div className="h-4 w-20 bg-slate-200 rounded"></div><div className="h-4 w-16 bg-slate-200 rounded"></div></div>
                                        <div className="flex justify-between mt-2"><div className="h-4 w-16 bg-slate-200 rounded"></div><div className="h-4 w-12 bg-slate-200 rounded"></div></div>
                                        <div className={`mt-4 pt-4 border-t-2 ${cornerClass} text-white p-3 -mx-3`} style={{ backgroundColor: theme.accentColor }}>
                                            <div className="flex justify-between">
                                                <div className="h-6 w-24 bg-white/30 rounded"></div>
                                                <div className="h-6 w-20 bg-white/30 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 max-w-4xl mx-auto space-y-8">
                        {/* Auto Follow-up Card */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
                                        <PaperAirplaneIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-800">Relances automatiques</h3>
                                        <p className="text-sm text-slate-500">Configurez des e-mails de relance pour vos devis en attente.</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsAutoFollowUpModalOpen(true)}
                                    className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-lg border border-slate-300 hover:bg-slate-100"
                                >
                                    Configurer
                                </button>
                            </div>
                        </div>

                        {/* Payment Options */}
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100">
                                    <div className="flex items-center"><CreditCardIcon className="w-8 h-8 text-slate-500 mr-4" /><span className="font-medium">Proposer le paiement par CB</span></div>
                                    <ToggleSwitch enabled={paymentOptions.cb} onChange={() => handlePaymentOptionChange('cb')} />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100">
                                   <div className="flex items-center">
                                       <div className="w-8 h-8 mr-4 text-slate-500 font-bold text-xs flex items-center justify-center bg-slate-200 rounded">SEPA</div>
                                       <div>
                                           <span className="font-medium">Paiement par prélèvement</span>
                                       </div>
                                   </div>
                                   <ToggleSwitch enabled={paymentOptions.sepa} onChange={() => handlePaymentOptionChange('sepa')} />
                                </div>
                                 <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100">
                                   <div className="flex items-center">
                                       <div className="w-8 h-8 mr-4 text-slate-500 font-bold text-lg flex items-center justify-center bg-slate-200 rounded italic">P</div>
                                       <div>
                                           <span className="font-medium">Proposer le paiement PayPal</span>
                                           <a href="#" className="block text-xs text-blue-500 hover:underline">- Paramètres</a>
                                       </div>
                                   </div>
                                   <ToggleSwitch enabled={paymentOptions.paypal} onChange={() => handlePaymentOptionChange('paypal')} />
                                </div>
                                 <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100">
                                    <div className="flex items-center"><CurrencyEuroIcon className="w-8 h-8 text-slate-500 mr-4" /><span className="font-medium">Proposer le paiement en ligne par virement</span></div>
                                    <ToggleSwitch enabled={paymentOptions.wire} onChange={() => handlePaymentOptionChange('wire')} />
                                </div>
                           </div>
                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 h-fit">
                               <div className="flex items-center"><CurrencyEuroIcon className="w-8 h-8 text-slate-500 mr-4" /><span className="font-medium">Signature électronique</span></div>
                               <ToggleSwitch enabled={paymentOptions.signature} onChange={() => handlePaymentOptionChange('signature')} />
                            </div>
                        </div>
                    </div>

                     {/* CGV Section */}
                    <div className="mt-12 p-8 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
                        <img src="https://i.ibb.co/L5hB2v2/doc-upload.png" alt="Upload document icon" className="w-24 h-auto" />
                        <Link to="/documents" className="mt-4 bg-blue-500 text-white px-6 py-3 rounded-full flex items-center shadow-md hover:bg-blue-600 font-semibold">
                            <DocumentArrowUpIcon className="w-5 h-5 mr-2" />
                            Ajouter vos CGV
                        </Link>
                    </div>
                    
                     <div className="mt-8 text-center">
                         <button className="bg-white border border-slate-300 px-4 py-2 rounded-md flex items-center mx-auto text-slate-600 hover:bg-slate-100">
                            <Cog6ToothIcon className="w-5 h-5 mr-2" />
                            Options avancées
                         </button>
                     </div>
                </>
            )}
             {activeSubPage !== 'Devis & Factures' && (
                <PlaceholderContent title={activeSubPage} />
             )}
        </main>
        
        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 right-0 h-20 bg-slate-700 shadow-lg flex items-center justify-center z-40">
            <button 
                onClick={handleValidateAndClose}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-12 rounded-full text-lg shadow-md"
            >
                Valider
            </button>
        </div>
    </div>
  );
};

export default ConfigurationPage;