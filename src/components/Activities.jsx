import React from 'react';
import { Link } from 'react-router-dom';
import { ACTIVITIES } from '../data';

function Activities() {
  return (
    <section id="activities" className="activities">
      <h2>Past Outreaches</h2>
      <p className="section-lead">Five years of free medical outreach, and the 6th is coming this December.</p>
      <div className="activity-grid">
        {ACTIVITIES.map((a) => (
          <article className="activity-card" key={a.year}>
            <Link to={`/gallery/${a.year}`}>
              <img src={`/gallery/${a.year}/${a.cover}`} alt={`${a.year} Medical Outreach by Al-Wustaa Charitable Foundation`} loading="lazy" width="400" height="220" />
            </Link>
            <p>
              <strong>{a.year}</strong> Medical Outreach at then Arrahmatul-a'lamiya, now Al-Wustaa Charitable Foundation
              <Link to={`/gallery/${a.year}`} className="see-all">See all {a.year} photos →</Link>
            </p>
          </article>
        ))}
      </div>
      <div className="btn-row"><Link className="btn btn-purple" to="/gallery">View full gallery</Link></div>
    </section>
  );
}

export default Activities;