import { useInView, useCounter } from '../hooks/useFirestoreData';

function StatCard({ icon, value, label, suffix, active }) {
  const count = useCounter(value, 2000, 0, active);

  return (
    <div className="stat-card">
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__value">
        {typeof count === 'number' ? count.toLocaleString('id-ID') : value}
        {suffix && <span className="stat-card__suffix">{suffix}</span>}
      </div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}

export default function Statistics({ profile }) {
  const [ref, isInView] = useInView();

  const stats = [
    {
      label: 'Jumlah Penduduk',
      value: profile.jumlah_penduduk,
      suffix: ' Jiwa',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      label: 'Kepala Keluarga',
      value: profile.jumlah_kk,
      suffix: ' KK',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      label: 'Rukun Tetangga',
      value: profile.jumlah_rt,
      suffix: ' RT',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      ),
    },
    {
      label: 'Luas Wilayah',
      value: profile.luas_wilayah,
      suffix: ' Ha',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>
      ),
    },
  ];

  return (
    <section className="statistics" id="statistik" ref={ref}>
      <div className="statistics__bg-pattern" />
      <div className={`statistics__container ${isInView ? 'animate-in' : ''}`}>
        <div className="section-header section-header--light">
          <p className="section-header__label">Data Padukuhan</p>
          <h2 className="section-header__title">Padukuhan {profile.nama_padukuhan} dalam Angka</h2>
          <div className="section-header__line" />
        </div>
        <div className="statistics__grid">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} active={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
