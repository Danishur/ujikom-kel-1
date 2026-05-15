import React from 'react';
import { Link } from 'react-router-dom';
import { useAdminProducts } from '../../context/AdminProductContext';
import { useAdminAuth } from '../../context/AdminAuthContext';

function StatCard({ icon, label, value, color, sub }) {
  return (
    <div style={{ ...cardStyles.card, borderColor: color + '30' }}>
      <div style={{ ...cardStyles.icon, background: color + '20', color }}>
        {icon}
      </div>
      <div style={cardStyles.info}>
        <p style={cardStyles.label}>{label}</p>
        <h3 style={{ ...cardStyles.value, color }}>{value}</h3>
        {sub && <p style={cardStyles.sub}>{sub}</p>}
      </div>
    </div>
  );
}

const cardStyles = {
  card: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid',
    borderRadius: 16,
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    transition: 'transform 0.2s',
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
    flexShrink: 0,
  },
  info: { flex: 1 },
  label: { margin: 0, color: '#64748b', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 },
  value: { margin: '4px 0 0', fontSize: 28, fontWeight: 800 },
  sub: { margin: '2px 0 0', color: '#475569', fontSize: 12 },
};

export default function AdminDashboardPage() {
  const { products, getStats } = useAdminProducts();
  const { admin } = useAdminAuth();
  const stats = getStats();

  const recentProducts = [...products].reverse().slice(0, 5);

  return (
    <div style={styles.page}>
      {/* Welcome */}
      <div style={styles.welcome}>
        <div>
          <h1 style={styles.title}>
            Selamat Datang, {admin?.name || 'Admin'} 👋
          </h1>
          <p style={styles.subtitle}>
            Berikut ringkasan data toko Royal Snack hari ini.
          </p>
        </div>
        <Link to="/admin/add-product" style={styles.addBtn}>
          ➕ Tambah Produk
        </Link>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        <StatCard icon="🍿" label="Total Produk" value={stats.total} color="#f59e0b" />
        <StatCard icon="✅" label="Produk Aktif" value={stats.active} color="#22c55e" sub={`${stats.inactive} nonaktif`} />
        <StatCard icon="⚠️" label="Stok Rendah" value={stats.lowStock} color="#ef4444" sub="< 20 unit" />
        <StatCard icon="🏷️" label="Kategori" value={stats.categories} color="#8b5cf6" />
      </div>

      {/* Bottom Grid */}
      <div style={styles.bottomGrid}>
        {/* Recent Products */}
        <div style={styles.tableCard}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Produk Terbaru</h3>
            <Link to="/admin/products" style={styles.linkBtn}>Lihat Semua →</Link>
          </div>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Produk</th>
                  <th style={styles.th}>Kategori</th>
                  <th style={styles.th}>Harga</th>
                  <th style={styles.th}>Stok</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ ...styles.td, textAlign: 'center', color: '#475569', padding: 32 }}>
                      Belum ada produk
                    </td>
                  </tr>
                )}
                {recentProducts.map(p => (
                  <tr key={p.id} style={styles.tr}>
                    <td style={styles.td}>
                      <div style={styles.productCell}>
                        <img
                          src={p.image}
                          alt={p.name}
                          style={styles.thumb}
                          onError={e => e.target.src = 'https://via.placeholder.com/40?text=🍿'}
                        />
                        <span style={{ color: '#e2e8f0', fontWeight: 500, fontSize: 13 }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.badge}>{p.category}</span>
                    </td>
                    <td style={{ ...styles.td, color: '#f59e0b', fontWeight: 600 }}>
                      Rp {Number(p.price).toLocaleString('id-ID')}
                    </td>
                    <td style={{ ...styles.td, color: p.stock < 20 ? '#ef4444' : '#94a3b8' }}>
                      {p.stock}
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.statusBadge,
                        background: p.status === 'active' ? 'rgba(34,197,94,0.15)' : 'rgba(100,116,139,0.2)',
                        color: p.status === 'active' ? '#22c55e' : '#64748b',
                      }}>
                        {p.status === 'active' ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.quickCard}>
          <h3 style={styles.cardTitle}>Aksi Cepat</h3>
          <div style={styles.quickList}>
            {[
              { to: '/admin/add-product', icon: '➕', label: 'Tambah Produk Baru', desc: 'Upload produk ke katalog', color: '#f59e0b' },
              { to: '/admin/products', icon: '📋', label: 'Kelola Produk', desc: 'Edit, hapus, nonaktifkan', color: '#22c55e' },
              { href: '/', icon: '🌐', label: 'Lihat Website', desc: 'Tampilan halaman publik', color: '#8b5cf6' },
            ].map((item, i) => (
              item.href
                ? <a key={i} href={item.href} target="_blank" style={{ ...styles.quickItem, textDecoration: 'none' }}>
                    <span style={{ ...styles.quickIcon, background: item.color + '20', color: item.color }}>{item.icon}</span>
                    <div>
                      <p style={styles.quickLabel}>{item.label}</p>
                      <p style={styles.quickDesc}>{item.desc}</p>
                    </div>
                  </a>
                : <Link key={i} to={item.to} style={{ ...styles.quickItem, textDecoration: 'none' }}>
                    <span style={{ ...styles.quickIcon, background: item.color + '20', color: item.color }}>{item.icon}</span>
                    <div>
                      <p style={styles.quickLabel}>{item.label}</p>
                      <p style={styles.quickDesc}>{item.desc}</p>
                    </div>
                  </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { color: '#e2e8f0' },
  welcome: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 28,
    flexWrap: 'wrap',
    gap: 16,
  },
  title: { margin: 0, fontSize: 24, fontWeight: 800, color: '#f1f5f9' },
  subtitle: { margin: '6px 0 0', color: '#64748b', fontSize: 14 },
  addBtn: {
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    color: '#000',
    textDecoration: 'none',
    padding: '10px 20px',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 700,
    boxShadow: '0 4px 12px rgba(245,158,11,0.3)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 16,
    marginBottom: 24,
  },
  bottomGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 300px',
    gap: 20,
  },
  tableCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 24,
    overflow: 'hidden',
  },
  quickCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 24,
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  cardTitle: { margin: 0, fontSize: 16, fontWeight: 700, color: '#f1f5f9' },
  linkBtn: { color: '#f59e0b', textDecoration: 'none', fontSize: 13, fontWeight: 500 },
  tableWrap: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '10px 12px',
    textAlign: 'left',
    color: '#475569',
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '12px',
    color: '#94a3b8',
    fontSize: 13,
    borderBottom: '1px solid rgba(255,255,255,0.04)',
  },
  tr: { transition: 'background 0.15s' },
  productCell: { display: 'flex', alignItems: 'center', gap: 10 },
  thumb: { width: 36, height: 36, borderRadius: 8, objectFit: 'cover', background: '#1e293b' },
  badge: {
    background: 'rgba(139,92,246,0.15)',
    color: '#a78bfa',
    borderRadius: 6,
    padding: '3px 8px',
    fontSize: 11,
    fontWeight: 500,
  },
  statusBadge: {
    borderRadius: 6,
    padding: '3px 8px',
    fontSize: 11,
    fontWeight: 600,
  },
  quickList: { display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 },
  quickItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.06)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    flexShrink: 0,
  },
  quickLabel: { margin: 0, color: '#e2e8f0', fontWeight: 600, fontSize: 13 },
  quickDesc: { margin: '2px 0 0', color: '#475569', fontSize: 11 },
};
