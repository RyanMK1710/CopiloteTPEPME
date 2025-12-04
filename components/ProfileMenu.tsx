
import React from 'react';
import { Link } from 'react-router-dom';

// Icons
const CogIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1115 0m-15 0H3m18 0h-1.5" /></svg>);
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 3.375c-3.418 0-6.167 2.749-6.167 6.167s2.749 6.167 6.167 6.167 6.167-2.749 6.167-6.167S15.418 3.375 12 3.375z" /></svg>);
const DocumentDuplicateIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>);
const ArrowUpTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>);
const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>);
const DevicePhoneMobileIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75A2.25 2.25 0 0015.75 1.5h-2.25m-3 0V3m3 0V3m-3 0h3m-3 18h3" /></svg>);
const MarketplaceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" {...props}>
        <path d="M17.5 17.5L14 21" strokeLinecap="round"/>
        <path d="M6.5 6.5L10 3" strokeLinecap="round"/>
        <circle cx="6.5" cy="17.5" r="3.5" />
        <circle cx="17.5" cy="6.5" r="3.5" />
        <circle cx="6.5" cy="6.5" r="3.5" />
    </svg>
);
const ArrowsRightLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h18M16.5 4.5 21 9m0 0L16.5 4.5M21 9H3" /></svg>);
const ApiIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M5 14.5v-5l4-2.5 4 2.5 4-2.5v5l-4 2.5-4-2.5-4 2.5z" strokeLinejoin="round"/>
      <path d="M5 14.5l4 2.5 4-2.5" strokeLinejoin="round"/>
      <path d="M13 17l4-2.5" strokeLinejoin="round"/>
      <path d="M9 9.5V12" strokeLinejoin="round"/>
      <path d="M13 12V14.5" strokeLinejoin="round"/>
    </svg>
);
const ShareIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.195.025.39.05.586.075M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const GiftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m-6-12h12M12 3a3 3 0 00-3 3v1.5a3 3 0 003 3v0a3 3 0 003-3V6a3 3 0 00-3-3v0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 009-9H3a9 9 0 009 9z" /></svg>);
const BookOpenIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>);
const UserCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const PowerIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" /></svg>);


interface ProfileMenuProps {
  onLogout: () => void;
}

const GridItem: React.FC<{ icon: React.ElementType; label: string; to?: string }> = ({ icon: Icon, label, to }) => {
    const content = (
        <div className="flex flex-col items-center justify-center space-y-1 p-2 text-center rounded-md hover:bg-slate-100/80 transition-colors">
            <Icon className="w-8 h-8 text-slate-500" />
            <span className="text-xs text-slate-600 font-medium">{label}</span>
        </div>
    );
    return to ? <Link to={to}>{content}</Link> : <button className="w-full">{content}</button>;
};

const ListItem: React.FC<{ icon: React.ElementType; label: string; onClick?: () => void }> = ({ icon: Icon, label, onClick }) => (
    <button onClick={onClick} className="flex items-center w-full p-2 text-left rounded-md hover:bg-slate-100/80 transition-colors">
        <Icon className="w-5 h-5 text-slate-500 mr-3" />
        <span className="text-sm text-slate-700">{label}</span>
    </button>
);


const ProfileMenu: React.FC<ProfileMenuProps> = ({ onLogout }) => {
    return (
        <div className="absolute top-full right-0 mt-3 w-[520px] bg-white rounded-lg shadow-2xl border border-slate-200 z-50">
            {/* Pointer */}
            <div className="absolute -top-2 right-4 w-4 h-4 bg-white transform rotate-45 border-t border-l border-slate-200"></div>

            <div className="p-4">
                <h3 className="font-bold text-slate-800 text-center text-lg mb-2">Profil</h3>
                <hr className="border-t border-dashed" />

                <div className="flex mt-4">
                    <div className="grid grid-cols-3 gap-2 w-3/5 pr-4">
                        <GridItem icon={CogIcon} label="Configuration" to="/parametres/personnalisation" />
                        <GridItem icon={UsersIcon} label="Utilisateurs" />
                        <GridItem icon={DocumentDuplicateIcon} label="Modèles" />
                        <GridItem icon={ArrowUpTrayIcon} label="Import" />
                        <GridItem icon={ArrowDownTrayIcon} label="Export" />
                        <GridItem icon={DevicePhoneMobileIcon} label="Application" />
                        <GridItem icon={MarketplaceIcon} label="Marketplace" />
                        <GridItem icon={ArrowsRightLeftIcon} label="Comptable" />
                        <GridItem icon={ApiIcon} label="API" />
                    </div>

                    <div className="w-px bg-slate-200 border-l border-dashed"></div>

                    <div className="flex flex-col space-y-1 w-2/5 pl-4">
                        <ListItem icon={ShareIcon} label="Mon abonnement" />
                        <ListItem icon={GiftIcon} label="Parrainage" />
                        <ListItem icon={BookOpenIcon} label="Guide" />
                        <ListItem icon={UserCircleIcon} label="Mon profil" />
                        <hr className="my-1" />
                        <ListItem icon={PowerIcon} label="Se déconnecter" onClick={onLogout} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileMenu;
