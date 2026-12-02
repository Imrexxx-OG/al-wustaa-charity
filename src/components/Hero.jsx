import React from 'react';
import { OUTREACH } from '../data';

function Hero() {
  return (
    <section className="hero" id="top">
      <a href="#outreach" className="hero-badge">
        <span className="pulse" /> {OUTREACH.edition} Medical Outreach: 26-27 December 2026
      </a>
      <h1>Al-Wustaa Charitable Foundation</h1>
      <p className="hero-sub">Empowering Communities, Uniting Ummah, Spreading Mercy</p>
      <p className="hero-quote" lang="ar" dir="rtl">ومن أحياها فكأنما أحيا الناس جميعا</p>
      <p className="hero-motto">SAVE LIFE, SAVE HUMANITY</p>
      <div className="btn-row">
        <a className="btn btn-gold" href="#outreach">See the 2026 Outreach</a>
        <a className="btn btn-ghost" href="#donate">Donate Now</a>
      </div>
      <video controls preload="none" playsInline>
        <source
          src="https://moccasin-wrong-prawn-350.mypinata.cloud/ipfs/bafybeifqnt5gi6zqjmp3b4fszrftmtaoyll3hq3vggfbnzch5venpoj2qa"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}

export default Hero;
