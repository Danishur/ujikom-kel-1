import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminLoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAdminAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (mode === 'login') {
      const result = login(form.email, form.password);
      if (result.success) {
        navigate('/admin/dashboard');
      } else {
        setError(result.error);
      }
    } else {
      if (form.password !== form.confirmPassword) {
        setError('Password tidak cocok');
        setLoading(false);
        return;
      }
      if (form.password.length < 6) {
        setError('Password minimal 6 karakter');
        setLoading(false);
        return;
      }
      const result = register(form.name, form.email, form.password);
      if (result.success) {
        setSuccess('Akun berhasil dibuat! Silakan login.');
        setMode('login');
        setForm({ name: '', email: form.email, password: '', confirmPassword: '' });
      } else {
        setError(result.error);
      }
    }
    setLoading(false);
  };

  return (
    <div style={styles.wrapper}>
      {/* Background decoration */}
      <div style={styles.bgCircle1} />
      <div style={styles.bgCircle2} />
      <div style={styles.bgCircle3} />

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>👑</div>
          <h1 style={styles.logoText}>Royal Snack</h1>
          <p style={styles.logoSub}>Admin Panel</p>
        </div>

        {/* Tab Toggle */}
        <div style={styles.tabContainer}>
          <button
            style={{ ...styles.tab, ...(mode === 'login' ? styles.tabActive : {}) }}
            onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
          >
            Masuk
          </button>
          <button
            style={{ ...styles.tab, ...(mode === 'register' ? styles.tabActive : {}) }}
            onClick={() => { setMode('register'); setError(''); setSuccess(''); }}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>Nama Lengkap</label>
              <input
                name="name"
                value={form.name}
                onChange={handle}
                placeholder="Nama Lengkap"
                required
                style={styles.input}
              />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handle}
              placeholder="admin@royalsnack.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handle}
              placeholder="••••••••"
              required
              style={styles.input}
            />
          </div>

          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>Konfirmasi Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handle}
                placeholder="••••••••"
                required
                style={styles.input}
              />
            </div>
          )}

          {error && <div style={styles.errorMsg}>⚠️ {error}</div>}
          {success && <div style={styles.successMsg}>✅ {success}</div>}

          {mode === 'login' && (
            <div style={styles.hint}>
              <small style={{ color: '#94a3b8' }}>Demo: admin@royalsnack.com / admin123</small>
            </div>
          )}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Memproses...' : mode === 'login' ? '🚀 Masuk ke Dashboard' : '✨ Buat Akun'}
          </button>
        </form>

        <p style={styles.backLink}>
          <a href="/" style={{ color: '#f59e0b', textDecoration: 'none', fontSize: '13px' }}>
            ← Kembali ke Website
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', sans-serif",
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
  },
  bgCircle1: {
    position: 'absolute', width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
    top: -100, right: -100,
  },
  bgCircle2: {
    position: 'absolute', width: 300, height: 300, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
    bottom: -50, left: -50,
  },
  bgCircle3: {
    position: 'absolute', width: 200, height: 200, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
    top: '50%', left: '10%',
  },
  card: {
    background: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(245,158,11,0.2)',
    borderRadius: 24,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
    position: 'relative',
    zIndex: 1,
  },
  logoArea: {
    textAlign: 'center',
    marginBottom: 28,
  },
  logoIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  logoText: {
    margin: 0,
    fontSize: 26,
    fontWeight: 800,
    background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.5px',
  },
  logoSub: {
    margin: '4px 0 0',
    color: '#64748b',
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  tabContainer: {
    display: 'flex',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
    gap: 4,
  },
  tab: {
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'all 0.2s',
    background: 'transparent',
    color: '#64748b',
  },
  tabActive: {
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    color: '#000',
    boxShadow: '0 4px 12px rgba(245,158,11,0.3)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  label: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: 500,
  },
  input: {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: '12px 16px',
    color: '#f1f5f9',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  errorMsg: {
    background: 'rgba(239,68,68,0.15)',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#fca5a5',
    borderRadius: 10,
    padding: '10px 14px',
    fontSize: 13,
  },
  successMsg: {
    background: 'rgba(34,197,94,0.15)',
    border: '1px solid rgba(34,197,94,0.3)',
    color: '#86efac',
    borderRadius: 10,
    padding: '10px 14px',
    fontSize: 13,
  },
  hint: {
    textAlign: 'center',
    marginTop: -4,
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    color: '#000',
    border: 'none',
    borderRadius: 12,
    padding: '14px',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginTop: 4,
    boxShadow: '0 4px 15px rgba(245,158,11,0.3)',
  },
  backLink: {
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 0,
  },
};
