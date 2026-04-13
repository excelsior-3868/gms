'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { setCookie, deleteCookie, getCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';
import { authService } from '../services/auth.service';

interface AuthContextType {
  user: any;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = getCookie('access_token');
    if (token) {
      // Decode JWT here normally to get user info or call a /me endpoint
      // Simplified for now: just setting a placeholder if token exists
      setUser({ role: 'ADMIN' }); 
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: any) => {
    try {
      const { data } = await authService.signin(credentials);
      setCookie('access_token', data.access_token, { maxAge: 60 * 15 }); // 15 mins
      setCookie('refresh_token', data.refresh_token, { maxAge: 60 * 60 * 24 * 7 }); // 7 days
      setUser({ ...data.user, at: data.access_token });
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const logout = () => {
    deleteCookie('access_token');
    deleteCookie('refresh_token');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
