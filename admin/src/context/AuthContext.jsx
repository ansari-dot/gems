import React, { createContext, useState, useEffect, useContext } from 'react';
import { adminAuth } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (token) {
          setAdmin({ token });
        }
      } catch (error) {
        console.error("Failed to check admin status:", error);
      } finally {
        setLoading(false);
      }
    };
    checkAdminStatus();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await adminAuth.adminLogin({ email, password });
      const { token, admin: adminData } = response;
      localStorage.setItem('adminToken', token);
      setAdmin(adminData);
      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  const register = async (name, email, password, gender) => {
    try {
      const response = await adminAuth.adminRegister({ name, email, password, gender });
      // Optionally log in the admin after successful registration
      return true;
    } catch (error) {
      console.error("Registration failed:", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);