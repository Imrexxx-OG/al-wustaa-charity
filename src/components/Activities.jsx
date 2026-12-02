import React from 'react';
import { ACTIVITIES } from '../data';

function Activities() {
  return (
    <section id="activities" className="activities">
      <h2>Our Activities</h2>
      <p className="section-lead">Five years of medical outreach, and counting.</p>
      <div className="activity-grid">
        {ACTIVITIES.map((a) => (
          <article className="activity-card" key={a.year}>
            <img src={a.img} alt={`${a.year} Medical Outreach by Al-Wustaa Charitable Foundation`} loading="lazy" width="400" height="220" />
            <p>
              <strong>{a.year}</strong> Medical Outreach at then Arrahmatul-a'lamiya, now Al-Wustaa Charitable Foundation
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Activities;
