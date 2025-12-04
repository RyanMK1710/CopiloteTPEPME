import { Client, Quote, Invoice, QuoteStatus, InvoiceStatus, Expense, ExpenseCategory, ExpenseReport, ExpenseReportStatus, Order, Product, ClientStage, Supplier, SupplierCategory, ExpenseStatus, SupplierOrder, StockItem, Opportunity, Task, TaskStatus, TaskPriority, Ticket, TicketStatus, NewsFeedItem, Personnel, Absence } from './types';

export const MOCK_CLIENTS: Client[] = [
  { id: 'cli-1', name: 'Alain DUPONT', address: '12 rue de la Paix, 75001 Paris', email: 'jean.dupont@email.com', phone: '0612345678', notes: 'Client fidèle. Préfère être contacté par email le matin. Intéressé par une rénovation de cuisine l\'année prochaine.', createdAt: '2023-01-15', lastInteraction: '2024-07-15', stage: ClientStage.WON, potentialValue: 5000 },
  { id: 'cli-2', name: 'Prospect/Client démo', address: '8 avenue des Champs, 75008 Paris', email: 'demo@email.com', phone: '0687654321', notes: 'Client de démonstration pour la maquette.', createdAt: '2024-06-01', lastInteraction: '2024-07-20', stage: ClientStage.PROPOSAL, potentialValue: 2500 },
  { id: 'cli-3', name: 'Atelier de Pâtisserie', address: '45 rue du Four, 75006 Paris', email: 'contact@patisserie.fr', phone: '0198765432', notes: 'Intéressé par une refonte de leur boutique en ligne.', createdAt: '2024-07-10', lastInteraction: '2024-07-22', stage: ClientStage.CONTACTED, potentialValue: 8000 },
  { id: 'cli-4', name: 'Cabinet Médical Dr. House', address: '1 avenue du Docteur, 75015 Paris', email: 'contact@drhouse.fr', phone: '0123456789', notes: 'Besoin d\'un logiciel de gestion des rendez-vous.', createdAt: '2024-07-18', lastInteraction: '2024-07-18', stage: ClientStage.NEW, potentialValue: 12000 },
  { id: 'cli-5', name: 'Ancien Prospect', address: '99 rue Perdue, 75010 Paris', email: 'old@prospect.com', phone: '0611223344', notes: 'A choisi un concurrent.', createdAt: '2024-05-01', lastInteraction: '2024-06-15', stage: ClientStage.LOST, potentialValue: 3000 },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'sup-1', name: 'Leroy Merlin', contactName: 'Service Pro', email: 'pro@leroymerlin.fr', phone: '0123456789', address: '1 Rue de la Quincaillerie, 75012 Paris', category: SupplierCategory.MATERIALS, createdAt: '2023-05-20' },
  { id: 'sup-2', name: 'Plomberie Express', contactName: 'Marc Dubois', email: 'marc.dubois@plomberie-express.com', phone: '0611223344', address: '15 Avenue des Tuyaux, 75015 Paris', category: SupplierCategory.SUBCONTRACTOR, createdAt: '2023-09-10' },
  { id: 'sup-3', name: 'OVH Cloud', email: 'support@ovh.com', phone: '1007', address: '2 rue Kellermann, 59100 Roubaix', category: SupplierCategory.SERVICES, createdAt: '2024-01-01' },
  { id: 'sup-4', name: 'Bureau Vallée', email: 'contact@bureau-vallee.fr', phone: '0198765432', address: '30 Boulevard de la Papeterie, 75011 Paris', category: SupplierCategory.OFFICE_SUPPLIES, createdAt: '2024-02-15' },
  { id: 'sup-demo', name: 'Fournisseur démo', email: 'contact@fournisseur-demo.fr', phone: '0123456789', address: '1 rue de la démo', category: SupplierCategory.MATERIALS, createdAt: '2025-10-01' },
  { id: 'sup-demo-2', name: 'Demo fournisseur 2', email: 'contact@demo2.fr', phone: '0123456789', address: '2 rue de la démo', category: SupplierCategory.SERVICES, createdAt: '2025-10-01' },
];

export const MOCK_QUOTES: Quote[] = [
  {
    id: 'dev-103',
    quoteNumber: '#103',
    client: MOCK_CLIENTS[0], // Alain DUPONT
    date: '2025-10-04',
    expiryDate: '2025-11-03',
    lineItems: [
      { id: 'li-103-1', description: 'Prestation diverse', quantity: 1, unitPrice: 200 },
    ],
    status: QuoteStatus.SENT,
    tva: 20,
  },
  {
    id: 'dev-102',
    quoteNumber: '#102 Devis #2 en attente',
    client: MOCK_CLIENTS[1], // Prospect/Client démo
    date: '2025-10-04',
    expiryDate: '2025-10-04',
    lineItems: [
      { id: 'li-102-1', description: 'Marchandise démo', quantity: 1, unitPrice: 100 },
    ],
    status: QuoteStatus.SENT,
    tva: 20,
    reminderLevel: 2,
  },
  {
    id: 'dev-1',
    quoteNumber: 'DEV2024-001',
    client: MOCK_CLIENTS[0],
    date: '2024-07-15',
    expiryDate: '2024-08-15',
    lineItems: [
      { id: 'li-1-1', description: 'Peinture salon (30m²)', quantity: 30, unitPrice: 25 },
      { id: 'li-1-2', description: 'Pose parquet flottant', quantity: 30, unitPrice: 45 },
    ],
    status: QuoteStatus.APPROVED,
    tva: 20,
  },
  {
    id: 'dev-2',
    quoteNumber: 'DEV2024-002',
    client: MOCK_CLIENTS[1],
    date: '2024-07-20',
    expiryDate: '2024-08-20',
    lineItems: [
      { id: 'li-2-1', description: 'Installation cuisine équipée', quantity: 1, unitPrice: 2500 },
    ],
    status: QuoteStatus.SENT,
    tva: 20,
  },
   {
    id: 'dev-3',
    quoteNumber: '101',
    client: MOCK_CLIENTS[1],
    date: '2025-10-04',
    expiryDate: '2025-11-04',
    lineItems: [
      { id: 'li-dev3-1', description: 'Marchandise démo', quantity: 2, unitPrice: 50 },
    ],
    status: QuoteStatus.APPROVED,
    tva: 20,
  },
  {
    id: 'dev-expired',
    quoteNumber: 'DEV2024-003',
    client: MOCK_CLIENTS[2],
    date: '2024-06-01',
    expiryDate: '2024-07-01', // Expired
    lineItems: [
      { id: 'li-exp-1', description: 'Website mockup', quantity: 1, unitPrice: 800 },
    ],
    status: QuoteStatus.SENT,
    tva: 20,
  }
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'fac-new-dupont',
    invoiceNumber: 'F20251004-10001',
    client: MOCK_CLIENTS[0], // This should be Alain DUPONT now
    date: '2025-10-04',
    dueDate: '2025-10-19',
    lineItems: [
      { id: 'li-new-dupont-1', description: 'Prestation diverse', quantity: 1, unitPrice: 50 },
    ],
    status: InvoiceStatus.SENT,
    tva: 20,
  },
  {
    id: 'fac-demo-1',
    invoiceNumber: 'F20251004-10002 #DEMO#',
    client: MOCK_CLIENTS[1],
    date: '2025-10-04',
    dueDate: '2025-10-19',
    lineItems: [
      { id: 'li-demo-1-1', description: 'Marchandise démo', quantity: 2, unitPrice: 50 },
    ],
    status: InvoiceStatus.SENT,
    tva: 20,
  },
  {
    id: 'fac-demo-2',
    invoiceNumber: 'F20250901-10001 #DEMO#',
    client: MOCK_CLIENTS[1],
    date: '2025-09-01',
    dueDate: '2025-09-16',
    lineItems: [
      { id: 'li-demo-2-1', description: 'Acompte sur commande', quantity: 1, unitPrice: 60 },
    ],
    status: InvoiceStatus.DRAFT,
    tva: 20,
  },
  {
    id: 'fac-1',
    invoiceNumber: 'FAC2024-001',
    client: MOCK_CLIENTS[0],
    date: '2024-06-10',
    dueDate: '2024-07-10',
    lineItems: [
      { id: 'li-3-1', description: 'Réparation fuite salle de bain', quantity: 1, unitPrice: 350 },
    ],
    status: InvoiceStatus.PAID,
    tva: 20,
  },
  {
    id: 'fac-2',
    invoiceNumber: 'FAC2024-002',
    client: MOCK_CLIENTS[1],
    date: '2024-07-01',
    dueDate: '2024-07-31',
    lineItems: [
      { id: 'li-4-1', description: 'Rénovation électrique tableau', quantity: 1, unitPrice: 1200 },
    ],
    status: InvoiceStatus.SENT,
    tva: 20,
  },
   {
    id: 'fac-3',
    invoiceNumber: 'FAC2024-003',
    client: MOCK_CLIENTS[0],
    date: '2024-07-25',
    dueDate: '2024-08-25',
    lineItems: [
      { id: 'li-1-1', description: 'Peinture salon (30m²)', quantity: 30, unitPrice: 25 },
      { id: 'li-1-2', description: 'Pose parquet flottant', quantity: 30, unitPrice: 45 },
    ],
    status: InvoiceStatus.PAID,
    tva: 20,
    quoteId: 'dev-1',
  },
   {
    id: 'fac-demo-3',
    invoiceNumber: 'FAC2024-004',
    client: MOCK_CLIENTS[0],
    date: '2024-07-28',
    dueDate: '2024-08-28',
    lineItems: [
      { id: 'li-demo-3-1', description: 'Marchandise démo', quantity: 3, unitPrice: 70 },
    ],
    status: InvoiceStatus.PAID,
    tva: 20,
  },
  {
    id: 'fac-overdue-2',
    invoiceNumber: 'FAC2024-005',
    client: MOCK_CLIENTS[3],
    date: '2024-06-15',
    dueDate: '2024-07-15', // Overdue if today is after July 15 2024
    lineItems: [
      { id: 'li-ovd-2', description: 'Maintenance', quantity: 1, unitPrice: 150 },
    ],
    status: InvoiceStatus.SENT,
    tva: 20,
  }
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Marchandise démo',
    unitPriceHT: 50.00,
    costPriceHT: 15.00,
    productType: 'Produit (Vente)',
    description: 'Produit de démonstration pour les présentations clients.',
  },
  {
    id: 'prod-2',
    name: 'Peinture',
    unitPriceHT: 200.00,
    productType: 'Produit (Vente)',
    unitOfMeasure: 'L',
  }
];

export const MOCK_STOCK_ITEMS: StockItem[] = [
  {
    id: 'stock-1',
    productId: 'prod-1',
    reference: '',
    name: 'Marchandise démo',
    type: 'Marchandise',
    stock: -5,
    cmup: 15.00,
    lastExitDate: '2025-10-04',
    lastExitQty: 2,
  }
];


export const MOCK_EXPENSES: Expense[] = [
  { 
    id: 'exp-demo-1',
    description: 'Achat de matière première [STOCK]',
    date: '2025-10-04',
    amountHT: 50.00,
    tva: 20,
    amountTTC: 60.00,
    type: ExpenseCategory.SUPPLIES,
    supplierId: 'sup-demo',
    comments: 'Dépense démo',
    projectId: 'proj-demo-1',
    projectName: '2025-1 Projet démo',
    dueDate: '2025-11-03',
    paidAmount: 0,
    status: ExpenseStatus.TO_PAY,
  }
];

export const MOCK_SUPPLIER_ORDERS: SupplierOrder[] = [
  {
    id: 'so-1',
    supplierId: 'sup-demo',
    date: '2025-10-04',
    recurrence: '1 mois',
    name: 'Commande démo',
    isRecurring: true,
    lineItems: [{
      id: 'soli-1',
      description: 'Matériel démo',
      quantity: 1,
      unitPriceHT: 50.00,
      isStocked: false,
      expenseCategory: ExpenseCategory.SUPPLIES,
      tvaRate: 20,
    }],
    comments: '',
    tvaDetails: { '20.00': 10.00 },
    amountHT: 50.00,
    amountTTC: 60.00,
  }
];


export const MOCK_EXPENSE_REPORTS: ExpenseReport[] = [
    {
        id: 'ndf-1',
        reportNumber: 'NDF-2024-07-001',
        submissionDate: '2024-07-20',
        status: ExpenseReportStatus.APPROVED,
        items: [
            { id: 'item-1-1', date: '2024-07-18', description: 'Déjeuner client M. Dupont', amount: 45.50, category: ExpenseCategory.MEALS },
            { id: 'item-1-2', date: '2024-07-19', description: 'Parking aéroport', amount: 25.00, category: ExpenseCategory.VOYAGES_DEPLACEMENTS },
        ],
    },
    {
        id: 'ndf-2',
        reportNumber: 'NDF-2024-08-001',
        submissionDate: '2024-08-05',
        status: ExpenseReportStatus.SUBMITTED,
        items: [
            { id: 'item-2-1', date: '2024-08-02', description: 'Péage', amount: 12.80, category: ExpenseCategory.VOYAGES_DEPLACEMENTS },
        ],
    }
];

export const MOCK_ORDERS: Order[] = [
    {
        id: 'ord-1',
        orderNumber: 'CDE-2025-001',
        client: MOCK_CLIENTS[1],
        startDate: '2025-10-04',
        endDate: null,
        forecastedInvoice: true,
        salesperson: 'Ryan M.',
        quoteAmountHT: 100.00,
        totalAmountHT: 100.00,
        recurringMonthlyAmount: 0.00
    }
];

export const MOCK_TASKS: Task[] = [
    {
        id: 'task-2',
        number: 2,
        title: 'Supprimer les données factices',
        priority: TaskPriority.HIGH,
        clientName: 'Prospect/Client démo',
        projectName: '2025-1 Projet démo',
        startDate: '2025-10-04',
        endDate: '2025-10-04',
        deadline: undefined,
        load: '0h00',
        status: TaskStatus.OPEN,
        assignedTo: 'Ryan Maak'
    },
    {
        id: 'task-1',
        number: 1,
        title: 'Prendre en main Copilote',
        priority: TaskPriority.HIGH,
        clientName: 'Prospect/Client démo',
        projectName: '2025-1 Projet démo',
        startDate: '2025-10-04',
        endDate: '2025-10-04',
        deadline: undefined,
        load: '0h00',
        status: TaskStatus.OPEN,
        assignedTo: 'Ryan Maak'
    }
];

export const MOCK_TICKETS: Ticket[] = [
    {
        id: 'ticket-1',
        subject: 'Problème de connexion',
        client: MOCK_CLIENTS[0],
        status: TicketStatus.OPEN,
        createdAt: new Date('2025-10-03T10:00:00Z').toISOString(),
    }
];

export const MOCK_NEWS_FEED_ITEMS: NewsFeedItem[] = [
    {
        id: 'news-1',
        timestamp: new Date('2025-10-04T21:17:00Z').toISOString(), // 23:17 local time for Paris
        user: 'abitaconcept@gmail.com',
        action: 'Devis accepté N°#104',
        target: '',
        targetLink: '/devis',
        clientName: 'Alain DUPONT',
    },
    {
        id: 'news-2',
        timestamp: new Date('2025-10-04T21:15:00Z').toISOString(), // 23:15 local time for Paris
        user: 'abitaconcept@gmail.com',
        action: 'Devis N°#104 créé',
        target: '',
        targetLink: '/devis',
        clientName: 'Alain DUPONT',
    },
    {
        id: 'news-3',
        timestamp: new Date('2025-10-04T21:05:00Z').toISOString(), // 23:05 local time for Paris
        user: 'abitaconcept@gmail.com',
        action: 'Devis N°#103 créé',
        target: '',
        targetLink: '/devis',
        clientName: 'Alain DUPONT',
    },
    {
        id: 'news-4',
        timestamp: new Date('2025-10-04T15:20:00Z').toISOString(), // 17:20 local time for Paris
        user: 'abitaconcept@gmail.com',
        action: 'Changement de numérotation de facture :',
        target: 'invoiceNumberPrefix=[F/ymd]',
        targetLink: '/parametres/personnalisation',
        clientName: '',
    },
];

export const MOCK_ABSENCES: Absence[] = [];

export const MOCK_PERSONNEL: Personnel[] = [
  {
    id: 'pers-1',
    firstName: 'Ryan',
    lastName: 'Maak',
    position: 'Gérant',
    contractType: 'CDI',
    startDate: '2025-10-04',
    endDate: null,
    remainingLeave: 0.00,
    isExecutive: false,
    isPartner: true,
    isPartTime: false,
  }
];