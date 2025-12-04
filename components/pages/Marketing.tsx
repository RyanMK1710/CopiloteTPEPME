import React, { useState } from 'react';

// --- ICONS ---
const CampaignsIcon = ({ isActive, ...props }: React.SVGProps<SVGSVGElement> & { isActive?: boolean }) => {
    const color = isActive ? '#4A5568' : '#A0AEC0';
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M8 12H8.01" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12H12.01" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 12H16.01" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12c0 4.97-4.03 9-9 9-2.39 0-4.58-.93-6.24-2.47L3 21v-4.5c0-.83.67-1.5 1.5-1.5H9l-2.03 2.03C7.94 17.6 8.92 18 10 18c3.86 0 7-3.14 7-7s-3.14-7-7-7a6.995 6.995 0 00-6.24 4.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
            <path d="M3 12c0-4.97 4.03-9 9-9 2.39 0 4.58.93 6.24 2.47L21 3v4.5c0 .83-.67 1.5-1.5 1.5H15l2.03-2.03C16.06 6.4 15.08 6 14 6c-3.86 0-7 3.14-7 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
};

const SegmentationIcon = ({ isActive, ...props }: React.SVGProps<SVGSVGElement> & { isActive?: boolean }) => {
    const color = isActive ? '#4A5568' : '#A0AEC0';
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="8.5" cy="7" r="4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="17 11 19 13 17 15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="23" y1="13" x2="19" y2="13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
};

const EmailingIcon = () => (
    <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-4 bottom-3 filter drop-shadow-lg">
        <g style={{filter: 'drop-shadow(0 4px 3px rgb(0 0 0 / 0.1))'}}>
            <path d="M56 20L32 38L8 20" stroke="#E5E7EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 20H56V48C56 49.1046 55.1046 50 54 50H10C8.89543 50 8 49.1046 8 48V20Z" fill="white"/>
            <path d="M8 20L32 38L56 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

const SmsIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-6 bottom-4 filter drop-shadow-lg">
        <g style={{filter: 'drop-shadow(0 4px 3px rgb(0 0 0 / 0.1))'}}>
            <rect x="2" y="2" width="36" height="52" rx="6" fill="white"/>
            <path d="M9 9H31" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
            <path d="M9 16H31" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
            <path d="M9 23H23" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="20" cy="46" r="3" fill="#E2E8F0"/>
        </g>
    </svg>
);

const SettingsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.95.548.056 1.04.515 1.04 1.083 0 .524-.37.97-1.02.99-1.29.04-2.32.96-2.58 2.15-.17.85-.24 1.72-.24 2.62 0 .82.06 1.6.17 2.36.25 1.25.79 2.33 1.6 3.14.8 1 1.8 1.8 2.8 2.45 1.2.6 2.5.95 3.8.95 1.4 0 2.7-.4 3.8-1.1.9-.6 1.8-1.4 2.5-2.4.8-1 1.3-2.1 1.6-3.3.1-.7.2-1.5.2-2.3 0-.9-.08-1.77-.25-2.65-.25-1.2-.78-2.17-1.58-3.15-.8-1-1.8-1.8-2.8-2.45-1.2-.6-2.5-.9-3.8-.95a4.5 4.5 0 00-1.42.23l-.33-1.12c-.2-.67-.83-1.12-1.5-1.12zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
    </svg>
);


const Marketing: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Campaigns');

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-800">
                CRM <span className="text-slate-400 font-medium">&gt;</span> Marketing
            </h1>

            <div className="flex space-x-2">
                <button
                    onClick={() => setActiveTab('Campaigns')}
                    className={`flex items-center space-x-3 px-4 py-2 rounded-t-lg transition-colors ${activeTab === 'Campaigns' ? 'bg-white shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.05)] border-t border-x border-slate-200' : 'bg-slate-100 hover:bg-slate-200'}`}
                >
                    <CampaignsIcon isActive={activeTab === 'Campaigns'} className="w-6 h-6" />
                    <span className="font-semibold text-slate-700">Campagnes</span>
                </button>
                 <button
                    onClick={() => setActiveTab('Segmentation')}
                    className={`flex items-center space-x-3 px-4 py-2 rounded-t-lg transition-colors ${activeTab === 'Segmentation' ? 'bg-white shadow-sm -mb-px' : 'bg-slate-100 hover:bg-slate-200'}`}
                >
                    <SegmentationIcon isActive={activeTab === 'Segmentation'} className="w-6 h-6" />
                    <span className="font-semibold text-slate-700">Segmentation</span>
                </button>
            </div>

            <div className="bg-white rounded-b-lg rounded-tr-lg shadow-md border -mt-px">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-800">Nouvelle campagne</h3>
                            <a href="#" className="flex items-center text-sm text-blue-500 hover:underline">
                                <SettingsIcon className="w-4 h-4 mr-1 text-blue-400"/>
                                Paramètres d'envoi
                            </a>
                        </div>
                        <div className="flex space-x-4">
                            <button className="relative flex-1 bg-gradient-to-b from-blue-500 to-blue-600 text-white font-bold h-24 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 text-right pr-4 text-xl tracking-wider">
                                <EmailingIcon />
                                EMAILING
                            </button>
                            <button className="relative flex-1 bg-gradient-to-b from-blue-500 to-blue-600 text-white font-bold h-24 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 text-right pr-4 text-xl tracking-wider">
                                <SmsIcon />
                                SMS
                            </button>
                        </div>
                    </div>

                    <div className="p-6 space-y-4 border-l-2 border-dotted border-slate-200">
                         <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-800">Vos templates</h3>
                            <a href="#" className="flex items-center text-sm text-blue-500 hover:underline font-semibold">
                                + Nouveau template
                            </a>
                        </div>
                    </div>
                </div>

                <div className="p-6 mt-6 border-t">
                     <h2 className="text-xl font-semibold text-slate-800 mb-4">Mes campagnes</h2>
                     <div className="border-t pt-8 text-center text-slate-500">
                        Vous n'avez pas encore créé de campagne marketing.
                     </div>
                </div>
            </div>
        </div>
    );
};

export default Marketing;
