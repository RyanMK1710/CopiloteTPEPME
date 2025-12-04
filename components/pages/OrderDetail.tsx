import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Quote, QuoteStatus, Invoice, InvoiceStatus } from '../../types';
import Modal from '../ui/Modal';
import QuotePreview from '../previews/QuotePreview';
import InvoicePreview from '../previews/InvoicePreview';
import InvoiceForm from '../forms/InvoiceForm';

// Icons
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>);
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>);
const CreditCardIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.5 3.75h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>);
const EllipsisVerticalIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" /></svg>);
const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" /></svg>);
const BriefcaseIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 12h6m-6 5.25h6M5.25 6.75h.008v.008H5.25V6.75zm.75 4.5h.008v.008H6v-4.5zm0 5.25h.008v.008H6v-5.25z" /></svg>);
const ArrowsPointingOutIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" /></svg>);
const DocumentDuplicateIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>);
const EraserIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5-7.5-7.5 7.5-7.5z" transform="rotate(45 12 12)" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.375 12.375l5.25-5.25m6.75 12.75l-5.25-5.25M6 18l.75-.75M17.25 6.75l-.75.75" /></svg>);


const InfoCard: React.FC<{ order: any }> = ({ order }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-full">
        <h3 className="text-lg font-semibold mb-4">Informations</h3>
        <div className="text-sm space-y-2 text-slate-600">
            <p><span className="font-semibold text-slate-800">Période:</span> Du {new Date(order.startDate).toLocaleDateString('fr-FR')} au --</p>
            <p><span className="font-semibold text-slate-800">Commercial:</span> {order.salesperson}</p>
            <p><span className="font-semibold text-slate-800">Prélèvement automatique:</span> Non</p>
            <p><span className="font-semibold text-slate-800">Projet:</span> 2025-1 Projet démo</p>
            <p><span className="font-semibold text-slate-800">Fichier joint:</span> Non</p>
        </div>
    </div>
);

const CommentsCard: React.FC = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-full">
         <label htmlFor="comments" className="text-lg font-semibold mb-4 block">Commentaires</label>
         <textarea id="comments" rows={5} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-brand-500 focus:border-brand-500"></textarea>
    </div>
);

const TotalCard: React.FC<{ total: number }> = ({ total }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 text-center">
        <h3 className="text-sm font-semibold uppercase text-slate-500">Total commande</h3>
        <p className="text-4xl font-bold text-slate-800 mt-2">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(total)}
        </p>
    </div>
);

const Card: React.FC<{ title: string; children?: React.ReactNode; onAdd?: () => void }> = ({ title, children, onAdd }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            {onAdd && (
                <button onClick={onAdd} className="text-brand-600 hover:bg-brand-100 rounded-full p-1">
                    <PlusIcon className="w-6 h-6" />
                </button>
            )}
        </div>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const OrderDetail: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const { orders, invoices, quotes, updateQuote } = useData();
    const order = orders.find(o => o.id === orderId);

    const [isQuotePreviewOpen, setIsQuotePreviewOpen] = useState(false);
    const [selectedQuoteForPreview, setSelectedQuoteForPreview] = useState<Quote | null>(null);
    const [isInvoicePreviewOpen, setIsInvoicePreviewOpen] = useState(false);
    const [selectedInvoiceForPreview, setSelectedInvoiceForPreview] = useState<Invoice | null>(null);
    const [isInvoiceFormOpen, setIsInvoiceFormOpen] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | Omit<Invoice, 'id'> | null>(null);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);
    
    const handleOpenNewInvoiceModal = () => {
        if (order) {
            setEditingInvoice({
                invoiceNumber: `FAC${new Date().getFullYear()}-${String(invoices.length + 1).padStart(4, '0')}`,
                client: order.client,
                date: new Date().toISOString().split('T')[0],
                dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                lineItems: [],
                status: InvoiceStatus.DRAFT,
                tva: 20,
            });
            setIsInvoiceFormOpen(true);
        }
    };

    const handleOpenEditInvoiceModal = (invoiceToEdit: Invoice) => {
        setEditingInvoice(invoiceToEdit);
        setIsInvoiceFormOpen(true);
        setOpenMenuId(null);
    };

    const handleCloseInvoiceForm = () => {
        setIsInvoiceFormOpen(false);
        setEditingInvoice(null);
    };

    const handleOpenQuotePreviewModal = (quote: Quote) => {
        setSelectedQuoteForPreview(quote);
        setIsQuotePreviewOpen(true);
    };

    const handleCloseQuotePreviewModal = () => {
        setSelectedQuoteForPreview(null);
        setIsQuotePreviewOpen(false);
    };
    
    const handleOpenInvoicePreviewModal = (invoice: Invoice) => {
        setSelectedInvoiceForPreview(invoice);
        setIsInvoicePreviewOpen(true);
        setOpenMenuId(null);
    };

    const handleCloseInvoicePreviewModal = () => {
        setSelectedInvoiceForPreview(null);
        setIsInvoicePreviewOpen(false);
    };

    const handleValidateQuote = (quoteToValidate: Quote) => {
        updateQuote({ ...quoteToValidate, status: QuoteStatus.APPROVED, validationDate: new Date().toISOString().split('T')[0], }); 
        handleCloseQuotePreviewModal(); 
    };

    const relatedInvoices = [
        invoices.find(i => i.invoiceNumber === "F20251004-10002#DEMO#"),
        invoices.find(i => i.invoiceNumber === "F20250901-10001#DEMO#")
    ].filter((i): i is Invoice => !!i);

    const relatedQuote = quotes.find(q => q.quoteNumber === "101" && q.client.id === order?.client.id);

    if (!order) {
        return <div className="text-center py-10">Commande non trouvée.</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center text-xl font-bold text-slate-800 flex-wrap">
                    <Link to={`/clients/${order.client.id}`} className="text-slate-400 hover:text-slate-600">{order.client.name}</Link>
                    <ChevronRightIcon className="w-5 h-5 mx-2 text-slate-400" />
                    <Link to="/devis" className="text-slate-400 hover:text-slate-600">Commandes</Link>
                    <ChevronRightIcon className="w-5 h-5 mx-2 text-slate-400" />
                    <span className="text-slate-800">{order.orderNumber}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <button className="bg-sky-100 text-sky-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-sky-200">Clôturer manuellement</button>
                    <button className="bg-brand-600 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-brand-700 flex items-center">
                        <PencilIcon className="w-4 h-4 mr-2" />
                        Modifier
                    </button>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Left side (2/3) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InfoCard order={order} />
                        <CommentsCard />
                    </div>
                    
                    <Card title="Devis" onAdd={() => {}}>
                         {relatedQuote ? (
                            <button onClick={() => handleOpenQuotePreviewModal(relatedQuote)} className="w-full text-left">
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-md hover:bg-slate-100 transition-colors">
                                    <div className="flex items-center">
                                       <DocumentTextIcon className="w-8 h-8 text-blue-500 mr-3" />
                                       <div>
                                           <p className="font-semibold text-brand-600">Devis #101 Devis #1 signé</p>
                                           <p className="text-sm text-slate-500">{new Date(relatedQuote.date).toLocaleDateString('fr-FR')}</p>
                                       </div>
                                    </div>
                                    <span className="font-semibold text-slate-700">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(order.quoteAmountHT)}</span>
                                </div>
                            </button>
                         ) : (
                             <p className="text-sm text-slate-500">Aucun devis associé.</p>
                         )}
                    </Card>

                    <Card title="Documents" onAdd={() => {}}>
                        <p className="text-sm text-slate-500">Aucun document pour cette commande.</p>
                    </Card>

                     <Card title="Commande(s) fournisseur(s)" onAdd={() => {}}>
                         <p className="text-sm text-slate-500">Aucune</p>
                    </Card>
                    
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                            <h3 className="text-lg font-semibold">Livraison de la commande</h3>
                            <div className="flex items-center space-x-2 text-sm bg-slate-100 p-2 rounded-md">
                               <span>Prévue le 04/10/2025</span>
                               <CalendarDaysIcon className="w-5 h-5 text-slate-500" />
                               <div className="w-6 h-6 bg-green-100 text-green-600 flex items-center justify-center rounded-md border border-green-200">
                                 <CheckIcon className="w-5 h-5" />
                               </div>
                            </div>
                        </div>
                        <div>
                           <h4 className="font-semibold text-sm mb-2">Produits à livrer</h4>
                           <p className="text-sm text-slate-600">2,00x Merchandise démo</p>
                        </div>
                         <div>
                           <h4 className="font-semibold text-sm mb-2 flex justify-between items-center">
                               Bons de livraison
                                <button className="text-brand-600 hover:bg-brand-100 rounded-full p-1 -mr-1">
                                    <PlusIcon className="w-5 h-5" />
                                </button>
                           </h4>
                        </div>
                    </div>

                </div>

                {/* Right side (1/3) */}
                <div className="space-y-6">
                    <TotalCard total={order.totalAmountHT} />
                    
                    <Card title="Factures" onAdd={handleOpenNewInvoiceModal}>
                        {relatedInvoices.map((invoice) => {
                             const total = invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
                             const Icon = invoice.invoiceNumber.includes("F20251004") ? DocumentTextIcon : BriefcaseIcon;
                             const iconColor = invoice.invoiceNumber.includes("F20251004") ? 'text-cyan-500' : 'text-orange-500';

                            return (
                                <div key={invoice.id} className="relative" ref={openMenuId === invoice.id ? menuRef : null}>
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-md hover:bg-slate-100 transition-colors">
                                        <div onClick={() => handleOpenInvoicePreviewModal(invoice)} className="flex items-center flex-grow cursor-pointer">
                                            <Icon className={`w-8 h-8 ${iconColor} mr-3 flex-shrink-0`} />
                                            <div className="flex-grow">
                                                <p className="font-semibold text-brand-600 truncate">Facture #{invoice.invoiceNumber}</p>
                                                <p className="text-sm text-slate-500">{new Date(invoice.date).toLocaleDateString('fr-FR')}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-1 pl-2">
                                            <span className="font-semibold text-slate-700 mr-2">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(total)}</span>
                                            <div className="flex items-center bg-white border border-slate-200 rounded-full">
                                                <button onClick={() => alert('Paiement')} className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500"><CreditCardIcon className="w-4 h-4 text-pink-600" /></button>
                                                <button onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === invoice.id ? null : invoice.id); }} className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500"><EllipsisVerticalIcon className="w-4 h-4" /></button>
                                            </div>
                                        </div>
                                    </div>
                                    {openMenuId === invoice.id && (
                                        <div className="absolute right-0 mt-1 w-60 bg-white rounded-md shadow-xl z-20 border border-slate-200 py-2">
                                            <ul className="text-sm text-slate-700">
                                                <li onClick={() => handleOpenInvoicePreviewModal(invoice)} className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center"><ArrowsPointingOutIcon className="w-4 h-4 mr-3 text-slate-500" />Détails</li>
                                                <li onClick={() => { alert('Duplication à implémenter'); setOpenMenuId(null); }} className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center"><DocumentDuplicateIcon className="w-4 h-4 mr-3 text-blue-500" />Dupliquer la facture</li>
                                                <li onClick={() => { alert('Avoir partiel à implémenter'); setOpenMenuId(null); }} className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center"><EraserIcon className="w-4 h-4 mr-3 text-red-500" />Faire un avoir partiel</li>
                                                <li onClick={() => { alert('Avoir global à implémenter'); setOpenMenuId(null); }} className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center"><EraserIcon className="w-4 h-4 mr-3 text-red-500" />Faire un avoir global</li>
                                                <li onClick={() => handleOpenEditInvoiceModal(invoice)} className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center"><PencilIcon className="w-4 h-4 mr-3 text-cyan-500" />Modifier la facture</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </Card>
                    
                    <Card title="Prévisionnel">
                         <div className="text-center space-y-2">
                            <p className="text-sm text-slate-500">(ponctuel ou récurrent/abonnement)</p>
                            <button className="bg-brand-600 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-brand-700">Ajouter un prévisionnel</button>
                         </div>
                    </Card>
                </div>
            </div>

            {isQuotePreviewOpen && selectedQuoteForPreview && (
                <Modal isOpen={isQuotePreviewOpen} onClose={handleCloseQuotePreviewModal} title={`Aperçu Devis n° ${selectedQuoteForPreview.quoteNumber}`}>
                    <QuotePreview quote={selectedQuoteForPreview} onValidate={handleValidateQuote} />
                </Modal>
            )}

            {isInvoicePreviewOpen && selectedInvoiceForPreview && (
                <Modal isOpen={isInvoicePreviewOpen} onClose={handleCloseInvoicePreviewModal} title={`Aperçu Facture n° ${selectedInvoiceForPreview.invoiceNumber}`}>
                    <InvoicePreview invoice={selectedInvoiceForPreview} />
                </Modal>
            )}
            
            {isInvoiceFormOpen && (
                <InvoiceForm 
                    invoice={editingInvoice} 
                    onClose={handleCloseInvoiceForm} 
                />
            )}
        </div>
    );
};

export default OrderDetail;