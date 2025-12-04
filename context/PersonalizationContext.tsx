import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// --- CONFIGURATION ---

export const COLORS = [
    { name: 'slate', hex: '#475569' },
    { name: 'gray', hex: '#6b7280' },
    { name: 'orange', hex: '#f97316' },
    { name: 'green', hex: '#22c55e' },
    { name: 'blue', hex: '#3b82f6' },
    { name: 'purple', hex: '#8b5cf6' },
    { name: 'fuchsia', hex: '#d946ef' },
    { name: 'pink', hex: '#ec4899' },
    { name: 'red', hex: '#ef4444' },
    { name: 'teal', hex: '#14b8a6' },
];

export const MENUS = [
    'Tableau de bord', 'Devis & Factures', 'Clients', 'Comptabilité', 'Dépenses', 'Pilotage', 'Gestion de stock', 'Projets', 'Ressources hum.', 'CRM'
];

const DEFAULT_MENUS_STATE = MENUS.reduce((acc, menu) => ({ ...acc, [menu]: true }), {
    'Ressources hum.': true,
    'Ticketing': false, // Example of a disabled by default menu
    'CRM': true, // Make sure CRM is included
});


export const ALL_DASHBOARD_BLOCKS = [
    'Congés', 'Notes de frais', 'Temps passé', 'Tâches', 'Tickets',
    'Ajout rapide', 'Factures à émettre', 'Dépenses prévues à valider', 'KPI',
    'Rapprochement bancaire', 'Devis en attente', 'Fil d\'actualités',
    'Compte Pro', 'Académie Copilote', 'Agenda',
    'Bien commencer',
    'Prévisionnel CA',
    'Prévisionnel Trésorerie',
];

export const getDefaultBlocks = (): Record<string, boolean> => ({
    'Congés': false, 'Notes de frais': false, 'Temps passé': false,
    'Tâches': false, 'Tickets': false, 'Ajout rapide': false,
    'Factures à émettre': false, 'Dépenses prévues à valider': true,
    'KPI': true, 'Rapprochement bancaire': true, 'Devis en attente': true,
    'Fil d\'actualités': true, 'Compte Pro': true, 'Académie Copilote': true,
    'Agenda': true, 'Prévisionnel CA': true, 'Prévisionnel Trésorerie': true,
    'Bien commencer': true,
});

const PALETTES: Record<string, Record<string, string>> = {
    '#475569': { '50': '215 16% 91%', '100': '216 18% 85%', '200': '216 21% 75%', '300': '215 22% 63%', '400': '216 25% 50%', '500': '215 25% 37%', '600': '215 28% 26%', '700': '216 33% 20%', '800': '216 39% 14%', '900': '217 48% 10%', '950': '217 50% 7%' }, // slate
    '#6b7280': { '50': '220 13% 91%', '100': '220 14% 86%', '200': '220 15% 76%', '300': '218 16% 65%', '400': '218 19% 50%', '500': '217 22% 37%', '600': '217 27% 26%', '700': '217 33% 20%', '800': '218 39% 15%', '900': '220 45% 10%', '950': '220 48% 7%' }, // gray
    '#f97316': { '50': '26 100% 95%', '100': '26 100% 90%', '200': '26 100% 80%', '300': '26 98% 70%', '400': '26 96% 60%', '500': '26 95% 53%', '600': '26 90% 45%', '700': '26 91% 38%', '800': '26 91% 31%', '900': '26 92% 25%', '950': '26 88% 15%' }, // orange
    '#22c55e': { '50': '141 77% 95%', '100': '141 81% 89%', '200': '141 78% 78%', '300': '141 72% 64%', '400': '142 64% 50%', '500': '142 71% 40%', '600': '142 76% 32%', '700': '142 80% 25%', '800': '143 82% 21%', '900': '143 78% 17%', '950': '143 83% 10%' }, // green
    '#3b82f6': { '50': '217 91% 95%', '100': '217 90% 88%', '200': '217 91% 79%', '300': '217 94% 69%', '400': '217 90% 59%', '500': '217 90% 52%', '600': '217 82% 45%', '700': '217 76% 38%', '800': '218 79% 32%', '900': '221 73% 25%', '950': '221 73% 16%' }, // blue
    '#8b5cf6': { '50': '255 91% 95%', '100': '255 92% 88%', '200': '255 93% 80%', '300': '255 93% 70%', '400': '255 91% 62%', '500': '255 86% 56%', '600': '255 79% 46%', '700': '255 76% 39%', '800': '255 77% 32%', '900': '256 72% 26%', '950': '256 70% 17%' }, // purple
    '#d946ef': { '50': '290 95% 95%', '100': '290 94% 89%', '200': '290 94% 81%', '300': '290 93% 71%', '400': '290 90% 61%', '500': '290 85% 53%', '600': '290 78% 44%', '700': '290 77% 36%', '800': '290 77% 29%', '900': '290 72% 24%', '950': '290 70% 16%' }, // fuchsia
    '#ec4899': { '50': '325 96% 95%', '100': '325 94% 89%', '200': '325 94% 82%', '300': '325 93% 72%', '400': '325 91% 63%', '500': '325 84% 54%', '600': '325 78% 45%', '700': '325 77% 37%', '800': '325 77% 31%', '900': '325 72% 25%', '950': '325 70% 17%' }, // pink
    '#ef4444': { '50': '0 91% 95%', '100': '0 93% 89%', '200': '0 94% 81%', '300': '0 93% 71%', '400': '0 91% 63%', '500': '0 84% 60%', '600': '0 72% 51%', '700': '0 63% 42%', '800': '0 62% 35%', '900': '0 59% 29%', '950': '0 59% 19%' }, // red
    '#14b8a6': { '50': '173 80% 95%', '100': '173 83% 88%', '200': '173 82% 76%', '300': '173 78% 63%', '400': '173 78% 49%', '500': '174 81% 37%', '600': '174 88% 29%', '700': '174 91% 23%', '800': '174 89% 19%', '900': '174 85% 15%', '950': '174 88% 9%' } // teal
};


// --- CONTEXT ---
export type SidebarColor = 'primary' | 'light' | 'dark';

interface PersonalizationContextType {
    activeMenus: Record<string, boolean>;
    themeColor: string;
    sidebarColor: SidebarColor;
    dashboardBlocks: Record<string, boolean>;
    updateActiveMenus: (menu: string, isActive: boolean) => void;
    setThemeColor: (color: string) => void;
    setSidebarColor: (color: SidebarColor) => void;
    updateDashboardBlock: (blockName: string, isVisible: boolean) => void;
}

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined);

export const PersonalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeMenus, setActiveMenus] = useState<Record<string, boolean>>(() => {
        try {
            const stored = localStorage.getItem('activeMenus');
            return stored ? { ...DEFAULT_MENUS_STATE, ...JSON.parse(stored) } : DEFAULT_MENUS_STATE;
        } catch {
            return DEFAULT_MENUS_STATE;
        }
    });

    const [themeColor, setThemeColor] = useState<string>(() => {
        return localStorage.getItem('themeColor') || '#3b82f6'; // Default blue
    });
    
    const [sidebarColor, setSidebarColor] = useState<SidebarColor>(() => {
        return (localStorage.getItem('sidebarColor') as SidebarColor) || 'primary';
    });
    
    const [dashboardBlocks, setDashboardBlocks] = useState<Record<string, boolean>>(() => {
        try {
            const stored = localStorage.getItem('dashboardBlocks');
            if (stored) {
                const parsed = JSON.parse(stored);
                return { ...getDefaultBlocks(), ...parsed };
            }
        } catch (e) { console.error(e); }
        return getDefaultBlocks();
    });


    useEffect(() => {
        localStorage.setItem('activeMenus', JSON.stringify(activeMenus));
    }, [activeMenus]);

    useEffect(() => {
        localStorage.setItem('themeColor', themeColor);
        const root = document.documentElement;
        const selectedPalette = PALETTES[themeColor as keyof typeof PALETTES];
        
        if (selectedPalette) {
            Object.entries(selectedPalette).forEach(([shade, hsl]) => {
                root.style.setProperty(`--color-primary-${shade}`, hsl);
            });
        }
    }, [themeColor]);
    
    useEffect(() => {
        localStorage.setItem('sidebarColor', sidebarColor);
    }, [sidebarColor]);

    useEffect(() => {
        localStorage.setItem('dashboardBlocks', JSON.stringify(dashboardBlocks));
    }, [dashboardBlocks]);


    const updateActiveMenus = (menu: string, isActive: boolean) => {
        setActiveMenus(prev => ({ ...prev, [menu]: isActive }));
    };
    
    const updateDashboardBlock = (blockName: string, isVisible: boolean) => {
        setDashboardBlocks(prev => ({ ...prev, [blockName]: isVisible }));
    };


    return (
        <PersonalizationContext.Provider value={{ 
            activeMenus, 
            themeColor, 
            sidebarColor,
            dashboardBlocks,
            updateActiveMenus, 
            setThemeColor,
            setSidebarColor,
            updateDashboardBlock
        }}>
            {children}
        </PersonalizationContext.Provider>
    );
};

export const usePersonalization = (): PersonalizationContextType => {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
};