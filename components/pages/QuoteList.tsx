
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Quote, QuoteStatus, Invoice, InvoiceStatus } from '../../types';
import QuoteForm from '../forms/QuoteForm';
import Modal from '../ui/Modal';
import QuotePreview from '../previews/QuotePreview';
import { useCompanyInfo } from '../../context/CompanyInfoContext';
import AutoFollowUpModal from '../modals/AutoFollowUpModal';
import InvoiceForm from '../forms/InvoiceForm';
import { generateQuoteEmailContent, generateQuoteReminderEmailContent, sendEmail } from '../../services/emailService';
import SendEmailModal from '../modals/SendEmailModal';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const DocumentCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const DocumentDuplicateIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const ChevronUpIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>);
const Cog6ToothIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.95.548.056 1.04.515 1.04 1.083 0 .524-.37.97-1.02.99-1.29.04-2.32.96-2.58 2.15-.17.85-.24 1.72-.24 2.62 0 .82.06 1.6.17 2.36.25 1.25.79 2.33 1.6 3.14.8 1 1.8 1.8 2.8 2.45 1.2.6 2.5.95 3.8.95 1.4 0 2.7-.4 3.8-1.1.9-.6 1.8-1.4 2.5-2.4.8-1 1.3-2.1 1.6-3.3.1-.7.2-1.5.2-2.3 0-.9-.08-1.77-.25-2.65-.25-1.2-.78-2.17-1.58-3.15-.8-1-1.8-1.8-2.8-2.45-1.2-.6-2.5-.9-3.8-.95a4.5 4.5 0 00-1.42.23l-.33-1.12c-.2-.67-.83-1.12-1.5-1.12zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" /></svg>);
const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>);
const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>);
const ExclamationTriangleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>);
const ArrowsPointingOutIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const LastReminderIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6.5 1L2 7.5H5L3.5 13" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
const HourglassIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const EllipsisHorizontalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
);
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const ChevronDoubleLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>);
const ChevronDoubleRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>);
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);


const ToggleSwitch: React.FC<{ enabled: boolean, onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => (
    <div
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${enabled ? 'bg-slate-400' : 'bg-slate-400'}`}
    >
        <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
);

type SortableKeys = keyof Pick<Quote, 'quoteNumber' | 'date' | 'expiryDate'> | 'client' | 'ht' | 'relances' | 'commercial';

interface SortConfig {
  key: SortableKeys;
  direction: 'ascending' | 'descending';
}

const QuoteList: React.FC = () => {
    const { quotes, invoices, updateQuote } = useData();
    const { companyInfo } = useCompanyInfo();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingQuote, setEditingQuote] = useState<Quote | Omit<Quote, 'id'> | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewQuote, setPreviewQuote] = useState<Quote | null>(null);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [isAutoFollowUpModalOpen, setIsAutoFollowUpModalOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const [activeTab, setActiveTab] = useState('Devis');
    const [commercialsToggle, setCommercialsToggle] = useState(true);
    const [isInvoiceFormOpen, setIsInvoiceFormOpen] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | Omit<Invoice, 'id'> | null>(null);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
    const [emailData, setEmailData] = useState<{ to: string; subject: string; body: string; attachmentName: string; } | null>(null);
    const [approveConfirmId, setApproveConfirmId] = useState<string | null>(null);
    const [rejectConfirmId, setRejectConfirmId] = useState<string | null>(null);
    const [pendingConfirmId, setPendingConfirmId] = useState<string | null>(null);
    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    
    const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'date', direction: 'descending' });


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const targetNode = event.target as Node;
            if (menuRef.current && !menuRef.current.contains(targetNode)) {
                const isOpenerButton = (targetNode as HTMLElement).closest('button[data-menu-opener]');
                if (!isOpenerButton) {
                    setOpenMenuId(null);
                }
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const requestSort = (key: SortableKeys) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
        setCurrentPage(1);
    };

    const handleApproveQuote = (quoteToApprove: Quote) => {
        updateQuote({
            ...quoteToApprove,
            status: QuoteStatus.APPROVED,
            validationDate: new Date().toISOString().split('T')[0],
        });
        setApproveConfirmId(null);
    };

    const handleRejectQuote = (quoteToReject: Quote) => {
        updateQuote({
            ...quoteToReject,
            status: QuoteStatus.REJECTED,
            validationDate: undefined,
            signature: undefined,
        });
        setRejectConfirmId(null);
    };

    const handleSetToPendingQuote = (quoteToPend: Quote) => {
        updateQuote({
            ...quoteToPend,
            status: QuoteStatus.SENT,
            validationDate: undefined,
            signature: undefined,
        });
        setPendingConfirmId(null);
    };

    const sortedQuotes = useMemo(() => {
        let sortableItems = [...quotes];
    
        sortableItems.sort((a, b) => {
            let aValue: any;
            let bValue: any;
            const key = sortConfig.key;
    
            // Extract values
            if (key === 'ht') {
                aValue = a.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
                bValue = b.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
            } else if (key === 'relances') {
                aValue = a.status === QuoteStatus.SENT ? "Ajouter une relance" : a.status;
                bValue = b.status === QuoteStatus.SENT ? "Ajouter une relance" : b.status;
            } else if (key === 'commercial') {
                aValue = 'Ryan M.'; // Hardcoded as before
                bValue = 'Ryan M.';
            } else if (key === 'client') {
                aValue = a.client.name;
                bValue = b.client.name;
            } else if (key === 'date' || key === 'expiryDate') {
                aValue = new Date(a[key]).getTime();
                bValue = new Date(b[key]).getTime();
            } else {
                aValue = a[key as keyof Quote];
                bValue = b[key as keyof Quote];
            }
    
            // Compare
            if (aValue < bValue) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        });
        
        return sortableItems;
    }, [quotes, sortConfig]);

    const paginatedQuotes = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return sortedQuotes.slice(startIndex, startIndex + itemsPerPage);
    }, [sortedQuotes, currentPage]);
    
    const pageCount = Math.ceil(sortedQuotes.length / itemsPerPage);


    const handleOpenForm = (quote: Quote | Omit<Quote, 'id'> | null = null) => {
        setEditingQuote(quote);
        setIsFormOpen(true);
    };

    const handleOpenPreview = (quote: Quote) => {
        setPreviewQuote(quote);
        setIsPreviewOpen(true);
    };
    
    const handleConvertToInvoice = (quoteToConvert: Quote) => {
        const nextInvoiceNumber = `FAC${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
        const newInvoiceData: Omit<Invoice, 'id'> = {
            invoiceNumber: nextInvoiceNumber,
            client: quoteToConvert.client,
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            lineItems: quoteToConvert.lineItems.map(li => ({ ...li, id: `new-${Date.now()}-${Math.random()}` })),
            status: InvoiceStatus.DRAFT,
            tva: quoteToConvert.tva,
            quoteId: quoteToConvert.id,
        };
        setEditingInvoice(newInvoiceData);
        setIsInvoiceFormOpen(true);
        setOpenMenuId(null);
    };
    
    const handleDuplicateQuote = (quoteToDuplicate: Quote) => {
        const nextQuoteNumber = `DEV${new Date().getFullYear()}-${String(quotes.length + 1).padStart(3, '0')}`;
        const newQuoteData: Omit<Quote, 'id'> = {
            ...quoteToDuplicate,
            quoteNumber: nextQuoteNumber,
            status: QuoteStatus.DRAFT,
            date: new Date().toISOString().split('T')[0],
            expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            lineItems: quoteToDuplicate.lineItems.map(li => ({ ...li, id: `new-${Date.now()}-${Math.random()}` })),
        };
        handleOpenForm(newQuoteData);
        setOpenMenuId(null);
    };

    const handleSendEmail = (quote: Quote) => {
        const { subject, body } = generateQuoteEmailContent(quote, companyInfo);
        setEmailData({
            to: quote.client.email,
            subject,
            body,
            attachmentName: `Devis_${quote.quoteNumber.replace(/#/g, '')}.pdf`
        });
        setIsEmailModalOpen(true);
        setOpenMenuId(null); // Close the action menu
    };
    
    const handleSendReminder = (quote: Quote) => {
        const { subject, body } = generateQuoteReminderEmailContent(quote, companyInfo);
        setEmailData({
            to: quote.client.email,
            subject,
            body,
            attachmentName: `Devis_${quote.quoteNumber.replace(/#/g, '')}.pdf`
        });
        setIsEmailModalOpen(true);
    
        // Update reminder level on the quote
        const currentReminderLevel = quote.reminderLevel || 0;
        updateQuote({ ...quote, reminderLevel: currentReminderLevel + 1 });
    
        setOpenMenuId(null); // Close the action menu
    };


    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
    
    const isTodayOrPast = (dateStr: string) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const date = new Date(dateStr);
        date.setHours(0, 0, 0, 0);
        return date <= today;
    };
    
    const totalHT = sortedQuotes.filter(q => q.status !== QuoteStatus.REJECTED).reduce((sum, q) => sum + q.lineItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0), 0);

    const headers: { label: string; key: SortableKeys }[] = [
        { label: 'Devis', key: 'quoteNumber' },
        { label: 'Date', key: 'date' },
        { label: 'Échéance', key: 'expiryDate' },
        { label: 'Prospect', key: 'client' },
        { label: 'HT', key: 'ht' },
        { label: 'Relances', key: 'relances' },
        { label: 'Commercial', key: 'commercial' },
    ];

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-800">
                Devis & Factures <span className="text-slate-400 font-medium">&gt;</span> Devis & Commandes
            </h2>

             <div className="flex justify-between items-center">
                <div/>
                <div className="flex items-center space-x-4">
                     <Link to="/parametres/personnalisation" className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-100 flex items-center">
                        <Cog6ToothIcon className="w-5 h-5 mr-2"/>
                        Personnaliser vos devis
                    </Link>
                    <span className="text-sm font-medium text-slate-600">Tous les commerciaux</span>
                    <ToggleSwitch enabled={commercialsToggle} onChange={setCommercialsToggle} />
                    <span className="text-sm font-medium text-slate-600 uppercase">{commercialsToggle ? 'ON' : 'OFF'}</span>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex border-b">
                    <button onClick={() => setActiveTab('Devis')} className={`flex items-center space-x-2 px-4 py-3 -mb-px border-b-2 font-semibold text-sm transition-colors ${activeTab === 'Devis' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                       <DocumentCheckIcon className={`w-6 h-6 ${activeTab === 'Devis' ? 'text-brand-500' : 'text-slate-400'}`} />
                       <span>Devis</span>
                    </button>
                     <button onClick={() => setActiveTab('Commandes')} className={`flex items-center space-x-2 px-4 py-3 -mb-px border-b-2 font-semibold text-sm transition-colors ${activeTab === 'Commandes' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                        <DocumentDuplicateIcon className={`w-6 h-6 ${activeTab === 'Commandes' ? 'text-brand-500' : 'text-slate-400'}`} />
                        <span>Commandes</span>
                    </button>
                </div>

                <div className="pt-6">
                    {activeTab === 'Devis' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-slate-800">Devis en cours</h3>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => setIsAutoFollowUpModalOpen(true)} className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-full text-sm hover:bg-slate-100 flex items-center">
                                        <Cog6ToothIcon className="w-5 h-5 mr-2"/>
                                        Configurer la relance automatique
                                    </button>
                                     <div className="relative">
                                        <button className="bg-blue-100/80 text-blue-700 font-semibold py-2 px-4 rounded-full text-sm flex items-center space-x-2 shadow-sm hover:bg-blue-200/80">
                                            <ArrowDownTrayIcon className="w-5 h-5"/>
                                            <span>Exporter</span>
                                            <ChevronDownIcon className="w-4 h-4" />
                                        </button>
                                     </div>
                                      <button
                                        onClick={() => handleOpenForm()}
                                        className="bg-blue-500 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition duration-300 flex items-center shadow-sm"
                                    >
                                        <PlusIcon className="w-5 h-5 mr-2" />
                                        Ajouter un devis
                                    </button>
                                </div>
                            </div>

                             <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead className="bg-slate-50/70">
                                        <tr>
                                            {headers.map(({ label, key }) => {
                                                if (key === 'commercial' && !commercialsToggle) return null;
                                                const isActive = sortConfig.key === key;
                                                return (
                                                    <th key={key} className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap">
                                                        <button onClick={() => requestSort(key)} className="flex items-center">
                                                            <span className={isActive ? 'text-blue-600' : ''}>{label}</span>
                                                            {isActive && (
                                                                sortConfig.direction === 'ascending'
                                                                    ? <ChevronUpIcon className="w-4 h-4 ml-1 text-blue-600" />
                                                                    : <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />
                                                            )}
                                                        </button>
                                                    </th>
                                                );
                                            })}
                                            <th className="px-4 py-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedQuotes.map(quote => {
                                             const ht = quote.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
                                            return (
                                                <tr key={quote.id} className="border-t">
                                                    <td className="px-4 py-3 font-medium text-slate-700 flex items-center space-x-2">
                                                        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
                                                        <DocumentDuplicateIcon className="w-5 h-5 text-slate-400" />
                                                        <span>{quote.quoteNumber}</span>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-600">{new Date(quote.date).toLocaleDateString('fr-FR')}</td>
                                                    <td className="px-4 py-3 text-slate-600">
                                                        <div className="flex items-center space-x-2">
                                                            <span>{new Date(quote.expiryDate).toLocaleDateString('fr-FR')}</span>
                                                            {isTodayOrPast(quote.expiryDate) && quote.status === QuoteStatus.SENT && <ExclamationTriangleIcon className="w-4 h-4 text-orange-500" title="Devis expiré ou arrivant à expiration" />}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-blue-600 font-medium"><Link to={`/clients/${quote.client.id}`}>{quote.client.name}</Link></td>
                                                    <td className="px-4 py-3 text-slate-600">{formatCurrency(ht)}</td>
                                                    <td className="px-4 py-3">
                                                        {quote.status === QuoteStatus.SENT ? <button onClick={() => handleSendReminder(quote)} className="text-blue-600 hover:underline">Ajouter une relance</button> : <span className="text-slate-500">{quote.status}</span>}
                                                    </td>
                                                    {commercialsToggle && <td className="px-4 py-3 text-slate-600">Ryan M.</td>}
                                                    <td className="px-4 py-3 text-center">
                                                        <div className="flex items-center justify-end space-x-1">
                                                            <div className="relative group">
                                                                <button onClick={() => handleSendEmail(quote)} className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors" aria-label="Envoyer le devis">
                                                                    <PaperAirplaneIcon className="w-5 h-5" />
                                                                </button>
                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none left-1/2 -translate-x-1/2 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-slate-800">
                                                                    Envoyer le devis
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="relative">
                                                                <div className="flex items-center space-x-1">
                                                                    {(quote.status === QuoteStatus.DRAFT || quote.status === QuoteStatus.SENT) && (
                                                                        <>
                                                                            <div className="relative group">
                                                                                <button onClick={() => setApproveConfirmId(quote.id)} className="p-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200" aria-label="Approuver">
                                                                                    <DocumentCheckIcon className="w-5 h-5" />
                                                                                </button>
                                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Approuver</div>
                                                                            </div>
                                                                            <div className="relative group">
                                                                                <button onClick={() => setRejectConfirmId(quote.id)} className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200" aria-label="Rejeter">
                                                                                    <XMarkIcon className="w-5 h-5" />
                                                                                </button>
                                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Rejeter</div>
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                    {quote.status === QuoteStatus.APPROVED && (
                                                                        <>
                                                                            <div className="relative group">
                                                                                <span className="p-2 rounded-lg bg-green-500 text-white flex items-center"><DocumentCheckIcon className="w-5 h-5" /></span>
                                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Approuvé</div>
                                                                            </div>
                                                                            <div className="relative group">
                                                                                <button onClick={() => setPendingConfirmId(quote.id)} className="p-2 rounded-lg bg-orange-100 text-orange-700 hover:bg-orange-200" aria-label="Remettre en attente">
                                                                                    <HourglassIcon className="w-5 h-5" />
                                                                                </button>
                                                                                 <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Remettre en attente</div>
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                    {quote.status === QuoteStatus.REJECTED && (
                                                                        <>
                                                                            <div className="relative group">
                                                                                <span className="p-2 rounded-lg bg-red-500 text-white flex items-center"><XMarkIcon className="w-5 h-5" /></span>
                                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Rejeté</div>
                                                                            </div>
                                                                             <div className="relative group">
                                                                                <button onClick={() => setPendingConfirmId(quote.id)} className="p-2 rounded-lg bg-orange-100 text-orange-700 hover:bg-orange-200" aria-label="Remettre en attente">
                                                                                    <HourglassIcon className="w-5 h-5" />
                                                                                </button>
                                                                                <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 pointer-events-none left-1/2 -translate-x-1/2">Remettre en attente</div>
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                </div>

                                                                {/* Confirmation Modals */}
                                                                {(approveConfirmId === quote.id || rejectConfirmId === quote.id || pendingConfirmId === quote.id) && (
                                                                    <div className="absolute right-8 mr-2 top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-1.5 flex items-center space-x-1.5 z-20">
                                                                        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white transform rotate-45"></div>
                                                                        <button onClick={() => {
                                                                            if (approveConfirmId) handleApproveQuote(quote);
                                                                            if (rejectConfirmId) handleRejectQuote(quote);
                                                                            if (pendingConfirmId) handleSetToPendingQuote(quote);
                                                                        }} className="p-1.5 rounded-md bg-green-500 text-white hover:bg-green-600" title="Confirmer">
                                                                            <CheckIcon className="w-5 h-5" />
                                                                        </button>
                                                                        <button onClick={() => { setApproveConfirmId(null); setRejectConfirmId(null); setPendingConfirmId(null); }} className="p-1.5 rounded-md bg-red-500 text-white hover:bg-red-600" title="Annuler">
                                                                            <XMarkIcon className="w-5 h-5" />
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="relative inline-block text-left" ref={openMenuId === quote.id ? menuRef : null}>
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setOpenMenuId(openMenuId === quote.id ? null : quote.id);
                                                                    }}
                                                                    data-menu-opener="true"
                                                                    className="p-2 rounded-lg bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                                                                    aria-label="Plus d'actions"
                                                                >
                                                                    <EllipsisHorizontalIcon className="w-5 h-5" />
                                                                </button>
                                                                {openMenuId === quote.id && (
                                                                    <div className="origin-top-right absolute right-0 mt-2 w-auto bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-10 p-2">
                                                                        <div className="flex items-center space-x-2">
                                                                            <button onClick={() => { handleOpenPreview(quote); setOpenMenuId(null); }} className="flex flex-col items-center p-2 w-20 text-center text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-xs">
                                                                                <ArrowsPointingOutIcon className="w-6 h-6 mb-1 text-blue-500"/>
                                                                                <span className="leading-tight">Détails</span>
                                                                            </button>
                                                                            <button onClick={() => handleConvertToInvoice(quote)} className="flex flex-col items-center p-2 w-20 text-center text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-xs">
                                                                                <DocumentTextIcon className="w-6 h-6 mb-1 text-blue-500"/>
                                                                                <span className="leading-tight">Faire la facture</span>
                                                                            </button>
                                                                            <button onClick={() => handleDuplicateQuote(quote)} className="flex flex-col items-center p-2 w-20 text-center text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-xs">
                                                                                <DocumentDuplicateIcon className="w-6 h-6 mb-1 text-blue-500"/>
                                                                                <span className="leading-tight">Dupliquer le devis</span>
                                                                            </button>
                                                                            <button onClick={() => { handleOpenForm(quote); setOpenMenuId(null); }} className="flex flex-col items-center p-2 w-20 text-center text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-xs">
                                                                                <PencilIcon className="w-6 h-6 mb-1 text-blue-500"/>
                                                                                <span className="leading-tight">Modifier</span>
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                     <tfoot>
                                        <tr className="border-t-2 font-semibold">
                                            <td colSpan={4}></td>
                                            <td className="px-4 py-3">{formatCurrency(totalHT)}</td>
                                            <td colSpan={commercialsToggle ? 3 : 2}></td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                            
                            <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                                <span>Ligne {Math.min((currentPage - 1) * itemsPerPage + 1, sortedQuotes.length)}-{Math.min(currentPage * itemsPerPage, sortedQuotes.length)} sur {sortedQuotes.length}</span>
                                <div className="flex items-center space-x-1">
                                    <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="p-1.5 disabled:opacity-50 border rounded-md"><ChevronDoubleLeftIcon className="w-4 h-4"/></button>
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1.5 disabled:opacity-50 border rounded-md"><ChevronLeftIcon className="w-4 h-4"/></button>
                                    <div className="flex items-center space-x-1">
                                        <span>Page</span>
                                        <select value={currentPage} onChange={e => setCurrentPage(Number(e.target.value))} className="border-slate-300 rounded-md p-1.5 text-sm">
                                            {Array.from({ length: pageCount }, (_, i) => i + 1).map(pageNum => (
                                                <option key={pageNum} value={pageNum}>{pageNum}</option>
                                            ))}
                                        </select>
                                        <span>sur {pageCount}</span>
                                    </div>
                                    <button onClick={() => setCurrentPage(p => Math.min(pageCount, p + 1))} disabled={currentPage === pageCount} className="p-1.5 disabled:opacity-50 border rounded-md"><ChevronRightIcon className="w-4 h-4"/></button>
                                    <button onClick={() => setCurrentPage(pageCount)} disabled={currentPage === pageCount} className="p-1.5 disabled:opacity-50 border rounded-md"><ChevronDoubleRightIcon className="w-4 h-4"/></button>
                                </div>
                            </div>
                        </div>
                    )}
                     {activeTab === 'Commandes' && (
                        <div className="text-center py-16 text-slate-500">
                             <p>La gestion des commandes est en cours d'implémentation.</p>
                        </div>
                    )}
                </div>
            </div>

            {isFormOpen && <QuoteForm quote={editingQuote} onClose={() => setIsFormOpen(false)} />}
            
            {isPreviewOpen && previewQuote && (
                <Modal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} title={`Aperçu: ${previewQuote.quoteNumber}`}>
                    <QuotePreview quote={previewQuote} onValidate={updateQuote} />
                </Modal>
            )}

            {isAutoFollowUpModalOpen && <AutoFollowUpModal onClose={() => setIsAutoFollowUpModalOpen(false)} />}
            
            {isInvoiceFormOpen && <InvoiceForm invoice={editingInvoice} onClose={() => setIsInvoiceFormOpen(false)} />}

            {isEmailModalOpen && emailData && (
                <SendEmailModal
                    isOpen={isEmailModalOpen}
                    onClose={() => setIsEmailModalOpen(false)}
                    initialEmailData={emailData}
                />
            )}
        </div>
    );
};

export default QuoteList;
