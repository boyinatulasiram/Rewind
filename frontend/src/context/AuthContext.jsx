import React, { createContext, useState, useEffect } from 'react';
import api from '../lib/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('rewind_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (identifier, password) => {
    const response = await api.post('/login', { identifier, password });
    if (response.data && response.data.user) {
      localStorage.setItem('rewind_user', JSON.stringify(response.data.user));
      setUser(response.data.user);
    }
    return response.data;
  };

  const register = async (codeforcesUsername, leetcodeUsername, password) => {
    const response = await api.post('/user', { codeforcesUsername, leetcodeUsername, password });
    if (response.data && response.data.user) {
      localStorage.setItem('rewind_user', JSON.stringify(response.data.user));
      setUser(response.data.user);
    }
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('rewind_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
