'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/auth-context';
import { Loader2, Dumbbell } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email, password });
    } catch (err: any) {
      setError(err?.response?.data?.error?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#0F172A] text-white">
      {/* Left side: Branding/Image */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-[#1E293B] p-12 border-r border-white/5 relative overflow-hidden">
        <div className="absolute top-10 left-10 flex items-center gap-2">
            <div className="bg-[#39FF14] p-2 rounded-lg">
                <Dumbbell className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">GMS NEPAL</span>
        </div>
        
        <div className="relative z-10 text-center max-w-md">
            <h1 className="text-4xl font-bold mb-6">Elevate Your Gym <br/><span className="text-[#39FF14]">Operations</span></h1>
            <p className="text-slate-400 text-lg">The most advanced management system built for Nepali fitness centers.</p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex flex-col justify-center items-center p-8 bg-[#0F172A]">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-bold">Welcome Back</h2>
            <p className="text-slate-400 mt-2 text-sm italic">Manage your members and revenue in one place.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl text-red-500 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#1E293B] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                placeholder="admin@gym.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#1E293B] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#39FF14] hover:bg-[#32e012] text-black font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(57,255,20,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-8">
            &copy; 2026 GMS Nepal. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
