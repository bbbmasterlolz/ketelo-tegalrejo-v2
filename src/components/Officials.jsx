import { useInView } from '../hooks/useFirestoreData';

export default function Officials({ pengurus }) {
  const [ref, isInView] = useInView();

  return (
    <section className="officials" id="perangkat">
      <div className={`officials__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Perangkat Padukuhan</p>
          <h2 className="section-header__title">Pengurus & Perangkat</h2>
          <div className="section-header__line" />
        </div>

        <div className="officials__grid">
          {pengurus.map((p, i) => (
            <div className="official-card" key={p.id || i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="official-card__image">
                <img src={p.foto} alt={p.nama} loading="lazy" />
                <div className="official-card__overlay">
                  {p.telepon && (
                    <span className="official-card__phone">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      {p.telepon}
                    </span>
                  )}
                </div>
              </div>
              <div className="official-card__info">
                <h3>{p.nama}</h3>
                <p>{p.jabatan}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
