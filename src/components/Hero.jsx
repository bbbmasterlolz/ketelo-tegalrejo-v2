export default function Hero({ profile }) {
  const scrollDown = () => {
    const el = document.getElementById('tentang');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="beranda">
      <div className="hero__bg">
        <img src={profile.hero_image || '/hero.webp'} alt={`Pemandangan Padukuhan ${profile.nama_padukuhan}`} />
      </div>
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__welcome">Selamat Datang di</p>
        <h1 className="hero__title">
          Padukuhan <span>{profile.nama_padukuhan || 'Ketelo'}</span>
        </h1>
        <p className="hero__subtitle">
          Desa {profile.desa}, Kecamatan {profile.kecamatan}, Kabupaten {profile.kabupaten}
        </p>
        <p className="hero__tagline">{profile.provinsi}</p>
      </div>
      <button className="hero__scroll" onClick={scrollDown} aria-label="Scroll ke bawah">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </button>
    </section>
  );
}
