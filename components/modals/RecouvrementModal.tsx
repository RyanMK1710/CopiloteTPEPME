import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { Invoice } from '../../types';
import { useCompanyInfo } from '../../context/CompanyInfoContext';
import { generateDebtCollectionEmailContent } from '../../services/emailService';
import SendEmailModal from './SendEmailModal';

// Icons
const EnvelopeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0-1.104.896-2 2-2h15c1.104 0 2 .896 2 2v10.5c0 1.104-.896 2-2 2h-15a2 2 0 01-2-2V6.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.5l8.625 5.175a.375.375 0 00.41.01L19.5 7.5" />
    </svg>
);
const DocumentDownloadIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m-1.125 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25L12 21m0 0l-3.75-3.75M12 21V10.5" /></svg>);
const AdvancedOptionsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 8.25h13.5m-13.5 7.5h13.5m-1.5-15l-3 15m-3-15l-3 15" />
    </svg>
);


interface RecouvrementModalProps {
    invoice: Invoice;
    onClose: () => void;
}

const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

const MiseEnDemeureModal: React.FC<{ invoice: Invoice; companyInfo: any; onClose: () => void }> = ({ invoice, companyInfo, onClose }) => {
    const totalTTC = formatCurrency(invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0) * (1 + invoice.tva / 100));
    const dueDate = new Date(invoice.dueDate).toLocaleDateString('fr-FR');
    const today = new Date().toLocaleDateString('fr-FR');

    const letterText = `[${companyInfo.name}]
[${companyInfo.address.replace(/\n/g, ', ')}]
[${companyInfo.email}] - [${companyInfo.phone}]

[${invoice.client.name}]
[${invoice.client.address.replace(/\n/g, ', ')}]

Le ${today}, à [Votre Ville]

Objet : Mise en demeure de payer la facture n°${invoice.invoiceNumber}

Lettre Recommandée avec Accusé de Réception

Madame, Monsieur,

Malgré nos précédentes relances, nous constatons que la facture n°${invoice.invoiceNumber} d'un montant de ${totalTTC} TTC, échue le ${dueDate}, reste à ce jour impayée.

Par la présente, nous vous mettons en demeure de régler la somme due sous un délai de 8 (huit) jours à compter de la réception de ce courrier.

À défaut de règlement dans ce délai, nous nous verrons contraints d'engager une procédure judiciaire à votre encontre afin d'obtenir le recouvrement de notre créance. Cette procédure entraînera des frais supplémentaires qui seront à votre charge, conformément à l'article 1231-6 du Code civil.

Nous vous rappelons que des pénalités de retard au taux légal en vigueur ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40€ sont applicables de plein droit, conformément à l'article L. 441-10 du Code de commerce.

Nous espérons ne pas en arriver à cette extrémité et restons dans l'attente de votre règlement rapide.

Veuillez agréer, Madame, Monsieur, l'expression de nos salutations distinguées.

[${companyInfo.name}]
[Signature]`;

    const handleCopy = () => {
        navigator.clipboard.writeText(letterText);
        alert('Texte copié dans le presse-papiers !');
    };

    const handleDownload = () => {
        alert("La génération du PDF est une fonctionnalité de démonstration.");
    };

    return (
        <Modal isOpen={true} onClose={onClose} title={`Modèle de lettre de mise en demeure`}>
            <div className="space-y-4">
                <div className="p-4 border rounded-md bg-slate-50 whitespace-pre-wrap text-sm text-slate-700 font-mono h-96 overflow-y-auto">
                    {letterText}
                </div>
                <div className="flex justify-end space-x-2">
                    <button onClick={handleCopy} className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-md text-sm hover:bg-slate-100">Copier le texte</button>
                    <button onClick={handleDownload} className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-md text-sm hover:bg-blue-600">Télécharger en PDF</button>
                </div>
            </div>
        </Modal>
    );
};


const RecouvrementModal: React.FC<RecouvrementModalProps> = ({ invoice, onClose }) => {
    const { companyInfo } = useCompanyInfo();
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
    const [isMiseEnDemeureModalOpen, setIsMiseEnDemeureModalOpen] = useState(false);
    const [emailData, setEmailData] = useState<{ to: string; subject: string; body: string; attachmentName: string; } | null>(null);

    const handleSendFriendlyReminder = () => {
        const emailContent = generateDebtCollectionEmailContent(invoice, companyInfo);
        setEmailData({
            to: invoice.client.email,
            subject: emailContent.subject,
            body: emailContent.body,
            attachmentName: `Facture_${invoice.invoiceNumber.replace(/[^a-zA-Z0-9-]/g, '_')}.pdf`
        });
        setIsEmailModalOpen(true);
    };

    const handleGenerateFormalNotice = () => {
        setIsMiseEnDemeureModalOpen(true);
    };

    return (
        <>
            <Modal isOpen={true} onClose={onClose} title={`Lancer une procédure de recouvrement pour la facture ${invoice.invoiceNumber}`}>
                <div className="bg-slate-50 -m-6 p-6">
                    <div className="space-y-4">
                        <p className="text-sm text-slate-600 px-2">Suivez les étapes ci-dessous pour recouvrer votre facture impayée. Chaque étape augmente le niveau de formalité.</p>

                        {/* Step 1: Friendly Reminder */}
                        <div className="flex items-start space-x-4 p-5 border rounded-lg bg-white shadow-sm">
                            <div className="bg-blue-100 p-3 rounded-full"><EnvelopeIcon className="w-6 h-6 text-blue-600"/></div>
                            <div>
                                <h3 className="font-semibold text-slate-800">Étape 1 : Relance amiable</h3>
                                <p className="text-sm text-slate-500 mt-1">Envoyez un e-mail de relance formel mais courtois. C'est souvent suffisant pour obtenir le paiement.</p>
                                <button onClick={handleSendFriendlyReminder} className="mt-3 bg-blue-500 text-white font-semibold text-sm py-2 px-4 rounded-md hover:bg-blue-600">
                                    Envoyer un email de relance
                                </button>
                            </div>
                        </div>

                        {/* Step 2: Formal Notice */}
                        <div className="flex items-start space-x-4 p-5 border rounded-lg bg-white shadow-sm">
                            <div className="bg-orange-100 p-3 rounded-full"><DocumentDownloadIcon className="w-6 h-6 text-orange-600"/></div>
                            <div>
                                <h3 className="font-semibold text-slate-800">Étape 2 : Mise en demeure</h3>
                                <p className="text-sm text-slate-500 mt-1">Générez une lettre de mise en demeure. Ce courrier, envoyé en recommandé avec accusé de réception, a une valeur juridique et constitue la dernière étape avant une procédure judiciaire.</p>
                                <button onClick={handleGenerateFormalNotice} className="mt-3 bg-orange-500 text-white font-semibold text-sm py-2 px-4 rounded-md hover:bg-orange-600">
                                    Générer la lettre de mise en demeure
                                </button>
                            </div>
                        </div>

                        {/* Step 3: Advanced Options */}
                        <div className="flex items-start space-x-4 p-5 border rounded-lg bg-white shadow-sm">
                            <div className="bg-red-100 p-3 rounded-full"><AdvancedOptionsIcon className="w-6 h-6 text-red-600"/></div>
                            <div>
                                <h3 className="font-semibold text-slate-800">Étape 3 : Options avancées</h3>
                                <p className="text-sm text-slate-500 mt-1">Si les étapes précédentes échouent, vous pouvez faire appel à une société de recouvrement ou engager une procédure judiciaire. Pour ces démarches, nous vous conseillons de consulter un expert juridique.</p>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-end pt-6 mt-4 border-t border-slate-200">
                        <button onClick={onClose} className="bg-slate-100 text-slate-700 font-bold py-2 px-4 rounded-lg hover:bg-slate-200 border border-slate-300">
                            Fermer
                        </button>
                    </div>
                </div>
            </Modal>

            {isEmailModalOpen && emailData && (
                <SendEmailModal
                    isOpen={isEmailModalOpen}
                    onClose={() => setIsEmailModalOpen(false)}
                    initialEmailData={emailData}
                />
            )}

            {isMiseEnDemeureModalOpen && (
                <MiseEnDemeureModal 
                    invoice={invoice}
                    companyInfo={companyInfo}
                    onClose={() => setIsMiseEnDemeureModalOpen(false)}
                />
            )}
        </>
    );
};

export default RecouvrementModal;