import React, { createContext, useEffect, useState } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) || null; } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/register', payload);
      setUser(res.data.user);
      return res.data;
    } finally { setLoading(false); }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/login', payload);
      setUser(res.data.user);
      return res.data;
    } finally { setLoading(false); }
  };

  const logout = async () => {
    await API.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
