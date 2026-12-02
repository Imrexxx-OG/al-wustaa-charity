import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import manifest from '../gallery.json';
import usePageTitle from '../components/usePageTitle';

const YEARS = Object.keys(manifest).sort((a, b) => b - a);

function Lightbox({ year, photos, index, onClose, onIndex }) {
  const touchX = useRef(null);
  const n = photos.length;
  const go = useCallback((d) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [go, onClose]);

  useEffect(() => {
    [1, -1].forEach((d) => { new Image().src = `/gallery/${year}/${photos[(index + d + n) % n]}`; }); // preload neighbours
  }, [index, year, photos, n]);

  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${year} photo ${index + 1} of ${n}`}
      onClick={onClose}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <button className="v-close" onClick={stop(onClose)} aria-label="Close" autoFocus>✕</button>
      <button className="v-nav prev" onClick={stop(() => go(-1))} aria-label="Previous photo">‹</button>
      <img src={`/gallery/${year}/${photos[index]}`} alt={`${year} outreach photo ${index + 1}`} onClick={(e) => e.stopPropagation()} />
      <button className="v-nav next" onClick={stop(() => go(1))} aria-label="Next photo">›</button>
      <p className="v-count">{index + 1} / {n}</p>
    </div>
  );
}

export default function Gallery() {
  const { year } = useParams();
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  usePageTitle(`${year ? `${year} ` : ''}Gallery | Al-Wustaa Charitable Foundation`);
  useEffect(() => setOpen(null), [year]);

  if (!YEARS.length) {
    return <section className="page-simple"><h1>Gallery</h1><p>Photos coming soon.</p></section>;
  }
  if (!year) return <Navigate to={`/gallery/${YEARS[0]}`} replace />;
  if (!manifest[year]) return <Navigate to="/gallery" replace />;

  const photos = manifest[year];

  return (
    <section className="gallery">
      <h1>Gallery</h1>
      <p className="section-lead">Moments from our medical outreaches.</p>

      <nav className="year-tabs" aria-label="Choose a year">
        {YEARS.map((y) => (
          <Link key={y} to={`/gallery/${y}`} className={y === year ? 'active' : ''} aria-current={y === year ? 'page' : undefined}>{y}</Link>
        ))}
      </nav>

      <div className="photo-grid">
        {photos.map((name, i) => (
          <button key={name} className="thumb" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`}>
            <img src={`/gallery/${year}/thumbs/${name}`} alt={`${year} outreach photo ${i + 1}`} loading="lazy" width="240" height="240" />
          </button>
        ))}
      </div>

      {open !== null && <Lightbox year={year} photos={photos} index={open} onClose={close} onIndex={setOpen} />}
    </section>
  );
}