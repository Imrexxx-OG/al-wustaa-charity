import React from 'react';
import { Link } from 'react-router-dom';

const SOCIALS = [
  { label: 'X', href: 'https://x.com/AlwustaaFound_n' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/17X3L8Gj3R/' },
  { label: 'Instagram', href: 'https://www.instagram.com/alwustaacharitablefoundation/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@AL-WUSTAACHARITABLEFOUNDATION' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@alwustaafoundation?lang=en' },
];

const EMAIL = 'alwustaacharitablefoundation3@gmail.com';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-name">Al-Wustaa Charitable Foundation</p>
          <p className="footer-motto">
            SAVE LIFE, SAVE HUMANITY
          </p>
          <p className="footer-ayah" lang="ar" dir="rtl">ومن أحياها فكأنما أحيا الناس جميعا</p>
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h3>Quick links</h3>
          <Link to="/outreach">Outreach 2026</Link>
          <Link to="/volunteer">Volunteer</Link>
          <Link to="/#donate">Donate</Link>
          <Link to="/#about">About us</Link>
        </nav>

        <div className="footer-col">
          <h3>Contact</h3>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href="tel:08036267850">08036267850</a>
          <a href="tel:08065799137">08065799137</a>
        </div>
      </div>

      <ul className="socials" aria-label="Follow us on social media">
        {SOCIALS.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          </li>
        ))}
      </ul>

      <p className="footer-legal">
        © {new Date().getFullYear()} Al-Wustaa Charitable Foundation · RC: 7407091
      </p>
    </footer>
  );
}

export default Footer;