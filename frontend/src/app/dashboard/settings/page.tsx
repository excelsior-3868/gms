'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { 
  Settings, Building2, Bell, Shield, 
  MapPin, Phone, Globe, Save, HelpCircle,
  Smartphone, Monitor, Laptop, Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'branches' | 'security' | 'notifications'>('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'branches', label: 'Branches', icon: Building2 },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
            <h1 className="text-2xl font-bold">System Settings</h1>
            <p className="text-slate-400 text-sm">Configure your gym business details and system preferences.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-64 space-y-2">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all border border-transparent",
                                activeTab === tab.id 
                                    ? "bg-[#39FF14]/10 text-[#39FF14] border-[#39FF14]/20" 
                                    : "text-slate-500 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-[#1E293B] rounded-2xl border border-white/5 p-8">
                {activeTab === 'general' && (
                    <div className="space-y-6">
                        <div className="space-y-4 pb-6 border-b border-white/5">
                            <h3 className="font-bold text-lg">Gym Profile</h3>
                            <p className="text-xs text-slate-500">This information will be displayed on receipts and member invoices.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gym Name</label>
                                <input type="text" defaultValue="GMS Nepal (Koteshwor)" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#39FF14]/50" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Legal Status</label>
                                <input type="text" defaultValue="Private Limited" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#39FF14]/50" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                                <div className="relative">
                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input type="email" defaultValue="contact@gmsnepal.com" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#39FF14]/50" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input type="text" defaultValue="+977 9801234567" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#39FF14]/50" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">VAT/PAN Number</label>
                                <input type="text" defaultValue="609123456" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#39FF14]/50" />
                            </div>
                        </div>

                        <div className="pt-8 flex justify-end">
                            <button className="flex items-center gap-2 bg-[#39FF14] text-black font-bold px-8 py-3 rounded-xl text-sm hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] transition-all">
                                <Save className="w-4 h-4" /> Save Changes
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'branches' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between pb-6 border-b border-white/5">
                            <div>
                                <h3 className="font-bold text-lg">Manage Branches</h3>
                                <p className="text-xs text-slate-500">You currently have 2 active locations.</p>
                            </div>
                            <button className="p-2 bg-[#39FF14]/10 text-[#39FF14] rounded-lg border border-[#39FF14]/20">
                                <Zap className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: 'Koteshwor HUB', loc: 'Koteshwor-32, Kathmandu', active: true },
                                { name: 'Baneshwor Pro', loc: 'Baneshwor Height, Kathmandu', active: true }
                            ].map((branch) => (
                                <div key={branch.name} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-white/10 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center font-bold text-slate-400">
                                            <Building2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold">{branch.name}</h4>
                                            <p className="text-[10px] text-slate-500 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {branch.loc}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">ACTIVE</div>
                                        <button className="p-2 hover:bg-white/5 rounded-lg">
                                            <MoreHorizontal className="w-4 h-4 text-slate-500" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 border border-dashed border-white/10 rounded-2xl text-xs font-bold text-slate-500 hover:border-[#39FF14]/30 hover:text-[#39FF14] transition-all flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" /> Add New Location
                        </button>
                    </div>
                )}

                {activeTab === 'security' && (
                     <div className="flex flex-col items-center justify-center py-20 text-slate-600 space-y-4">
                        <Shield className="w-12 h-12 opacity-10" />
                        <p className="text-sm font-medium">Security settings are managed by your administrator.</p>
                     </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="space-y-6">
                        <h3 className="font-bold text-lg pb-6 border-b border-white/5">Alert Preferences</h3>
                        <div className="space-y-6">
                            {[
                                { title: 'New Member Signup', desc: 'Get notified when a new membership is created.' },
                                { title: 'Payment Reminders', desc: 'Send automated reminders for overdue payments.' },
                                { title: 'Stock Alerts', desc: 'Notify me when inventory levels are low.' }
                            ].map((item) => (
                                <div key={item.title} className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold">{item.title}</p>
                                        <p className="text-[10px] text-slate-500">{item.desc}</p>
                                    </div>
                                    <button className="w-10 h-5 bg-[#39FF14] rounded-full relative">
                                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-black rounded-full shadow-md"></div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </MainLayout>
  );
}
