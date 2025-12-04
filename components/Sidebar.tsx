
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePersonalization, SidebarColor } from '../context/PersonalizationContext';

// Icons
const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 3.375c-3.418 0-6.167 2.749-6.167 6.167s2.749 6.167 6.167 6.167 6.167-2.749 6.167-6.167S15.418 3.375 12 3.375z" /></svg>);
const ChartBarIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125-1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125-1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>);
const CubeIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>);
const MegaphoneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>);
const CogIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5" /></svg>);
const ArrowLeftOnRectangleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>);
const ShieldCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008H12v-.008z" /></svg>);
const TriangleUpIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M7 14h10l-5-5z" /></svg>);
const TriangleDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M7 10h10l-5 5z" /></svg>);
const ChartPieIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" /><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 017.5 7.5h-7.5V6z" /></svg>);
const CalculatorIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19,3H5C3.9,3,3,3.9,3,5v14c0,1.1,0.9,2,2,2h14c1.1,0,2-0.9,2-2V5C21,3.9,20.1,3,19,3z M7,7h10v2H7V7z M12.5,18h-2v-2h2V18z M12.5,15h-2v-2h2V15z M9.5,18h-2v-2h2V18z M9.5,15h-2v-2h2V15z M15.5,18h-2v-2h2V18z M15.5,15h-2v-2h2V15z M18.5,18h-2v-2h2V18z M18.5,15h-2v-2h2V15z"/>
    </svg>
);
const FolderIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>);


const navItems = [
    { to: "/dashboard", text: "Tableau de bord", icon: HomeIcon, id: "dashboard" },
    { 
      id: 'sales',
      text: "Devis & Factures", 
      icon: DocumentTextIcon, 
      subItems: [
        { to: "/devis", text: "Devis & Commandes" }, 
        { to: "/factures", text: "Factures" },
        { to: "/produits", text: "Produits & Services" }
      ] 
    },
    { to: "/clients", text: "Clients", icon: UsersIcon, id: "clients" },
    { 
      id: 'accounting',
      text: "Comptabilité", 
      icon: ChartBarIcon, 
      subItems: [
        { to: "/comptabilite", text: "Vue d'ensemble" }, 
      ] 
    },
    { 
      id: 'expenses',
      text: "Dépenses", 
      icon: CalculatorIcon, 
      subItems: [
        { to: "/fournisseurs", text: "Fournisseurs" }, 
        { to: "/depenses", text: "Liste des dépenses" }, 
        { to: "/commandes-achat", text: "Commandes" },
        { to: "/notes-de-frais", text: "Notes de frais" }
      ] 
    },
    { 
      id: 'pilotage',
      text: "Pilotage", 
      icon: ChartPieIcon, 
      subItems: [
        { to: "/pilotage/administratif", text: "Administratif" }, 
        { to: "/pilotage/tresorerie", text: "Trésorerie" }, 
        { to: "/pilotage/stats-ca-depenses", text: "Stats CA/Dépense" },
        { to: "/pilotage/stats-commerciales", text: "Stats commerciales" }
      ] 
    },
    { 
      id: 'stock',
      text: "Gestion de stock", 
      icon: CubeIcon, 
      subItems: [
        { to: "/stock/etat", text: "Etat des stocks" }, 
        { to: "/stock/fabrications", text: "Fabrications" },
        { to: "/stock/livraisons", text: "Bons de livraison" },
        { to: "/stock/receptions", text: "Réceptions de marchandises" },
        { to: "/stock/inventaires", text: "Inventaires" }
      ] 
    },
    { 
      id: 'projects',
      text: "Projets", 
      icon: FolderIcon, 
      subItems: [
        { to: "/projets/taches", text: "Tâches" },
        { to: "/projets/liste", text: "Liste des projets" }
      ] 
    },
    { 
      id: 'rh',
      text: "Ressources hum.", 
      icon: UsersIcon, 
      subItems: [
        { to: "/rh/personnel", text: "Personnel" }, 
        { to: "/rh/absences", text: "Absences" },
        { to: "/rh/charges-sociales", text: "Charges sociales" }
      ] 
    },
    { 
      id: 'crm',
      text: "CRM", 
      icon: MegaphoneIcon, 
      subItems: [
        { to: "/crm/agenda", text: "Agenda" }, 
        { to: "/marketing", text: "Opportunités" },
      ] 
    },
    { 
      id: 'settings',
      text: "Paramètres", 
      icon: CogIcon, 
      subItems: [
        { to: "/parametres", text: "Infos Entreprise" },
        { to: "/parametres/personnalisation", text: "Personnalisation" },
        { to: "/parametres/modeles-factures", text: "Textes par défaut" },
      ] 
    }
];

const SidebarLink: React.FC<{ to: string, text: string, icon?: React.ElementType, isSubItem?: boolean, sidebarColor: SidebarColor }> = ({ to, text, icon: Icon, isSubItem = false, sidebarColor }) => {
    const baseClasses = "flex items-center w-full h-[44px] text-sm font-medium transition-colors duration-200";
    
    const colorSchemes = {
        primary: {
            inactive: "text-white/80 hover:text-white hover:bg-primary-500/50",
            activeTopLevel: "bg-white text-primary-600",
            activeSubItem: "bg-primary-500 text-white",
        },
        light: {
            inactive: "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
            activeTopLevel: "bg-slate-100 text-primary-600",
            activeSubItem: "bg-slate-100 text-primary-600",
        },
        dark: {
            inactive: "text-slate-300 hover:text-white hover:bg-slate-700",
            activeTopLevel: "bg-white text-slate-800",
            activeSubItem: "bg-slate-700 text-white",
        }
    };
    
    const colors = colorSchemes[sidebarColor];

    const activeTopLevelClasses = `${colors.activeTopLevel} font-bold`;
    const activeSubItemClasses = `${colors.activeSubItem} font-bold`;
    
    // The main page background color is '#F4F5F7', which is defined in index.html as 'background'.
    // The user described it as white, which is visually close.
    const mainBgColor = '#F4F5F7';

    return (
        <NavLink 
            to={to} 
            end={to === "/dashboard"}
            className={({ isActive }) => {
                const padding = isSubItem ? "pl-12" : "pl-4";
                const activeClasses = isSubItem ? activeSubItemClasses : activeTopLevelClasses;
                const rightPadding = (isActive && isSubItem) ? 'pr-8' : 'pr-3';
                const positionClass = (isActive && isSubItem) ? 'relative' : '';

                return `${baseClasses} ${padding} ${rightPadding} ${isActive ? activeClasses : colors.inactive} ${positionClass}`;
            }}
        >
            {({ isActive }) => (
                <>
                    {Icon && <Icon className="w-6 h-6 shrink-0" />}
                    <span className={`${Icon ? 'ml-3' : ''} flex-1 text-left`}>{text}</span>
                    {isActive && isSubItem && (
                        <div
                            className="absolute top-0 right-0 h-full w-[10px]"
                            style={{
                                backgroundColor: mainBgColor,
                                clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                            }}
                        />
                    )}
                </>
            )}
        </NavLink>
    );
};

const Sidebar: React.FC<{ onOpenPersonalizationModal: () => void }> = ({ onOpenPersonalizationModal }) => {
    const { onLogout, user } = useAuth();
    const { activeMenus, sidebarColor } = usePersonalization();
    const location = useLocation();

    const getActiveMenuId = () => {
      const activeParent = navItems.find(item => 
        item.subItems?.some(sub => location.pathname.startsWith(sub.to))
      );
      return activeParent?.id || null;
    };

    const [openMenu, setOpenMenu] = useState<string | null>(getActiveMenuId());
    
    useEffect(() => {
        setOpenMenu(getActiveMenuId());
    }, [location.pathname]);

    const handleMenuClick = (menuId: string) => {
        setOpenMenu(prev => (prev === menuId ? null : menuId));
    };
    
    const visibleNavItems = navItems.filter(item => {
        if (item.text === 'Tableau de bord') return true; // Always show dashboard
        return activeMenus[item.text] ?? true;
    });

    const sidebarClasses = {
        primary: 'bg-primary-600',
        light: 'bg-white border-r border-slate-200',
        dark: 'bg-slate-800'
    };
    
    const parentButtonColorSchemes = {
        primary: { inactive: 'text-white/80 hover:text-white hover:bg-primary-500/50', active: 'bg-white text-primary-600' },
        light: { inactive: 'text-slate-600 hover:text-slate-900 hover:bg-slate-100', active: 'bg-slate-100 text-primary-600' },
        dark: { inactive: 'text-slate-300 hover:text-white hover:bg-slate-700', active: 'bg-white text-slate-800' }
    };

    const logoBgClass = sidebarColor === 'light' ? 'bg-slate-100' : 'bg-white';
    const logoTextClass = sidebarColor === 'light' ? 'text-slate-600' : 'text-primary-600';
    const customizeButtonClass = sidebarColor === 'light' ? 'text-slate-600/80 hover:text-slate-900' : 'text-white/80 hover:text-white';
    const logoutButtonClass = {
        primary: 'text-white/80 hover:bg-primary-500/50',
        light: 'text-slate-600/80 hover:bg-slate-100',
        dark: 'text-slate-300/80 hover:bg-slate-700'
    };
    const subMenuBgClass = {
        primary: 'bg-primary-700/50',
        light: 'bg-slate-50',
        dark: 'bg-slate-900/50'
    };

    const parentButtonColors = parentButtonColorSchemes[sidebarColor];

    return (
        <aside className={`hidden md:flex flex-col w-64 ${sidebarClasses[sidebarColor]} flex-shrink-0`}>
            <div className="flex flex-col items-center justify-center h-16 my-4">
                 <div className={`w-20 h-20 ${logoBgClass} rounded-full flex items-center justify-center mb-2`}>
                    <span className={`${logoTextClass} font-bold text-lg`}>LOGO</span>
                 </div>
                 <button onClick={onOpenPersonalizationModal} className={`${customizeButtonClass} text-sm hover:underline`}>Personnaliser</button>
            </div>
            <div className="flex flex-col flex-1 overflow-y-auto">
                <nav className="flex-1">
                    {visibleNavItems.map((item) => {
                        if (item.subItems) {
                            const isOpen = openMenu === item.id;
                            const isParentActive = !!getActiveMenuId() && getActiveMenuId() === item.id;
                            const activeParentClasses = `${parentButtonColors.active} font-bold`;
                            return (
                                <div key={item.id}>
                                    <button 
                                        onClick={() => handleMenuClick(item.id)}
                                        className={`flex items-center w-full h-[44px] pl-4 pr-3 text-sm font-medium transition-colors duration-200 ${isParentActive ? activeParentClasses : parentButtonColors.inactive}`}
                                    >
                                        <item.icon className="w-6 h-6 shrink-0" />
                                        <span className="ml-3 flex-1 text-left">{item.text}</span>
                                        {isOpen ? <TriangleUpIcon className="w-4 h-4 text-slate-400" /> : <TriangleDownIcon className="w-4 h-4 text-slate-400" />}
                                    </button>
                                    {isOpen && (
                                        <div className={subMenuBgClass[sidebarColor]}>
                                            {item.subItems.map(subItem => (
                                                <SidebarLink key={subItem.to} to={subItem.to} text={subItem.text} isSubItem={true} sidebarColor={sidebarColor} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        }
                        // This handles top-level links that are not collapsible menus
                        if ('to' in item) {
                            return <SidebarLink key={item.id} to={item.to as string} text={item.text} icon={item.icon} sidebarColor={sidebarColor} />;
                        }
                        return null;
                    })}
                    {user?.role === 'admin' && (
                         <div className="pt-4">
                            <SidebarLink to="/admin" text="Administration" icon={ShieldCheckIcon} sidebarColor={sidebarColor}/>
                        </div>
                    )}
                </nav>
            </div>
             <div className="px-2 py-4">
                 <button 
                    onClick={onLogout}
                    className={`flex items-center w-full py-2 px-4 rounded-lg ${logoutButtonClass[sidebarColor]}`}
                 >
                    <ArrowLeftOnRectangleIcon className="w-6 h-6" />
                    <span className="mx-3">Se déconnecter</span>
                 </button>
            </div>
        </aside>
    );
};

export default Sidebar;
