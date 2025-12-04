import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Invoice, InvoiceStatus } from '../../types';
import InvoiceForm from '../forms/InvoiceForm';
import Modal from '../ui/Modal';
import InvoicePreview from '../previews/InvoicePreview';
import { useCompanyInfo } from '../../context/CompanyInfoContext';
import { generateInvoiceEmailContent } from '../../services/emailService';
import SendEmailModal from '../modals/SendEmailModal';
import RecouvrementModal from '../modals/RecouvrementModal';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const EllipsisVerticalIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" /></svg>);
const Cog6ToothIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.95.548.056 1.04.515 1.04 1.083 0 .524-.37.97-1.02.99-1.29.04-2.32.96-2.58 2.15-.17.85-.24 1.72-.24 2.62 0 .82.06 1.6.17 2.36.25 1.25.79 2.33 1.6 3.14.8 1 1.8 1.8 2.8 2.45 1.2.6 2.5.95 3.8.95 1.4 0 2.7-.4 3.8-1.1.9-.6 1.8-1.4 2.5-2.4.8-1 1.3-2.1 1.6-3.3.1-.7.2-1.5.2-2.3 0-.9-.08-1.77-.25-2.65-.25-1.2-.78-2.17-1.58-3.15-.8-1-1.8-1.8-2.8-2.45-1.2-.6-2.5-.9-3.8-.95a4.5 4.5 0 00-1.42.23l-.33-1.12c-.2-.67-.83-1.12-1.5-1.12zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const ExclamationTriangleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>);
const DocumentMagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.75a3.75 3.75 0 10-7.5 0 3.75 3.75 0 007.5 0z" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5 7.5" /></svg>);
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const ChevronDoubleLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>);
const ChevronDoubleRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>);
const ArrowsPointingOutIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" /></svg>);
const DocumentDuplicateIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const AvoirIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const ExportRecipesIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>);
const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>);
const CurrencyEuroIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>);
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);
const EllipsisHorizontalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
);


const MenuItem: React.FC<{ icon: React.ElementType, label: string, onClick: () => void, iconColorClass?: string }> = ({ icon: Icon, label, onClick, iconColorClass = 'text-slate-600' }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center p-2 w-28 h-24 text-center text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-xs"
    >
      <Icon className={`w-6 h-6 mb-1 ${iconColorClass}`}/>
      <span className="leading-tight">{label}</span>
    </button>
);


const InvoiceList: React.FC = () => {
    const { invoices, addInvoice, updateInvoice } = useData();
    const { companyInfo } = useCompanyInfo();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | Omit<Invoice, 'id'> | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);

    const [activeTab, setActiveTab] = useState('Synthèse');
    const [overdueOnly, setOverdueOnly] = useState(false);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
    const exportMenuRef = useRef<HTMLDivElement>(null);
    const [paymentConfirmId, setPaymentConfirmId] = useState<string | null>(null);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
    const [emailData, setEmailData] = useState<{ to: string; subject: string; body: string; attachmentName: string; } | null>(null);
    const [recouvrementInvoice, setRecouvrementInvoice] = useState<Invoice | null>(null);
    const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');


    const [filters, setFilters] = useState({
        invoiceNumber: '',
        client: '',
        date: '',
        ttc: '',
        resteTTC: '',
        echeance: '',
    });
    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
             if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
                setIsExportMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const filteredInvoices = useMemo(() => {
        const todayForDemo = new Date('2025-10-01');

        let items = [...invoices];
        
        items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
        if (activeTab === 'Synthèse') {
            if (statusFilter !== 'all') {
                items = items.filter(i => i.status === statusFilter);
            }
        }

        if (activeTab === 'Non payées') {
            items = items.filter(i => i.status === InvoiceStatus.SENT || i.status === InvoiceStatus.OVERDUE || i.status === InvoiceStatus.DRAFT);
        }
        
        if (overdueOnly) {
            items = items.filter(i => new Date(i.dueDate) < todayForDemo && i.status !== InvoiceStatus.PAID);
        }

        if(activeTab === 'Non payées') {
            items = items.filter(i => {
                const totalTTC = (i.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0) * (1 + i.tva / 100));
                const resteTTC = i.status === InvoiceStatus.PAID ? 0 : totalTTC;

                return (
                    i.invoiceNumber.toLowerCase().includes(filters.invoiceNumber.toLowerCase()) &&
                    i.client.name.toLowerCase().includes(filters.client.toLowerCase()) &&
                    new Date(i.date).toLocaleDateString('fr-FR').includes(filters.date) &&
                    totalTTC.toString().includes(filters.ttc) &&
                    resteTTC.toString().includes(filters.resteTTC) &&
                    new Date(i.dueDate).toLocaleDateString('fr-FR').includes(filters.echeance)
                );
            });
        }


        return items;
    }, [invoices, activeTab, overdueOnly, filters, statusFilter]);
    
    const paginatedInvoices = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredInvoices.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredInvoices, currentPage, itemsPerPage]);
    
    const pageCount = Math.ceil(filteredInvoices.length / itemsPerPage);

    const handleToggleMenu = (invoiceId: string) => {
        setOpenMenuId(prev => (prev === invoiceId ? null : invoiceId));
    };

    const handleOpenForm = (invoice: Invoice | Omit<Invoice, 'id'> | null = null) => {
        setEditingInvoice(invoice);
        setIsFormOpen(true);
        setOpenMenuId(null);
    };

    const handleOpenPreview = (invoice: Invoice) => {
        setPreviewInvoice(invoice);
        setIsPreviewOpen(true);
        setOpenMenuId(null);
    };
    
    const handleSendEmail = (invoice: Invoice) => {
        const { subject, body } = generateInvoiceEmailContent(invoice, companyInfo);
        setEmailData({
            to: invoice.client.email,
            subject,
            body,
            attachmentName: `Facture_${invoice.invoiceNumber.replace(/[^a-zA-Z0-9-]/g, '_')}.pdf`
        });
        setIsEmailModalOpen(true);
        setOpenMenuId(null);
    };
    
    const handleMarkAsPaid = (invoiceToPay: Invoice) => {
        updateInvoice({ ...invoiceToPay, status: InvoiceStatus.PAID });
        setPaymentConfirmId(null);
    };

    const handleDuplicateInvoice = (invoiceToDuplicate: Invoice) => {
        const nextInvoiceNumber = `FAC${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
        const newInvoiceData: Omit<Invoice, 'id'> = {
            ...invoiceToDuplicate,
            invoiceNumber: nextInvoiceNumber,
            status: InvoiceStatus.DRAFT,
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            lineItems: invoiceToDuplicate.lineItems.map(li => ({ ...li, id: `new-${Date.now()}-${Math.random()}` })),
        };
        handleOpenForm(newInvoiceData);
        setOpenMenuId(null);
    };

    const handleCreatePartialCreditNote = (invoiceToCredit: Invoice) => {
        const nextCreditNoteNumber = `AVOIR-${invoiceToCredit.invoiceNumber}`;
        const newCreditNoteData: Omit<Invoice, 'id'> = {
            invoiceNumber: nextCreditNoteNumber,
            client: invoiceToCredit.client,
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            lineItems: invoiceToCredit.lineItems.map(li => ({ ...li, id: `cn-li-${Date.now()}-${Math.random()}`, quantity: 0 })),
            status: InvoiceStatus.DRAFT,
            tva: invoiceToCredit.tva,
            quoteId: invoiceToCredit.quoteId,
        };
        handleOpenForm(newCreditNoteData);
        setOpenMenuId(null);
    };

    const handleCreateGlobalCreditNote = (invoiceToCredit: Invoice) => {
        const nextCreditNoteNumber = `AVOIR-${invoiceToCredit.invoiceNumber}`;
        const newCreditNoteData: Omit<Invoice, 'id'> = {
            invoiceNumber: nextCreditNoteNumber,
            client: invoiceToCredit.client,
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            lineItems: invoiceToCredit.lineItems.map(li => ({ ...li, id: `cn-li-${Date.now()}-${Math.random()}` })),
            status: InvoiceStatus.DRAFT,
            tva: invoiceToCredit.tva,
            quoteId: invoiceToCredit.quoteId,
        };
        handleOpenForm(newCreditNoteData);
        setOpenMenuId(null);
    };


    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const summaryTabs = [
        { name: 'Synthèse', icon: DocumentTextIcon, date: '01/06/2025 au 31/10/2025' },
        { name: 'Non payées', icon: ExclamationTriangleIcon },
        { name: 'Détails', icon: DocumentMagnifyingGlassIcon },
        { name: 'A émettre', icon: CalendarDaysIcon },
    ];
    
    const totals = useMemo(() => {
        return filteredInvoices.reduce((acc, invoice) => {
            const ttc = invoice.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * (1 + invoice.tva / 100);
            const reste = invoice.status === InvoiceStatus.PAID ? 0 : ttc;
            
            acc.ttc += ttc;
            acc.resteTTC += reste;
            return acc;
        }, { ttc: 0, resteTTC: 0 });
    }, [filteredInvoices]);

    const synthTotals = useMemo(() => {
        return invoices.reduce((acc, invoice) => {
            const ht = invoice.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
            const ttc = ht * (1 + invoice.tva/100);
            const reste = invoice.status === InvoiceStatus.PAID ? 0 : ttc;
            acc.ht += ht;
            acc.ttc += ttc;
            acc.resteTTC += reste;
            return acc;
        }, { ht: 0, ttc: 0, resteTTC: 0 });
    }, [invoices]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">
                    Devis & Factures <span className="text-slate-400 font-medium">&gt;</span> Factures
                </h1>
                <div className="flex items-center space-x-2">
                    <Link to="/parametres/personnalisation" className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-100 flex items-center">
                        <Cog6ToothIcon className="w-5 h-5 mr-2"/>
                        Personnaliser vos factures
                    </Link>
                    <button
                        onClick={() => handleOpenForm()}
                        className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center shadow-sm text-sm"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Ajouter une facture
                    </button>
                     <button className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-100 flex items-center">
                        <span className="mr-2">01/06/2025 - 31/10/2025</span>
                        <CalendarDaysIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {summaryTabs.map(tab => (
                    <button 
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name)}
                        className={`p-3 rounded-t-lg flex flex-col justify-between text-left transition-all duration-200 ${activeTab === tab.name ? 'bg-white shadow-md' : 'bg-slate-200/80 hover:bg-slate-300'}`}
                    >
                         <div className="flex items-start space-x-3">
                            <div className={`p-2 rounded-md ${activeTab === tab.name ? 'bg-white' : 'bg-white'}`}>
                                <tab.icon className={`w-6 h-6 ${activeTab === tab.name ? 'text-blue-500' : 'text-slate-500'}`} />
                            </div>
                            <h3 className={`font-semibold ${activeTab === tab.name ? 'text-slate-800' : 'text-slate-600'}`}>{tab.name}</h3>
                         </div>
                         {tab.date && <p className="text-xs text-slate-500 mt-1 pl-1">{tab.date}</p>}
                    </button>
                ))}
            </div>
            
            {activeTab === 'Synthèse' && (
                <div className="bg-white rounded-b-lg rounded-tr-lg shadow-md border border-slate-200 -mt-6">
                    <div className="p-4 flex justify-between items-center border-b">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                                <input type="search" placeholder="Rechercher dans le tableau" className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm" />
                            </div>
                             <div className="relative">
                                <select
                                    id="status-filter"
                                    value={statusFilter}
                                    onChange={e => {
                                        setStatusFilter(e.target.value as InvoiceStatus | 'all');
                                        setCurrentPage(1);
                                    }}
                                    className="appearance-none w-full sm:w-48 pl-3 pr-8 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                                >
                                    <option value="all">Tous les statuts</option>
                                    {Object.values(InvoiceStatus).map(status => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                                <ChevronDownIcon className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800">Filtres avancés</a>
                            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-800">Export</a>
                        </div>
                        <div className="relative" ref={exportMenuRef}>
                            <button onClick={() => setIsExportMenuOpen(!isExportMenuOpen)} className="bg-blue-100/80 text-blue-700 font-semibold py-2 px-4 rounded-md text-sm flex items-center space-x-2 shadow-sm hover:bg-blue-200/80">
                                <ExportRecipesIcon className="w-5 h-5"/>
                                <span>Exporter les recettes</span>
                                <ChevronDownIcon className="w-4 h-4" />
                            </button>
                            {isExportMenuOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border z-10">
                                    <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Exporter la vue (CSV)</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Export comptable (CSV)</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Journal des ventes (PDF)</a>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50">
                                <tr className="border-b">
                                    <th className="p-3 text-left font-medium text-slate-500">N° facture</th>
                                    <th className="p-3 text-left font-medium text-slate-500">Date facture</th>
                                    <th className="p-3 text-left font-medium text-slate-500">Client</th>
                                    <th className="p-3 text-right font-medium text-slate-500">HT</th>
                                    <th className="p-3 text-right font-medium text-slate-500">TTC</th>
                                    <th className="p-3 text-right font-medium text-slate-500">Paiement(s)</th>
                                    <th className="p-3 text-right font-medium text-slate-500">Reste TTC</th>
                                    <th className="w-40 p-3"></th>
                                </tr>
                            </thead>
                             <tbody className="bg-white divide-y divide-slate-100">
                                {paginatedInvoices.map(invoice => {
                                    const ht = invoice.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
                                    const ttc = ht * (1 + invoice.tva / 100);
                                    const resteTTC = invoice.status === InvoiceStatus.PAID ? 0 : ttc;
                                    let iconBg = 'bg-blue-100';
                                    let iconColor = 'text-blue-500';
                                    if(invoice.status === InvoiceStatus.DRAFT) {
                                        iconBg = 'bg-orange-100';
                                        iconColor = 'text-orange-500';
                                    }

                                    return (
                                        <tr key={invoice.id} className="hover:bg-slate-50">
                                            <td className="px-4 py-2 flex items-center space-x-3">
                                                 <div className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center`}>
                                                    <DocumentTextIcon className={`w-5 h-5 ${iconColor}`} />
                                                 </div>
                                                <span className="font-semibold text-slate-700">{invoice.invoiceNumber}</span>
                                            </td>
                                            <td className="p-3 text-slate-600">{new Date(invoice.date).toLocaleDateString('fr-FR')}</td>
                                            <td className="p-3 text-blue-600 font-medium">{invoice.client.name}</td>
                                            <td className="p-3 text-slate-600 text-right">{formatCurrency(ht)}</td>
                                            <td className="p-3 text-slate-600 text-right">
                                                {formatCurrency(ttc)}
                                                {invoice.status === InvoiceStatus.DRAFT && <ClockIcon className="w-4 h-4 inline-block ml-1 text-orange-500" />}
                                            </td>
                                            <td className="p-3 text-slate-600 text-right"></td>
                                            <td className="p-3 font-semibold text-slate-800 text-right">{formatCurrency(resteTTC)}</td>
                                            <td className="p-3 text-right">
                                                <div className="flex items-center justify-end space-x-2">
                                                    <div className="relative group">
                                                        <button onClick={() => handleSendEmail(invoice)} className="p-2 rounded-md bg-blue-500 text-white shadow-sm hover:bg-blue-600">
                                                            <PaperAirplaneIcon className="w-5 h-5" />
                                                        </button>
                                                        <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none left-1/2 -translate-x-1/2 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-slate-800">
                                                            Envoyer la facture
                                                        </div>
                                                    </div>
                                                    <div className="relative">
                                                        {invoice.status === InvoiceStatus.PAID ? (
                                                            <div className="p-2 rounded-md bg-green-500 text-white cursor-default" title="Facture payée">
                                                                <CheckIcon className="w-5 h-5" />
                                                            </div>
                                                        ) : (
                                                            <button 
                                                                onClick={() => setPaymentConfirmId(invoice.id === paymentConfirmId ? null : invoice.id)} 
                                                                className="p-2 rounded-md bg-green-500 text-white shadow-sm hover:bg-green-600"
                                                                title="Marquer comme payée"
                                                            >
                                                                <CurrencyEuroIcon className="w-5 h-5" />
                                                            </button>
                                                        )}
                                                        {paymentConfirmId === invoice.id && invoice.status !== InvoiceStatus.PAID && (
                                                            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-1.5 flex items-center space-x-1.5 z-20">
                                                                <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white transform rotate-45"></div>
                                                                <button onClick={() => handleMarkAsPaid(invoice)} className="p-1.5 rounded-md bg-green-500 text-white hover:bg-green-600" title="Confirmer">
                                                                    <CheckIcon className="w-5 h-5" />
                                                                </button>
                                                                <button onClick={() => setPaymentConfirmId(null)} className="p-1.5 rounded-md bg-red-500 text-white hover:bg-red-600" title="Annuler">
                                                                    <XMarkIcon className="w-5 h-5" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="relative" ref={openMenuId === invoice.id ? menuRef : null}>
                                                        <button onClick={() => handleToggleMenu(invoice.id)} className="p-2 rounded-md bg-slate-300 text-slate-700 shadow-sm hover:bg-slate-400">
                                                            <EllipsisHorizontalIcon className="w-5 h-5" />
                                                        </button>
                                                        {openMenuId === invoice.id && (
                                                            <div className="origin-top-right absolute right-0 mt-2 p-2 w-auto rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                                                                <div className="grid grid-cols-3 gap-1" style={{width: '26rem'}}>
                                                                    <MenuItem icon={ArrowsPointingOutIcon} label="Détails" onClick={() => handleOpenPreview(invoice)} />
                                                                    <MenuItem icon={PaperAirplaneIcon} label="Envoyer par email" onClick={() => handleSendEmail(invoice)} iconColorClass="text-green-500" />
                                                                    <MenuItem icon={DocumentDuplicateIcon} label="Dupliquer la facture" onClick={() => handleDuplicateInvoice(invoice)} />
                                                                    <MenuItem icon={AvoirIcon} label="Faire un avoir partiel" onClick={() => handleCreatePartialCreditNote(invoice)} iconColorClass="text-red-500" />
                                                                    <MenuItem icon={AvoirIcon} label="Faire un avoir global" onClick={() => handleCreateGlobalCreditNote(invoice)} iconColorClass="text-red-500" />
                                                                    <MenuItem icon={PencilIcon} label="Modifier la facture" onClick={() => handleOpenForm(invoice)} iconColorClass="text-blue-500" />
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
                                <tr className="bg-slate-100/80 border-t-2 font-semibold">
                                    <td colSpan={3}></td>
                                    <td className="p-3 text-right">{formatCurrency(synthTotals.ht)}</td>
                                    <td className="p-3 text-right">{formatCurrency(synthTotals.ttc)}</td>
                                    <td className="p-3 text-right"></td>
                                    <td className="p-3 text-right">{formatCurrency(synthTotals.resteTTC)}</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                     <div className="flex justify-between items-center p-4 text-sm text-slate-600">
                        <div>Ligne {Math.min((currentPage - 1) * itemsPerPage + 1, filteredInvoices.length)}-{Math.min(currentPage * itemsPerPage, filteredInvoices.length)} sur {filteredInvoices.length}</div>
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

            {activeTab === 'Non payées' && (
                <div className="bg-white rounded-b-lg rounded-tr-lg shadow-md border border-slate-200 -mt-6">
                    <div className="p-4 flex justify-between items-center border-b">
                        <div className="flex items-center space-x-4">
                            <button className="text-sm font-medium text-slate-600 hover:text-slate-800">Export</button>
                        </div>
                        <div className="flex items-center space-x-4">
                            <label htmlFor="overdue-toggle" className="flex items-center cursor-pointer text-sm font-medium text-slate-600">
                               <span>Échéance dépassée uniquement</span>
                                <div className="relative ml-3">
                                    <input
                                        type="checkbox"
                                        id="overdue-toggle"
                                        className="sr-only"
                                        checked={overdueOnly}
                                        onChange={(e) => setOverdueOnly(e.target.checked)}
                                    />
                                    <div className={`block w-12 h-7 rounded-full transition-colors ${overdueOnly ? 'bg-gray-400' : 'bg-gray-400'}`}></div>
                                    <div className={`dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform flex items-center justify-center text-xs font-bold ${overdueOnly ? 'translate-x-5 text-green-600' : 'translate-x-0 text-slate-600'}`}>{overdueOnly ? 'Oui' : 'Non'}</div>
                                </div>
                            </label>
                            <button className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-md text-sm flex items-center space-x-2 shadow-sm hover:bg-blue-600">
                                <Cog6ToothIcon className="w-5 h-5"/>
                                <span>Configurer la relance automatique</span>
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-white">
                                <tr className="border-b">
                                    <th className="p-2 text-left font-medium text-slate-500">N° facture</th>
                                    <th className="p-2 text-left font-medium text-slate-500">Client</th>
                                    <th className="p-2 text-left font-medium text-slate-500">Date facture</th>
                                    <th className="p-2 text-left font-medium text-slate-500">TTC</th>
                                    <th className="p-2 text-left font-medium text-slate-500">Reste TTC</th>
                                    <th className="p-2 text-left font-medium text-slate-500"><div className="flex items-center">Echeance <ChevronDownIcon className="w-4 h-4 text-blue-500 ml-1" /></div></th>
                                    <th className="p-2 text-left font-medium text-slate-500">Relances</th>
                                    <th className="p-2"></th>
                                </tr>
                                <tr className="border-b">
                                    <td className="p-2"><input type="text" name="invoiceNumber" value={filters.invoiceNumber} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"><input type="text" name="client" value={filters.client} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"><input type="text" name="date" value={filters.date} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"><input type="text" name="ttc" value={filters.ttc} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"><input type="text" name="resteTTC" value={filters.resteTTC} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"><input type="text" name="echeance" value={filters.echeance} onChange={handleFilterChange} className="w-full border-slate-300 rounded-md p-1 text-sm"/></td>
                                    <td className="p-2"></td>
                                    <td className="p-2"></td>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-100">
                                {paginatedInvoices.map(invoice => {
                                    const totalTTC = invoice.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0) * (1 + invoice.tva / 100);
                                    const resteTTC = invoice.status === InvoiceStatus.PAID ? 0 : totalTTC;
                                    const isOverdue = new Date(invoice.dueDate) < new Date('2025-10-01') && invoice.status !== InvoiceStatus.PAID;
                                    
                                    const isDraft = invoice.status === InvoiceStatus.DRAFT;
                                    let icon;
                                    if (isDraft || isOverdue) {
                                        icon = <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center"><ClockIcon className="w-5 h-5 text-orange-500"/></div>
                                    } else {
                                        icon = <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"><DocumentTextIcon className="w-5 h-5 text-blue-500"/></div>
                                    }

                                    return (
                                    <tr key={invoice.id} className="hover:bg-slate-50">
                                        <td className="px-4 py-2 flex items-center space-x-3">
                                            {icon}
                                            <span className="font-semibold text-blue-600">{invoice.invoiceNumber}</span>
                                        </td>
                                        <td className="px-2 py-2 text-blue-600 font-medium">{invoice.client.name}</td>
                                        <td className="px-2 py-2 text-slate-600">{new Date(invoice.date).toLocaleDateString('fr-FR')}</td>
                                        <td className="px-2 py-2 text-slate-600 text-right">{formatCurrency(totalTTC)}</td>
                                        <td className="px-2 py-2 font-semibold text-slate-800 text-right">{formatCurrency(resteTTC)}</td>
                                        <td className="px-2 py-2 text-slate-600">
                                            <div className="flex items-center">
                                                {isOverdue && <ExclamationTriangleIcon className="w-5 h-5 text-red-500 mr-2" />}
                                                {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}
                                            </div>
                                        </td>
                                        <td className="px-2 py-2 text-slate-600">
                                            {isOverdue ? <a href="#" className="text-blue-600 hover:underline">Ajouter une relance</a> : 'Facture importée'}
                                        </td>
                                        <td className="px-2 py-2 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <div className="relative group">
                                                    <button onClick={() => handleSendEmail(invoice)} className="p-2 rounded-md bg-blue-500 text-white shadow-sm hover:bg-blue-600">
                                                        <PaperAirplaneIcon className="w-5 h-5" />
                                                    </button>
                                                     <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none left-1/2 -translate-x-1/2 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-slate-800">
                                                        Envoyer la facture
                                                    </div>
                                                </div>

                                                <div className="relative">
                                                    <button onClick={() => setPaymentConfirmId(invoice.id === paymentConfirmId ? null : invoice.id)} className="p-2 rounded-md bg-green-500 text-white shadow-sm hover:bg-green-600" title="Marquer comme payée">
                                                        <CurrencyEuroIcon className="w-5 h-5" />
                                                    </button>
                                                    {paymentConfirmId === invoice.id && (
                                                        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-1.5 flex items-center space-x-1.5 z-20">
                                                            <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white transform rotate-45"></div>
                                                            <button onClick={() => handleMarkAsPaid(invoice)} className="p-1.5 rounded-md bg-green-500 text-white hover:bg-green-600" title="Confirmer">
                                                                <CheckIcon className="w-5 h-5" />
                                                            </button>
                                                            <button onClick={() => setPaymentConfirmId(null)} className="p-1.5 rounded-md bg-red-500 text-white hover:bg-red-600" title="Annuler">
                                                                <XMarkIcon className="w-5 h-5" />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                {isOverdue ? (
                                                    <button 
                                                        onClick={() => setRecouvrementInvoice(invoice)}
                                                        className="bg-red-500 text-white text-xs font-bold py-1 px-3 rounded-md shadow-sm hover:bg-red-600"
                                                    >
                                                        Recouvrement
                                                    </button>
                                                ) : (
                                                    <div className="w-9 h-9 rounded-md bg-slate-200"></div>
                                                )}

                                                <div className="relative" ref={openMenuId === invoice.id ? menuRef : null}>
                                                    <button onClick={() => handleToggleMenu(invoice.id)} className="p-2 rounded-md bg-slate-300 text-slate-700 shadow-sm hover:bg-slate-400">
                                                        <EllipsisHorizontalIcon className="w-5 h-5"/>
                                                    </button>
                                                    {openMenuId === invoice.id && (
                                                        <div className="origin-top-right absolute right-0 mt-2 p-2 w-auto rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                                                            <div className="grid grid-cols-3 gap-1" style={{width: '26rem'}}>
                                                                <MenuItem icon={ArrowsPointingOutIcon} label="Détails" onClick={() => handleOpenPreview(invoice)} />
                                                                <MenuItem icon={PaperAirplaneIcon} label="Envoyer par email" onClick={() => handleSendEmail(invoice)} iconColorClass="text-green-500" />
                                                                <MenuItem icon={DocumentDuplicateIcon} label="Dupliquer la facture" onClick={() => handleDuplicateInvoice(invoice)} />
                                                                <MenuItem icon={AvoirIcon} label="Faire un avoir partiel" onClick={() => handleCreatePartialCreditNote(invoice)} iconColorClass="text-red-500" />
                                                                <MenuItem icon={AvoirIcon} label="Faire un avoir global" onClick={() => handleCreateGlobalCreditNote(invoice)} iconColorClass="text-red-500" />
                                                                <MenuItem icon={PencilIcon} label="Modifier la facture" onClick={() => handleOpenForm(invoice)} iconColorClass="text-blue-500" />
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
                                <tr className="bg-slate-50/80 border-t-2 font-semibold">
                                    <td colSpan={3}></td>
                                    <td className="px-2 py-3 text-right">{formatCurrency(totals.ttc)}</td>
                                    <td className="px-2 py-3 text-right">{formatCurrency(totals.resteTTC)}</td>
                                    <td colSpan={4}></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                     <div className="flex justify-between items-center p-4 text-sm text-slate-600">
                        <div>Ligne {Math.min((currentPage - 1) * itemsPerPage + 1, filteredInvoices.length)}-{Math.min(currentPage * itemsPerPage, filteredInvoices.length)} sur {filteredInvoices.length}</div>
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
            
            {(activeTab === 'Détails' || activeTab === 'A émettre') && (
                 <div className="bg-white rounded-b-lg rounded-tr-lg shadow-md border border-slate-200 -mt-6 p-8 text-center text-slate-500 min-h-[400px] flex items-center justify-center">
                    <p>Contenu pour "{activeTab}" à implémenter.</p>
                </div>
            )}


            {isFormOpen && <InvoiceForm invoice={editingInvoice} onClose={() => setIsFormOpen(false)} />}
            
            {isPreviewOpen && previewInvoice && (
                <Modal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} title={`Aperçu: ${previewInvoice.invoiceNumber}`}>
                    <InvoicePreview invoice={previewInvoice} />
                </Modal>
            )}

            {isEmailModalOpen && emailData && (
                <SendEmailModal
                    isOpen={isEmailModalOpen}
                    onClose={() => setIsEmailModalOpen(false)}
                    initialEmailData={emailData}
                />
            )}
            
            {recouvrementInvoice && (
                <RecouvrementModal 
                    invoice={recouvrementInvoice}
                    onClose={() => setRecouvrementInvoice(null)}
                />
            )}
        </div>
    );
};

export default InvoiceList;