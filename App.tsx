



import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation, Link, Outlet } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';
import { AuthProvider } from './context/AuthContext';
import { PersonalizationProvider } from './context/PersonalizationContext';
import { CompanyInfoProvider } from './context/CompanyInfoContext';
import { ClientStage, ExpenseStatus, InvoiceStatus, QuoteStatus, TaskStatus, TicketStatus } from './types';

// Components
import Sidebar from './components/Sidebar';
import Copilot from './components/Copilot';
import PersonalizationModal from './components/modals/PersonalizationModal';
import AddMenu from './components/AddMenu';
import ProfileMenu from './components/ProfileMenu';
import ClientForm from './components/forms/ClientForm';
import OpportunityForm from './components/forms/OpportunityForm';
import QuoteForm from './components/forms/QuoteForm';
import InvoiceForm from './components/forms/InvoiceForm';
import AddExpenseChoiceModal from './components/modals/AddExpenseChoiceModal';
import ExpenseForm from './components/forms/ExpenseForm';
import ExpenseReportForm from './components/forms/ExpenseReportForm';
import AddAbsenceModal from './components/modals/AddAbsenceModal';
import ProjectForm from './components/forms/ProjectForm';
import TaskForm from './components/forms/TaskForm';
import ProductForm from './components/forms/ProductForm';
import NotificationsMenu from './components/NotificationsMenu';


// Pages
import LandingPage from './components/pages/LandingPage';
import Dashboard from './components/pages/Dashboard';
import QuoteList from './components/pages/QuoteList';
import InvoiceList from './components/pages/InvoiceList';
import ClientList from './components/pages/ClientList';
import Accounting from './components/pages/Accounting';
import Expenses from './components/pages/Expenses';
import ExpenseReports from './components/pages/ExpenseReports';
import Stock from './components/pages/Stock';
import Marketing from './components/pages/Marketing';
import Settings from './components/pages/Settings';
import ProductList from './components/pages/ProductList';
import LoginPage from './components/pages/LoginPage';
import RegistrationPage from './components/pages/RegistrationPage';
import AdminDashboard from './components/pages/AdminDashboard';
import ConfigurationPage from './components/pages/ConfigurationPage';
import DocumentManagementPage from './components/pages/DocumentManagementPage';
import ContactDetailsPage from './components/pages/ContactDetailsPage';
import OrderDetail from './components/pages/OrderDetail';
import Agenda from './components/pages/Agenda';
import PilotageAdministratif from './components/pages/PilotageAdministratif';
import PilotageStatsCaDepenses from './components/pages/PilotageStatsCaDepenses';
import PilotageStatsCommerciales from './components/pages/PilotageStatsCommerciales';
import PilotageTresorerie from './components/pages/PilotageTresorerie';
import OperationDiverseCreation from './components/pages/OperationDiverseCreation';
import CommandesAchatPage from './components/pages/CommandesAchatPage';
import CreerCommandeFournisseurPage from './components/pages/CreerCommandeFournisseurPage';
import ChoisirFournisseurPage from './components/pages/ChoisirFournisseurPage';
import Projects from './components/pages/Projects';
import FournisseursPage from './components/pages/FournisseursPage';
import PersonnelPage from './components/pages/PersonnelPage';
import CreerPersonnelPage from './components/pages/CreerPersonnelPage';
import AbsencesPage from './components/pages/AbsencesPage';
import ChargesSocialesPage from './components/pages/ChargesSocialesPage';
import InvoiceTextSettingsPage from './components/pages/InvoiceTextSettingsPage';


export interface AuthUser {
  email: string;
  companyName: string;
  role: 'user' | 'admin';
  registrationDate: string;
  subscriptionStatus: 'trial' | 'active' | 'expired';
}

interface SearchResult {
    id: string;
    name: string;
    type: string;
    path: string;
}

const getStoredUsers = (): (AuthUser & { password?: string })[] => {
  try {
    const stored = localStorage.getItem('users');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error(e);
  }
  return [
    { email: 'admin@copilote.fr', companyName: 'Admin Inc.', password: 'password', role: 'admin', registrationDate: new Date().toISOString(), subscriptionStatus: 'active' },
    { email: 'user@copilote.fr', companyName: 'Abitaconcept', password: 'password', role: 'user', registrationDate: '2025-09-20T10:00:00Z', subscriptionStatus: 'trial' }
  ];
};

const getStoredUser = (): AuthUser | null => {
  try {
    const stored = sessionStorage.getItem('user');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error(e);
  }
  return null;
};

const MainLayout: React.FC<{ onLogout: () => void; user: AuthUser; onSubscribe: () => void; }> = ({ onLogout, user, onSubscribe }) => {
  const [isPersonalizationModalOpen, setIsPersonalizationModalOpen] = useState(false);
  
  const { clients, suppliers, quotes, invoices, expenses, tasks, tickets } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const addMenuContainerRef = useRef<HTMLDivElement>(null);
  
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuContainerRef = useRef<HTMLDivElement>(null);

  const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);
  const notificationsMenuContainerRef = useRef<HTMLDivElement>(null);

  // States for modals opened from AddMenu
  const [isClientFormOpen, setIsClientFormOpen] = useState(false);
  const [isOpportunityFormOpen, setIsOpportunityFormOpen] = useState(false);
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);
  const [isInvoiceFormOpen, setIsInvoiceFormOpen] = useState(false);
  const [isAddExpenseChoiceModalOpen, setIsAddExpenseChoiceModalOpen] = useState(false);
  const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false);
  const [isExpenseReportFormOpen, setIsExpenseReportFormOpen] = useState(false);
  const [isAddAbsenceModalOpen, setIsAddAbsenceModalOpen] = useState(false);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);


  // --- Subscription Logic ---
  const todayForTrial = new Date('2025-10-01T12:00:00Z');
  const registrationDate = new Date(user.registrationDate);
  const trialEndDate = new Date(registrationDate.getTime() + 14 * 24 * 60 * 60 * 1000);
  const trialDaysRemaining = Math.max(0, Math.ceil((trialEndDate.getTime() - todayForTrial.getTime()) / (1000 * 60 * 60 * 24)));
  const isTrialActive = user.subscriptionStatus === 'trial' && trialDaysRemaining > 0;
  const isTrialExpired = user.subscriptionStatus === 'trial' && trialDaysRemaining <= 0;

  if (isTrialExpired) {
      return <Navigate to="/abonnement" />;
  }
  // --- End Subscription Logic ---


  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
        if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
            setIsSearchOpen(false);
        }
        if (addMenuContainerRef.current && !addMenuContainerRef.current.contains(event.target as Node)) {
            setIsAddMenuOpen(false);
        }
        if (profileMenuContainerRef.current && !profileMenuContainerRef.current.contains(event.target as Node)) {
            setIsProfileMenuOpen(false);
        }
        if (notificationsMenuContainerRef.current && !notificationsMenuContainerRef.current.contains(event.target as Node)) {
            setIsNotificationsMenuOpen(false);
        }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchContainerRef, addMenuContainerRef, profileMenuContainerRef, notificationsMenuContainerRef]);

  useEffect(() => {
    if (searchQuery.length < 2) {
        setSearchResults([]);
        return;
    }

    const lowerCaseQuery = searchQuery.toLowerCase();
    const trimmedQuery = lowerCaseQuery.trim();
    
    const clientResults = clients
        .filter(c => 
            c.name.toLowerCase().includes(lowerCaseQuery) ||
            ((trimmedQuery === 'client' || trimmedQuery === 'clients') && c.stage === ClientStage.WON) ||
            ((trimmedQuery === 'prospect' || trimmedQuery === 'prospects') && c.stage !== ClientStage.WON)
        )
        .map(c => ({
            id: c.id,
            name: c.name,
            type: c.stage === ClientStage.WON ? 'Client' : 'Prospect',
            path: `/clients/${c.id}`
        }))
        .slice(0, 5);

    const supplierResults = suppliers
        .filter(s => 
            s.name.toLowerCase().includes(lowerCaseQuery) ||
            (trimmedQuery === 'fournisseur' || trimmedQuery === 'fournisseurs')
        )
        .map(s => ({
            id: s.id,
            name: s.name,
            type: 'Fournisseur',
            path: `/fournisseurs/${s.id}`
        }))
        .slice(0, 5);
    
    const quoteResults = quotes
        .filter(q => 
            q.quoteNumber.toLowerCase().includes(lowerCaseQuery) || 
            q.client.name.toLowerCase().includes(lowerCaseQuery)
        )
        .map(q => ({
            id: q.id,
            name: `${q.quoteNumber} (${q.client.name})`,
            type: 'Devis',
            path: `/clients/${q.client.id}`
        }))
        .slice(0, 5);

    const invoiceResults = invoices
        .filter(i => 
            i.invoiceNumber.toLowerCase().includes(lowerCaseQuery) || 
            i.client.name.toLowerCase().includes(lowerCaseQuery)
        )
        .map(i => ({
            id: i.id,
            name: `${i.invoiceNumber} (${i.client.name})`,
            type: 'Facture',
            path: `/clients/${i.client.id}`
        }))
        .slice(0, 5);

    const combinedResults = [...clientResults, ...supplierResults, ...quoteResults, ...invoiceResults];
    setSearchResults(combinedResults);
  }, [searchQuery, clients, suppliers, quotes, invoices]);


  const groupedResults = searchResults.reduce((acc, result) => {
    const { type } = result;
    if (!acc[type]) {
        acc[type] = [];
    }
    acc[type].push(result);
    return acc;
  }, {} as Record<string, typeof searchResults>);

  const resultOrder = ['Client', 'Prospect', 'Fournisseur', 'Facture', 'Devis'];

  // Calculate total notifications
  const today = new Date('2025-10-01T00:00:00Z');

  const pendingExpensesCount = expenses.filter(e => e.status === ExpenseStatus.TO_PAY).length;
  const overdueInvoicesCount = invoices.filter(i => i.status === InvoiceStatus.SENT && new Date(i.dueDate) < today).length;
  const expiredQuotesCount = quotes.filter(q => q.status === QuoteStatus.SENT && new Date(q.expiryDate) < today).length;
  const tasksToDoCount = tasks.filter(t => t.status !== TaskStatus.DONE).length;
  const openTicketsCount = tickets.filter(t => t.status === TicketStatus.OPEN).length;
  const totalNotifications = pendingExpensesCount + overdueInvoicesCount + expiredQuotesCount + tasksToDoCount + openTicketsCount;


  // Define SVGs for the header
  const CopiloteLogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="8" cy="20" r="4" fill="white"/>
        <circle cx="20" cy="20" r="4" fill="white"/>
        <circle cx="32" cy="20" r="4" fill="white"/>
        <path d="M10.8284 17.1716C12.3905 15.6095 14.4344 14.6569 16.6569 14.6569C18.8793 14.6569 20.9232 15.6095 22.4853 17.1716" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M29.1716 22.8284C27.6095 24.3905 25.5656 25.3431 23.3431 25.3431C21.1207 25.3431 19.0768 24.3905 17.5147 22.8284" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
  
  const MagnifyingGlassIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );

  const BellIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  );

  const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );

  const WrenchIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.528-1.036.92-2.166 1.056-3.372a4.5 4.5 0 00-4.5-4.5c-1.206.136-2.336.528-3.372 1.056l-3.03 2.496m5.877 5.877L5.88 18.057a2.18 2.18 0 01-2.18 2.18h-.38a2.18 2.18 0 01-2.18-2.18v-.38c0-.98.632-1.813 1.5-2.062a7.48 7.48 0 015.356-2.253z" />
    </svg>
  );
  
  const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
  
  const handleOpenSimpleExpenseForm = () => {
    setIsAddExpenseChoiceModalOpen(false);
    setIsExpenseFormOpen(true);
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onOpenPersonalizationModal={() => setIsPersonalizationModalOpen(true)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {isTrialActive && (
             <div className="bg-amber-400 text-slate-900 text-center py-2 px-6 font-semibold text-sm flex items-center justify-center">
                 <p>Il vous reste {trialDaysRemaining} jour{trialDaysRemaining > 1 ? 's' : ''} d'essai gratuit.</p>
                 <Link to="/abonnement" className="ml-4 bg-primary-600 text-white py-1 px-3 rounded-full text-xs hover:bg-primary-700">Choisir mon abonnement</Link>
             </div>
        )}
        <header className="bg-primary-600 text-white shadow-md z-10 flex items-center px-6 h-16 shrink-0">
          <div className="flex items-center space-x-3">
             <CopiloteLogoIcon className="w-8 h-8"/>
             <span className="font-bold text-xl tracking-wider">COPILOTE</span>
          </div>

          <div className="flex-1 flex justify-center px-8">
            <div ref={searchContainerRef} className="relative w-full max-w-lg">
                <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                    type="search"
                    placeholder="Rechercher client, prospect, N° devis, N° facture..."
                    className="w-full bg-white/90 text-slate-800 rounded-full py-2.5 pl-12 pr-4 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchOpen(true)}
                />
                {isSearchOpen && searchQuery.length > 1 && (
                    <div className="absolute top-full mt-2 w-full bg-white rounded-md shadow-lg border border-slate-200 z-20 max-h-96 overflow-y-auto">
                        {searchResults.length > 0 ? (
                             resultOrder.map(groupName => {
                                if (groupedResults[groupName]) {
                                    return (
                                        <div key={groupName}>
                                            <h4 className="px-4 py-2 text-xs font-bold text-slate-500 uppercase bg-slate-50 border-b border-t">{groupName === 'Devis' ? groupName : `${groupName}s`}</h4>
                                            <ul>
                                                {(groupedResults[groupName] as typeof searchResults).map(item => (
                                                    <li key={`${groupName}-${item.id}`}>
                                                        <Link 
                                                            to={item.path} 
                                                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-brand-50"
                                                            onClick={() => {
                                                                setIsSearchOpen(false);
                                                                setSearchQuery('');
                                                            }}
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                }
                                return null;
                            })
                        ) : (
                            <div className="px-4 py-3 text-sm text-slate-500 text-center">Aucun résultat trouvé.</div>
                        )}
                    </div>
                )}
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div ref={notificationsMenuContainerRef} className="relative">
              <button onClick={() => setIsNotificationsMenuOpen(p => !p)} className="relative">
                  <BellIcon className="w-7 h-7" />
                  {totalNotifications > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-yellow-400 text-slate-800 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-primary-600">{totalNotifications}</span>
                  )}
              </button>
              {isNotificationsMenuOpen && <NotificationsMenu />}
            </div>
            <div ref={addMenuContainerRef} className="relative">
              <button onClick={() => setIsAddMenuOpen(prev => !prev)} className="p-1.5 rounded-full border-2 border-white/80 hover:bg-white/20">
                  <PlusIcon className="w-5 h-5" />
              </button>
              {isAddMenuOpen && (
                <AddMenu 
                    onAddContact={() => { setIsClientFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddOpportunity={() => { setIsOpportunityFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddQuote={() => { setIsQuoteFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddInvoice={() => { setIsInvoiceFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddExpense={() => { setIsAddExpenseChoiceModalOpen(true); setIsAddMenuOpen(false); }}
                    onAddExpenseReport={() => { setIsExpenseReportFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddAbsence={() => { setIsAddAbsenceModalOpen(true); setIsAddMenuOpen(false); }}
                    onAddProject={() => { setIsProjectFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddTask={() => { setIsTaskFormOpen(true); setIsAddMenuOpen(false); }}
                    onAddProduct={() => { setIsProductFormOpen(true); setIsAddMenuOpen(false); }}
                />
              )}
            </div>
            <div ref={profileMenuContainerRef} className="relative">
                <button onClick={() => setIsProfileMenuOpen(p => !p)} className="flex items-center space-x-1">
                    <div className="bg-white p-1.5 rounded-full">
                        <WrenchIcon className="w-5 h-5 text-primary-600" />
                    </div>
                    <ChevronDownIcon className="w-4 h-4" />
                </button>
                {isProfileMenuOpen && <ProfileMenu onLogout={onLogout} />}
            </div>
          </div>
        </header>
        
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <Copilot />
      {isPersonalizationModalOpen && <PersonalizationModal onClose={() => setIsPersonalizationModalOpen(false)} />}
      
      {/* Modals triggered by AddMenu */}
      {isClientFormOpen && <ClientForm client={null} onClose={() => setIsClientFormOpen(false)} />}
      {isOpportunityFormOpen && <OpportunityForm onClose={() => setIsOpportunityFormOpen(false)} />}
      {isQuoteFormOpen && <QuoteForm quote={null} onClose={() => setIsQuoteFormOpen(false)} />}
      {isInvoiceFormOpen && <InvoiceForm invoice={null} onClose={() => setIsInvoiceFormOpen(false)} />}
      {isAddExpenseChoiceModalOpen && <AddExpenseChoiceModal onClose={() => setIsAddExpenseChoiceModalOpen(false)} onSelectSimple={handleOpenSimpleExpenseForm} />}
      {isExpenseFormOpen && <ExpenseForm expense={null} onClose={() => setIsExpenseFormOpen(false)} />}
      {isExpenseReportFormOpen && <ExpenseReportForm report={null} onClose={() => setIsExpenseReportFormOpen(false)} />}
      {isAddAbsenceModalOpen && <AddAbsenceModal onClose={() => setIsAddAbsenceModalOpen(false)} />}
      {isProjectFormOpen && <ProjectForm project={null} onClose={() => setIsProjectFormOpen(false)} />}
      {isTaskFormOpen && <TaskForm task={null} onClose={() => setIsTaskFormOpen(false)} />}
      {isProductFormOpen && <ProductForm product={null} onClose={() => setIsProductFormOpen(false)} />}

    </div>
  );
};

const SubscriptionPage: React.FC<{ onSubscribe: () => void }> = ({ onSubscribe }) => {
    return (
        <div className="bg-slate-50 min-h-screen flex flex-col items-center justify-center p-8">
            <h1 className="text-4xl font-bold text-slate-800 text-center">Votre essai gratuit est terminé</h1>
            <p className="text-slate-600 mt-4 text-lg text-center max-w-2xl">
                Choisissez une formule pour continuer à utiliser Copilote et transformer la gestion de votre entreprise.
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                 <div className="border-2 border-slate-200 bg-white rounded-xl p-8 text-center flex flex-col">
                    <h3 className="text-2xl font-bold text-primary-600">Essentiel</h3>
                    <p className="text-4xl font-extrabold my-4">29€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                    <p className="text-slate-500 mb-6">Idéal pour les freelances et les petites entreprises.</p>
                    <ul className="text-left space-y-3 mb-8">
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Devis & Facturation</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Suivi des dépenses</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion clients (CRM)</li>
                    </ul>
                    <button onClick={onSubscribe} className="mt-auto w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-900 transition-colors">S'abonner</button>
                </div>
                 <div className="border-2 border-amber-400 bg-white rounded-xl p-8 text-center flex flex-col relative ring-4 ring-amber-200">
                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 font-bold text-sm px-4 py-1 rounded-full">LE PLUS POPULAIRE</div>
                    <h3 className="text-2xl font-bold text-primary-600">Pro</h3>
                    <p className="text-4xl font-extrabold my-4">49€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                    <p className="text-slate-500 mb-6">Pour les entreprises en croissance qui ont besoin de plus.</p>
                    <ul className="text-left space-y-3 mb-8">
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> **Tout le plan Essentiel**</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Pilotage & Statistiques avancées</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion de projets & tâches</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion de stock</li>
                    </ul>
                    <button onClick={onSubscribe} className="mt-auto w-full bg-amber-400 text-slate-900 font-bold py-3 rounded-lg hover:bg-amber-500 transition-colors">S'abonner</button>
                </div>
                <div className="border-2 border-slate-200 bg-white rounded-xl p-8 text-center flex flex-col">
                    <h3 className="text-2xl font-bold text-primary-600">Entreprise</h3>
                    <p className="text-4xl font-extrabold my-4">99€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                    <p className="text-slate-500 mb-6">La solution complète pour une gestion sans limites.</p>
                    <ul className="text-left space-y-3 mb-8">
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> **Tout le plan Pro**</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Ressources humaines</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Marketing & Campagnes</li>
                        <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Accès API</li>
                    </ul>
                    <button onClick={onSubscribe} className="mt-auto w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-900 transition-colors">S'abonner</button>
                </div>
            </div>
        </div>
    );
};

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


const App: React.FC = () => {
  const [users, setUsers] = useState(getStoredUsers);
  const [user, setUser] = useState<AuthUser | null>(getStoredUser);
  
  const handleLogin = async (email: string, pass: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.password === pass);
        if (foundUser) {
          const { password, ...userToStore } = foundUser;
          setUser(userToStore);
          sessionStorage.setItem('user', JSON.stringify(userToStore));
          resolve();
        } else {
          reject(new Error('Email ou mot de passe incorrect.'));
        }
      }, 500);
    });
  };
  
  const handleRegister = async (companyName: string, email: string, pass: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (users.some(u => u.email === email)) {
          reject(new Error('Cet email est déjà utilisé.'));
          return;
        }
        const newUser = { 
            companyName, 
            email, 
            password: pass, 
            role: 'user' as const, 
            registrationDate: new Date().toISOString(),
            subscriptionStatus: 'trial' as const
        };
        const newUsers = [...users, newUser];
        setUsers(newUsers);
        localStorage.setItem('users', JSON.stringify(newUsers));
        resolve();
      }, 500);
    });
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };
  
  const handleSubscribe = () => {
    if (user) {
        const updatedUser = { ...user, subscriptionStatus: 'active' as const };
        setUser(updatedUser);
        sessionStorage.setItem('user', JSON.stringify(updatedUser));

        const storedUsers = getStoredUsers();
        const newUsers = storedUsers.map(u => u.email === user.email ? { ...u, subscriptionStatus: 'active' } : u);
        localStorage.setItem('users', JSON.stringify(newUsers));
    }
  };

  const handleDeleteUser = (email: string) => {
      const newUsers = users.filter(u => u.email !== email);
      setUsers(newUsers);
      localStorage.setItem('users', JSON.stringify(newUsers));
  };
  
  return (
    <CompanyInfoProvider>
      <PersonalizationProvider>
        <AuthProvider onLogout={handleLogout} user={user}>
          <DataProvider>
            <Router>
                <Routes>
                  <Route path="/connexion" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
                  <Route path="/register" element={!user ? <RegistrationPage onRegister={handleRegister} /> : <Navigate to="/dashboard" />} />
                  <Route path="/abonnement" element={user ? <SubscriptionPage onSubscribe={handleSubscribe} /> : <Navigate to="/" />} />
                  
                  <Route path="/" element={<LandingPage />} />
                  
                  {/* Protected Routes */}
                  <Route element={user ? <MainLayout onLogout={handleLogout} user={user} onSubscribe={handleSubscribe} /> : <Navigate to="/" />}>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/devis" element={<QuoteList />} />
                      <Route path="/factures" element={<InvoiceList />} />
                      <Route path="/clients" element={<ClientList />} />
                      <Route path="/clients/:contactId" element={<ContactDetailsPage />} />
                      <Route path="/fournisseurs" element={<FournisseursPage />} />
                      <Route path="/fournisseurs/:contactId" element={<ContactDetailsPage />} />
                      <Route path="/produits" element={<ProductList />} />
                      <Route path="/comptabilite" element={<Accounting />} />
                      <Route path="/depenses" element={<Expenses />} />
                      <Route path="/notes-de-frais" element={<ExpenseReports />} />
                      <Route path="/stock/:subpage" element={<Stock />} />
                      <Route path="/stock" element={<Navigate to="/stock/etat" />} />
                      <Route path="/marketing" element={<Marketing />} />
                      <Route path="/parametres" element={<Settings />} />
                      <Route path="/parametres/personnalisation" element={<ConfigurationPage />} />
                      <Route path="/parametres/modeles-factures" element={<InvoiceTextSettingsPage />} />
                      <Route path="/documents" element={<DocumentManagementPage />} />
                      <Route path="/commandes/:orderId" element={<OrderDetail />} />
                      <Route path="/crm/agenda" element={<Agenda />} />
                      <Route path="/pilotage/administratif" element={<PilotageAdministratif />} />
                      <Route path="/pilotage/administratif/operation-diverse/creation" element={<OperationDiverseCreation />} />
                      <Route path="/pilotage/stats-ca-depenses" element={<PilotageStatsCaDepenses />} />
                      <Route path="/pilotage/stats-commerciales" element={<PilotageStatsCommerciales />} />
                      <Route path="/pilotage/tresorerie" element={<PilotageTresorerie />} />
                      <Route path="/commandes-achat" element={<CommandesAchatPage />} />
                      <Route path="/commandes-achat/creer/:supplierId" element={<CreerCommandeFournisseurPage />} />
                      <Route path="/commandes-achat/choisir-fournisseur" element={<ChoisirFournisseurPage />} />
                      <Route path="/projets/*" element={<Projects />} />
                      
                      <Route path="/rh/personnel" element={<PersonnelPage />} />
                      <Route path="/rh/personnel/creer" element={<CreerPersonnelPage />} />
                      <Route path="/rh/absences" element={<AbsencesPage />} />
                      <Route path="/rh/charges-sociales" element={<ChargesSocialesPage />} />

                      <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard users={users} onDeleteUser={handleDeleteUser}/> : <Navigate to="/dashboard" />} />

                      {/* Catch-all for any other authenticated route */}
                      <Route path="*" element={<Navigate to="/dashboard" />} />
                  </Route>
                </Routes>
            </Router>
          </DataProvider>
        </AuthProvider>
      </PersonalizationProvider>
    </CompanyInfoProvider>
  );
};

export default App;