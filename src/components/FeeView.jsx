import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Filter, 
  Plus, 
  ArrowUpRight, 
  TrendingUp, 
  AlertTriangle, 
  Check, 
  DollarSign,
  Calendar,
  X,
  FileSpreadsheet
} from 'lucide-react';

export default function FeeView({ 
  payments, 
  students, 
  onMarkPaymentPaid, 
  onGenerateInvoice 
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Form State
  const [invoiceForm, setInvoiceForm] = useState({
    studentId: '',
    amount: '',
    month: 'June 2026',
    dueDate: new Date(Date.now() + 5*24*60*60*1000).toISOString().split('T')[0]
  });

  // Filtering Payments
  const filteredPayments = payments.filter(p => {
    const matchesSearch = 
      p.studentName.toLowerCase().includes(search.toLowerCase()) ||
      p.roomNo.includes(search) ||
      p.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats Calculations
  const totalInvoiced = payments.reduce((acc, p) => acc + p.amount, 0);
  const totalCollected = payments.filter(p => p.status === 'Paid').reduce((acc, p) => acc + p.amount, 0);
  const totalOutstanding = payments.filter(p => p.status === 'Pending' || p.status === 'Overdue').reduce((acc, p) => acc + p.amount, 0);
  const collectionRate = totalInvoiced > 0 ? Math.round((totalCollected / totalInvoiced) * 100) : 0;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25';
      case 'Pending':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25';
      case 'Overdue':
        return 'bg-red-500/10 text-red-650 dark:text-red-400 border border-red-500/25 animate-pulse';
      default:
        return 'bg-charcoal-100 text-charcoal-600';
    }
  };

  const handleInvoiceSubmit = (e) => {
    e.preventDefault();
    const student = students.find(s => s.id === invoiceForm.studentId);
    if (!student) return;

    const newInvoice = {
      id: `TXN${String(payments.length + 1).padStart(3, '0')}`,
      studentName: student.name,
      roomNo: student.roomNo || 'Unallocated',
      amount: Number(invoiceForm.amount),
      status: 'Pending',
      dueDate: invoiceForm.dueDate,
      paidDate: null,
      month: invoiceForm.month
    };

    onGenerateInvoice(newInvoice);
    setShowInvoiceModal(false);
    setInvoiceForm({
      studentId: '',
      amount: '',
      month: 'June 2026',
      dueDate: new Date(Date.now() + 5*24*60*60*1000).toISOString().split('T')[0]
    });
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Financial Ledger</h2>
          <p className="text-xs text-charcoal-400">Generate resident monthly invoices, track revenue streams and handle payment updates</p>
        </div>

        <button
          onClick={() => setShowInvoiceModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-charcoal-950 text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create Invoice
        </button>
      </div>

      {/* Finance Cards Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Total Billed</span>
            <h3 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">${totalInvoiced.toLocaleString()}</h3>
            <span className="text-[10px] text-charcoal-400 font-medium">Invoiced sum</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 text-charcoal-500 flex items-center justify-center border border-charcoal-250 dark:border-charcoal-700">
            <FileSpreadsheet className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Collected Revenue</span>
            <h3 className="text-xl font-bold text-emerald-500 font-heading">${totalCollected.toLocaleString()}</h3>
            <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              {collectionRate}% Collection Rate
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-555 flex items-center justify-center border border-emerald-500/20">
            <DollarSign className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Outstanding Dues</span>
            <h3 className="text-xl font-bold text-amber-500 font-heading">${totalOutstanding.toLocaleString()}</h3>
            <span className="text-[10px] text-charcoal-400 font-medium">Dues pending checkout</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
            <AlertTriangle className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Overdue Invoices</span>
            <h3 className="text-xl font-bold text-red-500 font-heading">
              {payments.filter(p => p.status === 'Overdue').length} Bills
            </h3>
            {payments.filter(p => p.status === 'Overdue').length > 0 ? (
              <span className="text-[10px] text-red-500 font-semibold animate-pulse">Needs payment follow up</span>
            ) : (
              <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">Healthy pipeline</span>
            )}
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
            payments.filter(p => p.status === 'Overdue').length > 0 
              ? 'bg-red-500/10 text-red-500 border-red-500/20' 
              : 'bg-charcoal-50 text-charcoal-400 border-charcoal-250 dark:bg-charcoal-800'
          }`}>
            <CreditCard className="w-4.5 h-4.5" />
          </div>
        </div>
      </div>

      {/* Warnings Banner */}
      {payments.some(p => p.status === 'Overdue') && (
        <div className="bg-red-550/5 border border-red-500/20 rounded-2xl p-4 flex gap-3.5 items-start text-red-600 dark:text-red-400">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold font-heading">Overdue Balances Identified</h4>
            <p className="text-[11px] text-red-500 dark:text-red-400/80 mt-0.5 leading-relaxed">
              Certain resident accounts have bills exceeding their designated payment thresholds. Follow-up notifications can be processed, or you can update transaction logs below.
            </p>
          </div>
        </div>
      )}

      {/* Filter and Ledger Table */}
      <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search by resident name, room, TXN ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-charcoal-900 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl self-start md:self-auto">
          <span className="text-[10px] font-bold text-charcoal-400 uppercase">Payment Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
          >
            <option value="All">All Invoices</option>
            <option value="Paid">Paid Only</option>
            <option value="Pending">Pending Only</option>
            <option value="Overdue">Overdue Only</option>
          </select>
        </div>
      </div>

      {/* Ledger Table */}
      {filteredPayments.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center space-y-3">
          <CreditCard className="w-12 h-12 text-charcoal-300 dark:text-charcoal-700 mx-auto" />
          <h3 className="text-base font-bold text-charcoal-800 dark:text-white font-heading">No Transaction Records</h3>
          <p className="text-xs text-charcoal-400 max-w-xs mx-auto">No invoices match the parameters. Adjust search parameters or filters.</p>
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden border border-charcoal-200/50 dark:border-charcoal-800/50 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-charcoal-50/50 dark:bg-charcoal-900/50 border-b border-charcoal-200/50 dark:border-charcoal-800/50 text-[10px] font-bold text-charcoal-450 uppercase tracking-wider">
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Resident</th>
                  <th className="px-6 py-4">Room No</th>
                  <th className="px-6 py-4">Bill Month</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-100 dark:divide-charcoal-800/50 text-xs">
                {filteredPayments.map((pay) => (
                  <tr key={pay.id} className="hover:bg-charcoal-50/30 dark:hover:bg-charcoal-900/20 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-charcoal-400">{pay.id}</td>
                    <td className="px-6 py-4 font-semibold text-charcoal-900 dark:text-white">{pay.studentName}</td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-charcoal-800 dark:text-charcoal-200 bg-charcoal-100 dark:bg-charcoal-800 px-2 py-0.5 rounded-md text-[11px]">
                        Room {pay.roomNo}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-charcoal-600 dark:text-charcoal-350">{pay.month}</td>
                    <td className="px-6 py-4 font-bold text-charcoal-800 dark:text-white">${pay.amount}</td>
                    <td className="px-6 py-4 text-charcoal-600 dark:text-charcoal-400">
                      {pay.paidDate ? (
                        <span className="text-[10px] text-charcoal-400">Paid on {pay.paidDate}</span>
                      ) : (
                        <span>Due by {pay.dueDate}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusBadge(pay.status)}`}>
                        {pay.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {pay.status !== 'Paid' ? (
                        <button
                          onClick={() => {
                            if (window.confirm(`Mark bill for ${pay.studentName} as paid?`)) {
                              onMarkPaymentPaid(pay.id);
                            }
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-500 hover:bg-brand-600 text-charcoal-950 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          Mark Paid
                        </button>
                      ) : (
                        <span className="text-[10px] text-emerald-500 font-semibold italic flex justify-end items-center gap-0.5">
                          <Check className="w-3.5 h-3.5" /> Settled
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE INVOICE MODAL */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Generate Resident Invoice</h3>
              <button 
                onClick={() => setShowInvoiceModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleInvoiceSubmit} className="p-6 space-y-4">
              {/* Resident select */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Select Resident</label>
                <select
                  required
                  value={invoiceForm.studentId}
                  onChange={(e) => {
                    const student = students.find(s => s.id === e.target.value);
                    let initialAmt = '8500'; // Double default
                    if (student?.roomNo) {
                      // Prefill room rent if we wanted to
                    }
                    setInvoiceForm({
                      ...invoiceForm, 
                      studentId: e.target.value,
                      amount: initialAmt
                    });
                  }}
                  className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                >
                  <option value="">Choose resident to bill...</option>
                  {students.filter(s => s.status === 'Active').map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.rollNo} • Room {student.roomNo || 'Unallocated'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Billing Month */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Billing Month</label>
                  <select
                    value={invoiceForm.month}
                    onChange={(e) => setInvoiceForm({...invoiceForm, month: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="June 2026">June 2026</option>
                    <option value="July 2026">July 2026</option>
                    <option value="August 2026">August 2026</option>
                  </select>
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Amount ($)</label>
                  <input
                    type="number"
                    required
                    value={invoiceForm.amount}
                    onChange={(e) => setInvoiceForm({...invoiceForm, amount: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                    placeholder="e.g. 8500"
                  />
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Payment Due Date</label>
                <input
                  type="date"
                  required
                  value={invoiceForm.dueDate}
                  onChange={(e) => setInvoiceForm({...invoiceForm, dueDate: e.target.value})}
                  className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                />
              </div>

              <div className="pt-4 border-t border-charcoal-150 dark:border-charcoal-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white bg-charcoal-100 dark:bg-charcoal-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!invoiceForm.studentId || !invoiceForm.amount}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-charcoal-950 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate Bill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
