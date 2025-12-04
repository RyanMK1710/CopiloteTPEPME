import { Quote, Invoice } from '../types';
import { CompanyInfo } from '../context/CompanyInfoContext';

const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

export const generateQuoteEmailContent = (quote: Quote, companyInfo: CompanyInfo): { subject: string, body: string } => {
    const client = quote.client;
    const subject = `Devis n° ${quote.quoteNumber} de ${companyInfo.name}`;

    const lineItemsText = quote.lineItems.map(item => 
        `- ${item.description} (Qté: ${item.quantity}, PU HT: ${formatCurrency(item.unitPrice)}): ${formatCurrency(item.quantity * item.unitPrice)} HT`
    ).join('\n');

    const subtotal = quote.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
    const tvaAmount = subtotal * (quote.tva / 100);
    const total = subtotal + tvaAmount;

    const body = `Bonjour ${client.name},\n\nVeuillez trouver ci-joint les détails de notre proposition de devis n° ${quote.quoteNumber}.\n\n--- DÉTAILS DU DEVIS ---\n\n${lineItemsText}\n\n--------------------------\nSous-total HT: ${formatCurrency(subtotal)}\nTVA (${quote.tva}%): ${formatCurrency(tvaAmount)}\nTotal TTC: ${formatCurrency(total)}\n\nCe devis est valable jusqu'au ${new Date(quote.expiryDate).toLocaleDateString('fr-FR')}.\n\nN'hésitez pas à nous contacter pour toute question.\n\nCordialement,\nL'équipe ${companyInfo.name}\n${companyInfo.email}\n${companyInfo.phone}`;

    return { subject, body };
};

export const generateInvoiceEmailContent = (invoice: Invoice, companyInfo: CompanyInfo): { subject: string, body: string } => {
    const client = invoice.client;
    const subject = `Facture n° ${invoice.invoiceNumber} de ${companyInfo.name}`;

    const lineItemsText = invoice.lineItems.map(item => 
        `- ${item.description} (Qté: ${item.quantity}, PU HT: ${formatCurrency(item.unitPrice)}): ${formatCurrency(item.quantity * item.unitPrice)} HT`
    ).join('\n');

    const subtotal = invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
    const tvaAmount = subtotal * (invoice.tva / 100);
    const total = subtotal + tvaAmount;

    const body = `Bonjour ${client.name},\n\nVeuillez trouver ci-dessous les détails de votre facture n° ${invoice.invoiceNumber}.\n\n--- DÉTAILS DE LA FACTURE ---\n\n${lineItemsText}\n\n--------------------------\nSous-total HT: ${formatCurrency(subtotal)}\nTVA (${invoice.tva}%): ${formatCurrency(tvaAmount)}\nTotal TTC: ${formatCurrency(total)}\n\nDate d'échéance: ${new Date(invoice.dueDate).toLocaleDateString('fr-FR')}\n\n---\n${companyInfo.name}\n${companyInfo.address}\nSIRET: ${companyInfo.siret}\nEmail: ${companyInfo.email}\nTéléphone: ${companyInfo.phone}\n\nNous vous remercions de votre confiance.\n\nCordialement,\nL'équipe ${companyInfo.name}`;

    return { subject, body };
};

export const generateDebtCollectionEmailContent = (invoice: Invoice, companyInfo: CompanyInfo): { subject: string, body: string } => {
    const client = invoice.client;
    const subject = `Relance pour facture impayée N° ${invoice.invoiceNumber}`;

    const total = invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0) * (1 + invoice.tva / 100);

    const body = `Bonjour ${client.name},\n\nSauf erreur ou omission de notre part, nous constatons que la facture N° ${invoice.invoiceNumber}, d'un montant de ${formatCurrency(total)}, arrivée à échéance le ${new Date(invoice.dueDate).toLocaleDateString('fr-FR')}, n'a pas encore été réglée.\n\nNous vous saurions gré de bien vouloir procéder à son paiement dans les plus brefs délais.\n\nSi votre règlement a été adressé récemment, nous vous prions de ne pas tenir compte de ce rappel.\n\nNous restons à votre disposition pour toute question.\n\nSans règlement de votre part sous 8 jours, nous serons contraints de passer à l'étape suivante de la procédure de recouvrement.\n\nCordialement,\n\nService comptabilité\n${companyInfo.name}\n${companyInfo.email}\n${companyInfo.phone}`;

    return { subject, body };
}

export const generateQuoteReminderEmailContent = (quote: Quote, companyInfo: CompanyInfo): { subject: string, body: string } => {
    const client = quote.client;
    const subject = `Rappel concernant le devis n° ${quote.quoteNumber}`;

    const body = `Bonjour ${client.name},\n\nNous nous permettons de vous relancer concernant notre devis n° ${quote.quoteNumber}, envoyé le ${new Date(quote.date).toLocaleDateString('fr-FR')}.\n\nAvez-vous pu l'étudier ? Nous restons à votre disposition pour toute question.\n\nCordialement,\n\nL'équipe ${companyInfo.name}\n${companyInfo.phone}\n${companyInfo.email}`;

    return { subject, body };
};


export const sendEmail = (to: string, subject: string, body: string) => {
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
};