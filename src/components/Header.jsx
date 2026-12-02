import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/outreach', label: 'Outreach 2026' },
  { to: '/#about', label: 'About' },
  { to: '/#activities', label: 'Activities' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/#book-promo', label: 'Join Us' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header">
      <Link to="/" className="logo-placeholder" aria-label="Al-Wustaa Charitable Foundation home" onClick={close}>
        <img src="/logo.jpeg" alt="" width="80" height="80" />
      </Link>
      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
      >
        <span></span><span></span><span></span>
      </button>
      <nav id="site-nav" className={`nav ${menuOpen ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} onClick={close}>{l.label}</Link>
        ))}
        <Link to="/#donate" className="nav-cta" onClick={close}>Donate</Link>
      </nav>
    </header>
  );
}

export default Header;
