# 🏡 Website Profil Padukuhan Ketelo

Website profil digital untuk **Padukuhan Ketelo**, Desa Tegalrejo, Kecamatan Gedangsari, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta.

🌐 **Live Website**: [ketelo-tegalrejo-gedangsari.web.app](https://ketelo-tegalrejo-gedangsari.web.app)

---

## 📋 Tentang Proyek

Website ini dibuat sebagai media informasi digital bagi masyarakat Padukuhan Ketelo. Website ini menyajikan informasi profil padukuhan, data pengurus, galeri foto, agenda kegiatan, serta potensi desa secara modern dan responsif.

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Keterangan |
|---|---|
| **React 19** | Library utama untuk membangun antarmuka pengguna (UI) |
| **Vite 8** | Build tool modern untuk development dan production build |
| **React Router DOM 7** | Navigasi halaman (routing) dalam aplikasi SPA |
| **Firebase Firestore** | Database NoSQL untuk menyimpan seluruh data website |
| **Firebase Authentication** | Sistem login admin dengan email dan password |
| **Firebase Hosting** | Hosting website statis yang cepat dan gratis |
| **React Icons** | Ikon-ikon modern untuk tampilan UI |
| **Vanilla CSS** | Styling kustom tanpa framework CSS tambahan |

---

## 📄 Fitur Website

### 🌍 Halaman Publik (Landing Page)
- **Hero Section** — Tampilan utama dengan gambar dan nama padukuhan
- **Tentang Padukuhan** — Deskripsi, visi, dan misi padukuhan
- **Statistik** — Data jumlah penduduk, KK, RT, dan luas wilayah
- **Pengurus Padukuhan** — Daftar pengurus beserta jabatan dan foto
- **Galeri Foto** — Koleksi foto kegiatan dan lingkungan padukuhan
- **Agenda Kegiatan** — Jadwal kegiatan dan acara padukuhan
- **Potensi Desa** — Potensi lokal seperti UMKM, wisata, dan sumber daya
- **Kontak & Lokasi** — Informasi kontak, jam pelayanan, dan peta Google Maps

### 🔐 Panel Admin (`/admin`)
- **Login Admin** — Autentikasi menggunakan Firebase Auth (email/password)
- **Manajemen Profil** — Edit informasi padukuhan (deskripsi, visi, misi, statistik, dll.)
- **Manajemen Pengurus** — Tambah, edit, dan hapus data pengurus
- **Manajemen Galeri** — Upload dan kelola foto galeri (otomatis kompresi ke WebP)
- **Manajemen Agenda** — Kelola jadwal kegiatan padukuhan
- **Manajemen Potensi** — Kelola data potensi desa/UMKM
- **Registrasi Admin Baru** — Buat akun admin tambahan dari dalam dashboard

---

## 📁 Struktur Proyek

```
ketelo-tegalrejo/
├── public/                  # Aset statis
├── src/
│   ├── components/          # Komponen UI halaman publik
│   │   ├── Navbar.jsx       # Navigasi
│   │   ├── Hero.jsx         # Hero section
│   │   ├── About.jsx        # Tentang padukuhan
│   │   ├── Statistics.jsx   # Data statistik
│   │   ├── Officials.jsx    # Pengurus padukuhan
│   │   ├── Gallery.jsx      # Galeri foto
│   │   ├── Activities.jsx   # Agenda kegiatan
│   │   ├── Potensi.jsx      # Potensi desa
│   │   ├── Contact.jsx      # Kontak & peta
│   │   └── Footer.jsx       # Footer
│   ├── pages/
│   │   ├── AdminLogin.jsx   # Halaman login admin
│   │   └── AdminDashboard.jsx # Dashboard admin (CRUD)
│   ├── hooks/
│   │   ├── useAuth.js       # Custom hook autentikasi
│   │   └── useFirestoreData.js # Custom hook pengambilan data Firestore
│   ├── services/
│   │   └── firestore.js     # Fungsi CRUD Firestore
│   ├── data/
│   │   └── fallback.js      # Data fallback saat Firestore belum tersedia
│   ├── firebase.js          # Konfigurasi Firebase
│   ├── App.jsx              # Komponen utama & routing
│   ├── App.css              # Stylesheet utama
│   └── main.jsx             # Entry point
├── firebase.json            # Konfigurasi Firebase Hosting & Firestore
├── firestore.rules          # Aturan keamanan Firestore
├── vite.config.js           # Konfigurasi Vite
└── package.json             # Dependencies
```

---

## 🚀 Cara Menjalankan Lokal

```bash
# 1. Clone repository
git clone https://github.com/bbbmasterlolz/ketelo-tegalrejo-v2.git

# 2. Masuk ke direktori proyek
cd ketelo-tegalrejo-v2

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev

# 5. Buka di browser
# http://localhost:5173
```

---

## 📦 Cara Deploy

```bash
# 1. Build production
npm run build

# 2. Deploy ke Firebase Hosting
firebase deploy
```

---

## 🗄️ Struktur Database Firestore

| Koleksi | Deskripsi |
|---|---|
| `siteData/profile` | Dokumen tunggal berisi profil padukuhan (nama, deskripsi, visi, misi, statistik) |
| `pengurus` | Koleksi data pengurus (nama, jabatan, foto, telepon) |
| `galeri` | Koleksi foto galeri (judul, deskripsi, foto, kategori) |
| `agenda` | Koleksi agenda kegiatan (judul, tanggal, deskripsi, lokasi) |
| `potensi` | Koleksi potensi desa (nama, deskripsi, foto, kontak) |

---

## 👤 Dibuat Oleh

**Michael Brian Supranoto**

- **Untuk**: Padukuhan Ketelo, Desa Tegalrejo, Kecamatan Gedangsari, Kabupaten Gunungkidul, DIY
- **Dalam Rangka**: Program Kerja KKN, Universitas Atma Jaya Yogyakarta (UAJY), Ignite 89, Kelompok 42


