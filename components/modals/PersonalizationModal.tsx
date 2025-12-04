import React, { useRef, useState } from 'react';
import { useCompanyInfo } from '../../context/CompanyInfoContext';
import { usePersonalization, COLORS, MENUS, ALL_DASHBOARD_BLOCKS, SidebarColor } from '../../context/PersonalizationContext';

// Icons
const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>);
const PaintBrushIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.43 2.43a4.5 4.5 0 008.642-1.141 3.375 3.375 0 00-1.432-3.418z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 7.5l-1.875 2.25L13.5 7.5v4.5l3-3 3 3V7.5l-1.875 2.25L16.5 7.5zM19.5 7.5h.008v.008H19.5V7.5z" /></svg>);
const Bars3Icon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>);
const Squares2x2Icon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 8.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6A2.25 2.25 0 0115.75 3.75h2.25A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75A2.25 2.25 0 0115.75 13.5h2.25a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>);

interface PersonalizationModalProps {
    onClose: () => void;
}

const CustomCheckbox: React.FC<{ label: string; checked: boolean; onChange: () => void; }> = ({ label, checked, onChange }) => (
    <label className="flex items-center space-x-3 cursor-pointer">
        <div className="relative flex items-center">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className={`appearance-none w-5 h-5 border-2 rounded-sm transition-colors ${checked ? 'bg-blue-500 border-blue-500' : 'border-slate-400'}`}
            />
             {checked && <CheckIcon className="w-4 h-4 text-white absolute left-0.5 top-0.5 pointer-events-none" />}
        </div>
        <span className="text-slate-700">{label}</span>
    </label>
);


const PersonalizationModal: React.FC<PersonalizationModalProps> = ({ onClose }) => {
    const { companyInfo, updateCompanyInfo } = useCompanyInfo();
    const { 
        activeMenus, themeColor, sidebarColor, dashboardBlocks,
        updateActiveMenus, setThemeColor, setSidebarColor, updateDashboardBlock 
    } = usePersonalization();
    const logoInputRef = useRef<HTMLInputElement>(null);
    const [activeTab, setActiveTab] = useState('apparence');

    const handleLogoClick = () => {
        logoInputRef.current?.click();
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                updateCompanyInfo({ logoUrl: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSave = () => {
        // State is saved automatically by the context provider via useEffect
        onClose();
    };
    
    const tabs = [
        { id: 'apparence', label: 'Apparence', icon: PaintBrushIcon },
        { id: 'menus', label: 'Menus', icon: Bars3Icon },
        { id: 'dashboard', label: 'Tableau de bord', icon: Squares2x2Icon },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold text-slate-800">Personnalisation</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="flex border-b">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center py-4 px-6 text-sm font-medium transition-colors ${activeTab === tab.id ? 'border-b-2 border-brand-500 text-brand-600' : 'text-slate-500 hover:text-slate-700 border-b-2 border-transparent'}`}
                        >
                            <tab.icon className="w-5 h-5 mr-2" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-8 overflow-y-auto">
                    {activeTab === 'apparence' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <div className="text-center">
                                    <h3 className="text-xl font-semibold text-slate-800">Votre logo</h3>
                                    <p className="text-sm text-slate-500 mb-4">(jpeg ou png)</p>
                                    <div className="w-32 h-32 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4 overflow-hidden border">
                                        {companyInfo.logoUrl ? <img src={companyInfo.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : <span className="text-slate-500 font-bold text-lg">LOGO</span>}
                                    </div>
                                    <input type="file" ref={logoInputRef} onChange={handleLogoChange} className="hidden" accept="image/png, image/jpeg" />
                                    <button onClick={handleLogoClick} className="bg-blue-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-600 transition-colors">Modifier</button>
                                </div>
                            </div>
                            <div className="space-y-8">
                                <div>
                                     <h3 className="text-xl font-semibold text-slate-800 mb-4">Couleur d'interface</h3>
                                     <div className="flex flex-wrap gap-3">
                                        {COLORS.map(color => {
                                            const isSelected = themeColor === color.hex;
                                            return (
                                                <button
                                                    key={color.name}
                                                    onClick={() => setThemeColor(color.hex)}
                                                    className={`w-8 h-8 rounded-full focus:outline-none transition-all transform hover:scale-110 flex items-center justify-center border-2 ${
                                                        isSelected ? 'bg-white' : 'border-transparent'
                                                    }`}
                                                    style={isSelected ? { borderColor: color.hex } : { backgroundColor: color.hex }}
                                                    aria-label={`Select color ${color.name}`}
                                                >
                                                    {isSelected && (
                                                        <CheckIcon
                                                            className="w-5 h-5"
                                                            style={{ color: color.hex }}
                                                        />
                                                    )}
                                                </button>
                                            );
                                        })}
                                     </div>
                                </div>
                                <div>
                                     <h3 className="text-xl font-semibold text-slate-800 mb-4">Couleur du menu latéral</h3>
                                     <div className="flex items-center space-x-4">
                                         {(['primary', 'light', 'dark'] as SidebarColor[]).map(color => (
                                             <button key={color} onClick={() => setSidebarColor(color)} className={`w-20 h-10 rounded-md border-2 flex items-center justify-center ${sidebarColor === color ? 'border-blue-500' : 'border-transparent'}`}>
                                                 <div className={`w-full h-full rounded ${color === 'primary' ? 'bg-primary-600' : color === 'light' ? 'bg-white border' : 'bg-slate-800'}`}></div>
                                             </button>
                                         ))}
                                     </div>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'menus' && (
                        <div>
                             <h3 className="text-xl font-bold text-slate-800 mb-6">Choisissez vos menus</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                {MENUS.map(menu => (
                                    <CustomCheckbox key={menu} label={menu} checked={activeMenus[menu] ?? true} onChange={() => updateActiveMenus(menu, !(activeMenus[menu] ?? true))} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'dashboard' && (
                         <div>
                             <h3 className="text-xl font-bold text-slate-800 mb-6">Agencement du tableau de bord</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                {ALL_DASHBOARD_BLOCKS.map(blockName => (
                                    <CustomCheckbox key={blockName} label={blockName} checked={dashboardBlocks[blockName] ?? false} onChange={() => updateDashboardBlock(blockName, !(dashboardBlocks[blockName] ?? false))} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end p-6 border-t border-slate-200 mt-auto">
                    <button onClick={onClose} className="text-slate-600 font-semibold py-2 px-6 rounded-lg hover:bg-slate-100 mr-2">Annuler</button>
                    <button onClick={handleSave} className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Sauvegarder</button>
                </div>
            </div>
        </div>
    );
};

export default PersonalizationModal;
