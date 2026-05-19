export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,40 C360,100 720,0 1080,60 C1260,90 1380,40 1440,50 L1440,0 L0,0 Z" fill="var(--color-bg)" />
        </svg>
      </div>
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__about">
            <div className="footer__logo">
              <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" fill="currentColor" opacity="0.2" />
                <path d="M16 42 L32 18 L48 42 Z" fill="currentColor" opacity="0.6" />
                <path d="M22 42 L32 26 L42 42 Z" fill="currentColor" opacity="0.4" />
              </svg>
              <span>Padukuhan {profile.nama_padukuhan}</span>
            </div>
            <p>
              Desa {profile.desa}, Kecamatan {profile.kecamatan}, Kabupaten {profile.kabupaten},{' '}
              {profile.provinsi}
            </p>
          </div>
          <div className="footer__links">
            <h4>Navigasi</h4>
            <ul>
              {[
                ['beranda', 'Beranda'],
                ['tentang', 'Tentang'],
                ['perangkat', 'Perangkat'],
                ['galeri', 'Galeri'],
                ['kegiatan', 'Kegiatan'],
                ['kontak', 'Kontak'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__info">
            <h4>Informasi</h4>
            <ul>
              <li>Kode Pos: {profile.kode_pos}</li>
              <li>Kecamatan {profile.kecamatan}</li>
              <li>Kabupaten {profile.kabupaten}</li>
              <li>{profile.provinsi}</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; {year} Padukuhan {profile.nama_padukuhan}. Hak cipta dilindungi.</p>
          <p className="footer__credit">
            Dibuat dengan ❤️ untuk Padukuhan {profile.nama_padukuhan}
          </p>
        </div>
      </div>
    </footer>
  );
}
