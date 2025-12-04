import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const CopiloteLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg height="32" viewBox="0 0 200 32" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g fill="#1d4ed8">
            <path d="M10.6667 3.33301L0 19.333L10.6667 3.33301z M21.3333 19.333L10.6667 3.33301L21.3333 19.333z" />
            <path d="M32 19.333L21.3333 3.33301L32 19.333z M10.6667 19.333L21.3333 3.33301L10.6667 19.333z" opacity="0.7" />
        </g>
        <text x="40" y="24" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'" fontSize="24" fontWeight="bold" fill="currentColor">COPILOTE</text>
    </svg>
);


const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


const LandingPage: React.FC = () => {
    const { user } = useAuth();

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href')?.substring(1);
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="bg-white text-slate-800 font-sans">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="text-slate-800">
                        <CopiloteLogo className="h-8 w-auto"/>
                    </Link>
                    <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
                        <a href="#features" onClick={handleNavClick} className="text-slate-600 hover:text-brand-600">Fonctionnalités</a>
                        <a href="#tarifs" onClick={handleNavClick} className="text-slate-600 hover:text-brand-600">Tarifs</a>
                        <a href="#" className="text-slate-600 hover:text-brand-600">Avis clients</a>
                        {user ? (
                             <Link to="/dashboard" className="text-slate-600 hover:text-brand-600">Tableau de bord</Link>
                        ) : (
                             <Link to="/connexion" className="text-slate-600 hover:text-brand-600">Connexion</Link>
                        )}
                    </div>
                    <Link to="/register" className="bg-amber-400 text-slate-900 font-bold py-2 px-4 rounded-full text-sm hover:bg-amber-500 transition-colors">
                        Essai gratuit 14 jours
                    </Link>
                </nav>
            </header>

            <main>
                {/* Hero Section */}
                <section className="relative bg-brand-700 text-white overflow-hidden">
                    <div className="container mx-auto px-6 py-16">
                        <div className="grid md:grid-cols-2 items-center gap-12">
                            <div className="space-y-6 z-10">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                                    Essayez le logiciel de gestion préféré des TPE
                                </h1>
                                <p className="text-lg text-brand-200">
                                    À partir de 29€ par mois, pilotez toute votre entreprise dans <strong className="text-white">un seul outil</strong> toujours accessible sur ordinateur et smartphone.
                                </p>
                                <p className="text-brand-200">
                                    Toutes vos données sont centralisées : devis, factures, comptabilité, CRM, gestion commerciale, stocks, paiements avec rapprochement bancaire, etc.
                                </p>
                                <p className="text-lg font-semibold text-white">
                                    Libérez-vous de votre charge administrative pour vous consacrer au métier que vous aimez !
                                </p>
                            </div>
                            <div className="relative h-96 md:h-full min-h-[300px]">
                                <div className="absolute inset-0 bg-brand-600 -right-1/2 rounded-l-full transform skew-x-[-15deg]"></div>
                                <div className="absolute inset-0 p-4">
                                     <div className="w-full h-full bg-cover bg-center rounded-2xl shadow-2xl" style={{backgroundImage: "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop')"}}></div>
                                </div>
                                 <div className="absolute top-1/2 -translate-y-1/2 -right-4 bg-amber-400 w-36 h-36 rounded-full flex items-center justify-center text-slate-900 font-bold text-2xl -rotate-12 shadow-xl text-center leading-tight">
                                    -50% <br/>de réduction
                                 </div>
                             </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-16 md:py-24 bg-slate-50">
                    <div className="container mx-auto px-6">
                         <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Une plateforme tout-en-un</h2>
                            <p className="text-slate-600 text-lg">Centralisez et automatisez la facturation, la comptabilité, le CRM, la gestion de stock et le pilotage de votre activité.</p>
                        </div>
                    </div>
                </section>
                
                {/* Pricing Section */}
                <section id="tarifs" className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Des tarifs simples et transparents</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto mb-12">Choisissez la formule qui correspond à vos besoins. Pas de frais cachés, pas de surprises.</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="border-2 border-slate-200 bg-white rounded-xl p-8 text-center flex flex-col">
                                <h3 className="text-2xl font-bold text-brand-700">Essentiel</h3>
                                <p className="text-4xl font-extrabold my-4">29€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                                <p className="text-slate-500 mb-6">Idéal pour les freelances et les petites entreprises.</p>
                                <ul className="text-left space-y-3 mb-8">
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Devis & Facturation</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Suivi des dépenses</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion clients (CRM)</li>
                                </ul>
                                <Link to="/register" className="mt-auto w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-900 transition-colors">Démarrer l'essai</Link>
                            </div>
                            <div className="border-2 border-amber-400 bg-white rounded-xl p-8 text-center flex flex-col relative ring-4 ring-amber-200">
                                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 font-bold text-sm px-4 py-1 rounded-full">LE PLUS POPULAIRE</div>
                                <h3 className="text-2xl font-bold text-brand-700">Pro</h3>
                                <p className="text-4xl font-extrabold my-4">49€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                                <p className="text-slate-500 mb-6">Pour les entreprises en croissance qui ont besoin de plus.</p>
                                <ul className="text-left space-y-3 mb-8">
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> **Tout le plan Essentiel**</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Pilotage & Statistiques avancées</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion de projets & tâches</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Gestion de stock</li>
                                </ul>
                                <Link to="/register" className="mt-auto w-full bg-amber-400 text-slate-900 font-bold py-3 rounded-lg hover:bg-amber-500 transition-colors">Démarrer l'essai</Link>
                            </div>
                            <div className="border-2 border-slate-200 bg-white rounded-xl p-8 text-center flex flex-col">
                                <h3 className="text-2xl font-bold text-brand-700">Entreprise</h3>
                                <p className="text-4xl font-extrabold my-4">99€ <span className="text-base font-medium text-slate-500">/ mois</span></p>
                                <p className="text-slate-500 mb-6">La solution complète pour une gestion sans limites.</p>
                                <ul className="text-left space-y-3 mb-8">
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> **Tout le plan Pro**</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Ressources humaines</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Marketing & Campagnes</li>
                                    <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2"/> Accès API</li>
                                </ul>
                                <Link to="/register" className="mt-auto w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-900 transition-colors">Démarrer l'essai</Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-slate-100 py-8">
                 <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Copilote. Tous droits réservés.
                 </div>
            </footer>
        </div>
    );
};

export default LandingPage;
