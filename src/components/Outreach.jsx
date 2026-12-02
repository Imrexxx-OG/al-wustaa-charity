import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { OUTREACH as O } from '../data';

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    over: diff === 0,
    d: Math.floor(diff / 864e5),
    h: Math.floor((diff / 36e5) % 24),
    m: Math.floor((diff / 6e4) % 60),
    s: Math.floor((diff / 1e3) % 60),
  };
}

function Outreach({ standalone = false }) {
  const Title = standalone ? 'h1' : 'h2';
  const { over, d, h, m, s } = useCountdown(O.startsAt);
  const dialogRef = useRef(null);

  const calendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(`${O.edition} ${O.title}`)}` +
    '&dates=20261226/20261228' +
    `&location=${encodeURIComponent(O.venue)}` +
    `&details=${encodeURIComponent(`Al-Wustaa Charitable Foundation with ${O.partner}. Guest lecturer: ${O.lecturer}.`)}`;

  const shareUrl =
    'https://wa.me/?text=' +
    encodeURIComponent(
      `${O.edition} ${O.title}\n${O.dates}\n${O.venue}\nFree medical consultations. Details: ${window.location.origin}/outreach`
    );

  return (
    <section id="outreach" className="outreach">
      <div className="outreach-inner">
        <div className="outreach-poster">
          <button
            className="poster-btn"
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Enlarge the 2026 outreach poster"
          >
            <img
              src={O.poster}
              alt={`Poster: ${O.edition} ${O.title}, ${O.dates}, ${O.venue}. Free medical consultations and public lecture by ${O.lecturer}.`}
              width="1080"
              height="810"
            />
            <span className="zoom-hint">Tap to enlarge</span>
          </button>
          <dialog ref={dialogRef} className="lightbox" onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}>
            <img src={O.poster} alt={`Full poster: ${O.edition} ${O.title}`} />
            <button className="lightbox-close" onClick={() => dialogRef.current.close()}>Close</button>
          </dialog>
        </div>

        <div className="outreach-info">
          <p className="eyebrow">{O.subtitle}</p>
          <Title>{O.edition} {O.title}</Title>
          <p className="meta">📅 {O.dates}</p>
          <p className="meta">📍 {O.venue}</p>
          <p className="meta small">In collaboration with {O.partner}</p>

          {over ? (
            <p className="countdown-live">The outreach is underway. May Allah accept it.</p>
          ) : (
            <div className="countdown" role="timer" aria-label="Time until the outreach begins">
              {[['Days', d], ['Hours', h], ['Mins', m], ['Secs', s]].map(([label, v]) => (
                <div key={label}><strong>{String(v).padStart(2, '0')}</strong><span>{label}</span></div>
              ))}
            </div>
          )}

          <div className="days">
            {O.days.map((x) => (
              <div className="day" key={x.label}>
                <h3>{x.label} <small>{x.date}</small></h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>

          <p className="lecturer"><strong>Guest lecturer:</strong> {O.lecturer}</p>
          <p className="theme"><strong>Theme:</strong> {O.theme}</p>

          <div className="btn-row">
            <a className="btn btn-purple" href="#donate">Support the Outreach</a>
            <Link className="btn btn-gold" to="/volunteer">Volunteer</Link>
            <a className="btn btn-outline" href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
            <a className="btn btn-outline" href={shareUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          </div>

          <p className="inquiries">
            Inquiries:{' '}
            {O.phones.map((p, i) => (
              <span key={p}><a href={`tel:${p}`}>{p}</a>{i < O.phones.length - 1 ? ' · ' : ''}</span>
            ))}
          </p>
          {!standalone && <p className="inquiries"><Link to="/outreach">Full details and share page →</Link></p>}
        </div>
      </div>
    </section>
  );
}

export default Outreach;
