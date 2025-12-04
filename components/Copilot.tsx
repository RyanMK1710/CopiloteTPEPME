import React, { useState, useRef, useEffect } from 'react';
import { GenerateContentResponse } from '@google/genai';
import { getChatResponse, generateLineItemsFromPrompt } from '../services/geminiService';
import { useData } from '../context/DataContext';
import { Quote, Invoice, QuoteStatus, InvoiceStatus, LineItem, Client, Product, ClientStage } from '../types';
import { generateQuoteEmailContent, generateInvoiceEmailContent, sendEmail } from '../services/emailService';
import { useCompanyInfo } from '../context/CompanyInfoContext';

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.5 21.75l-.398-1.188a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.188-.398a2.25 2.25 0 001.423-1.423L16.5 15.75l.398 1.188a2.25 2.25 0 001.423 1.423l1.188.398-1.188.398a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
);

const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
);

interface Message {
    sender: 'user' | 'bot';
    text: string;
}

const Copilot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'bot', text: "Bonjour ! Je peux créer des clients, des devis, des factures, et les envoyer. Que puis-je faire pour vous ? Par exemple : 'Crée un client La Boulangerie Martin avec l'email contact@boulangerie-martin.fr'." }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const chatWindowRef = useRef<HTMLDivElement>(null);
    
    const { 
        clients, addClient, 
        quotes, addQuote, updateQuote, 
        invoices, addInvoice, updateInvoice,
        products, addProduct 
    } = useData();
    const { companyInfo } = useCompanyInfo();


    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isLoading]);
    
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height
            const scrollHeight = textarea.scrollHeight;
            textarea.style.height = `${scrollHeight}px`; // Set to scroll height
        }
    }, [inputValue]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (chatWindowRef.current && !chatWindowRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const toggleChat = () => setIsOpen(!isOpen);
    
    const handleFunctionCalls = async (calls: {name: string, args: any}[]): Promise<string[]> => {
        const responses: string[] = [];
        const localClients = [...clients];

        calls.sort((a, b) => {
            if (a.name === 'createClient' && b.name !== 'createClient') return -1;
            if (a.name !== 'createClient' && b.name === 'createClient') return 1;
            return 0;
        });

        for (const call of calls) {
            switch (call.name) {
                case 'createClient': {
                    const { name, email, phone, address } = call.args;
                    if (!name || !email) {
                        responses.push("Pour créer un client, j'ai au moins besoin d'un nom et d'un email.");
                        break;
                    }
                    if (localClients.some(c => c.name.toLowerCase() === name.toLowerCase() || c.email.toLowerCase() === email.toLowerCase())) {
                        responses.push(`Un client nommé ${name} ou avec l'email ${email} existe déjà.`);
                        break;
                    }
                    const newClient: Client = {
                        id: `cli-${Date.now()}`, name, email, phone: phone || '', address: address || '',
                        notes: 'Créé par Copilote IA.', createdAt: new Date().toISOString().split('T')[0],
                        lastInteraction: new Date().toISOString().split('T')[0], stage: ClientStage.NEW, potentialValue: 0
                    };
                    addClient(newClient);
                    localClients.push(newClient);

                    let responseText = `Le client ${name} a été créé avec succès.`;
                    
                    const willChainAction = calls.some(c => (c.name === 'createQuote' || c.name === 'createInvoice') && c.args.clientName.toLowerCase() === name.toLowerCase());

                    if (!willChainAction) {
                         const missingInfo = [];
                        if (!phone) missingInfo.push("son numéro de téléphone");
                        if (!address) missingInfo.push("son adresse");
                        if (missingInfo.length > 0) {
                            responseText += ` Souhaitez-vous ajouter ${missingInfo.join(' ou ')} ?`;
                        }
                    }
                    responses.push(responseText);
                    break;
                }
                case 'createQuote': {
                    const { clientName, lineItemsPrompt } = call.args;
                    const client = localClients.find(c => c.name.toLowerCase() === clientName.toLowerCase());
                    if (!client) {
                        responses.push(`Client "${clientName}" non trouvé. Veuillez créer le client d'abord, ou vérifiez que le nom est correct.`);
                        break;
                    }
                    
                    setMessages(prev => [...prev, { sender: 'bot', text: `Parfait. Je prépare le devis pour ${clientName} concernant "${lineItemsPrompt}"...` }]);

                    try {
                        const generatedItems = await generateLineItemsFromPrompt(lineItemsPrompt);
                        if (generatedItems.length === 0) {
                            responses.push("Je n'ai pas pu générer les lignes pour le devis. Pouvez-vous être plus précis ?");
                            break;
                        }
                        const nextQuoteNumber = `DEV${new Date().getFullYear()}-${String(quotes.length + 1).padStart(3, '0')}`;
                        const newQuote: Quote = {
                            id: `dev-${Date.now()}`, quoteNumber: nextQuoteNumber, client,
                            date: new Date().toISOString().split('T')[0],
                            expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                            lineItems: generatedItems.map(item => ({ ...item, id: `li-${Date.now()}-${Math.random()}` })),
                            status: QuoteStatus.DRAFT, tva: 20,
                        };
                        addQuote(newQuote);
                        responses.push(`Le devis ${newQuote.quoteNumber} pour ${client.name} a été créé en tant que brouillon. Vous pouvez le retrouver dans la liste des devis.`);
                    } catch (error) {
                        responses.push("Une erreur est survenue lors de la création des lignes du devis.");
                    }
                    break;
                }
                case 'createInvoice': {
                    const { clientName, lineItemsPrompt } = call.args;
                    const client = localClients.find(c => c.name.toLowerCase() === clientName.toLowerCase());
                    if (!client) {
                        responses.push(`Client "${clientName}" non trouvé.`);
                        break;
                    }
                    setMessages(prev => [...prev, { sender: 'bot', text: `Génération des lignes de la facture pour "${lineItemsPrompt}"...` }]);
                    try {
                        const generatedItems = await generateLineItemsFromPrompt(lineItemsPrompt);
                        if (generatedItems.length === 0) {
                            responses.push("Je n'ai pas pu générer les lignes pour la facture.");
                            break;
                        }
                        const nextInvoiceNumber = `FAC${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
                        const newInvoice: Invoice = {
                            id: `fac-${Date.now()}`, invoiceNumber: nextInvoiceNumber, client,
                            date: new Date().toISOString().split('T')[0],
                            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                            lineItems: generatedItems.map(item => ({ ...item, id: `li-${Date.now()}-${Math.random()}` })),
                            status: InvoiceStatus.DRAFT, tva: 20,
                        };
                        addInvoice(newInvoice);
                        responses.push(`La facture ${newInvoice.invoiceNumber} pour ${client.name} a été créée en tant que brouillon.`);
                    } catch (error) {
                        responses.push("Une erreur est survenue lors de la création des lignes de la facture.");
                    }
                    break;
                }
                case 'validateAndSendQuote': {
                    const { quoteNumber } = call.args;
                    const quote = quotes.find(q => q.quoteNumber === quoteNumber);
                    if (!quote) {
                        responses.push(`Le devis n°${quoteNumber} n'a pas été trouvé.`);
                        break;
                    }
                    updateQuote({ ...quote, status: QuoteStatus.SENT });
                    const { subject, body } = generateQuoteEmailContent(quote, companyInfo);
                    sendEmail(quote.client.email, subject, body);
                    responses.push(`Le devis n°${quoteNumber} a été marqué comme "Envoyé" et un email a été préparé.`);
                    break;
                }
                case 'validateAndSendInvoice': {
                    const { invoiceNumber } = call.args;
                    const invoice = invoices.find(i => i.invoiceNumber === invoiceNumber);
                    if (!invoice) {
                        responses.push(`La facture n°${invoiceNumber} n'a pas été trouvée.`);
                        break;
                    }
                    updateInvoice({ ...invoice, status: InvoiceStatus.SENT });
                    const { subject, body } = generateInvoiceEmailContent(invoice, companyInfo);
                    sendEmail(invoice.client.email, subject, body);
                    responses.push(`La facture n°${invoiceNumber} a été marquée comme "Envoyée" et un email a été préparé.`);
                    break;
                }
                case 'convertQuoteToInvoice': {
                    const { quoteNumber } = call.args;
                    const quote = quotes.find(q => q.quoteNumber === quoteNumber);
                    if (!quote) {
                        responses.push(`Le devis n°${quoteNumber} n'a pas été trouvé.`);
                        break;
                    }
                    const nextInvoiceNumber = `FAC${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
                    const newInvoice: Invoice = {
                        id: `fac-${Date.now()}`,
                        invoiceNumber: nextInvoiceNumber,
                        client: quote.client,
                        date: new Date().toISOString().split('T')[0],
                        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                        lineItems: quote.lineItems,
                        status: InvoiceStatus.DRAFT,
                        tva: quote.tva,
                        quoteId: quote.id
                    };
                    addInvoice(newInvoice);
                    responses.push(`Le devis n°${quoteNumber} a été converti en facture n°${newInvoice.invoiceNumber}.`);
                    break;
                }
                case 'sendEmailToClient': {
                    const { clientName, subject, body } = call.args;
                    const client = localClients.find(c => c.name.toLowerCase() === clientName.toLowerCase());
                    if (!client) {
                        responses.push(`Client "${clientName}" non trouvé.`);
                        break;
                    }
                    sendEmail(client.email, subject, body);
                    responses.push(`Un email a été préparé pour ${clientName}.`);
                    break;
                }
                case 'createProduct': {
                    const { name, unitPriceHT, productType, description } = call.args;
                    const newProduct: Product = {
                        id: `prod-${Date.now()}`,
                        name,
                        unitPriceHT,
                        productType: productType || 'Produit (Vente)',
                        description: description || ''
                    };
                    addProduct(newProduct);
                    responses.push(`Le produit "${name}" a été ajouté au catalogue.`);
                    break;
                }
                default:
                    responses.push(`Fonction "${call.name}" non reconnue.`);
            }
        }
        return responses;
    };
    
    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = inputValue.trim();
        const newMessages: Message[] = [...messages, { sender: 'user', text: userMessage }];
        setMessages(newMessages);
        setInputValue('');
        setIsLoading(true);

        try {
            const history = newMessages
                .slice(1) // Exclude initial bot message from history
                .map(m => ({
                    role: m.sender === 'user' ? "user" as const : "model" as const,
                    parts: [{ text: m.text }]
                }));
            
            const context = {
                clientNames: clients.map(c => c.name),
                quoteNumbers: quotes.map(q => q.quoteNumber),
                invoiceNumbers: invoices.map(i => i.invoiceNumber),
                productNames: products.map(p => p.name),
            };

            const response = await getChatResponse(userMessage, history, context);
            
            if (response.functionCalls && response.functionCalls.length > 0) {
                 const functionResponses = await handleFunctionCalls(response.functionCalls);
                 setMessages(prev => [...prev, ...functionResponses.map(res => ({ sender: 'bot' as const, text: res }))]);
            } else {
                 setMessages(prev => [...prev, { sender: 'bot' as const, text: response.text }]);
            }
        } catch (error) {
            console.error("Error with Copilot:", error);
            setMessages(prev => [...prev, { sender: 'bot' as const, text: "Désolé, une erreur est survenue. Veuillez réessayer." }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <>
            {!isOpen && (
                <button
                    onClick={toggleChat}
                    className="fixed bottom-8 right-8 bg-primary-600 text-white rounded-full p-4 shadow-lg hover:bg-primary-700 transition-transform transform hover:scale-110 z-50"
                    aria-label="Open Copilot"
                >
                    <SparklesIcon className="w-8 h-8" />
                </button>
            )}
            {isOpen && (
                <div ref={chatWindowRef} className="fixed bottom-8 right-8 w-96 h-[600px] bg-white rounded-xl shadow-2xl flex flex-col z-50 border border-slate-200">
                    {/* Header */}
                    <div className="flex justify-between items-center p-4 bg-slate-100 rounded-t-xl border-b">
                        <h3 className="font-bold text-slate-800 flex items-center">
                            <SparklesIcon className="w-5 h-5 mr-2 text-primary-600"/>
                            Copilote
                        </h3>
                        <button onClick={toggleChat} className="text-slate-500 hover:text-slate-800">
                            <CloseIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs px-4 py-2 rounded-lg shadow-sm ${msg.sender === 'user' ? 'bg-primary-600 text-white' : 'bg-white text-slate-800'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="max-w-xs px-4 py-2 rounded-lg bg-white text-slate-800 shadow-sm">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t bg-white rounded-b-xl">
                        <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                            <textarea
                                ref={textareaRef}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage(e);
                                    }
                                }}
                                placeholder="Posez votre question..."
                                className="flex-1 p-2 border border-slate-300 rounded-md resize-none max-h-32 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                rows={1}
                                disabled={isLoading}
                            />
                            <button type="submit" disabled={isLoading || !inputValue.trim()} className="bg-primary-600 text-white p-2.5 rounded-md hover:bg-primary-700 disabled:bg-primary-300 disabled:cursor-not-allowed">
                                <PaperAirplaneIcon className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Copilot;