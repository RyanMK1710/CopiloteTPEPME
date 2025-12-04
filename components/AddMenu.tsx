import React from 'react';

// --- ICONS ---
const ContactIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v16.5a2.25 2.25 0 002.25 2.25h12a2.25 2.25 0 002.25-2.25V3.75M3.75 3.75h16.5" />
    </svg>
);

const OpportunityIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.075c0 1.313-.964 2.494-2.25 2.766-1.285.272-2.694.02-3.75-.722m0 0l3.75 3.75 3.75-3.75M12 21V3M3.75 6.75h16.5M3.75 3h16.5" />
    </svg>
);

const ExchangeRdvIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75A2.25 2.25 0 0015.75 1.5h-2.25m-3 0V3m3 0V3m-3 0h3M3.75 5.25h16.5" />
    </svg>
);

const DevisIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
    </svg>
);

const FactureVenteIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
);

const DepenseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.64.784-4.95 2.05a7.5 7.5 0 00-2.05 4.95c0 1.892.784 3.64 2.05 4.95a7.5 7.5 0 004.95 2.05c1.892 0 3.64-.784 4.95-2.05a7.5 7.5 0 002.05-4.95c0-1.892-.784-3.64-2.05-4.95A7.5 7.5 0 0012 2.25z" />
    </svg>
);

const NoteDeFraisIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.5 3.75h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
    </svg>
);

const IndemKilIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
);

const AbsenceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
    </svg>
);

const ProjetIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
    </svg>
);

const TacheIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ProduitIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
);


// --- COMPONENT ---

interface AddMenuItemProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}

const AddMenuItem: React.FC<AddMenuItemProps> = ({ icon: Icon, label, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-start p-2 rounded-lg hover:bg-slate-100 transition-colors h-24">
        <div className="w-10 h-10 flex items-center justify-center">
            <Icon className="w-7 h-7 text-slate-600" />
        </div>
        <span className="text-xs text-slate-700 text-center mt-1">{label}</span>
    </button>
);

interface AddMenuProps {
    onAddContact: () => void;
    onAddOpportunity: () => void;
    onAddQuote: () => void;
    onAddInvoice: () => void;
    onAddExpense: () => void;
    onAddExpenseReport: () => void;
    onAddAbsence: () => void;
    onAddProject: () => void;
    onAddTask: () => void;
    onAddProduct: () => void;
}

const AddMenu: React.FC<AddMenuProps> = (props) => {
    const { onAddContact, onAddOpportunity, onAddQuote, onAddInvoice, onAddExpense, onAddExpenseReport, onAddAbsence, onAddProject, onAddTask, onAddProduct } = props;
    
    const menuItems = [
        { icon: ContactIcon, label: 'Contact', onClick: onAddContact },
        { icon: OpportunityIcon, label: 'Opportunité', onClick: onAddOpportunity },
        { icon: ExchangeRdvIcon, label: 'Echange/Rdv', onClick: () => console.log('Add Echange/Rdv') },
        { icon: DevisIcon, label: 'Devis', onClick: onAddQuote },
        { icon: FactureVenteIcon, label: 'Facture/Vente', onClick: onAddInvoice },
        { icon: DepenseIcon, label: 'Dépense', onClick: onAddExpense },
        { icon: NoteDeFraisIcon, label: 'Note de frais', onClick: onAddExpenseReport },
        { icon: IndemKilIcon, label: 'Indemn. kil.', onClick: () => console.log('Add Indem. kil.') },
        { icon: AbsenceIcon, label: 'Absence', onClick: onAddAbsence },
        { icon: ProjetIcon, label: 'Projet', onClick: onAddProject },
        { icon: TacheIcon, label: 'Tâche', onClick: onAddTask },
        { icon: ProduitIcon, label: 'Produit', onClick: onAddProduct },
    ];

    return (
        <div className="absolute top-full right-0 mt-3 w-96 bg-white rounded-lg shadow-2xl border border-slate-200 z-50">
            {/* Pointer */}
            <div className="absolute -top-2 right-6 w-4 h-4 bg-white transform rotate-45 border-t border-l border-slate-200"></div>

            <div className="p-4">
                <h3 className="font-semibold text-slate-800 text-center mb-2 border-b pb-2">Ajouter</h3>
                <div className="grid grid-cols-3 gap-2 pt-2">
                    {menuItems.map(item => (
                        <AddMenuItem key={item.label} {...item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AddMenu;