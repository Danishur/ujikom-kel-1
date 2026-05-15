import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';


const navItems = [
  { to: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/admin/products', icon: '🍿', label: 'Produk' },
  { to: '/admin/add-product', icon: '➕', label: 'Tambah Produk' },
];

export default function AdminLayout({ children }) {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div style={styles.wrapper}>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          style={styles.mobileOverlay}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        ...styles.sidebar,
        width: collapsed ? 72 : 240,
        left: mobileOpen ? 0 : undefined,
      }}>
        {/* Logo */}
        <div style={styles.sidebarLogo}>
          <span style={styles.logoEmoji}>👑</span>
          {!collapsed && <span style={styles.logoName}>Royal Snack</span>}
        </div>

        {/* Toggle */}
        <button style={styles.collapseBtn} onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '→' : '←'}
        </button>

        {/* Nav */}
        <nav style={styles.nav}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
                justifyContent: collapsed ? 'center' : 'flex-start',
              })}
              onClick={() => setMobileOpen(false)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {!collapsed && <span style={styles.navLabel}>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Admin Info */}
        <div style={styles.adminInfo}>
          <div style={styles.adminAvatar}>{admin?.name?.[0] || 'A'}</div>
          {!collapsed && (
            <div style={styles.adminDetails}>
              <span style={styles.adminName}>{admin?.name || 'Admin'}</span>
              <span style={styles.adminRole}>Administrator</span>
            </div>
          )}
        </div>

        {/* Visit Site */}
        <a href="/" target="_blank" style={{
          ...styles.navItem,
          justifyContent: collapsed ? 'center' : 'flex-start',
          textDecoration: 'none',
          marginTop: 4,
        }}>
          <span style={styles.navIcon}>🌐</span>
          {!collapsed && <span style={styles.navLabel}>Lihat Website</span>}
        </a>

        {/* Logout */}
        <button style={{
          ...styles.logoutBtn,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }} onClick={handleLogout}>
          <span>🚪</span>
          {!collapsed && <span>Keluar</span>}
        </button>
      </aside>

      {/* Main Content */}
      <div style={{ ...styles.main, marginLeft: collapsed ? 72 : 240 }}>
        {/* Top Bar */}
        <header style={styles.topbar}>
          <button style={styles.mobileMenuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
            ☰
          </button>
          <div style={styles.topbarLeft}>
            <h2 style={styles.pageTitle}>Admin Panel</h2>
          </div>
          <div style={styles.topbarRight}>
            <span style={styles.topbarBadge}>
              {admin?.name || 'Admin'}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main style={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    minHeight: '100vh',
    background: '#0f172a',
    fontFamily: "'Segoe UI', sans-serif",
  },
  mobileOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    zIndex: 99,
  },
  sidebar: {
    position: 'fixed',
    top: 0,
    bottom: 0,
    background: 'rgba(15,23,42,0.98)',
    borderRight: '1px solid rgba(245,158,11,0.15)',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px 12px',
    transition: 'width 0.3s ease',
    zIndex: 100,
    overflowX: 'hidden',
    overflowY: 'auto',
  },
  sidebarLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    padding: '0 4px',
    height: 48,
  },
  logoEmoji: { fontSize: 28, flexShrink: 0 },
  logoName: {
    fontSize: 16,
    fontWeight: 800,
    background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    whiteSpace: 'nowrap',
  },
  collapseBtn: {
    background: 'rgba(245,158,11,0.1)',
    border: '1px solid rgba(245,158,11,0.2)',
    color: '#f59e0b',
    borderRadius: 8,
    padding: '6px 10px',
    cursor: 'pointer',
    fontSize: 12,
    marginBottom: 20,
    alignSelf: 'flex-end',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '11px 12px',
    borderRadius: 10,
    textDecoration: 'none',
    color: '#64748b',
    fontSize: 14,
    fontWeight: 500,
    transition: 'all 0.2s',
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    width: '100%',
  },
  navItemActive: {
    background: 'rgba(245,158,11,0.15)',
    color: '#f59e0b',
    fontWeight: 600,
  },
  navIcon: { fontSize: 18, flexShrink: 0 },
  navLabel: { whiteSpace: 'nowrap', overflow: 'hidden' },
  divider: {
    height: 1,
    background: 'rgba(255,255,255,0.07)',
    margin: '12px 0',
  },
  adminInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    marginBottom: 4,
  },
  adminAvatar: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#000',
    fontWeight: 700,
    fontSize: 14,
    flexShrink: 0,
  },
  adminDetails: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  adminName: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  adminRole: {
    color: '#f59e0b',
    fontSize: 11,
    whiteSpace: 'nowrap',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '11px 12px',
    borderRadius: 10,
    border: 'none',
    background: 'transparent',
    color: '#ef4444',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s',
    marginTop: 4,
  },
  main: {
    flex: 1,
    transition: 'margin-left 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  topbar: {
    position: 'sticky',
    top: 0,
    background: 'rgba(15,23,42,0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    padding: '0 24px',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    zIndex: 10,
  },
  mobileMenuBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#f59e0b',
    fontSize: 20,
    cursor: 'pointer',
  },
  topbarLeft: { flex: 1 },
  pageTitle: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    color: '#94a3b8',
  },
  topbarRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  topbarBadge: {
    background: 'rgba(245,158,11,0.15)',
    color: '#f59e0b',
    border: '1px solid rgba(245,158,11,0.3)',
    borderRadius: 20,
    padding: '5px 14px',
    fontSize: 12,
    fontWeight: 600,
  },
  content: {
    flex: 1,
    padding: '28px 24px',
    overflowY: 'auto',
  },
};
