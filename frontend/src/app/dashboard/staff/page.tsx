'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { staffService } from '@/services/staff.service';
import { 
  UserRound, Search, Plus, Shield, 
  Mail, Phone, MoreHorizontal, BadgeCheck, CheckCircle2 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function StaffPage() {
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchStaff() {
      try {
        const data = await staffService.getAll();
        setStaff(data);
      } catch (err) {
        console.error('Failed to fetch staff', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStaff();
  }, []);

  const filteredStaff = Array.isArray(staff) ? staff.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  if (loading) return (
    <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-8 h-8 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold">Staff & Trainers</h1>
                <p className="text-slate-400 text-sm">Manage access, roles, and profiles for your team.</p>
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#39FF14] text-black font-bold px-6 py-3 rounded-xl text-sm transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                <Plus className="w-4 h-4" /> Recruit Staff
            </button>
        </div>

        {/* Search */}
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
                type="text" 
                placeholder="Search staff by name or role..." 
                className="w-full bg-[#1E293B] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#39FF14]/50 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.length > 0 ? filteredStaff.map((user) => (
                <div key={user.id} className="bg-[#1E293B] rounded-2xl border border-white/5 p-6 hover:border-[#39FF14]/30 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                        <button className="p-1.5 hover:bg-white/5 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                        </button>
                    </div>

                    <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-[#39FF14]/10 border border-[#39FF14]/20 flex items-center justify-center font-bold text-xl text-[#39FF14] uppercase">
                            {user.name[0]}
                        </div>
                        <div className="pt-2">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg group-hover:text-[#39FF14] transition-colors">{user.name}</h3>
                                {user.role === 'ADMIN' && <BadgeCheck className="w-4 h-4 text-[#39FF14]" />}
                            </div>
                            <span className={cn(
                                "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border",
                                user.role === 'ADMIN' ? "bg-purple-500/10 text-purple-400 border-purple-500/20" : 
                                user.role === 'TRAINER' ? "bg-sky-500/10 text-sky-400 border-sky-500/20" : 
                                "bg-slate-500/10 text-slate-400 border-slate-500/20"
                            )}>
                                {user.role}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2 text-xs text-slate-400 border-b border-white/5 pb-3">
                            <Mail className="w-3.5 h-3.5" />
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <Phone className="w-3.5 h-3.5" />
                            <span>+977 98XXXXXXX</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-tighter">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                            Connected
                        </div>
                        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                            Manage Permissions
                        </button>
                    </div>
                </div>
            )) : (
                <div className="col-span-full py-20 text-center bg-[#1E293B] rounded-2xl border border-dashed border-white/10">
                     <UserRound className="w-10 h-10 mx-auto mb-4 opacity-10" />
                     <p className="text-slate-500 text-sm">No teammates found.</p>
                </div>
            )}
        </div>
      </div>
    </MainLayout>
  );
}
