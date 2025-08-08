'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '@/types/auth';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  signOut: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check for token in localStorage
        const token = localStorage.getItem('token');
        if (token) {
          // Here you would typically verify the token with your backend
          // For now, we'll just set a mock user
          setState({
            user: { id: '1', name: 'John Doe', email: 'john@example.com' },
            isAuthenticated: true,
            loading: false,
            error: null,
          });
        } else {
          setState(prev => ({ ...prev, loading: false }));
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setState({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: 'Failed to check authentication status',
        });
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // Here you would typically make an API call to your backend
      // For demo purposes, we'll simulate a successful login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = { id: '1', name: 'John Doe', email };
      
      // In a real app, you would store the token from the API response
      localStorage.setItem('token', 'mock-jwt-token');
      
      setState({
        user: mockUser,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: 'Invalid email or password',
      }));
      throw error;
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // Here you would typically make an API call to your backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = { id: '1', name, email };
      
      // In a real app, you would store the token from the API response
      localStorage.setItem('token', 'mock-jwt-token');
      
      setState({
        user: mockUser,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: 'Failed to create account',
      }));
      throw error;
    }
  };

  const logout = () => {
    // Clear token from localStorage
    localStorage.removeItem('token');
    
    // Reset auth state
    setState({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  };

  // Alias for logout to match Supabase's signOut
  const signOut = async () => {
    logout();
  };

  const forgotPassword = async (email: string) => {
    // Implement forgot password logic
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Promise.resolve();
  };

  const resetPassword = async (token: string, password: string) => {
    // Implement reset password logic
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Promise.resolve();
  };

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        login,
        signup,
        logout,
        signOut,
        forgotPassword,
        resetPassword,
      }}
    >
      {!state.loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
