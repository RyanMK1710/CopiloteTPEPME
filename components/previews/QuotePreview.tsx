import React from 'react';
import { Quote, QuoteStatus } from '../../types';
import { useCompanyInfo } from '../../context/CompanyInfoContext';
import SignaturePad from '../ui/SignaturePad';

interface QuotePreviewProps {
  quote: Quote;
  onValidate: (quote: Quote) => void;
}

const PrintIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z" />
    </svg>
);

const PhotoIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>);
const LockClosedIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>);


const QuotePreview: React.FC<QuotePreviewProps> = ({ quote, onValidate }) => {
    const { companyInfo } = useCompanyInfo();
    const { theme } = companyInfo;
    const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

    const subtotal = quote.lineItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
    const tvaAmount = subtotal * (quote.tva / 100);
    const total = subtotal + tvaAmount;

    const handleSign = (signatureDataUrl: string) => {
        const updatedQuote: Quote = {
            ...quote,
            status: QuoteStatus.APPROVED,
            signature: signatureDataUrl,
            validationDate: new Date().toISOString().split('T')[0],
        };
        onValidate(updatedQuote);
    };

    const handlePrint = () => {
        window.print();
    };
    
    const printStyles = `
      @media print {
        body * {
          visibility: hidden;
        }
        #quote-preview-container, #quote-preview-container * {
          visibility: visible;
        }
        #quote-preview-container {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: auto;
          padding: 20px;
          margin: 0;
        }
        .no-print {
          display: none;
        }
      }
    `;

    // Dynamic classes from theme
    const cornerClass = theme.cornerRadius === 'rounded' ? 'rounded-lg' : '';
    const tableContainerClass = theme.tableStyle === 'full' ? `border border-gray-200 ${theme.cornerRadius === 'rounded' ? 'rounded-md' : ''} overflow-hidden` : '';
    const isHeaderStyled = theme.tableStyle !== 'minimal';
    const thClass = theme.tableStyle === 'minimal' ? 'border-b-2 border-gray-700' : '';
    const tbodyClass = theme.tableStyle !== 'minimal' ? 'divide-y' : '';
    const tbodyDivideClass = {
        solid: 'divide-gray-100 divide-solid',
        dotted: 'divide-gray-200 divide-dotted',
        dashed: 'divide-gray-200 divide-dashed',
    }[theme.lineStyle];
    const trMinimalClass = theme.tableStyle === 'minimal' ? 'border-b ' + {
        solid: 'border-gray-100 border-solid',
        dotted: 'border-gray-200 border-dotted',
        dashed: 'border-gray-200 border-dashed',
    }[theme.lineStyle] : '';

    return (
        <div>
            <style>{printStyles}</style>
            <div className="flex justify-end mb-4 no-print">
                <button
                    onClick={handlePrint}
                    className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center"
                >
                    <PrintIcon className="w-5 h-5 mr-2" />
                    Imprimer / Enregistrer en PDF
                </button>
            </div>

            <div id="quote-preview-container" className={`bg-white p-8 shadow-lg border border-gray-200 ${cornerClass}`} style={{ fontFamily: theme.fontFamily }}>
                {/* Header */}
                <header className="flex justify-between items-start pb-6 border-b-2 border-gray-100">
                    <div>
                        {companyInfo.logoUrl ? (
                            <img src={companyInfo.logoUrl} alt="Logo" className="h-20 max-w-xs mb-4" />
                        ) : (
                             <div className={`w-32 h-20 bg-slate-100 flex items-center justify-center mb-4 ${theme.cornerRadius === 'rounded' ? 'rounded' : ''}`}>
                                <span className="text-slate-400 text-sm">Votre Logo</span>
                            </div>
                        )}
                        <h1 className="text-3xl font-bold text-gray-800">{companyInfo.name}</h1>
                        <p className="text-gray-500 whitespace-pre-wrap">{companyInfo.address}</p>
                        <p className="text-gray-500">SIRET: {companyInfo.siret}</p>
                        <p className="text-gray-500">{companyInfo.email} - {companyInfo.phone}</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-2xl font-semibold uppercase" style={{ color: theme.accentColor }}>Devis</h2>
                        <p className="text-gray-500">
                            <span className="font-semibold">N°:</span> {quote.quoteNumber}
                        </p>
                        <p className="text-gray-500">
                            <span className="font-semibold">Date:</span> {new Date(quote.date).toLocaleDateString('fr-FR')}
                        </p>
                    </div>
                </header>

                {/* Client Info */}
                <section className="grid grid-cols-2 gap-4 mt-6">
                    <div>
                        <h3 className="text-sm font-semibold uppercase text-gray-500">Destinataire :</h3>
                        <p className="font-bold text-gray-800">{quote.client.name}</p>
                        <p className="text-gray-600 whitespace-pre-wrap">{quote.client.address}</p>
                        <p className="text-gray-600">{quote.client.email}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500">
                            <span className="font-semibold">Valable jusqu'au:</span> {new Date(quote.expiryDate).toLocaleDateString('fr-FR')}
                        </p>
                        {quote.status === QuoteStatus.APPROVED && quote.validationDate && !quote.signature && (
                            <p className="text-green-600 font-semibold mt-2">
                                Approuvé le: {new Date(quote.validationDate).toLocaleDateString('fr-FR')}
                            </p>
                        )}
                    </div>
                </section>

                {/* Line Items Table */}
                <section className="mt-8">
                    <div className={tableContainerClass}>
                        <table className="min-w-full text-left">
                            <thead style={{ backgroundColor: isHeaderStyled ? theme.accentColor : 'transparent' }} className={`${isHeaderStyled ? 'text-white' : ''} ${theme.tableStyle === 'modern' && theme.cornerRadius === 'rounded' ? 'rounded-t-md' : ''}`}>
                                <tr>
                                    {theme.showProductImages && <th className={`px-4 py-2 font-semibold ${isHeaderStyled ? 'text-white' : 'text-gray-600'} ${thClass}`}>Image</th>}
                                    <th className={`px-4 py-2 font-semibold ${isHeaderStyled ? 'text-white' : 'text-gray-600'} ${thClass}`}>Description</th>
                                    <th className={`px-4 py-2 font-semibold ${isHeaderStyled ? 'text-white' : 'text-gray-600'} text-center ${thClass}`}>Quantité</th>
                                    <th className={`px-4 py-2 font-semibold ${isHeaderStyled ? 'text-white' : 'text-gray-600'} text-right ${thClass}`}>Prix Unitaire HT</th>
                                    <th className={`px-4 py-2 font-semibold ${isHeaderStyled ? 'text-white' : 'text-gray-600'} text-right ${thClass}`}>Total HT</th>
                                </tr>
                            </thead>
                            <tbody className={`${tbodyClass} ${tbodyDivideClass}`}>
                                {quote.lineItems.map(item => (
                                    <tr key={item.id} className={trMinimalClass}>
                                        {theme.showProductImages && (
                                            <td className="px-4 py-3 w-16">
                                                <div className={`w-12 h-12 bg-slate-100 flex items-center justify-center ${theme.cornerRadius === 'rounded' ? 'rounded' : ''}`}>
                                                    <PhotoIcon className="w-6 h-6 text-slate-400" />
                                                </div>
                                            </td>
                                        )}
                                        <td className="px-4 py-3 text-gray-700">{item.description}</td>
                                        <td className="px-4 py-3 text-gray-700 text-center">{item.quantity}</td>
                                        <td className="px-4 py-3 text-gray-700 text-right">{formatCurrency(item.unitPrice)}</td>
                                        <td className="px-4 py-3 text-gray-700 text-right">{formatCurrency(item.unitPrice * item.quantity)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Totals */}
                <section className="flex justify-end mt-6">
                    <div className="w-full max-w-xs space-y-2">
                        <div className="flex justify-between text-gray-600">
                            <span>Sous-total HT</span>
                            <span>{formatCurrency(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>TVA ({quote.tva}%)</span>
                            <span>{formatCurrency(tvaAmount)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg text-gray-800 border-t-2 border-gray-200 pt-2 mt-2">
                            <span>Total TTC</span>
                            <span>{formatCurrency(total)}</span>
                        </div>
                    </div>
                </section>

                {/* Signature Section */}
                <section className="mt-12 pt-8 border-t-2 border-gray-200">
                    {quote.status === QuoteStatus.APPROVED && quote.signature ? (
                        <div>
                            <h3 className="text-sm font-semibold uppercase text-gray-500 mb-2">Signé et approuvé par :</h3>
                            <div className="flex items-end space-x-4 p-4 border border-green-200 bg-green-50 rounded-md">
                                <img src={quote.signature} alt="Signature du client" className="h-16 w-auto border-b-2 border-gray-400 pb-1" />
                                <div className="text-sm">
                                    <p className="font-bold text-gray-800">{quote.client.name}</p>
                                    <p className="text-gray-600">
                                        Signé le: {new Date(quote.validationDate!).toLocaleDateString('fr-FR')}
                                    </p>
                                    <p className="flex items-center text-green-700 font-medium mt-1">
                                        <LockClosedIcon className="w-4 h-4 mr-1" />
                                        <span>Signature électronique valide</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : quote.status !== QuoteStatus.APPROVED ? (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">Signature Électronique</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                En signant ci-dessous, j'accepte les termes et conditions de ce devis au nom de {quote.client.name}. 
                                Je confirme que j'ai l'autorité pour engager cette entité. Cette signature électronique est juridiquement contraignante.
                            </p>
                            <SignaturePad onSave={handleSign} />
                        </div>
                    ) : null}
                </section>


                {/* Footer */}
                <footer className="mt-12 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
                    <p>Ce devis est valable 30 jours à compter de sa date d'émission.</p>
                    <p>Pour acceptation, veuillez retourner ce document daté et signé avec la mention "Bon pour accord".</p>
                </footer>
            </div>
        </div>
    );
};

export default QuotePreview;