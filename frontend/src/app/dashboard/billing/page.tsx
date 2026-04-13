'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { paymentService } from '@/services/payment.service';
import { 
  CreditCard, Search, Plus, DollarSign, 
  ArrowUpRight, ArrowDownRight, Printer, Download,
  Filter, ReceiptText 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BillingPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPayments() {
      try {
        const data = await paymentService.getLatest();
        setPayments(data);
      } catch (err) {
        console.error('Failed to fetch payments', err);
      } finally {
        setLoading(false);
      }
    }
    fetchPayments();
  }, []);

  if (loading) return (
    <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-8 h-8 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold">Billing & Financials</h1>
                <p className="text-slate-400 text-sm">Monitor revenue, track payments, and issue receipts.</p>
            </div>
            <button className="flex items-center gap-2 bg-[#39FF14] text-black font-bold px-5 py-2.5 rounded-xl text-sm transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                <Plus className="w-4 h-4" /> Collect Payment
            </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/5">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Monthly Revenue</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold">Rs. 182,500</h3>
                    <span className="text-[10px] font-bold text-emerald-400">+12%</span>
                </div>
            </div>
            <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/5">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Collected Today</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold">Rs. 12,400</h3>
                </div>
            </div>
            <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/5">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Pending Invoices</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold">4</h3>
                    <span className="text-xs text-amber-500 font-medium">(Rs. 8,200)</span>
                </div>
            </div>
        </div>

        {/* Transaction History */}
        <div className="bg-[#1E293B] rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="font-bold">Transaction History</h3>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                        <input 
                            type="text" 
                            placeholder="Find invoice..." 
                            className="bg-white/5 border border-white/5 rounded-lg py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-[#39FF14]/50 transition-all w-48"
                        />
                    </div>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 transition-all">
                        <Filter className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 transition-all">
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="text-slate-500 uppercase text-[10px] tracking-widest border-b border-white/5 bg-white/[0.01]">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Invoice ID</th>
                            <th className="px-6 py-4 font-semibold">Member</th>
                            <th className="px-6 py-4 font-semibold">Date</th>
                            <th className="px-6 py-4 font-semibold">Amount</th>
                            <th className="px-6 py-4 font-semibold">Method</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right text-[#39FF14]">Receipt</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {payments.length > 0 ? payments.map((payment) => (
                            <tr key={payment.id} className="group hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 text-[11px] font-mono text-slate-400">#{payment.id.substring(0, 8)}</td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-semibold">{payment.member.name}</span>
                                </td>
                                <td className="px-6 py-4 text-xs text-slate-400">
                                    {new Date(payment.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 font-bold text-sm text-[#39FF14]">
                                    Rs. {payment.amount.toLocaleString()}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-white/5 px-2 py-1 rounded text-[10px] uppercase font-bold text-slate-400 border border-white/5">
                                        {payment.method}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-xs">
                                    <span className={cn(
                                        "inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider",
                                        payment.status === 'PAID' ? "text-emerald-400" : "text-amber-400"
                                    )}>
                                        <div className={cn("w-1 h-1 rounded-full", payment.status === 'PAID' ? "bg-emerald-400" : "bg-amber-400")} />
                                        {payment.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 hover:bg-[#39FF14]/10 rounded-lg text-slate-500 hover:text-[#39FF14] transition-all">
                                        <Printer className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={7} className="px-6 py-12 text-center text-slate-500 text-sm italic">
                                    No transactions recorded in the system.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}
