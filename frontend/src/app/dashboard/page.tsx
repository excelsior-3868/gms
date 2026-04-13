'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { dashboardService } from '@/services/dashboard.service';
import { 
  Users, CreditCard, ClipboardCheck, TrendingUp,
  Plus, DollarSign, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const overview = await dashboardService.getOverview();
        setData(overview);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return (
    <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Quick Actions Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Good morning, Admin</h1>
                <p className="text-muted-foreground">Here is what's happening today at GMS Nepal.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border border-border shadow-sm">
                    <Plus className="w-4 h-4" /> Add Member
                </button>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-4 py-2.5 rounded-xl text-sm transition-all hover:bg-primary/90 shadow-lg shadow-primary/20">
                    <CreditCard className="w-4 h-4" /> Collect Payment
                </button>
            </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Revenue" 
            value={`Rs. ${data?.revenue?.toLocaleString() || 0}`}
            icon={DollarSign}
            trend="+12.5%"
            trendUp={true}
          />
          <StatCard 
            title="Today's Attendance" 
            value={data?.todayAttendance?.length || 0}
            icon={ClipboardCheck}
            trend="+4 since last hour"
            trendUp={true}
          />
          <StatCard 
            title="Pending Payments" 
            value="Rs. 12,400"
            icon={CreditCard}
            trend="-2.4%"
            trendUp={false}
            statusColor="text-destructive"
          />
          <StatCard 
            title="Membership Expiries" 
            value="8"
            icon={Users}
            trend="Next 7 days"
            trendUp={false}
            statusColor="text-amber-500"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* Recent Payments Table */}
            <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold">Recent Payments</h3>
                    <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-muted-foreground uppercase text-[11px] tracking-widest bg-secondary/50">
                            <tr>
                                <th className="px-4 py-3 font-bold first:rounded-l-lg">Member</th>
                                <th className="px-4 py-3 font-bold">Amount</th>
                                <th className="px-4 py-3 font-bold">Method</th>
                                <th className="px-4 py-3 font-bold last:rounded-r-lg">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {data?.recentPayments?.map((payment: any) => (
                                <tr key={payment.id} className="group hover:bg-secondary/30 transition-colors">
                                    <td className="px-4 py-4 font-semibold text-foreground">{payment.member.name}</td>
                                    <td className="px-4 py-4">Rs. {payment.amount}</td>
                                    <td className="px-4 py-4">
                                        <span className="bg-secondary px-2 py-1 rounded-md text-[10px] uppercase font-bold text-muted-foreground border border-border">
                                            {payment.method}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={cn(
                                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                            payment.status === 'PAID' ? "bg-primary/10 text-primary border border-primary/20" : "bg-amber-100 text-amber-700 border border-amber-200"
                                        )}>
                                            {payment.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Today's Attendance Feed */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col">
                <h3 className="text-lg font-bold mb-6">Live Attendance</h3>
                <div className="space-y-6 flex-1">
                    {data?.todayAttendance?.length > 0 ? (
                        data.todayAttendance.map((log: any) => (
                            <div key={log.id} className="flex items-center gap-4 group cursor-default">
                                <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center font-bold text-sm text-primary uppercase overflow-hidden shadow-sm transition-transform group-hover:scale-105">
                                     {log.member.photoUrl ? <img src={log.member.photoUrl} alt={log.member.name} className="w-full h-full object-cover" /> : log.member.name[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-foreground truncate">{log.member.name}</p>
                                    <p className="text-[11px] text-muted-foreground uppercase font-medium">{new Date(log.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                            </div>
                        ))
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                            <ClipboardCheck className="w-12 h-12 text-muted-foreground/30 mb-4" />
                            <p className="text-muted-foreground text-sm">No check-ins yet today.</p>
                        </div>
                    )}
                </div>
                <button className="w-full mt-8 bg-secondary border border-border py-3 rounded-xl text-xs font-bold hover:bg-secondary/80 transition-all text-foreground">
                    View Full History
                </button>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}

function StatCard({ title, value, icon: Icon, trend, trendUp, statusColor = "text-primary" }: any) {
    return (
        <div className="bg-card p-6 rounded-2xl border border-border relative overflow-hidden group hover:border-primary/50 transition-all shadow-sm hover:shadow-md">
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-2.5 rounded-xl bg-secondary transition-colors group-hover:bg-primary/10", statusColor)}>
                    <Icon className="w-6 h-6" />
                </div>
                <div className={cn(
                    "flex items-center gap-0.5 text-[10px] font-bold px-2 py-1 rounded-full border",
                    trendUp ? "bg-primary/10 text-primary border-primary/20" : "bg-destructive/10 text-destructive border-destructive/20"
                )}>
                    {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {trend}
                </div>
            </div>
            <h4 className="text-sm text-muted-foreground font-semibold mb-1">{title}</h4>
            <p className="text-3xl font-bold tracking-tight text-foreground">{value}</p>
        </div>
    )
}
