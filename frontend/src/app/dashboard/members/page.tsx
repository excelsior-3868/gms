'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { memberService } from '@/services/member.service';
import { 
  Users, Search, Plus, Filter, MoreHorizontal, 
  Mail, Phone, Calendar, ChevronRight 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchMembers() {
      try {
        const data = await memberService.getAll();
        setMembers(data);
      } catch (err) {
        console.error('Failed to fetch members', err);
      } finally {
        setLoading(false);
      }
    }
    fetchMembers();
  }, []);

  const filteredMembers = Array.isArray(members) ? members.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.membershipId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  if (loading) return (
    <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Members</h1>
                <p className="text-muted-foreground">Manage your gym members and their subscriptions.</p>
            </div>
            <button className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl text-sm transition-all hover:bg-primary/90 shadow-lg shadow-primary/20">
                <Plus className="w-4 h-4" /> Add New Member
            </button>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                    type="text" 
                    placeholder="Search by name, ID or email..." 
                    className="w-full bg-secondary border border-border rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button className="flex items-center gap-2 bg-secondary border border-border px-4 py-3 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-all shadow-sm">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span>Filters</span>
            </button>
        </div>

        {/* Members List */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="text-muted-foreground uppercase text-[11px] tracking-widest font-bold bg-secondary/50">
                        <tr>
                            <th className="px-6 py-4 font-bold first:rounded-tl-lg">Member</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                            <th className="px-6 py-4 font-bold">Membership</th>
                            <th className="px-6 py-4 font-bold">Joined At</th>
                            <th className="px-6 py-4 font-bold text-right last:rounded-tr-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredMembers.length > 0 ? filteredMembers.map((member) => (
                            <tr key={member.id} className="group hover:bg-secondary/30 transition-colors cursor-pointer">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-11 h-11 rounded-full bg-secondary border border-border flex items-center justify-center font-bold text-sm text-primary uppercase overflow-hidden shadow-sm">
                                            {member.photoUrl ? <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" /> : member.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold group-hover:text-primary transition-colors text-foreground">{member.name}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{member.membershipId}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                        member.status === 'ACTIVE' ? "bg-primary/10 text-primary border border-primary/20" : 
                                        member.status === 'EXPIRED' ? "bg-destructive/10 text-destructive border border-destructive/20" : 
                                        "bg-amber-100 text-amber-700 border border-amber-200"
                                    )}>
                                        <span className={cn("w-1.5 h-1.5 rounded-full shadow-sm", 
                                            member.status === 'ACTIVE' ? "bg-primary" : 
                                            member.status === 'EXPIRED' ? "bg-destructive" : "bg-amber-500"
                                        )}></span>
                                        {member.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-foreground">{member.plan?.name || 'Default Plan'}</span>
                                        <span className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5">Expires: {member.expiryDate ? new Date(member.expiryDate).toLocaleDateString() : 'N/A'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span className="text-xs font-medium">{new Date(member.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 hover:bg-secondary rounded-lg transition-all">
                                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                                        <Users className="w-12 h-12 opacity-20 mb-2" />
                                        <p className="text-sm font-medium">No members found.</p>
                                        <button className="text-primary text-xs font-bold hover:underline">Add your first member</button>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {/* Pagination Placeholder */}
            <div className="px-6 py-4 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-bold bg-secondary/20">
                <p>Showing {filteredMembers.length} of {members.length} members</p>
                <div className="flex items-center gap-2">
                    <button className="px-3 py-2 rounded-lg hover:bg-secondary transition-all disabled:opacity-30 border border-border">Previous</button>
                    <button className="px-3 py-2 rounded-lg bg-primary text-primary-foreground border border-primary animate-in fade-in">1</button>
                    <button className="px-3 py-2 rounded-lg hover:bg-secondary transition-all border border-border">2</button>
                    <button className="px-3 py-2 rounded-lg hover:bg-secondary transition-all border border-border">Next</button>
                </div>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}
