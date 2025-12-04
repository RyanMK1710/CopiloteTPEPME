import React, { useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Client, Supplier, Quote, Invoice, Expense, QuoteStatus, InvoiceStatus } from '../../types';
import ClientForm from '../forms/ClientForm';
import SupplierForm from '../forms/SupplierForm';

// Icons
const EnvelopeIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>);
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>);
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>);

const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

const getStatusClasses = (status: QuoteStatus | InvoiceStatus) => {
    const statusClasses: any = {
      [QuoteStatus.DRAFT]: "bg-gray-200 text-gray-700", // This also covers InvoiceStatus.DRAFT as they share the same value
      [QuoteStatus.SENT]: "bg-blue-200 text-blue-700",
      [QuoteStatus.APPROVED]: "bg-green-200 text-green-700",
      [QuoteStatus.REJECTED]: "bg-red-200 text-red-700",
      [InvoiceStatus.SENT]: "bg-blue-200 text-blue-700",
      [InvoiceStatus.PAID]: "bg-green-200 text-green-700",
      [InvoiceStatus.OVERDUE]: "bg-yellow-200 text-yellow-700",
    };
    return statusClasses[status] || "bg-gray-200 text-gray-700";
};

const ContactDetailsPage: React.FC = () => {
    const { contactId } = useParams<{ contactId: string }>();
    const location = useLocation();
    const { clients, suppliers, invoices, quotes, expenses } = useData();
    const [isEditFormOpen, setIsEditFormOpen] = useState(false);
    
    const isClient = location.pathname.startsWith('/clients');
    
    const contact: Client | Supplier | undefined = isClient 
        ? clients.find(c => c.id === contactId) 
        : suppliers.find(s => s.id === contactId);

    if (!contact) {
        return <div className="text-center py-10">Contact non trouvé.</div>;
    }

    const handleEdit = () => {
        setIsEditFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsEditFormOpen(false);
    };

    const renderClientDetails = (client: Client) => {
        const clientQuotes = quotes.filter(q => q.client.id === client.id);
        const clientInvoices = invoices.filter(i => i.client.id === client.id);
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800 mb-4">Devis</h2>
                    {clientQuotes.length > 0 ? (
                        <ul className="divide-y divide-slate-200">
                            {clientQuotes.map(q => (
                                <li key={q.id} className="py-3 flex justify-between items-center">
                                    <div>
                                        <Link to="/devis" className="text-brand-600 hover:underline font-semibold">{q.quoteNumber}</Link>
                                        <p className="text-sm text-slate-500">{new Date(q.date).toLocaleDateString('fr-FR')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">{formatCurrency(q.lineItems.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0) * (1 + q.tva / 100))}</p>
                                        <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getStatusClasses(q.status)}`}>{q.status}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : <p className="text-slate-500">Aucun devis pour ce client.</p>}
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800 mb-4">Factures</h2>
                    {clientInvoices.length > 0 ? (
                        <ul className="divide-y divide-slate-200">
                             {clientInvoices.map(i => (
                                <li key={i.id} className="py-3 flex justify-between items-center">
                                    <div>
                                        <Link to="/factures" className="text-brand-600 hover:underline font-semibold">{i.invoiceNumber}</Link>
                                        <p className="text-sm text-slate-500">Échéance: {new Date(i.dueDate).toLocaleDateString('fr-FR')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">{formatCurrency(i.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * (1 + i.tva / 100))}</p>
                                        <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getStatusClasses(i.status)}`}>{i.status}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : <p className="text-slate-500">Aucune facture pour ce client.</p>}
                </div>
            </div>
        );
    };

    const renderSupplierDetails = (supplier: Supplier) => {
        const supplierExpenses = expenses.filter(e => e.supplierId === supplier.id);
        return (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Dépenses</h2>
                {supplierExpenses.length > 0 ? (
                    <ul className="divide-y divide-slate-200">
                        {supplierExpenses.map(e => (
                            <li key={e.id} className="py-3 flex justify-between items-center">
                                <div>
                                    <Link to="/depenses" className="text-brand-600 hover:underline font-semibold">{e.description}</Link>
                                    <p className="text-sm text-slate-500">{new Date(e.date).toLocaleDateString('fr-FR')}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">{formatCurrency(e.amountTTC)}</p>
                                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${e.status === 'Payée' ? 'bg-green-200 text-green-700' : 'bg-yellow-200 text-yellow-700'}`}>{e.status}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : <p className="text-slate-500">Aucune dépense pour ce fournisseur.</p>}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">{contact.name}</h1>
                        <p className="text-lg text-slate-500">{isClient ? 'Client / Prospect' : 'Fournisseur'}</p>
                    </div>
                    <button onClick={handleEdit} className="flex items-center space-x-2 text-sm bg-white border border-slate-300 rounded-md px-3 py-2 hover:bg-slate-50">
                        <PencilIcon className="w-4 h-4 text-slate-500"/>
                        <span>Modifier</span>
                    </button>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div className="flex items-center">
                        <EnvelopeIcon className="w-5 h-5 text-slate-400 mr-3"/>
                        <a href={`mailto:${contact.email}`} className="text-brand-600 hover:underline">{contact.email}</a>
                    </div>
                    {contact.phone && (
                        <div className="flex items-center">
                            <PhoneIcon className="w-5 h-5 text-slate-400 mr-3"/>
                            <span className="text-slate-700">{contact.phone}</span>
                        </div>
                    )}
                    {'address' in contact && contact.address && (
                        <div className="flex items-start">
                            <MapPinIcon className="w-5 h-5 text-slate-400 mr-3 mt-1 flex-shrink-0"/>
                            <span className="text-slate-700 whitespace-pre-wrap">{contact.address}</span>
                        </div>
                    )}
                </div>
                {'notes' in contact && contact.notes && (
                    <div className="mt-6 pt-6 border-t">
                        <h3 className="text-sm font-semibold text-slate-600">Notes</h3>
                        <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">{contact.notes}</p>
                    </div>
                )}
            </div>

            {isClient ? renderClientDetails(contact as Client) : renderSupplierDetails(contact as Supplier)}

            {isEditFormOpen && (
                isClient
                    ? <ClientForm client={contact as Client} onClose={handleCloseForm} />
                    : <SupplierForm supplier={contact as Supplier} onClose={handleCloseForm} />
            )}
        </div>
    );
};

export default ContactDetailsPage;
