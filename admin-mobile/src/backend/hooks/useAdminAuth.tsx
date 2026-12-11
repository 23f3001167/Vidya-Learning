import React, { createContext, useContext, useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  checkAdminSessionThunk,
  clearAdminAuthError,
  loginAdminThunk,
  logoutAdminThunk,
  signupAdminThunk,
} from '../store/slices/adminAuthSlice';
import type { AdminLoginInput, AdminSignupInput, AdminUser } from '../types/auth';

interface AdminAuthContextValue {
  user: AdminUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (input: AdminLoginInput) => Promise<void>;
  signup: (input: AdminSignupInput) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector((state) => state.adminAuth);

  useEffect(() => {
    void dispatch(checkAdminSessionThunk());
  }, [dispatch]);

  const login = useCallback(
    async (input: AdminLoginInput) => {
      const result = await dispatch(loginAdminThunk(input));
      if (loginAdminThunk.rejected.match(result)) {
        throw new Error((result.payload as string) || 'Login failed');
      }
    },
    [dispatch]
  );

  const signup = useCallback(
    async (input: AdminSignupInput) => {
      const result = await dispatch(signupAdminThunk(input));
      if (signupAdminThunk.rejected.match(result)) {
        throw new Error((result.payload as string) || 'Sign up failed');
      }
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    await dispatch(logoutAdminThunk());
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearAdminAuthError());
  }, [dispatch]);

  const value: AdminAuthContextValue = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    signup,
    logout,
    clearError,
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = (): AdminAuthContextValue => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
