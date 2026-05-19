import { useState } from 'react';
import { useInView } from '../hooks/useFirestoreData';

export default function Gallery({ galeri }) {
  const [ref, isInView] = useInView();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [lightbox, setLightbox] = useState(null);

  const categories = ['Semua', ...new Set(galeri.map((g) => g.kategori).filter(Boolean))];
  const filtered = activeFilter === 'Semua' ? galeri : galeri.filter((g) => g.kategori === activeFilter);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i > 0 ? i - 1 : filtered.length - 1));
  const next = () => setLightbox((i) => (i < filtered.length - 1 ? i + 1 : 0));

  return (
    <section className="gallery" id="galeri">
      <div className={`gallery__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Galeri Foto</p>
          <h2 className="section-header__title">Dokumentasi Kegiatan</h2>
          <div className="section-header__line" />
        </div>

        <div className="gallery__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter-btn ${activeFilter === cat ? 'gallery__filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filtered.map((item, i) => (
            <div className="gallery__item" key={item.id || i} onClick={() => openLightbox(i)} style={{ animationDelay: `${i * 0.05}s` }}>
              <img src={item.foto} alt={item.judul} loading="lazy" />
              <div className="gallery__item-overlay">
                <h4>{item.judul}</h4>
                <p>{item.deskripsi}</p>
                <span className="gallery__item-badge">{item.kategori}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox__close" onClick={closeLightbox} aria-label="Tutup">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <button className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Sebelumnya">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <img src={filtered[lightbox]?.foto} alt={filtered[lightbox]?.judul} />
            <button className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Selanjutnya">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
            <div className="lightbox__info">
              <h3>{filtered[lightbox]?.judul}</h3>
              <p>{filtered[lightbox]?.deskripsi}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
