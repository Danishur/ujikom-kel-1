import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminProducts } from '../../context/AdminProductContext';

export default function AdminProductsPage() {
  const { products, deleteProduct, toggleStatus } = useAdminProducts();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [deleteModal, setDeleteModal] = useState(null);
  const navigate = useNavigate();

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'all' || p.category === filterCat;
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  const handleDelete = (id) => {
    deleteProduct(id);
    setDeleteModal(null);
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>🍿 Kelola Produk</h1>
          <p style={styles.sub}>{products.length} total produk</p>
        </div>
        <Link to="/admin/add-product" style={styles.addBtn}>
          ➕ Tambah Produk
        </Link>
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          placeholder="🔍 Cari produk..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)} style={styles.select}>
          {categories.map(c => (
            <option key={c} value={c}>{c === 'all' ? 'Semua Kategori' : c}</option>
          ))}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={styles.select}>
          <option value="all">Semua Status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Nonaktif</option>
        </select>
      </div>

      {/* Table */}
      <div style={styles.tableCard}>
        {filtered.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize: 48 }}>🍿</p>
            <p style={{ color: '#475569' }}>Tidak ada produk ditemukan</p>
            <Link to="/admin/add-product" style={{ color: '#f59e0b', textDecoration: 'none' }}>
              + Tambah produk pertama
            </Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Produk</th>
                  <th style={styles.th}>Kategori</th>
                  <th style={styles.th}>Harga</th>
                  <th style={styles.th}>Stok</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} style={styles.tr}>
                    <td style={styles.td}>
                      <div style={styles.productCell}>
                        <img
                          src={p.image}
                          alt={p.name}
                          style={styles.thumb}
                          onError={e => e.target.src = 'https://via.placeholder.com/48?text=🍿'}
                        />
                        <div>
                          <p style={styles.productName}>{p.name}</p>
                          <p style={styles.productDesc} title={p.description}>
                            {p.description?.substring(0, 50)}{p.description?.length > 50 ? '...' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.catBadge}>{p.category}</span>
                    </td>
                    <td style={{ ...styles.td, color: '#f59e0b', fontWeight: 700 }}>
                      Rp {Number(p.price).toLocaleString('id-ID')}
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        color: p.stock < 20 ? '#ef4444' : p.stock < 50 ? '#f59e0b' : '#22c55e',
                        fontWeight: 600,
                      }}>
                        {p.stock} {p.stock < 20 && '⚠️'}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <button
                        onClick={() => toggleStatus(p.id)}
                        style={{
                          ...styles.statusToggle,
                          background: p.status === 'active' ? 'rgba(34,197,94,0.15)' : 'rgba(100,116,139,0.2)',
                          color: p.status === 'active' ? '#22c55e' : '#64748b',
                          borderColor: p.status === 'active' ? 'rgba(34,197,94,0.3)' : 'rgba(100,116,139,0.3)',
                        }}
                      >
                        {p.status === 'active' ? '✓ Aktif' : '✗ Nonaktif'}
                      </button>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button
                          onClick={() => navigate(`/admin/edit-product/${p.id}`)}
                          style={styles.editBtn}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => setDeleteModal(p)}
                          style={styles.deleteBtn}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 12 }}>⚠️</div>
            <h3 style={styles.modalTitle}>Hapus Produk?</h3>
            <p style={styles.modalText}>
              Yakin ingin menghapus <strong style={{ color: '#f59e0b' }}>{deleteModal.name}</strong>?
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div style={styles.modalActions}>
              <button onClick={() => setDeleteModal(null)} style={styles.cancelBtn}>
                Batal
              </button>
              <button onClick={() => handleDelete(deleteModal.id)} style={styles.confirmDeleteBtn}>
                🗑️ Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { color: '#e2e8f0' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
    flexWrap: 'wrap',
    gap: 16,
  },
  title: { margin: 0, fontSize: 22, fontWeight: 800, color: '#f1f5f9' },
  sub: { margin: '4px 0 0', color: '#64748b', fontSize: 13 },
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
  filters: {
    display: 'flex',
    gap: 12,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  searchInput: {
    flex: 1,
    minWidth: 200,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: '10px 16px',
    color: '#f1f5f9',
    fontSize: 14,
    outline: 'none',
  },
  select: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: '10px 14px',
    color: '#94a3b8',
    fontSize: 13,
    outline: 'none',
    cursor: 'pointer',
  },
  tableCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  empty: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#64748b',
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '14px 16px',
    textAlign: 'left',
    color: '#475569',
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    background: 'rgba(255,255,255,0.02)',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '14px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.04)',
    color: '#94a3b8',
    fontSize: 13,
    verticalAlign: 'middle',
  },
  tr: {},
  productCell: { display: 'flex', alignItems: 'center', gap: 12 },
  thumb: { width: 48, height: 48, borderRadius: 10, objectFit: 'cover', background: '#1e293b', flexShrink: 0 },
  productName: { margin: 0, color: '#e2e8f0', fontWeight: 600, fontSize: 13 },
  productDesc: { margin: '2px 0 0', color: '#475569', fontSize: 11, maxWidth: 200 },
  catBadge: {
    background: 'rgba(139,92,246,0.15)',
    color: '#a78bfa',
    borderRadius: 6,
    padding: '3px 8px',
    fontSize: 11,
    fontWeight: 500,
    whiteSpace: 'nowrap',
  },
  statusToggle: {
    border: '1px solid',
    borderRadius: 6,
    padding: '4px 10px',
    fontSize: 11,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  actions: { display: 'flex', gap: 8 },
  editBtn: {
    background: 'rgba(59,130,246,0.15)',
    border: '1px solid rgba(59,130,246,0.3)',
    borderRadius: 8,
    padding: '7px 10px',
    cursor: 'pointer',
    fontSize: 14,
    transition: 'all 0.2s',
  },
  deleteBtn: {
    background: 'rgba(239,68,68,0.15)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 8,
    padding: '7px 10px',
    cursor: 'pointer',
    fontSize: 14,
    transition: 'all 0.2s',
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    background: '#1e293b',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 20,
    padding: '32px',
    maxWidth: 380,
    width: '90%',
    textAlign: 'center',
  },
  modalTitle: { margin: '0 0 10px', color: '#f1f5f9', fontSize: 18, fontWeight: 700 },
  modalText: { color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: '0 0 24px' },
  modalActions: { display: 'flex', gap: 12, justifyContent: 'center' },
  cancelBtn: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#94a3b8',
    borderRadius: 10,
    padding: '10px 24px',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
  confirmDeleteBtn: {
    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
    border: 'none',
    color: '#fff',
    borderRadius: 10,
    padding: '10px 24px',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 700,
  },
};
