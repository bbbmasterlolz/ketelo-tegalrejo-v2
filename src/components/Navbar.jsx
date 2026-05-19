import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'statistik', label: 'Data' },
    { id: 'perangkat', label: 'Perangkat' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kegiatan', label: 'Kegiatan' },
    { id: 'potensi', label: 'Potensi' },
    { id: 'kontak', label: 'Kontak' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__container">
        <button className="navbar__logo" onClick={() => scrollTo('beranda')}>
          <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="30" fill="currentColor" opacity="0.2" />
            <path d="M16 42 L32 18 L48 42 Z" fill="currentColor" opacity="0.6" />
            <path d="M22 42 L32 26 L42 42 Z" fill="currentColor" opacity="0.4" />
          </svg>
          <span>Padukuhan Ketelo</span>
        </button>

        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.id}>
              <button onClick={() => scrollTo(link.id)}>{link.label}</button>
            </li>
          ))}
          <li>
            <Link to="/login" className="navbar__admin-link" onClick={() => setMenuOpen(false)}>Admin</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
