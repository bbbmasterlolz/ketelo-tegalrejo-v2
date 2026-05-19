import { useInView } from '../hooks/useFirestoreData';

export default function Potensi({ potensi }) {
  const [ref, isInView] = useInView();

  return (
    <section className="potensi" id="potensi">
      <div className={`potensi__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Potensi Desa</p>
          <h2 className="section-header__title">UMKM &amp; Potensi Lokal</h2>
          <div className="section-header__line" />
        </div>

        <div className="potensi__grid">
          {potensi.map((item, i) => (
            <div className="potensi-card" key={item.id || i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="potensi-card__image">
                <img src={item.foto} alt={item.nama} loading="lazy" />
              </div>
              <div className="potensi-card__body">
                <h3>{item.nama}</h3>
                <p>{item.deskripsi}</p>
                {item.kontak && (
                  <div className="potensi-card__contact">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{item.kontak}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
