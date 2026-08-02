import React, { createContext, useContext, useEffect, useState } from 'react';

import { loginApi, registerApi } from '../services/api';
import { clearAuthData, getAuthData, saveAuthData } from '../utils/storage';

// Context layer: pra sa restores at saved session and exposes auth actions to the UI.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [tenantId, setTenantId] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function restoreSession() {
      try {
        const storedSession = await getAuthData();

        if (storedSession && isActive) {
          setUser(storedSession.user || null);
          setTenantId(storedSession.tenantId || null);
          setToken(storedSession.token || null);
        }
      } catch (error) {
        if (isActive) {
          setUser(null);
          setTenantId(null);
          setToken(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isActive = false;
    };
  }, []);

  async function persistSession(session) {
    setUser(session.user || null);
    setTenantId(session.tenantId || null);
    setToken(session.token || null);
    await saveAuthData(session);
  }

  async function login(email, password) {
    const session = await loginApi(email, password);
    await persistSession(session);
    return session;
  }

  async function register(payload) {
    const session = await registerApi(payload);
    await persistSession(session);
    return session;
  }

  async function logout() {
    await clearAuthData();
    setUser(null);
    setTenantId(null);
    setToken(null);
  }

  const value = {
    user,
    tenantId,
    token,
    isLoading,
    isAuthenticated: Boolean(user && token),
    login,
    logout,
    register
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
}