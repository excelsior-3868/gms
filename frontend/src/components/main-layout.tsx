'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { 
  LayoutDashboard, Users, CreditCard, Calendar, 
  Settings, LogOut, Package, ClipboardCheck, Dumbbell,
  ShieldCheck, BarChart3, Boxes
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Members', href: '/dashboard/members' },
  { icon: ClipboardCheck, label: 'Attendance', href: '/dashboard/attendance' },
  { icon: Dumbbell, label: 'Staff', href: '/dashboard/staff' },
  { icon: CreditCard, label: 'Billing', href: '/dashboard/billing' },
  { icon: Boxes, label: 'Inventory', href: '/dashboard/inventory' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col transition-all">
        <div className="p-6 flex items-center gap-3">
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">GMS NEPAL</span>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 no-scrollbar">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all group",
                pathname === item.href 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/10" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                pathname === item.href ? "text-primary-foreground" : "group-hover:text-foreground"
              )} />
              <span className="font-medium">{item.label}</span>
              {pathname === item.href && (
                <div className="ml-auto w-1.5 h-1.5 bg-primary-foreground rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-destructive font-medium hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background">
        {/* Top Navbar */}
        <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-background/80 backdrop-blur-md sticky top-0 z-30">
          <h2 className="text-xl font-bold capitalize text-primary">
            {pathname?.split('/').pop() || 'Dashboard'}
          </h2>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
                <span className="text-sm font-semibold">{user?.name || 'Admin User'}</span>
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-primary" /> {user?.role || 'SUPER ADMIN'}
                </span>
            </div>
            <div className="w-11 h-11 rounded-xl bg-secondary border border-border flex items-center justify-center font-bold text-primary shadow-sm">
                {user?.name?.[0] || 'A'}
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
