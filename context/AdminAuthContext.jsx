import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminAuthContext = createContext();

// Default admin credentials (dalam produksi, gunakan backend/database)
const DEFAULT_ADMIN = {
  id: 1,
  username: 'admin',
  email: 'admin@royalsnack.com',
  password: 'admin123', // dalam produksi, hash password
  role: 'admin',
  name: 'Super Admin',
  avatar: null,
};

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('royal_admin_session');
    if (stored) {
      try {
        setAdmin(JSON.parse(stored));
      } catch {
        localStorage.removeItem('royal_admin_session');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulasi auth - ganti dengan API call di produksi
    const admins = JSON.parse(localStorage.getItem('royal_admins') || JSON.stringify([DEFAULT_ADMIN]));
    const found = admins.find(a => a.email === email && a.password === password);
    if (found) {
      const { password: _, ...safeAdmin } = found;
      setAdmin(safeAdmin);
      localStorage.setItem('royal_admin_session', JSON.stringify(safeAdmin));
      return { success: true };
    }
    return { success: false, error: 'Email atau password salah' };
  };

  const register = (name, email, password) => {
    const admins = JSON.parse(localStorage.getItem('royal_admins') || JSON.stringify([DEFAULT_ADMIN]));
    const exists = admins.find(a => a.email === email);
    if (exists) return { success: false, error: 'Email sudah terdaftar' };

    const newAdmin = {
      id: Date.now(),
      username: email.split('@')[0],
      email,
      password,
      role: 'admin',
      name,
      avatar: null,
    };
    admins.push(newAdmin);
    localStorage.setItem('royal_admins', JSON.stringify(admins));
    return { success: true };
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('royal_admin_session');
  };

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout, register, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
