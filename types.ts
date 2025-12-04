// Fix: Removed self-import of LineItem which caused a conflict.
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export enum QuoteStatus {
  DRAFT = 'Brouillon',
  SENT = 'Envoyé',
  APPROVED = 'Approuvé',
  REJECTED = 'Rejeté',
}

export interface Quote {
  id: string;
  quoteNumber: string;
  client: Client;
  date: string;
  expiryDate: string;
  lineItems: LineItem[];
  status: QuoteStatus;
  tva: number; // VAT rate as a percentage, e.g., 20
  validationDate?: string;
  signature?: string;
  reminderLevel?: number;
}

export enum InvoiceStatus {
  DRAFT = 'Brouillon',
  SENT = 'Envoyée',
  PAID = 'Payée',
  OVERDUE = 'En retard',
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: Client;
  date: string;
  dueDate: string;
  lineItems: LineItem[];
  status: InvoiceStatus;
  tva: number; // VAT rate as a percentage, e.g., 20
  quoteId?: string;
}

export enum ClientStage {
  NEW = 'Nouveau Prospect',
  CONTACTED = 'Contact Initié',
  PROPOSAL = 'Proposition Envoyée',
  NEGOTIATION = 'Négociation',
  WON = 'Gagné',
  LOST = 'Perdu',
}

export interface Client {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  notes?: string;
  createdAt: string; // YYY-MM-DD
  lastInteraction: string; // YYY-MM-DD
  stage: ClientStage;
  potentialValue: number;
}

export enum OpportunityStage {
  TARGETED = 'Prospect ciblé',
  CONTACTED = 'Prospect contacté',
  ESTABLISHED = 'Contact établi',
  PROPOSAL = 'Proposition',
}

export interface Opportunity {
  id: string;
  name: string;
  client: Client;
  amount: number;
  probability: number;
  targetSignatureDate: string;
  salesperson: string;
  stage: OpportunityStage;
  comment?: string;
  createdAt: string;
}

export enum SupplierCategory {
  MATERIALS = 'Matériaux',
  SUBCONTRACTOR = 'Sous-traitant',
  SERVICES = 'Services',
  OFFICE_SUPPLIES = 'Fournitures de bureau',
  OTHER = 'Autre',
}

export interface Supplier {
  id: string;
  name: string;
  contactName?: string;
  email: string;
  phone: string;
  address: string;
  category: SupplierCategory;
  createdAt: string; // YYY-Y-MM-DD
}

export interface SupplierOrderLineItem {
  id: string;
  isStocked: boolean;
  description: string;
  expenseCategory: ExpenseCategory;
  unitPriceHT: number;
  quantity: number;
  tvaRate: number;
}


export interface SupplierOrder {
  id: string;
  supplierId: string;
  name: string; // This will be "Titre"
  date: string; // "Date de la dépense"
  isRecurring: boolean; // From toggle
  endDate?: string;
  recurrence?: string;
  lineItems: SupplierOrderLineItem[];
  comments?: string;
  tvaDetails: { [rate: string]: number };
  amountHT: number;
  amountTTC: number;
}


export enum ExpenseCategory {
  SOCIAL_CHARGES = '645 Charges sociales',
  RAW_MATERIAL_PURCHASE = 'Achat de matière première [STOCK]',
  MARCHANDISES_STOCKEES = '607 Marchandises stockées à revendre [STOCK]',
  IMMOBILISATIONS = '2 Immobilisations',
  ADMINISTRATIVE = 'Administratif',
  SERVICES = 'Services',
  POSTAGE_TELECOM = 'Frais postaux, télécommunication',
  COMM_MARKETING = 'Comm/Marketing',
  LOCAUX = 'Locaux',
  MATERIEL = 'Matériel',
  VOYAGES_DEPLACEMENTS = 'Voyages et déplacements',
  SUPPLIES = 'Fournitures',
  SUBCONTRACTOR = 'Sous-traitant',
  RENT = 'Loyer',
  UTILITIES = 'Services Publics',
  MEALS = 'Repas & Réception',
  OTHER = 'Autre',
}

export enum ExpenseStatus {
    TO_PAY = 'À Payer',
    PAID = 'Payée',
    LATE = 'En Retard',
}

export interface Expense {
  id: string;
  description: string; // Main description, e.g., 'Achat de matière première [STOCK]'
  date: string; // YYYY-MM-DD
  amountHT: number;
  tva: number; // VAT rate as a percentage, e.g., 20
  amountTTC: number;
  type: ExpenseCategory; // Broader category for filtering, e.g., SUPPLIES
  supplierId?: string;
  comments?: string;
  projectId?: string;
  projectName?: string;
  dueDate?: string; // YYYY-MM-DD
  paidAmount: number;
  status: ExpenseStatus;
  attachmentName?: string;
}


export enum ExpenseReportStatus {
    DRAFT = 'Brouillon',
    SUBMITTED = 'Soumise',
    APPROVED = 'Approuvée',
    REJECTED = 'Rejetée',
}

export interface ExpenseReportItem {
    id: string;
    date: string; // YYYY-MM-DD
    description: string;
    amount: number;
    category: ExpenseCategory;
    receiptImage?: string; // base64 encoded image
}

export interface ExpenseReport {
    id: string;
    reportNumber: string;
    submissionDate: string; // YYYY-MM-DD
    status: ExpenseReportStatus;
    items: ExpenseReportItem[];
}

export interface Order {
  id: string;
  orderNumber: string;
  client: Client;
  startDate: string;
  endDate: string | null;
  forecastedInvoice: boolean;
  salesperson: string;
  quoteAmountHT: number;
  totalAmountHT: number;
  recurringMonthlyAmount: number;
}

export interface Product {
  id: string;
  reference?: string;
  name: string;
  image?: string;
  unitPriceHT: number;
  costPriceHT?: number;
  productType?: 'Service (Vente)' | 'Produit (Vente)';
  unitOfMeasure?: string;
  description?: string;
}

export interface StockItem {
  id: string;
  productId: string;
  reference?: string;
  name: string;
  type: 'Marchandise' | 'Matière première' | 'Produit fini';
  stock: number;
  cmup: number;
  lastExitDate?: string;
  lastExitQty?: number;
  lastEntryDate?: string;
  lastEntryQty?: number;
}

export enum TaskPriority {
    URGENT = 'Urgente',
    HIGH = 'Haute',
    MEDIUM = 'Normale',
    LOW = 'Basse',
}

export enum TaskStatus {
    OPEN = 'Ouverte',
    IN_PROGRESS = 'En cours',
    DONE = 'Terminée',
}

export interface Task {
  id: string;
  number: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  clientName: string;
  projectName: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  deadline?: string; // YYYY-MM-DD
  load: string; // e.g., '0h00'
  status: TaskStatus;
  assignedTo: string;
}

export enum TicketStatus {
    OPEN = 'Ouvert',
    IN_PROGRESS = 'En cours',
    CLOSED = 'Fermé',
}

export interface Ticket {
    id: string;
    subject: string;
    client: Client;
    status: TicketStatus;
    createdAt: string; // ISO String
}

export interface NewsFeedItem {
    id: string;
    timestamp: string; // ISO String
    user: string;
    action: string;
    target: string;
    targetLink: string;
    clientName: string;
}

export type AbsenceType = 'Congés payés' | 'RTT' | 'Maladie' | 'Sans solde' | 'Autre';
export type AbsenceStatus = 'En attente' | 'Validée' | 'Refusée';

export interface Absence {
  id: string;
  personnelId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  days: number;
  type: AbsenceType;
  status: AbsenceStatus;
  documentUrl?: string;
}

export interface Personnel {
  id: string;
  // Administratif
  firstName: string;
  lastName: string;
  gender?: 'Homme' | 'Femme' | 'Autre';
  address?: string;
  postalCode?: string;
  city?: string;
  email?: string;
  phone?: string;
  socialSecurityNumber?: string;
  birthDate?: string | null;
  nationality?: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string | null; // YYYY-MM-DD
  iban?: string;
  comments?: string;

  // Poste
  position: string; // 'Poste' field
  jobTitle?: string; // 'Position' field to avoid conflict
  level?: string;
  coefficient?: number;
  managerId?: string; // Should be another personnel's ID
  monthlyHours?: number;
  dailyHoursToTrack?: number;
  averageHourlyCost?: number;
  grossMonthlySalary?: number;
  contractType: 'CDI' | 'CDD' | 'Stage' | 'Alternance' | 'Autre'; // Renamed from 'status'
  isExecutive: boolean; // Salarié Cadre
  isPartner: boolean; // Associé
  isPartTime: boolean; // Temps partiel

  // Other
  remainingLeave: number;
}