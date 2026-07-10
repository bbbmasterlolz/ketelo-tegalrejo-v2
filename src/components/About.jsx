import { useInView } from '../hooks/useFirestoreData';

export default function About({ profile }) {
  const [ref, isInView] = useInView();
  const misiList = (profile.misi || '').split('|').filter(Boolean);

  return (
    <section className="about" id="tentang">
      <div className={`about__container ${isInView ? 'animate-in' : ''}`} ref={ref}>
        <div className="section-header">
          <p className="section-header__label">Tentang Kami</p>
          <h2 className="section-header__title">Padukuhan {profile.nama_padukuhan}</h2>
          <div className="section-header__line" />
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p className="about__desc">{profile.deskripsi}</p>

            <div className="about__visi">
              <h3>Visi</h3>
              <p>{profile.visi}</p>
            </div>

            <div className="about__misi">
              <h3>Misi</h3>
              <ol>
                {misiList.map((item, i) => (
                  <li key={i}>{item.trim()}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="about__image">
            <div className="about__image-frame">
              <img src={profile.about_image || profile.hero_image || '/mushola.webp'} alt={`Padukuhan ${profile.nama_padukuhan}`} loading="lazy" />
            </div>
            <div className="about__location-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Gedangsari, Gunungkidul</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
