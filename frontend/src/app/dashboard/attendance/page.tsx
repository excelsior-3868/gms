'use client';

import React, { useEffect, useState, useRef } from 'react';
import MainLayout from '@/components/main-layout';
import { attendanceService } from '@/services/attendance.service';
import { 
  ClipboardCheck, ScanLine, Clock, Calendar, 
  Search, Filter, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [membershipId, setMembershipId] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchAttendance();
  }, []);

  async function fetchAttendance() {
    try {
      setLoading(true);
      const data = await attendanceService.getToday();
      setAttendance(data);
    } catch (err) {
      console.error('Failed to fetch attendance', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckIn(e: React.FormEvent) {
    e.preventDefault();
    if (!membershipId) return;

    try {
      const response = await attendanceService.checkIn(membershipId);
      setStatus({ type: 'success', message: `Welcome back, ${response.member.name}!` });
      setMembershipId('');
      fetchAttendance();
      // Auto-clear status after 3 seconds
      setTimeout(() => setStatus(null), 3000);
    } catch (err: any) {
      setStatus({ 
        type: 'error', 
        message: err.response?.data?.message || 'Check-in failed. Please try again.' 
      });
      setTimeout(() => setStatus(null), 5000);
    }
  }

  if (loading && attendance.length === 0) return (
    <MainLayout>
        <div className="flex items-center justify-center min-min-h-[400px]">
            <div className="w-8 h-8 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold">Attendance Logger</h1>
                <p className="text-slate-400 text-sm">Scan memberships or manually enter IDs for check-in.</p>
            </div>
            <div className="flex bg-[#1E293B] border border-white/5 rounded-xl px-4 py-2 gap-4">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Total Today</span>
                    <span className="text-lg font-bold text-[#39FF14]">{attendance.length}</span>
                </div>
                <div className="w-px bg-white/5 h-auto"></div>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Peak Hour</span>
                    <span className="text-lg font-bold">6:00 PM</span>
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Check-in Input Section */}
            <div className="bg-[#1E293B] rounded-2xl p-8 border border-white/5 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-[#39FF14]/10 text-[#39FF14]">
                        <ScanLine className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold">Manual Check-In</h3>
                </div>

                <form onSubmit={handleCheckIn} className="space-y-4">
                    <div className="relative">
                        <input 
                            ref={inputRef}
                            type="text" 
                            placeholder="Type Member ID (e.g. GMS-2026-001)" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-sm focus:outline-none focus:border-[#39FF14]/50 focus:ring-1 focus:ring-[#39FF14]/20 transition-all font-mono tracking-tight"
                            value={membershipId}
                            onChange={(e) => setMembershipId(e.target.value)}
                            autoFocus
                        />
                        <button 
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#39FF14] text-black hover:scale-105 transition-transform"
                        >
                            <CheckCircle2 className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-[10px] text-slate-500 italic">Pro-tip: Focus this input field to use a barcode/QR scanner.</p>
                </form>

                {status && (
                    <div className={cn(
                        "flex items-center gap-3 p-4 rounded-xl border animate-in fade-in slide-in-from-top-2",
                        status.type === 'success' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"
                    )}>
                        {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                        <p className="text-sm font-semibold">{status.message}</p>
                    </div>
                )}

                <div className="pt-6 border-t border-white/5">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Quick Stats</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-[10px] text-slate-400 font-medium">Average Session</p>
                            <p className="text-lg font-bold">1h 15m</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-[10px] text-slate-400 font-medium">Monthly Visits</p>
                            <p className="text-lg font-bold">1,240</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Live Feed Section */}
            <div className="bg-[#1E293B] rounded-2xl border border-white/5 overflow-hidden flex flex-col max-h-[600px]">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                    <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                         <h3 className="font-bold">Live Entry Feed</h3>
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Today</span>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {attendance.length > 0 ? attendance.map((log) => (
                        <div key={log.id} className="flex items-center gap-4 group">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-xl bg-slate-700 border border-white/10 flex items-center justify-center font-bold text-sm uppercase overflow-hidden">
                                     {log.member.photoUrl ? <img src={log.member.photoUrl} alt={log.member.name} className="w-full h-full object-cover" /> : log.member.name[0]}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#1E293B] flex items-center justify-center">
                                    <Clock className="w-2 h-2 text-white" />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <p className="text-sm font-bold truncate group-hover:text-[#39FF14] transition-colors">{log.member.name}</p>
                                    <span className="text-[10px] text-slate-500 font-mono">
                                        {new Date(log.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                    </span>
                                </div>
                                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{log.member.membershipId}</p>
                            </div>
                        </div>
                    )) : (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-600 gap-3">
                            <Clock className="w-12 h-12 opacity-10" />
                            <p className="text-sm font-medium">No one has checked in yet today.</p>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-white/5 bg-white/[0.01]">
                    <button className="w-full py-2.5 rounded-xl border border-white/5 text-xs font-bold text-slate-400 hover:bg-white/5 hover:text-white transition-all">
                        Download Full Daily Log
                    </button>
                </div>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}
