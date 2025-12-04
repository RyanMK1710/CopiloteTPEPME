
import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { Invoice, InvoiceStatus, Expense, ExpenseStatus } from '../../types';

const ArrowDownTrayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);


const Accounting: React.FC = () => {
  const { invoices, expenses, suppliers } = useData();
  
  const currentYear = new Date().getFullYear();
  const [startDate, setStartDate] = useState(`${currentYear}-01-01`);
  const [endDate, setEndDate] = useState(`${currentYear}-12-31`);
  const [activeTab, setActiveTab] = useState<'ventes' | 'achats'>('ventes');

  const filteredInvoices = useMemo(() => {
    if (!startDate || !endDate) return invoices;
    return invoices.filter(invoice => {
        const invoiceDate = new Date(invoice.date);
        const start = new Date(startDate);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        return invoiceDate >= start && invoiceDate <= end;
    });
  }, [invoices, startDate, endDate]);

  const filteredExpenses = useMemo(() => {
    if (!startDate || !endDate) return expenses;
    return expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        const start = new Date(startDate);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        return expenseDate >= start && expenseDate <= end;
    });
  }, [expenses, startDate, endDate]);

  const invoiceTotals = useMemo(() => {
    let paid = 0;
    let unpaid = 0;
    let draft = 0;

    filteredInvoices.forEach(invoice => {
        const subtotal = invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
        const total = subtotal * (1 + invoice.tva / 100);

        if (invoice.status === InvoiceStatus.PAID) {
            paid += total;
        } else if (invoice.status === InvoiceStatus.SENT || invoice.status === InvoiceStatus.OVERDUE) {
            unpaid += total;
        } else if (invoice.status === InvoiceStatus.DRAFT) {
            draft += total;
        }
    });

    return { paid, unpaid, draft, total: paid + unpaid + draft };
  }, [filteredInvoices]);

  const expenseTotals = useMemo(() => {
    let paid = 0;
    let toPay = 0;

    filteredExpenses.forEach(expense => {
        if (expense.status === ExpenseStatus.PAID) {
            paid += expense.amountTTC;
        } else if (expense.status === ExpenseStatus.TO_PAY || expense.status === ExpenseStatus.LATE) {
            toPay += expense.amountTTC;
        }
    });
    return { paid, toPay };
  }, [filteredExpenses]);


  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

  const getInvoiceSubtotal = (invoice: Invoice) => invoice.lineItems.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
  const getInvoiceTvaAmount = (invoice: Invoice) => getInvoiceSubtotal(invoice) * (invoice.tva / 100);
  const getInvoiceTotal = (invoice: Invoice) => getInvoiceSubtotal(invoice) + getInvoiceTvaAmount(invoice);
  
  const getSupplierName = (supplierId?: string) => suppliers.find(s => s.id === supplierId)?.name || 'N/A';

  const handleExportVentesCSV = () => {
      const headers = ['Numéro', 'Client', 'Date', 'Date d\'échéance', 'Total HT', 'Montant TVA', 'Total TTC', 'Statut'];
      const rows = filteredInvoices.map(invoice => {
          return [
              invoice.invoiceNumber,
              `"${invoice.client.name.replace(/"/g, '""')}"`,
              new Date(invoice.date).toLocaleDateString('fr-FR'),
              new Date(invoice.dueDate).toLocaleDateString('fr-FR'),
              getInvoiceSubtotal(invoice).toFixed(2).replace('.', ','),
              getInvoiceTvaAmount(invoice).toFixed(2).replace('.', ','),
              getInvoiceTotal(invoice).toFixed(2).replace('.', ','),
              invoice.status,
          ].join(';');
      });
      const csvContent = headers.join(';') + '\n' + rows.join('\n');
      downloadCSV(csvContent, `journal_ventes_${startDate}_au_${endDate}.csv`);
  };
  
  const handleExportAchatsCSV = () => {
      const headers = ['Date', 'Description', 'Fournisseur', 'Total HT', 'Montant TVA', 'Total TTC', 'Statut'];
      const rows = filteredExpenses.map(expense => {
          return [
              new Date(expense.date).toLocaleDateString('fr-FR'),
              `"${expense.description.replace(/"/g, '""')}"`,
              `"${getSupplierName(expense.supplierId).replace(/"/g, '""')}"`,
              expense.amountHT.toFixed(2).replace('.', ','),
              (expense.amountTTC - expense.amountHT).toFixed(2).replace('.', ','),
              expense.amountTTC.toFixed(2).replace('.', ','),
              expense.status,
          ].join(';');
      });
      const csvContent = headers.join(';') + '\n' + rows.join('\n');
      downloadCSV(csvContent, `journal_achats_${startDate}_au_${endDate}.csv`);
  };

  const downloadCSV = (content: string, filename: string) => {
      const blob = new Blob([`\uFEFF${content}`], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };
  
    const getInvoiceStatusClasses = (status: InvoiceStatus) => {
        const statusClasses = {
            [InvoiceStatus.DRAFT]: "bg-slate-100 text-slate-800",
            [InvoiceStatus.SENT]: "bg-blue-100 text-blue-800",
            [InvoiceStatus.PAID]: "bg-green-100 text-green-800",
            [InvoiceStatus.OVERDUE]: "bg-yellow-100 text-yellow-800",
        };
        return statusClasses[status] || "bg-slate-100 text-slate-800";
    };

    const getExpenseStatusClasses = (status: ExpenseStatus) => {
        const statusClasses = {
            [ExpenseStatus.TO_PAY]: "bg-yellow-100 text-yellow-800",
            [ExpenseStatus.PAID]: "bg-green-100 text-green-800",
            [ExpenseStatus.LATE]: "bg-red-100 text-red-800",
        };
        return statusClasses[status] || "bg-slate-100 text-slate-800";
    };


  return (
    <div className="space-y-8">
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex justify-between items-center">
             <h2 className="text-lg font-semibold text-slate-700">Filtrer par période</h2>
              <button
                onClick={activeTab === 'ventes' ? handleExportVentesCSV : handleExportAchatsCSV}
                disabled={(activeTab === 'ventes' && filteredInvoices.length === 0) || (activeTab === 'achats' && filteredExpenses.length === 0)}
                className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 transition duration-300 flex items-center shadow-sm disabled:bg-brand-300 disabled:cursor-not-allowed"
            >
                <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
                Exporter en CSV
            </button>
          </div>
          <div className="flex items-center space-x-4 mt-4">
              <div>
                  <label htmlFor="start-date" className="block text-sm font-medium text-slate-600">Date de début</label>
                  <input
                      type="date"
                      id="start-date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="mt-1 p-2 border border-slate-300 rounded-md shadow-sm"
                  />
              </div>
              <div>
                  <label htmlFor="end-date" className="block text-sm font-medium text-slate-600">Date de fin</label>
                  <input
                      type="date"
                      id="end-date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="mt-1 p-2 border border-slate-300 rounded-md shadow-sm"
                  />
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-slate-500">Résultat Brut (Encaissé - Payé)</h3>
            <p className="text-2xl font-bold text-slate-800">{formatCurrency(invoiceTotals.paid - expenseTotals.paid)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-green-600">Total Encaissé (Ventes)</h3>
            <p className="text-2xl font-bold text-green-700">{formatCurrency(invoiceTotals.paid)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-yellow-600">Créances Clients (À recevoir)</h3>
            <p className="text-2xl font-bold text-yellow-700">{formatCurrency(invoiceTotals.unpaid)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-red-600">Dettes Fournisseurs (À payer)</h3>
            <p className="text-2xl font-bold text-red-700">{formatCurrency(expenseTotals.toPay)}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-slate-200">
            <nav className="-mb-px flex space-x-4 px-6" aria-label="Tabs">
                <button onClick={() => setActiveTab('ventes')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'ventes' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                    Journal des Ventes
                </button>
                <button onClick={() => setActiveTab('achats')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'achats' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                    Journal des Achats
                </button>
            </nav>
        </div>
        
        {activeTab === 'ventes' && (
            <div className="p-1">
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-white">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Numéro</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Total HT</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">TVA</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Total TTC</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {filteredInvoices.length > 0 ? (
                        filteredInvoices.map(invoice => (
                          <tr key={invoice.id} className="hover:bg-slate-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{invoice.invoiceNumber}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{invoice.client.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(invoice.date).toLocaleDateString('fr-FR')}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(getInvoiceSubtotal(invoice))}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(getInvoiceTvaAmount(invoice))}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900 text-right">{formatCurrency(getInvoiceTotal(invoice))}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getInvoiceStatusClasses(invoice.status)}`}>
                                    {invoice.status}
                                </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                            <td colSpan={7} className="text-center py-10 text-slate-500">
                                Aucune facture pour la période sélectionnée.
                            </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
            </div>
        )}

        {activeTab === 'achats' && (
             <div className="p-1">
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-white">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fournisseur</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Total HT</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">TVA</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Total TTC</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {filteredExpenses.length > 0 ? (
                        filteredExpenses.map(expense => (
                          <tr key={expense.id} className="hover:bg-slate-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(expense.date).toLocaleDateString('fr-FR')}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{expense.description}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{getSupplierName(expense.supplierId)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(expense.amountHT)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{formatCurrency(expense.amountTTC - expense.amountHT)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900 text-right">{formatCurrency(expense.amountTTC)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getExpenseStatusClasses(expense.status)}`}>
                                    {expense.status}
                                </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                            <td colSpan={7} className="text-center py-10 text-slate-500">
                                Aucune dépense pour la période sélectionnée.
                            </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Accounting;
