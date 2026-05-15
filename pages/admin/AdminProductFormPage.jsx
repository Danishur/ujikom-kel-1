import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAdminProducts } from '../../context/AdminProductContext';

const CATEGORIES = ['Keripik', 'Kacang', 'Basreng', 'Makaroni', 'Stik', 'Coklat', 'Permen', 'Lainnya'];

const emptyForm = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  stock: '',
  image: '',
  description: '',
  status: 'active',
};

export default function AdminProductFormPage({ mode = 'add' }) {
  const { id } = useParams();
  const { products, addProduct, editProduct } = useAdminProducts();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (mode === 'edit' && id) {
      const found = products.find(p => p.id === Number(id));
      if (found) {
        setForm({
          name: found.name,
          category: found.category,
          price: found.price,
          stock: found.stock,
          image: found.image || '',
          description: found.description || '',
          status: found.status,
        });
      }
    }
  }, [mode, id, products]);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama produk wajib diisi';
    if (!form.price || Number(form.price) <= 0) errs.price = 'Harga harus lebih dari 0';
    if (form.stock === '' || Number(form.stock) < 0) errs.stock = 'Stok tidak boleh negatif';
    if (!form.description.trim()) errs.description = 'Deskripsi wajib diisi';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSaving(true);
    const data = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image || `https://via.placeholder.com/300x300?text=${encodeURIComponent(form.name)}`,
    };

    if (mode === 'add') {
      addProduct(data);
    } else {
      editProduct(Number(id), data);
    }

    setSaved(true);
    setSaving(false);
    setTimeout(() => navigate('/admin/products'), 1200);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            {mode === 'add' ? '➕ Tambah Produk Baru' : '✏️ Edit Produk'}
          </h1>
          <p style={styles.sub}>
            {mode === 'add' ? 'Tambahkan produk baru ke katalog Royal Snack' : 'Perbarui informasi produk'}
          </p>
        </div>
        <button onClick={() => navigate('/admin/products')} style={styles.backBtn}>
          ← Kembali
        </button>
      </div>

      {saved && (
        <div style={styles.savedBanner}>
          ✅ Produk berhasil {mode === 'add' ? 'ditambahkan' : 'diperbarui'}! Mengalihkan...
        </div>
      )}

      <div style={styles.formGrid}>
        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.formCard}>
          {/* Nama */}
          <div style={styles.field}>
            <label style={styles.label}>Nama Produk <span style={{ color: '#ef4444' }}>*</span></label>
            <input
              name="name"
              value={form.name}
              onChange={handle}
              placeholder="cth. Keripik Singkong Pedas"
              style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
            />
            {errors.name && <span style={styles.errMsg}>{errors.name}</span>}
          </div>

          {/* Kategori */}
          <div style={styles.field}>
            <label style={styles.label}>Kategori <span style={{ color: '#ef4444' }}>*</span></label>
            <select name="category" value={form.category} onChange={handle} style={styles.input}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Harga & Stok */}
          <div style={styles.row}>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Harga (Rp) <span style={{ color: '#ef4444' }}>*</span></label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handle}
                placeholder="15000"
                min="0"
                style={{ ...styles.input, ...(errors.price ? styles.inputError : {}) }}
              />
              {errors.price && <span style={styles.errMsg}>{errors.price}</span>}
            </div>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Stok <span style={{ color: '#ef4444' }}>*</span></label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handle}
                placeholder="100"
                min="0"
                style={{ ...styles.input, ...(errors.stock ? styles.inputError : {}) }}
              />
              {errors.stock && <span style={styles.errMsg}>{errors.stock}</span>}
            </div>
          </div>

          {/* URL Gambar */}
          <div style={styles.field}>
            <label style={styles.label}>URL Gambar</label>
            <input
              name="image"
              value={form.image}
              onChange={handle}
              placeholder="https://... (kosongkan untuk placeholder)"
              style={styles.input}
            />
            <span style={styles.hint}>Masukkan URL gambar produk. Biarkan kosong untuk gambar otomatis.</span>
          </div>

          {/* Deskripsi */}
          <div style={styles.field}>
            <label style={styles.label}>Deskripsi <span style={{ color: '#ef4444' }}>*</span></label>
            <textarea
              name="description"
              value={form.description}
              onChange={handle}
              placeholder="Deskripsikan produk ini..."
              rows={4}
              style={{ ...styles.input, ...(errors.description ? styles.inputError : {}), resize: 'vertical' }}
            />
            {errors.description && <span style={styles.errMsg}>{errors.description}</span>}
          </div>

          {/* Status */}
          <div style={styles.field}>
            <label style={styles.label}>Status</label>
            <div style={styles.statusRow}>
              {['active', 'inactive'].map(s => (
                <label key={s} style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="status"
                    value={s}
                    checked={form.status === s}
                    onChange={handle}
                    style={{ accentColor: '#f59e0b' }}
                  />
                  <span style={{ color: s === 'active' ? '#22c55e' : '#64748b' }}>
                    {s === 'active' ? '✓ Aktif' : '✗ Nonaktif'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div style={styles.formActions}>
            <button type="button" onClick={() => navigate('/admin/products')} style={styles.cancelBtn}>
              Batal
            </button>
            <button type="submit" style={styles.submitBtn} disabled={saving || saved}>
              {saving ? 'Menyimpan...' : saved ? '✅ Tersimpan!' : mode === 'add' ? '➕ Tambah Produk' : '💾 Simpan Perubahan'}
            </button>
          </div>
        </form>

        {/* Preview */}
        <div style={styles.preview}>
          <h3 style={styles.previewTitle}>Preview Produk</h3>
          <div style={styles.previewCard}>
            <img
              src={form.image || `https://via.placeholder.com/300x300?text=${encodeURIComponent(form.name || 'Produk')}`}
              alt="preview"
              style={styles.previewImg}
              onError={e => e.target.src = 'https://via.placeholder.com/300x300?text=🍿'}
            />
            <div style={styles.previewInfo}>
              <span style={styles.previewCat}>{form.category}</span>
              <h4 style={styles.previewName}>{form.name || 'Nama Produk'}</h4>
              <p style={styles.previewDesc}>{form.description || 'Deskripsi produk akan muncul di sini...'}</p>
              <div style={styles.previewBottom}>
                <span style={styles.previewPrice}>
                  Rp {form.price ? Number(form.price).toLocaleString('id-ID') : '0'}
                </span>
                <span style={{
                  fontSize: 11,
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: form.status === 'active' ? 'rgba(34,197,94,0.15)' : 'rgba(100,116,139,0.15)',
                  color: form.status === 'active' ? '#22c55e' : '#64748b',
                }}>
                  {form.status === 'active' ? 'Aktif' : 'Nonaktif'}
                </span>
              </div>
              <p style={{ color: '#475569', fontSize: 11, margin: '8px 0 0' }}>
                Stok: {form.stock || 0} unit
              </p>
            </div>
          </div>
        </div>
      </div>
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
  backBtn: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#94a3b8',
    borderRadius: 10,
    padding: '10px 18px',
    cursor: 'pointer',
    fontSize: 13,
  },
  savedBanner: {
    background: 'rgba(34,197,94,0.15)',
    border: '1px solid rgba(34,197,94,0.3)',
    color: '#86efac',
    borderRadius: 12,
    padding: '14px 20px',
    marginBottom: 20,
    fontSize: 14,
    fontWeight: 500,
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: 24,
    alignItems: 'start',
  },
  formCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#94a3b8', fontSize: 13, fontWeight: 500 },
  input: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: '11px 14px',
    color: '#f1f5f9',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
  },
  inputError: { borderColor: 'rgba(239,68,68,0.5)' },
  errMsg: { color: '#f87171', fontSize: 12 },
  hint: { color: '#475569', fontSize: 11 },
  row: { display: 'flex', gap: 16 },
  statusRow: { display: 'flex', gap: 20 },
  radioLabel: { display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 },
  formActions: { display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8 },
  cancelBtn: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#94a3b8',
    borderRadius: 10,
    padding: '12px 24px',
    cursor: 'pointer',
    fontSize: 14,
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    border: 'none',
    color: '#000',
    borderRadius: 10,
    padding: '12px 28px',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 700,
    boxShadow: '0 4px 12px rgba(245,158,11,0.3)',
  },
  preview: { position: 'sticky', top: 24 },
  previewTitle: { color: '#64748b', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 },
  previewCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  previewImg: { width: '100%', height: 200, objectFit: 'cover', background: '#1e293b', display: 'block' },
  previewInfo: { padding: '16px' },
  previewCat: {
    background: 'rgba(139,92,246,0.15)',
    color: '#a78bfa',
    borderRadius: 6,
    padding: '3px 8px',
    fontSize: 11,
    fontWeight: 500,
  },
  previewName: { margin: '10px 0 6px', color: '#f1f5f9', fontSize: 16, fontWeight: 700 },
  previewDesc: { color: '#64748b', fontSize: 12, lineHeight: 1.6, margin: 0 },
  previewBottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  previewPrice: { color: '#f59e0b', fontWeight: 800, fontSize: 18 },
};
