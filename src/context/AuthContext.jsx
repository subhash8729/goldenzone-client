import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('goldenzone_customer_token');
    localStorage.removeItem('goldenzone_customer_user');
  }, []);

  // Initialize auth state on mount and sync with 401 expiration events
  useEffect(() => {
    const storedToken = localStorage.getItem('goldenzone_customer_token');
    const storedUser = localStorage.getItem('goldenzone_customer_user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        authService.getProfile()
          .then((res) => {
            if (res.data && res.data.customer) {
              setUser(res.data.customer);
              localStorage.setItem('goldenzone_customer_user', JSON.stringify(res.data.customer));
            }
          })
          .catch(() => {
            logout();
          })
          .finally(() => setLoading(false));
      } catch {
        logout();
        setLoading(false);
      }
    } else {
      setLoading(false);
    }

    const handleExpired = () => logout();
    window.addEventListener('gz:auth-expired', handleExpired);
    return () => window.removeEventListener('gz:auth-expired', handleExpired);
  }, [logout]);

  const login = useCallback((authToken, customerData) => {
    setToken(authToken);
    setUser(customerData);
    localStorage.setItem('goldenzone_customer_token', authToken);
    localStorage.setItem('goldenzone_customer_user', JSON.stringify(customerData));
    setIsAuthModalOpen(false);
  }, []);

  const updateUser = useCallback((updatedCustomer) => {
    setUser(updatedCustomer);
    localStorage.setItem('goldenzone_customer_user', JSON.stringify(updatedCustomer));
  }, []);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
        updateUser,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
