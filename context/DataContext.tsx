import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Quote, Invoice, Client, QuoteStatus, InvoiceStatus, Expense, ExpenseReport, Order, Product, ClientStage, Supplier, SupplierOrder, StockItem, Opportunity, Task, Ticket, NewsFeedItem, Personnel, Absence, TaskStatus } from '../types';
import { MOCK_CLIENTS, MOCK_QUOTES, MOCK_INVOICES, MOCK_EXPENSES, MOCK_EXPENSE_REPORTS, MOCK_ORDERS, MOCK_PRODUCTS, MOCK_SUPPLIERS, MOCK_SUPPLIER_ORDERS, MOCK_STOCK_ITEMS, MOCK_OPPORTUNITIES, MOCK_TASKS, MOCK_TICKETS, MOCK_NEWS_FEED_ITEMS, MOCK_PERSONNEL, MOCK_ABSENCES } from '../data';

interface DataContextType {
  quotes: Quote[];
  invoices: Invoice[];
  clients: Client[];
  expenses: Expense[];
  expenseReports: ExpenseReport[];
  orders: Order[];
  products: Product[];
  suppliers: Supplier[];
  supplierOrders: SupplierOrder[];
  stockItems: StockItem[];
  opportunities: Opportunity[];
  tasks: Task[];
  tickets: Ticket[];
  newsFeedItems: NewsFeedItem[];
  personnel: Personnel[];
  absences: Absence[];
  addQuote: (quote: Quote) => void;
  updateQuote: (quote: Quote) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  addClient: (client: Client) => void;
  updateClient: (client: Client) => void;
  deleteClient: (clientId: string) => void;
  updateClientStage: (clientId: string, newStage: ClientStage) => void;
  addExpense: (expense: Expense) => void;
  updateExpense: (expense: Expense) => void;
  deleteExpense: (expenseId: string) => void;
  addExpenseReport: (report: ExpenseReport) => void;
  updateExpenseReport: (report: ExpenseReport) => void;
  deleteExpenseReport: (reportId: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addSupplier: (supplier: Supplier) => void;
  updateSupplier: (supplier: Supplier) => void;
  deleteSupplier: (supplierId: string) => void;
  addSupplierOrder: (order: SupplierOrder) => void;
  updateSupplierOrder: (order: SupplierOrder) => void;
  deleteSupplierOrder: (orderId: string) => void;
  addStockItem: (item: StockItem) => void;
  updateStockItem: (item: StockItem) => void;
  deleteStockItem: (itemId: string) => void;
  addOpportunity: (opportunity: Opportunity) => void;
  updateOpportunity: (opportunity: Opportunity) => void;
  deleteOpportunity: (opportunityId: string) => void;
  addTask: (task: Omit<Task, 'id' | 'number'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  addPersonnel: (person: Personnel) => void;
  updatePersonnel: (person: Personnel) => void;
  deletePersonnel: (personId: string) => void;
  addAbsence: (absence: Omit<Absence, 'id'>) => void;
  updateAbsence: (absence: Absence) => void;
  deleteAbsence: (absenceId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper function to get item from localStorage
const getStoredData = <T,>(key: string, fallback: T[]): T[] => {
    try {
        const storedItem = localStorage.getItem(key);
        return storedItem ? JSON.parse(storedItem) : fallback;
    } catch (error) {
        console.error(`Failed to parse ${key} from localStorage`, error);
        return fallback;
    }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [quotes, setQuotes] = useState<Quote[]>(() => getStoredData('quotes', MOCK_QUOTES));
  const [invoices, setInvoices] = useState<Invoice[]>(() => getStoredData('invoices', MOCK_INVOICES));
  const [clients, setClients] = useState<Client[]>(() => getStoredData('clients', MOCK_CLIENTS));
  const [expenses, setExpenses] = useState<Expense[]>(() => getStoredData('expenses', MOCK_EXPENSES));
  const [expenseReports, setExpenseReports] = useState<ExpenseReport[]>(() => getStoredData('expenseReports', MOCK_EXPENSE_REPORTS));
  const [orders, setOrders] = useState<Order[]>(() => getStoredData('orders', MOCK_ORDERS));
  const [products, setProducts] = useState<Product[]>(() => getStoredData('products', MOCK_PRODUCTS));
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => getStoredData('suppliers', MOCK_SUPPLIERS));
  const [supplierOrders, setSupplierOrders] = useState<SupplierOrder[]>(() => getStoredData('supplierOrders', MOCK_SUPPLIER_ORDERS));
  const [stockItems, setStockItems] = useState<StockItem[]>(() => getStoredData('stockItems', MOCK_STOCK_ITEMS));
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => getStoredData('opportunities', MOCK_OPPORTUNITIES));
  const [tasks, setTasks] = useState<Task[]>(() => getStoredData('tasks', MOCK_TASKS));
  const [tickets, setTickets] = useState<Ticket[]>(() => getStoredData('tickets', MOCK_TICKETS));
  const [newsFeedItems, setNewsFeedItems] = useState<NewsFeedItem[]>(() => getStoredData('newsFeedItems', MOCK_NEWS_FEED_ITEMS));
  const [personnel, setPersonnel] = useState<Personnel[]>(() => getStoredData('personnel', MOCK_PERSONNEL));
  const [absences, setAbsences] = useState<Absence[]>(() => getStoredData('absences', MOCK_ABSENCES));
  
  // Effects to save data to localStorage whenever it changes
  useEffect(() => { localStorage.setItem('quotes', JSON.stringify(quotes)); }, [quotes]);
  useEffect(() => { localStorage.setItem('invoices', JSON.stringify(invoices)); }, [invoices]);
  useEffect(() => { localStorage.setItem('clients', JSON.stringify(clients)); }, [clients]);
  useEffect(() => { localStorage.setItem('expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('expenseReports', JSON.stringify(expenseReports)); }, [expenseReports]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('suppliers', JSON.stringify(suppliers)); }, [suppliers]);
  useEffect(() => { localStorage.setItem('supplierOrders', JSON.stringify(supplierOrders)); }, [supplierOrders]);
  useEffect(() => { localStorage.setItem('stockItems', JSON.stringify(stockItems)); }, [stockItems]);
  useEffect(() => { localStorage.setItem('opportunities', JSON.stringify(opportunities)); }, [opportunities]);
  useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('tickets', JSON.stringify(tickets)); }, [tickets]);
  useEffect(() => { localStorage.setItem('newsFeedItems', JSON.stringify(newsFeedItems)); }, [newsFeedItems]);
  useEffect(() => { localStorage.setItem('personnel', JSON.stringify(personnel)); }, [personnel]);
  useEffect(() => { localStorage.setItem('absences', JSON.stringify(absences)); }, [absences]);

  // Automatically update quote statuses on initial load
  useEffect(() => {
    const today = new Date('2025-10-01T00:00:00Z');
    today.setHours(0, 0, 0, 0);

    const updatedQuotes = quotes.map(quote => {
      if (quote.status === QuoteStatus.SENT) {
        const expiryDate = new Date(quote.expiryDate);
        expiryDate.setHours(0, 0, 0, 0);
        if (expiryDate < today) {
          return { ...quote, status: QuoteStatus.REJECTED };
        }
      }
      return quote;
    });

    // Only update state if there are actual changes to prevent loops
    if (JSON.stringify(quotes) !== JSON.stringify(updatedQuotes)) {
      setQuotes(updatedQuotes);
    }
  }, []); // Empty dependency array means this runs once on mount


  const addQuote = (quote: Quote) => {
    setQuotes(prev => [...prev, quote]);
  };

  const updateQuote = (updatedQuote: Quote) => {
    setQuotes(prev => prev.map(q => q.id === updatedQuote.id ? updatedQuote : q));
  };
  
  const addInvoice = (invoice: Invoice) => {
    setInvoices(prev => [...prev, invoice]);
  };

  const updateInvoice = (updatedInvoice: Invoice) => {
    setInvoices(prev => prev.map(i => i.id === updatedInvoice.id ? updatedInvoice : i));
  };

  const addClient = (client: Client) => {
    setClients(prev => [...prev, client]);
  };

  const updateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
  };

  const deleteClient = (clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
  };

  const updateClientStage = (clientId: string, newStage: ClientStage) => {
    setClients(prev => prev.map(c => c.id === clientId ? { ...c, stage: newStage } : c));
  };

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const updateExpense = (updatedExpense: Expense) => {
    setExpenses(prev => prev.map(e => e.id === updatedExpense.id ? updatedExpense : e));
  };

  const deleteExpense = (expenseId: string) => {
    setExpenses(prev => prev.filter(e => e.id !== expenseId));
  };

  const addExpenseReport = (report: ExpenseReport) => {
    setExpenseReports(prev => [...prev, report]);
  };

  const updateExpenseReport = (updatedReport: ExpenseReport) => {
    setExpenseReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));
  };

  const deleteExpenseReport = (reportId: string) => {
    setExpenseReports(prev => prev.filter(r => r.id !== reportId));
  };
  
  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const addSupplier = (supplier: Supplier) => {
    setSuppliers(prev => [...prev, supplier]);
  };

  const updateSupplier = (updatedSupplier: Supplier) => {
    setSuppliers(prev => prev.map(s => s.id === updatedSupplier.id ? updatedSupplier : s));
  };

  const deleteSupplier = (supplierId: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== supplierId));
  };

  const addSupplierOrder = (order: SupplierOrder) => {
    setSupplierOrders(prev => [...prev, order]);
  };

  const updateSupplierOrder = (updatedOrder: SupplierOrder) => {
    setSupplierOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
  };

  const deleteSupplierOrder = (orderId: string) => {
    setSupplierOrders(prev => prev.filter(o => o.id !== orderId));
  };
  
  const addStockItem = (item: StockItem) => {
    setStockItems(prev => [...prev, item]);
  };

  const updateStockItem = (updatedItem: StockItem) => {
    setStockItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const deleteStockItem = (itemId: string) => {
    setStockItems(prev => prev.filter(item => item.id !== itemId));
  };

  const addOpportunity = (opportunity: Opportunity) => {
    setOpportunities(prev => [...prev, opportunity]);
  };

  const updateOpportunity = (updatedOpportunity: Opportunity) => {
    setOpportunities(prev => prev.map(o => o.id === updatedOpportunity.id ? updatedOpportunity : o));
  };

  const deleteOpportunity = (opportunityId: string) => {
    setOpportunities(prev => prev.filter(o => o.id !== opportunityId));
  };
  
  const addTask = (task: Omit<Task, 'id' | 'number'>) => {
    const newNumber = tasks.length > 0 ? Math.max(...tasks.map(t => t.number)) + 1 : 1;
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      number: newNumber,
      status: task.status || TaskStatus.OPEN,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const addPersonnel = (person: Personnel) => {
    setPersonnel(prev => [...prev, person]);
  };

  const updatePersonnel = (updatedPerson: Personnel) => {
    setPersonnel(prev => prev.map(p => p.id === updatedPerson.id ? updatedPerson : p));
  };
  
  const deletePersonnel = (personId: string) => {
    setPersonnel(prev => prev.filter(p => p.id !== personId));
  };

  const addAbsence = (absence: Omit<Absence, 'id'>) => {
    const newAbsence: Absence = { ...absence, id: `abs-${Date.now()}` };
    setAbsences(prev => [...prev, newAbsence]);
  };

  const updateAbsence = (updatedAbsence: Absence) => {
      setAbsences(prev => prev.map(a => a.id === updatedAbsence.id ? updatedAbsence : a));
  };

  const deleteAbsence = (absenceId: string) => {
      setAbsences(prev => prev.filter(a => a.id !== absenceId));
  };


  return (
    <DataContext.Provider value={{ 
        quotes, invoices, clients, expenses, expenseReports, orders, products, suppliers, supplierOrders, stockItems, opportunities, tasks, tickets, newsFeedItems, personnel, absences,
        addQuote, updateQuote, addInvoice, updateInvoice, addClient, updateClient, deleteClient, updateClientStage,
        addExpense, updateExpense, deleteExpense,
        addExpenseReport, updateExpenseReport, deleteExpenseReport,
        addProduct, updateProduct, deleteProduct,
        addSupplier, updateSupplier, deleteSupplier,
        addSupplierOrder, updateSupplierOrder, deleteSupplierOrder,
        addStockItem, updateStockItem, deleteStockItem,
        addOpportunity, updateOpportunity, deleteOpportunity,
        addTask, updateTask, deleteTask,
        addPersonnel, updatePersonnel, deletePersonnel,
        addAbsence, updateAbsence, deleteAbsence
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
