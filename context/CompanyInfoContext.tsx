import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export interface ThemeSettings {
  tableStyle: 'full' | 'header' | 'minimal' | 'modern';
  cornerRadius: 'sharp' | 'rounded';
  lineStyle: 'solid' | 'dotted' | 'dashed';
  showProductImages: boolean;
  accentColor: string;
  fontFamily: string;
}

export interface AutoFollowUpRule {
  days: number;
  condition: 'before_expiry' | 'after_expiry_if_sent';
  subject: string;
  message: string;
  enabled: boolean;
}

export interface AutoFollowUpSettings {
  enabled: boolean;
  rules: AutoFollowUpRule[];
}


export interface CompanyInfo {
  logoUrl?: string;
  name: string;
  address: string;
  siret: string;
  email: string;
  phone: string;
  legalForm: string;
  shareCapital: string;
  apeCode: string;
  vatNumber: string;
  rcsCity: string;
  rcsNumber: string;
  documentNumbering: {
    quotePrefix: string;
    invoicePrefix: string;
  };
  theme: ThemeSettings;
  autoFollowUp: AutoFollowUpSettings;
}

export type CompanyInfoVisibility = {
    [K in keyof Omit<CompanyInfo, 'address' | 'email' | 'phone' | 'documentNumbering' | 'theme' | 'logoUrl' | 'autoFollowUp'>]?: boolean;
};

const DEFAULT_THEME_SETTINGS: ThemeSettings = {
    tableStyle: 'modern',
    cornerRadius: 'rounded',
    lineStyle: 'solid',
    showProductImages: true,
    accentColor: '#3b82f6',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};

const DEFAULT_AUTO_FOLLOW_UP_SETTINGS: AutoFollowUpSettings = {
    enabled: true,
    rules: [
        { 
            days: 7, 
            condition: 'before_expiry', 
            subject: 'Rappel concernant votre devis n°{{quoteNumber}}',
            message: 'Bonjour {{clientName}},\n\nJuste un petit rappel amical que notre devis n°{{quoteNumber}} arrive à expiration dans 7 jours.\n\nN\'hésitez pas si vous avez des questions.\n\nCordialement,\n{{companyName}}',
            enabled: true,
        },
        { 
            days: 3, 
            condition: 'after_expiry_if_sent', 
            subject: 'Votre devis n°{{quoteNumber}} a expiré',
            message: 'Bonjour {{clientName}},\n\nNotre devis n°{{quoteNumber}} est maintenant expiré. Souhaitez-vous que nous vous en fassions une nouvelle proposition ?\n\nCordialement,\n{{companyName}}',
            enabled: true,
        },
        { 
            days: 14, 
            condition: 'after_expiry_if_sent', 
            subject: 'Concernant votre devis n°{{quoteNumber}}',
            message: 'Bonjour {{clientName}},\n\nNous nous permettons de revenir vers vous une dernière fois concernant le devis n°{{quoteNumber}}. Avez-vous pu prendre une décision ?\n\nNous restons à votre disposition si besoin.\n\nCordialement,\n{{companyName}}',
            enabled: false,
        }
    ]
};


const DEFAULT_COMPANY_INFO: CompanyInfo = {
  logoUrl: '',
  name: 'Abitaconcept',
  address: '7 rue de la démo\n75001 Paris\nFrance',
  siret: '12345678900010',
  email: 'contact@votre-entreprise.fr',
  phone: '01 23 45 67 89',
  legalForm: 'SAS',
  shareCapital: '10 000 €',
  apeCode: '1234A',
  vatNumber: '',
  rcsCity: 'Paris',
  rcsNumber: '123 456 789',
  documentNumbering: {
    quotePrefix: 'DEV',
    invoicePrefix: 'FAC',
  },
  theme: DEFAULT_THEME_SETTINGS,
  autoFollowUp: DEFAULT_AUTO_FOLLOW_UP_SETTINGS,
};

const DEFAULT_VISIBILITY: CompanyInfoVisibility = {
    name: true,
    legalForm: true,
    shareCapital: true,
    siret: true,
    apeCode: true,
    vatNumber: true,
    rcsCity: true,
    rcsNumber: true,
};

interface CompanyInfoContextType {
  companyInfo: CompanyInfo;
  visibility: CompanyInfoVisibility;
  updateCompanyInfo: (newInfo: Partial<CompanyInfo>) => void;
  updateVisibility: (newVisibility: Partial<CompanyInfoVisibility>) => void;
  updateVisibilityField: (field: keyof CompanyInfoVisibility, value: boolean) => void;
  updateInfoField: (field: keyof Omit<CompanyInfo, 'documentNumbering' | 'theme' | 'logoUrl' | 'autoFollowUp'>, value: string) => void;
  updateDocumentNumbering: (field: keyof CompanyInfo['documentNumbering'], value: string) => void;
  updateThemeSetting: <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => void;
  updateAutoFollowUp: (settings: AutoFollowUpSettings) => void;
}

const CompanyInfoContext = createContext<CompanyInfoContextType | undefined>(undefined);

export const CompanyInfoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(() => {
    try {
      const storedInfo = localStorage.getItem('companyInfo');
      const parsedInfo = storedInfo ? JSON.parse(storedInfo) : {};
      // Deep merge to handle nested objects like documentNumbering safely
      return {
          ...DEFAULT_COMPANY_INFO,
          ...parsedInfo,
          documentNumbering: {
              ...DEFAULT_COMPANY_INFO.documentNumbering,
              ...(parsedInfo.documentNumbering || {}),
          },
          theme: {
              ...DEFAULT_COMPANY_INFO.theme,
              ...(parsedInfo.theme || {}),
          },
          autoFollowUp: {
              ...DEFAULT_AUTO_FOLLOW_UP_SETTINGS,
              ...(parsedInfo.autoFollowUp || {}),
              // Ensure rules array has 3 items for backward compatibility
              rules: [
                  ...(parsedInfo.autoFollowUp?.rules || DEFAULT_AUTO_FOLLOW_UP_SETTINGS.rules).slice(0,3),
                  ...Array.from({ length: Math.max(0, 3 - (parsedInfo.autoFollowUp?.rules?.length || 0)) }, (_, i) => DEFAULT_AUTO_FOLLOW_UP_SETTINGS.rules[ (parsedInfo.autoFollowUp?.rules?.length || 0) + i ])
              ].slice(0,3)
          },
      };
    } catch (error) {
      console.error('Failed to parse company info from localStorage', error);
      return DEFAULT_COMPANY_INFO;
    }
  });

  const [visibility, setVisibility] = useState<CompanyInfoVisibility>(() => {
    try {
      const storedVisibility = localStorage.getItem('companyInfoVisibility');
      return storedVisibility ? { ...DEFAULT_VISIBILITY, ...JSON.parse(storedVisibility) } : DEFAULT_VISIBILITY;
    } catch (error) {
      console.error('Failed to parse company visibility from localStorage', error);
      return DEFAULT_VISIBILITY;
    }
  });

  useEffect(() => {
    localStorage.setItem('companyInfo', JSON.stringify(companyInfo));
  }, [companyInfo]);
  
  useEffect(() => {
    localStorage.setItem('companyInfoVisibility', JSON.stringify(visibility));
  }, [visibility]);

  const updateCompanyInfo = (newInfo: Partial<CompanyInfo>) => {
    setCompanyInfo(prev => ({ ...prev, ...newInfo }));
  };

  const updateVisibility = (newVisibility: Partial<CompanyInfoVisibility>) => {
    setVisibility(prev => ({ ...prev, ...newVisibility }));
  };
  
  const updateVisibilityField = (field: keyof CompanyInfoVisibility, value: boolean) => {
    setVisibility(prev => ({ ...prev, [field]: value }));
  };

  const updateInfoField = (field: keyof Omit<CompanyInfo, 'documentNumbering' | 'theme' | 'logoUrl' | 'autoFollowUp'>, value: string) => {
    setCompanyInfo(prev => ({ ...prev, [field]: value }));
  };
  
  const updateDocumentNumbering = (field: keyof CompanyInfo['documentNumbering'], value: string) => {
    setCompanyInfo(prev => ({
        ...prev,
        documentNumbering: {
            ...prev.documentNumbering,
            [field]: value,
        }
    }));
  };
  
  const updateThemeSetting = <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => {
    setCompanyInfo(prev => ({
        ...prev,
        theme: {
            ...prev.theme,
            [key]: value,
        }
    }));
  };
  
  const updateAutoFollowUp = (settings: AutoFollowUpSettings) => {
    setCompanyInfo(prev => ({
        ...prev,
        autoFollowUp: settings,
    }));
  };


  return (
    <CompanyInfoContext.Provider value={{ 
        companyInfo, 
        visibility, 
        updateCompanyInfo, 
        updateVisibility, 
        updateVisibilityField, 
        updateInfoField, 
        updateDocumentNumbering,
        updateThemeSetting,
        updateAutoFollowUp,
    }}>
      {children}
    </CompanyInfoContext.Provider>
  );
};

export const useCompanyInfo = (): CompanyInfoContextType => {
  const context = useContext(CompanyInfoContext);
  if (!context) {
    throw new Error('useCompanyInfo must be used within a CompanyInfoProvider');
  }
  return context;
};
