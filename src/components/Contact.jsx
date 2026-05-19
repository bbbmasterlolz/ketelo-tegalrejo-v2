import { useInView } from '../hooks/useFirestoreData';

export default function Contact({ profile }) {
  const [ref, isInView] = useInView();
  const administrasiLines = (profile.administrasi || '').split('|').filter(Boolean);
  const pelayananLines = (profile.jam_pelayanan || '').split('|').filter(Boolean);
  const mapsUrl = profile.google_maps_url || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31625.5!2d110.55!3d-7.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a44b5bb85c8c1%3A0x4027a76e355a0f0!2sGedangsari%2C+Gunungkidul+Regency!5e0!3m2!1sen!2sid!4v1';

  return (
    <section className="contact" id="kontak">
      <div className={`contact__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Hubungi Kami</p>
          <h2 className="section-header__title">Kontak &amp; Lokasi</h2>
          <div className="section-header__line" />
        </div>
        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__card">
              <div className="contact__card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4>Alamat</h4>
                <p>Padukuhan {profile.nama_padukuhan}, Desa {profile.desa}</p>
                <p>Kecamatan {profile.kecamatan}, Kabupaten {profile.kabupaten}</p>
                <p>{profile.provinsi} {profile.kode_pos}</p>
              </div>
            </div>
            <div className="contact__card">
              <div className="contact__card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <polyline points="2 7 12 13 22 7" />
                </svg>
              </div>
              <div>
                <h4>Administrasi</h4>
                {administrasiLines.map((line, i) => (<p key={i}>{line.trim()}</p>))}
              </div>
            </div>
            <div className="contact__card">
              <div className="contact__card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h4>Jam Pelayanan</h4>
                {pelayananLines.map((line, i) => (<p key={i}>{line.trim()}</p>))}
              </div>
            </div>
          </div>
          <div className="contact__map">
            <iframe
              title={`Lokasi Padukuhan ${profile.nama_padukuhan}`}
              src={mapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
