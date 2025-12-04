
import { GoogleGenAI, Type, FunctionDeclaration, GenerateContentResponse } from "@google/genai";
import { LineItem, Invoice, Quote, Expense } from '../types';

// Lazy initialization to prevent crash on load if API key is missing
let aiClient: GoogleGenAI | null = null;

const getAi = (): GoogleGenAI => {
    if (aiClient) return aiClient;

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API_KEY environment variable not set.");
        throw new Error("La clé API Gemini n'est pas configurée. Veuillez l'ajouter dans les variables d'environnement.");
    }
    
    aiClient = new GoogleGenAI({ apiKey });
    return aiClient;
};

const lineItemsSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      description: {
        type: Type.STRING,
        description: "Description claire et concise de la prestation.",
      },
      quantity: {
        type: Type.NUMBER,
        description: "Quantité pour la ligne (par ex: m², heures, unité).",
      },
      unitPrice: {
        type: Type.NUMBER,
        description: "Prix unitaire hors taxe en Euros pour la prestation.",
      },
    },
    required: ["description", "quantity", "unitPrice"],
  },
};

const forecastSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "Un bref résumé de 2-3 phrases de l'analyse prévisionnelle en français."
    },
    forecastData: {
      type: Type.ARRAY,
      description: "Un tableau de points de données prévisionnelles pour les 3 prochains mois.",
      items: {
        type: Type.OBJECT,
        properties: {
          month: { type: Type.STRING, description: "Le mois de la prévision (par ex: 'Août 2024')." },
          amount: { type: Type.NUMBER, description: "Le montant prévisionnel en Euros." }
        },
        required: ["month", "amount"]
      }
    }
  },
  required: ["summary", "forecastData"]
};


const createQuoteFunctionDeclaration: FunctionDeclaration = {
  name: 'createQuote',
  description: "Crée un nouveau devis pour un client existant avec les prestations décrites.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: "Le nom exact du client existant pour qui le devis doit être créé.",
      },
      lineItemsPrompt: {
        type: Type.STRING,
        description: "Une description complète en langage naturel des prestations à chiffrer. Par exemple: 'repeindre un salon de 30m2 avec deux couches et poser du parquet flottant'.",
      },
    },
    required: ['clientName', 'lineItemsPrompt'],
  },
};

const createInvoiceFunctionDeclaration: FunctionDeclaration = {
  name: 'createInvoice',
  description: "Crée une nouvelle facture pour un client existant avec les prestations décrites.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: "Le nom exact du client existant pour qui la facture doit être créée.",
      },
      lineItemsPrompt: {
        type: Type.STRING,
        description: "Une description complète en langage naturel des prestations à facturer. Par exemple: 'réparation de la fuite de la salle de bain'.",
      },
    },
    required: ['clientName', 'lineItemsPrompt'],
  },
};

const validateAndSendQuoteDeclaration: FunctionDeclaration = {
  name: 'validateAndSendQuote',
  description: "Valide un devis existant, change son statut à 'Envoyé', et le prépare pour l'envoi au client.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      quoteNumber: {
        type: Type.STRING,
        description: "Le numéro exact du devis à valider et envoyer. Par exemple: 'DEV2024-001'.",
      },
    },
    required: ['quoteNumber'],
  },
};

const validateAndSendInvoiceDeclaration: FunctionDeclaration = {
  name: 'validateAndSendInvoice',
  description: "Valide une facture existante, change son statut à 'Envoyée', et la prépare pour l'envoi au client.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      invoiceNumber: {
        type: Type.STRING,
        description: "Le numéro exact de la facture à valider et envoyer. Par exemple: 'FAC2024-001'.",
      },
    },
    required: ['invoiceNumber'],
  },
};

const createClientFunctionDeclaration: FunctionDeclaration = {
  name: 'createClient',
  description: "Crée un nouveau client dans la base de données de l'application.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "Le nom complet du nouveau client.",
      },
      email: {
        type: Type.STRING,
        description: "L'adresse email du nouveau client.",
      },
      phone: {
        type: Type.STRING,
        description: "Le numéro de téléphone du nouveau client (optionnel).",
      },
      address: {
        type: Type.STRING,
        description: "L'adresse postale du nouveau client (optionnel).",
      },
    },
    required: ['name', 'email'],
  },
};

const convertQuoteToInvoiceDeclaration: FunctionDeclaration = {
  name: 'convertQuoteToInvoice',
  description: "Transforme un devis existant en une nouvelle facture. Le devis doit de préférence être au statut 'Approuvé'.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      quoteNumber: {
        type: Type.STRING,
        description: "Le numéro exact du devis à transformer en facture. Par exemple: 'DEV2024-001'.",
      },
    },
    required: ['quoteNumber'],
  },
};

const sendEmailToClientDeclaration: FunctionDeclaration = {
  name: 'sendEmailToClient',
  description: "Envoie un email personnalisé à un client existant. Utile pour des communications qui ne sont pas des devis ou des factures, comme des relances, des promotions, ou des messages personnalisés.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: "Le nom exact du client existant à qui envoyer l'email.",
      },
      subject: {
        type: Type.STRING,
        description: "L'objet de l'email.",
      },
      body: {
        type: Type.STRING,
        description: "Le contenu complet du corps de l'email.",
      },
    },
    required: ['clientName', 'subject', 'body'],
  },
};

const createProductFunctionDeclaration: FunctionDeclaration = {
  name: 'createProduct',
  description: "Crée un nouveau produit ou service dans le catalogue.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "Le nom du produit ou service à créer.",
      },
      unitPriceHT: {
        type: Type.NUMBER,
        description: "Le prix de vente unitaire hors taxes en euros.",
      },
      productType: {
        type: Type.STRING,
        description: "Le type, soit 'Produit (Vente)' ou 'Service (Vente)'. Par défaut 'Produit (Vente)'.",
      },
      description: {
          type: Type.STRING,
          description: "Une courte description du produit ou service (optionnel)."
      }
    },
    required: ['name', 'unitPriceHT'],
  },
};


export const generateLineItemsFromPrompt = async (prompt: string): Promise<Omit<LineItem, 'id'>[]> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `Tu es un assistant expert pour les artisans du bâtiment en France. Analyse la description de l'utilisateur et décompose-la en lignes de devis structurées. Chaque ligne doit avoir une description, une quantité, et un prix unitaire. Déduis des quantités et des prix unitaires réalistes en euros basés sur le marché français. Réponds UNIQUEMENT avec un tableau JSON valide correspondant au schéma fourni.`,
        responseMimeType: "application/json",
        responseSchema: lineItemsSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    if (Array.isArray(parsedJson)) {
        return parsedJson as Omit<LineItem, 'id'>[];
    }
    return [];
    
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate line items from prompt.");
  }
};

export const getChatResponse = async (
    currentPrompt: string, 
    history: { role: "user" | "model"; parts: { text: string }[] }[],
    context: {
        clientNames: string[];
        quoteNumbers: string[];
        invoiceNumbers: string[];
        productNames: string[];
    }
): Promise<GenerateContentResponse> => {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `Tu es un assistant IA nommé 'Copilote' intégré dans une application de gestion pour TPE/PME. Ton rôle est d'aider l'utilisateur à gérer son entreprise.
- Tu peux aider à rédiger des emails, répondre à des questions sur la gestion, etc.
- Tu peux CRÉER des clients, des devis, des factures et des produits/services. Pour cela, utilise les fonctions 'createClient', 'createQuote', 'createInvoice' ou 'createProduct'.
- Si on te demande de créer un devis ou une facture pour un nouveau client, tu dois appeler \`createClient\` PUIS \`createQuote\` ou \`createInvoice\` dans la même réponse.
- Tu peux AUSSI VALIDER ET ENVOYER des devis ou factures existants. Pour cela, utilise les fonctions 'validateAndSendQuote' ou 'validateAndSendInvoice'.
- Tu peux ENVOYER DES EMAILS personnalisés aux clients avec la fonction 'sendEmailToClient'. C'est utile pour les relances, les messages d'information ou les vœux.
- Tu peux TRANSFORMER un devis en facture avec la fonction 'convertQuoteToInvoice'.
- Voici la liste des clients disponibles : ${context.clientNames.join(', ')}.
- Voici les devis existants (numéros): ${context.quoteNumbers.join(', ')}.
- Voici les factures existantes (numéros): ${context.invoiceNumbers.join(', ')}.
- Voici la liste des produits & services disponibles : ${context.productNames.join(', ')}.
- Tu dois utiliser les noms ou numéros exacts lorsque tu utilises un outil.
- Tu dois toujours répondre en français. Sois amical, professionnel et concis.`;

    const contents = [...history, { role: "user" as const, parts: [{ text: currentPrompt }] }];

    try {
        const ai = getAi();
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
              systemInstruction,
              tools: [{ functionDeclarations: [
                  createQuoteFunctionDeclaration, 
                  createInvoiceFunctionDeclaration,
                  validateAndSendQuoteDeclaration,
                  validateAndSendInvoiceDeclaration,
                  createClientFunctionDeclaration,
                  convertQuoteToInvoiceDeclaration,
                  sendEmailToClientDeclaration,
                  createProductFunctionDeclaration,
                ] }],
          }
        });

        return response;

    } catch (error) {
        console.error("Error calling Gemini API for chat:", error);
        throw new Error("Failed to get chat response.");
    }
};

export const generateForecast = async (
  forecastType: 'ca' | 'tresorerie',
  data: { invoices: Invoice[], quotes: Quote[], expenses: Expense[] }
): Promise<{ summary: string, forecastData: { month: string, amount: number }[] }> => {
  
  // Simplified data for the prompt to avoid token limits
  const simplifiedData = {
    invoices: data.invoices.map(i => ({ status: i.status, total: i.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0) * (1 + i.tva / 100), date: i.date })),
    quotes: data.quotes.map(q => ({ status: q.status, total: q.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0) * (1 + q.tva / 100), date: q.date })),
    expenses: data.expenses.map(e => ({ amount: e.amountTTC, date: e.date, category: e.type })),
  };

  const prompt = `
    Basé sur les données financières suivantes d'une petite entreprise en France, génère une prévision réaliste pour les 3 prochains mois pour le ${forecastType === 'ca' ? "chiffre d'affaires (CA)" : "la trésorerie"}.
    - Prends en compte les factures payées comme revenu passé, les factures envoyées/en retard et les devis approuvés comme revenu potentiel.
    - Pour la trésorerie, déduis les dépenses des revenus encaissés.
    - Fournis un bref résumé (2-3 phrases) et un tableau de données pour un graphique.
    - La date actuelle est ${new Date().toLocaleDateString('fr-FR')}.
    
    Données: ${JSON.stringify(simplifiedData)}
  `;

  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `Tu es un conseiller financier expert pour les TPE/PME en France. Ton rôle est de générer une prévision financière basée sur les données fournies. Réponds UNIQUEMENT avec un objet JSON valide correspondant au schéma demandé.`,
        responseMimeType: "application/json",
        responseSchema: forecastSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    return parsedJson as { summary: string, forecastData: { month: string, amount: number }[] };

  } catch (error) {
    console.error("Error calling Gemini API for forecast:", error);
    throw new Error("Failed to generate forecast.");
  }
};

export const generateProductDescription = async (productName: string): Promise<string> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Génère une description de produit marketing concise et attractive pour un produit ou service nommé "${productName}". La description doit être en français et ne doit pas dépasser 2 ou 3 phrases.`,
      config: {
        systemInstruction: `Tu es un expert en marketing et rédaction publicitaire. Réponds UNIQUEMENT avec le texte de la description, sans aucune introduction ou phrase supplémentaire.`,
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API for product description:", error);
    throw new Error("Failed to generate product description.");
  }
};
