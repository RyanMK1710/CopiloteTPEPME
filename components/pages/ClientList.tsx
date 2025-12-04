import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { Client, ClientStage } from '../../types';
import ClientForm from '../forms/ClientForm';
import Modal from '../ui/Modal';
import { Link } from 'react-router-dom';

// Icons
const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>);

const ContactsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 4h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
        <line x1="8" y1="12" x2="16" y2="12"></line>
        <line x1="8" y1="16" x2="16" y2="16"></line>
    </svg>
);
const ProspectsIcon = (props: React.SVGProps<SVGSVGElement>) => (
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <path d="M12 21V12.5C12 11.8333 12.1667 11.3333 12.5 11C12.8333 10.6667 13.3333 10.5 14 10.5H16" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 21V12.5C12 11.8333 11.8333 11.3333 11.5 11C11.1667 10.6667 10.6667 10.5 10 10.5H8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 21H21" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 21V7L12 3L20 7V21" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
);
const ClientsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
        <path d="M17 20C17 18.3431 15.6569 17 14 17C12.3431 17 11 18.3431 11 20" strokeLinecap="round"/>
        <path d="M14 14C15.6569 14 17 12.6569 17 11C17 9.34315 15.6569 8 14 8C12.3431 8 11 9.34315 11 11C11 12.6569 12.3431 14 14 14Z" strokeLinecap="round"/>
        <path d="M10.0001 20C10.0001 18.3431 8.65692 17 7.00006 17C5.3432 17 4.00006 18.3431 4.00006 20" strokeLinecap="round"/>
        <path d="M7 14C8.65685 14 10 12.6569 10 11C10 9.34315 8.65685 8 7 8C5.34315 8 4 9.34315 4 11C4 12.6569 5.34315 14 7 14Z" strokeLinecap="round"/>
        <path d="M20 20C20 18.3431 18.6569 17 17 17" strokeLinecap="round"/>
        <path d="M17 17C17.9318 17 18.7915 16.6315 19.4141 16" strokeLinecap="round"/>
    </svg>
);

const ClientList: React.FC = () => {
    const { clients, updateClient, deleteClient } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<Client | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('Prospects');
    const [currentPage, setCurrentPage] = useState(1);
    const [showCommercialColumn, setShowCommercialColumn] = useState(true);
    const [editingDateClientId, setEditingDateClientId] = useState<string | null>(null);
    const itemsPerPage = 10;

    const TABS = [
        { name: 'Contacts', icon: ContactsIcon },
        { name: 'Prospects', icon: ProspectsIcon },
        { name: 'Clients', icon: ClientsIcon },
    ];

    const filteredClients = useMemo(() => {
        let filtered = clients;

        if (activeTab === 'Prospects') {
            filtered = clients.filter(c => c.stage !== ClientStage.WON);
        } else if (activeTab === 'Clients') {
            filtered = clients.filter(c => c.stage === ClientStage.WON);
        }
        
        if (searchTerm) {
            return filtered.filter(client => 
                client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                client.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        return filtered;
    }, [clients, searchTerm, activeTab]);

    const paginatedClients = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredClients.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredClients, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredClients.length / itemsPerPage);

    const handleOpenForm = (client: Client | null = null) => {
        setEditingClient(client);
        setIsFormOpen(true);
    };

    const handleOpenDeleteModal = (client: Client) => {
        setClientToDelete(client);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (clientToDelete) {
            deleteClient(clientToDelete.id);
            setIsDeleteModalOpen(false);
            setClientToDelete(null);
        }
    };
    
    const formatContactName = (name: string) => {
        const parts = name.split(' ');
        if (parts.length > 1) {
            const lastName = parts.pop()?.toUpperCase();
            return `${lastName} ${parts.join(' ')}`;
        }
        return '';
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('fr-FR');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Contacts</h1>
                <button
                    onClick={() => handleOpenForm()}
                    className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center shadow-sm"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Nouveau Contact
                </button>
            </div>
            
             <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="px-6 pt-4">
                    <div className="flex border-b border-slate-200">
                        {TABS.map(tab => {
                            const isActive = activeTab === tab.name;
                            return (
                                <button
                                    key={tab.name}
                                    onClick={() => setActiveTab(tab.name)}
                                    className={`flex items-center space-x-2 px-4 py-3 -mb-px border-b-2 font-semibold text-sm transition-colors
                                        ${isActive
                                            ? 'border-brand-500 text-brand-600'
                                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                        }`}
                                >
                                    <tab.icon className={`w-5 h-5 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
                                    <span>{tab.name}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><MagnifyingGlassIcon className="w-5 h-5 text-slate-400" /></span>
                                <input 
                                    type="search" 
                                    placeholder="Rechercher dans le tableau" 
                                    className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button className="text-sm text-slate-600 hover:underline">Filtres avancés</button>
                            <button className="text-sm text-slate-600 hover:underline">Export</button>
                        </div>
                         <div className="flex items-center space-x-2">
                            <label htmlFor="commercial-toggle" className="flex items-center cursor-pointer">
                                <span className="text-sm text-slate-600 mr-2">Afficher la colonne Commercial</span>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        id="commercial-toggle"
                                        className="sr-only"
                                        checked={showCommercialColumn}
                                        onChange={(e) => setShowCommercialColumn(e.target.checked)}
                                    />
                                    <div className={`block w-10 h-6 rounded-full transition-colors ${showCommercialColumn ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                                    <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${showCommercialColumn ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                </div>
                            </label>
                         </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    {showCommercialColumn && <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Commercial</th>}
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nom</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Adresse</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Téléphone</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Dernier échange</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {paginatedClients.map(client => (
                                    <tr key={client.id} className="hover:bg-slate-50">
                                        {showCommercialColumn && <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">Ryan M.</td>}
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                            <Link to={`/clients/${client.id}`} className="text-brand-600 hover:underline">{client.name}</Link>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{formatContactName(client.name)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 truncate max-w-xs">{client.address}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{client.phone}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{client.email}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {editingDateClientId === client.id ? (
                                                <input
                                                    type="date"
                                                    value={client.lastInteraction}
                                                    onChange={(e) => {
                                                        updateClient({ ...client, lastInteraction: e.target.value });
                                                        setEditingDateClientId(null);
                                                    }}
                                                    onBlur={() => setEditingDateClientId(null)}
                                                    autoFocus
                                                    className="p-1 border border-slate-300 rounded-md shadow-sm"
                                                />
                                            ) : (
                                                <div 
                                                    className="flex items-center space-x-2 group cursor-pointer" 
                                                    onClick={() => setEditingDateClientId(client.id)}
                                                >
                                                    <span>{formatDate(client.lastInteraction)}</span>
                                                    <PencilIcon className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                                            <div className="flex items-center justify-end space-x-4">
                                                <button onClick={() => handleOpenForm(client)} className="text-brand-600 hover:text-brand-900" title="Modifier"><PencilIcon className="w-5 h-5"/></button>
                                                <button onClick={() => handleOpenDeleteModal(client)} className="text-red-600 hover:text-red-900" title="Supprimer"><TrashIcon className="w-5 h-5"/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                     <div className="flex justify-between items-center pt-4 text-sm text-slate-600">
                        <div>Ligne {Math.min((currentPage - 1) * itemsPerPage + 1, filteredClients.length)}-{Math.min(currentPage * itemsPerPage, filteredClients.length)} sur {filteredClients.length}</div>
                        <div className="flex items-center space-x-2">
                             <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="p-1 disabled:opacity-50">&laquo;</button>
                             <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 disabled:opacity-50">&lsaquo;</button>
                            <span>Page {currentPage} sur {totalPages}</span>
                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1 disabled:opacity-50">&rsaquo;</button>
                            <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} className="p-1 disabled:opacity-50">&raquo;</button>
                        </div>
                    </div>
                </div>
            </div>

            {isFormOpen && <ClientForm client={editingClient} onClose={() => setIsFormOpen(false)} />}
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Confirmer la suppression">
                {clientToDelete && (
                    <div>
                        <p>Êtes-vous sûr de vouloir supprimer le contact <span className="font-semibold">{clientToDelete.name}</span> ?</p>
                        <p className="text-sm text-red-600">Cette action est irréversible.</p>
                        <div className="flex justify-end pt-4 mt-4 border-t">
                            <button onClick={() => setIsDeleteModalOpen(false)} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Annuler</button>
                            <button onClick={confirmDelete} className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">Supprimer</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ClientList;