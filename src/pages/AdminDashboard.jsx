import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import {
  fetchProfile, saveProfile,
  fetchPengurus, addPengurus, updatePengurus, deletePengurus,
  fetchGaleri, addGaleri, updateGaleri, deleteGaleri,
  fetchAgenda, addAgenda, updateAgenda, deleteAgenda,
  fetchPotensi, addPotensi, updatePotensi, deletePotensi,
  fileToBase64, checkBlobSize,
} from '../services/firestore';
import { fallbackProfile } from '../data/fallback';
import { HiOutlineHome, HiOutlineUserGroup, HiOutlinePhotograph, HiOutlineCalendar, HiOutlineBriefcase } from 'react-icons/hi';

const TABS = [
  { key: 'profil', label: 'Profil', icon: <HiOutlineHome size={20} color="#2563eb" /> },
  { key: 'pengurus', label: 'Pengurus', icon: <HiOutlineUserGroup size={20} color="#7c3aed" /> },
  { key: 'galeri', label: 'Galeri', icon: <HiOutlinePhotograph size={20} color="#059669" /> },
  { key: 'agenda', label: 'Agenda', icon: <HiOutlineCalendar size={20} color="#d97706" /> },
  { key: 'potensi', label: 'Potensi', icon: <HiOutlineBriefcase size={20} color="#dc2626" /> },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profil');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="admin">
      <aside className={`admin__sidebar ${sidebarOpen ? 'admin__sidebar--open' : ''}`}>
        <div className="admin__sidebar-header">
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="30" fill="currentColor" opacity="0.2" />
            <path d="M16 42 L32 18 L48 42 Z" fill="currentColor" opacity="0.6" />
          </svg>
          <div>
            <h2>Admin Panel</h2>
            <p>Padukuhan Ketelo</p>
          </div>
        </div>
        <nav className="admin__nav">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`admin__nav-btn ${activeTab === tab.key ? 'admin__nav-btn--active' : ''}`}
              onClick={() => { setActiveTab(tab.key); setSidebarOpen(false); }}
            >
              <span className="admin__nav-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="admin__sidebar-footer">
          <p className="admin__user-email">{user?.email}</p>
          <button className="admin__logout-btn" onClick={handleLogout}>Keluar</button>
          <a href="/" className="admin__home-link">← Lihat Website</a>
        </div>
      </aside>

      <button className={`admin__mobile-toggle ${sidebarOpen ? 'admin__mobile-toggle--open' : ''}`} onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? '✕' : '☰ Menu'}
      </button>

      <main className="admin__main">
        <div className="admin__header">
          <h1>{TABS.find(t => t.key === activeTab)?.icon} {TABS.find(t => t.key === activeTab)?.label}</h1>
        </div>
        <div className="admin__content">
          {activeTab === 'profil' && <ProfilEditor />}
          {activeTab === 'pengurus' && <CrudManager collection="pengurus" fields={pengurusFields} fetch={fetchPengurus} add={addPengurus} update={updatePengurus} remove={deletePengurus} />}
          {activeTab === 'galeri' && <CrudManager collection="galeri" fields={galeriFields} fetch={fetchGaleri} add={addGaleri} update={updateGaleri} remove={deleteGaleri} />}
          {activeTab === 'agenda' && <CrudManager collection="agenda" fields={agendaFields} fetch={fetchAgenda} add={addAgenda} update={updateAgenda} remove={deleteAgenda} />}
          {activeTab === 'potensi' && <CrudManager collection="potensi" fields={potensiFields} fetch={fetchPotensi} add={addPotensi} update={updatePotensi} remove={deletePotensi} />}
        </div>
      </main>
    </div>
  );
}

/* ===== PROFIL EDITOR ===== */
const profilFields = [
  { key: 'nama_padukuhan', label: 'Nama Padukuhan', type: 'text' },
  { key: 'desa', label: 'Desa', type: 'text' },
  { key: 'kecamatan', label: 'Kecamatan', type: 'text' },
  { key: 'kabupaten', label: 'Kabupaten', type: 'text' },
  { key: 'provinsi', label: 'Provinsi', type: 'text' },
  { key: 'kode_pos', label: 'Kode Pos', type: 'text' },
  { key: 'deskripsi', label: 'Deskripsi', type: 'textarea' },
  { key: 'visi', label: 'Visi', type: 'textarea' },
  { key: 'misi', label: 'Misi (pisahkan dengan |)', type: 'textarea' },
  { key: 'jumlah_penduduk', label: 'Jumlah Penduduk', type: 'text' },
  { key: 'jumlah_kk', label: 'Jumlah KK', type: 'text' },
  { key: 'jumlah_rt', label: 'Jumlah RT', type: 'text' },
  { key: 'luas_wilayah', label: 'Luas Wilayah (Ha)', type: 'text' },
  { key: 'administrasi', label: 'Administrasi (pisahkan dengan |)', type: 'textarea' },
  { key: 'jam_pelayanan', label: 'Jam Pelayanan (pisahkan dengan |)', type: 'textarea' },
  { key: 'google_maps_url', label: 'Google Maps Embed URL', type: 'text' },
  { key: 'hero_image', label: 'Gambar Hero', type: 'image' },
  { key: 'about_image', label: 'Gambar Tentang', type: 'image' },
];

function ProfilEditor() {
  const [form, setForm] = useState(fallbackProfile);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile().then((data) => {
      if (data) setForm(data);
      setLoading(false);
    });
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleImage = async (key, file) => {
    if (!file) return;
    try {
      const base64 = await fileToBase64(file);
      const check = checkBlobSize(base64);
      if (!check.ok) {
        setMsg(`Gambar terlalu besar (${check.sizeKB}KB). Maks ${check.maxKB}KB.`);
        return;
      }
      handleChange(key, base64);
      setMsg('');
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveProfile(form);
      setMsg('Profil berhasil disimpan!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Gagal menyimpan: ' + err.message);
    }
    setSaving(false);
  };

  if (loading) return <div className="admin__loading">Memuat...</div>;

  return (
    <div className="admin__form-card">
      {msg && <div className={`admin__msg ${msg.includes('berhasil') ? 'admin__msg--ok' : 'admin__msg--err'}`}>{msg}</div>}
      {profilFields.map((field) => (
        <div className="admin__field" key={field.key}>
          <label>{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} rows={3} />
          ) : field.type === 'image' ? (
            <div className="admin__image-field">
              {form[field.key] && <img src={form[field.key]} alt={field.label} className="admin__image-preview" />}
              <input type="file" accept="image/*" onChange={(e) => handleImage(field.key, e.target.files[0])} />
              <p className="admin__hint">Maks ~650KB. Gambar akan dikompresi otomatis.</p>
            </div>
          ) : (
            <input type="text" value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} />
          )}
        </div>
      ))}
      <button className="admin__save-btn" onClick={handleSave} disabled={saving}>
        {saving ? 'Menyimpan...' : '💾 Simpan Profil'}
      </button>
    </div>
  );
}

/* ===== FIELD DEFINITIONS ===== */
const pengurusFields = [
  { key: 'nama', label: 'Nama', type: 'text', required: true },
  { key: 'jabatan', label: 'Jabatan', type: 'text', required: true },
  { key: 'telepon', label: 'Telepon', type: 'text' },
  { key: 'foto', label: 'Foto', type: 'image' },
  { key: 'order', label: 'Urutan', type: 'number' },
];

const galeriFields = [
  { key: 'judul', label: 'Judul', type: 'text', required: true },
  { key: 'deskripsi', label: 'Deskripsi', type: 'text' },
  { key: 'kategori', label: 'Kategori', type: 'text', required: true },
  { key: 'foto', label: 'Foto', type: 'image' },
];

const agendaFields = [
  { key: 'judul', label: 'Judul', type: 'text', required: true },
  { key: 'tanggal', label: 'Tanggal', type: 'date', required: true },
  { key: 'deskripsi', label: 'Deskripsi', type: 'textarea' },
  { key: 'lokasi', label: 'Lokasi', type: 'text' },
];

const potensiFields = [
  { key: 'nama', label: 'Nama', type: 'text', required: true },
  { key: 'deskripsi', label: 'Deskripsi', type: 'textarea' },
  { key: 'kontak', label: 'Kontak', type: 'text' },
  { key: 'foto', label: 'Foto', type: 'image' },
];

/* ===== HELPERS ===== */
function getBase64SizeKB(base64Str) {
  if (!base64Str) return 0;
  const raw = base64Str.split(',')[1] || base64Str;
  const bytes = Math.ceil((raw.length * 3) / 4);
  return (bytes / 1024).toFixed(1);
}

/* ===== GENERIC CRUD MANAGER ===== */
function CrudManager({ collection, fields, fetch: fetchFn, add: addFn, update: updateFn, remove: removeFn }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const loadItems = async () => {
    setLoading(true);
    const data = await fetchFn();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => { loadItems(); }, []);

  const resetForm = () => {
    const empty = {};
    fields.forEach((f) => {
      empty[f.key] = '';
      if (f.endKey) empty[f.endKey] = '';
    });
    setForm(empty);
    setEditing(null);
    setMsg('');
  };

  const openCreate = () => {
    resetForm();
    setEditing('new');
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setEditing(item.id);
    setMsg('');
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleImage = async (key, file) => {
    if (!file) return;
    try {
      const base64 = await fileToBase64(file);
      const check = checkBlobSize(base64);
      if (!check.ok) {
        setMsg(`Gambar terlalu besar (${check.sizeKB}KB). Maks ${check.maxKB}KB.`);
        return;
      }
      handleChange(key, base64);
      setMsg('');
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = { ...form };
      delete data.id;
      if (editing === 'new') {
        await addFn(data);
        setMsg('Data berhasil ditambahkan!');
      } else {
        await updateFn(editing, data);
        setMsg('Data berhasil diperbarui!');
      }
      await loadItems();
      setEditing(null);
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Gagal menyimpan: ' + err.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus data ini?')) return;
    try {
      await removeFn(id);
      setMsg('Data berhasil dihapus!');
      await loadItems();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Gagal menghapus: ' + err.message);
    }
  };

  if (loading) return <div className="admin__loading">Memuat...</div>;

  // Show form when editing
  if (editing !== null) {
    return (
      <div className="admin__form-card">
        <h3>{editing === 'new' ? 'Tambah Data' : 'Edit Data'}</h3>
        {msg && <div className={`admin__msg ${msg.includes('berhasil') ? 'admin__msg--ok' : 'admin__msg--err'}`}>{msg}</div>}
        {fields.map((field) => (
          <div className="admin__field" key={field.key}>
            <label>{field.label} {field.required && <span className="admin__required">*</span>}</label>
            {field.type === 'textarea' ? (
              <textarea value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} rows={3} />
            ) : field.type === 'image' ? (
              <div className="admin__image-field">
                {form[field.key] && <img src={form[field.key]} alt={field.label} className="admin__image-preview" />}
                <input type="file" accept="image/*" onChange={(e) => handleImage(field.key, e.target.files[0])} />
                <p className="admin__hint">Maks ~900KB. Gambar akan dikompresi otomatis.</p>
              </div>
            ) : field.type === 'daterange' ? (
              <div className="admin__daterange">
                <div className="admin__daterange-field">
                  <span className="admin__daterange-label">Mulai</span>
                  <input type="date" value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} />
                </div>
                <span className="admin__daterange-separator"> </span>
                <div className="admin__daterange-field">
                  <span className="admin__daterange-label">Selesai (tidak wajib)</span>
                  <input type="date" value={form[field.endKey] || ''} onChange={(e) => handleChange(field.endKey, e.target.value)} />
                </div>
              </div>
            ) : field.type === 'date' ? (
              <input type="date" value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} />
            ) : field.type === 'number' ? (
              <input type="number" value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} />
            ) : (
              <input type="text" value={form[field.key] || ''} onChange={(e) => handleChange(field.key, e.target.value)} />
            )}
          </div>
        ))}
        <div className="admin__form-actions">
          <button className="admin__save-btn" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : '💾 Simpan'}
          </button>
          <button className="admin__cancel-btn" onClick={resetForm}>Batal</button>
        </div>
      </div>
    );
  }

  // Show items list
  const displayField = fields.find(f => f.type === 'text' && f.key !== 'telepon' && f.key !== 'kontak');
  return (
    <div>
      {msg && <div className={`admin__msg ${msg.includes('berhasil') ? 'admin__msg--ok' : 'admin__msg--err'}`}>{msg}</div>}
      <button className="admin__add-btn" onClick={openCreate}>+ Tambah {collection}</button>
      <div className="admin__table-wrap">
        <table className="admin__table">
          <thead>
            <tr>
              <th>No</th>
              {fields.filter(f => f.type !== 'image' && f.type !== 'textarea').map((f) => <th key={f.key}>{f.label}</th>)}
              {fields.some(f => f.type === 'image') && <th>Foto</th>}
              {fields.some(f => f.type === 'image') && <th>Ukuran</th>}
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan={fields.filter(f => f.type !== 'image' && f.type !== 'textarea').length + (fields.some(f => f.type === 'image') ? 4 : 2)} className="admin__empty">Belum ada data. Klik tombol tambah di atas.</td></tr>
            ) : items.map((item, i) => (
              <tr key={item.id}>
                <td>{i + 1}</td>
                {fields.filter(f => f.type !== 'image' && f.type !== 'textarea').map((f) => (
                  <td key={f.key}>{item[f.key] || '-'}</td>
                ))}
                {fields.some(f => f.type === 'image') && (
                  <td>
                    {item.foto ? <img src={item.foto} alt="" className="admin__table-img" /> : '-'}
                  </td>
                )}
                {fields.some(f => f.type === 'image') && (
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {item.foto ? `${getBase64SizeKB(item.foto)} KB` : '-'}
                  </td>
                )}
                <td className="admin__actions">
                  <button className="admin__edit-btn" onClick={() => openEdit(item)}>Ubah</button>
                  <button className="admin__delete-btn" onClick={() => handleDelete(item.id)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
