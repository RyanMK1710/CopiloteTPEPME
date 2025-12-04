
import React, { useState } from 'react';

// --- ICONS ---
const UndoIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" /></svg>);
const RedoIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l6-6m0 0l-6-6m6 6H9a6 6 0 000 12h3" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const LinkIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>);
const CodeBracketIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>);

// --- COMPONENTS ---

const RichTextEditor: React.FC<{ value: string; onChange: (value: string) => void, rows?: number }> = ({ value, onChange, rows = 8 }) => {
    return (
        <div>
            <div className="flex items-center space-x-1 p-1 bg-slate-100 border-t border-x border-slate-300 rounded-t-md flex-wrap">
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded"><UndoIcon className="w-4 h-4 text-slate-600" /></button>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded"><RedoIcon className="w-4 h-4 text-slate-600" /></button>
                <div className="h-5 border-l border-slate-300 mx-1"></div>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded flex items-center text-sm">Formats <ChevronDownIcon className="w-3 h-3 ml-1" /></button>
                <div className="h-5 border-l border-slate-300 mx-1"></div>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded font-bold text-sm">B</button>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded italic text-sm">I</button>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded underline text-sm">A</button>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded"><LinkIcon className="w-4 h-4 text-slate-600" /></button>
                <button type="button" className="p-1.5 hover:bg-slate-200 rounded"><CodeBracketIcon className="w-4 h-4 text-slate-600" /></button>
            </div>
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-b-md focus:ring-brand-500 focus:border-brand-500"
                style={{ height: `${rows * 1.5}rem` }}
            />
        </div>
    );
};

const VariableItem: React.FC<{ label: string; value: string }> = ({ label, value }) => {
    const [copied, setCopied] = useState(false);
    const copyToClipboard = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex items-center justify-between gap-2">
            <span className="text-sm text-slate-600 truncate">{label}</span>
            <div className="flex items-center space-x-2 flex-shrink-0">
                <input type="text" readOnly value={value} className="font-mono text-sm bg-slate-100 border border-slate-300 rounded px-2 py-1 w-48 text-slate-500"/>
                <button type="button" onClick={copyToClipboard} className="text-sm bg-white border border-slate-300 rounded px-3 py-1 hover:bg-slate-100 w-[70px] text-center">
                    {copied ? 'Copié' : 'Copier'}
                </button>
            </div>
        </div>
    );
};

const InvoiceTextSettingsPage: React.FC = () => {
    const [state, setState] = useState({
        invoiceSubject: 'Facture N°{{ invoice.number }}',
        invoiceTextNoAutopay: "Bonjour,\n\nVeuillez trouver ci-dessous la facture N°{{ invoice.number }} : \nhttps://axonaut.com/document/{{ entityPath }}\n\nCordialement,",
        invoiceTextAutopay: "Bonjour,\n\nVeuillez trouver ci-dessous la facture N°{{ invoice.number }} : \nhttps://axonaut.com/document/{{ entityPath }}\n\nSauf mention contraire de votre part, le montant sera prélevé à échéance de la facture.\n\nCordialement,",
        creditNoteText: "Bonjour,\n\nVeuillez trouver ci-dessous l'avoir N°{{ invoice.number }} | https://axonaut.com/document/{{ entityPath }}\n\nCordialement,",
        reminder1Subject: 'Retard de paiement facture N°{{ invoice.number }}',
        reminder1Text: "Ce montant correspond à nos factures suivantes restées impayées :\n{% for currentInvoice in company.invoicesLeftToPay %}\nFacture N° {{ currentInvoice.number }} du {{ currentInvoice.invoiceDate|formatDateForLocale(currentInvoice.account.idLanguage) }} : {{ currentInvoice.leftToPay|currency(2, null, currentInvoice.currency) }}\n{% endfor %}",
        reminder1Auto: false,
        reminder2Subject: 'Facture N°{{ invoice.number }} - Relance impayé',
        reminder2Text: "Madame, Monsieur,\n\nNous constatons avec regret que vous n'avez pas donné suite à notre précédent rappel et que votre compte reste toujours débiteur de {{ company.debitBalance|currency(2, null, company.currencySymbol) }} correspondant aux factures suivantes restées impayées :\n{% for currentInvoice in company.invoicesLeftToPay %}\nFacture N°{{ currentInvoice.number }} du {{ currentInvoice.invoiceDate|formatDateForLocale(currentInvoice.account.idLanguage) }} du montant de {{ currentInvoice.leftToPay|currency(2, null, currentInvoice.currency) }}{% endfor %}",
        reminder2Auto: false,
        reminder3Subject: 'Facture N°{{ invoice.number }} - Mise en demeure de payer',
        reminder3Text: "Madame, Monsieur,\n\nNous constatons avec regret qu'en dépit de nos courriers de relance, votre société n'a toujours pas procédé au règlement des factures suivantes :\n{% for currentInvoice in company.invoicesLeftToPay %}\nFacture N°{{ currentInvoice.number }} du {{ currentInvoice.invoiceDate|formatDateForLocale(currentInvoice.account.idLanguage) }}{% endfor %}",
        reminder3Auto: false
    });

    const handleStateChange = (field: keyof typeof state, value: string | boolean) => {
        setState(prev => ({ ...prev, [field]: value }));
    };

    const variables = [
        { label: 'Numéro de facture', value: '{{ invoice.number }}' },
        { label: 'Url de la facture', value: 'https://axonaut.com/document/{{entityPath}}' },
        { label: 'Date de facture', value: '{{ invoice.invoiceDate|date("d/m/Y") }}' },
        { label: 'Date d\'échéance', value: '{{ invoice.dueDate|date("d/m/Y") }}' },
        { label: 'Montant HT', value: '{{ invoice.preTaxAmount|number_format(2, ",", " ") }}' },
        { label: 'Montant TTC', value: '{{ invoice.totalAmount|number_format(2, ",", " ") }}' },
        { label: 'Prénom du contact', value: '{{ employee.firstname }}' },
        { label: 'Nom du contact', value: '{{ employee.lastname }}' },
        { label: 'Email du contact', value: '{{ employee.emailAddress }}' },
        { label: 'Téléphone fixe du contact', value: '{{ employee.phoneNumber }}' },
        { label: 'Téléphone portable du contact', value: '{{ employee.cellphoneNumber }}' },
        { label: 'Civilité du contact', value: '{{% if employee.sex.id is defined %}}...{% endif %}' },
        { label: 'Société cliente', value: '{{ company.name }}' },
        { label: 'Rue du client', value: '{{ company.addressStreet }}' },
        { label: 'Code postal du client', value: '{{ company.addressZipCode }}' },
        { label: 'Ville du client', value: '{{ company.addressTown }}' },
        { label: 'Votre nom', value: '{{ user.fullName }}' },
        { label: 'Nom de votre entreprise', value: '{{ user.account.accountPath }}' },
        { label: 'Rue de votre entreprise', value: '{{ user.account.accountPath }}' },
        { label: 'Code postal de votre entreprise', value: '{{ user.account.accountPath }}' },
        { label: 'Ville de votre entreprise', value: '{{ user.account.accountPath }}' },
        { label: 'Date du jour', value: '{{ "now"|formatDateForUser }}' },
        { label: 'Mois dernier', value: '[MONTH-1]' },
        { label: 'Mois courant', value: '[MONTH]' },
        { label: 'Mois prochain', value: '[MONTH+1]' },
        { label: 'Année dernière', value: '[YEAR-1]' },
        { label: 'Année courante', value: '[YEAR]' },
        { label: 'Année prochaine', value: '[YEAR+1]' },
    ];
    
    return (
        <div className="space-y-4">
             <p className="text-sm text-slate-500">
                <span className="text-brand-600">Paramètres</span> &gt; <span className="text-brand-600">Modèles</span> &gt; Texte par défaut pour les factures
            </p>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-8">
                    {/* Invoice Sending Texts */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold text-slate-800">Texte pour les envois de factures</h2>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Objet de l'email</label>
                            <input type="text" value={state.invoiceSubject} onChange={e => handleStateChange('invoiceSubject', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Texte quand le client n'est pas en prélèvement automatique</label>
                            <RichTextEditor value={state.invoiceTextNoAutopay} onChange={value => handleStateChange('invoiceTextNoAutopay', value)} />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Texte avec prélèvement automatique</label>
                            <RichTextEditor value={state.invoiceTextAutopay} onChange={value => handleStateChange('invoiceTextAutopay', value)} />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Texte pour un avoir</label>
                            <RichTextEditor value={state.creditNoteText} onChange={value => handleStateChange('creditNoteText', value)} rows={6} />
                        </div>
                    </div>
                    
                    {/* Invoice Reminder Texts */}
                    <div className="space-y-6 pt-8 border-t">
                        <h2 className="text-2xl font-semibold text-slate-800">Texte de relance de factures impayées</h2>
                        {[1, 2, 3].map(num => (
                            <div key={num} className="space-y-4 p-4 border rounded-lg bg-slate-50/50">
                                <h3 className="font-semibold text-slate-700">Texte de relance N°{num}</h3>
                                <div>
                                    <input
                                        type="text"
                                        value={state[`reminder${num}Subject` as keyof typeof state] as string}
                                        onChange={e => handleStateChange(`reminder${num}Subject` as keyof typeof state, e.target.value)}
                                        className="w-full p-2 border border-slate-300 rounded-md"
                                    />
                                </div>
                                <div>
                                    <RichTextEditor
                                        value={state[`reminder${num}Text` as keyof typeof state] as string}
                                        onChange={value => handleStateChange(`reminder${num}Text` as keyof typeof state, value)}
                                    />
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id={`reminder${num}Auto`}
                                        checked={state[`reminder${num}Auto` as keyof typeof state] as boolean}
                                        onChange={e => handleStateChange(`reminder${num}Auto` as keyof typeof state, e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                                    />
                                    <label htmlFor={`reminder${num}Auto`} className="ml-2 block text-sm text-slate-700">Envoi automatique de la relance</label>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-8">
                        <button className="bg-lime-500 hover:bg-lime-600 text-white font-bold py-3 px-12 rounded-full text-lg shadow-md">
                            Valider
                        </button>
                    </div>

                </div>
                 {/* Right Column: Variables */}
                <div className="lg:col-span-1 space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
                    <h3 className="text-md font-semibold text-slate-800">Utilisez les textes suivants pour intégrer du texte dynamique dans le modèle</h3>
                    <div className="space-y-3 max-h-[80vh] overflow-y-auto pr-2">
                        {variables.map(v => <VariableItem key={v.label} label={v.label} value={v.value} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceTextSettingsPage;
