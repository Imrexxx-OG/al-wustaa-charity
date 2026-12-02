import React, { useState } from 'react';
import { ACCOUNTS, BANK } from '../data';

function Donations() {
  const [copied, setCopied] = useState(null);

  const copy = async (number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      window.prompt('Copy the account number:', number);
    }
  };

  return (
    <section id="donate" className="donations">
      <h2>Support Our Cause</h2>
      <p>
        Your donations fund free medical care, education and humanitarian support, including the 6th Medical Outreach this December.
        Pick an account below and tap to copy the number.
      </p>
      <div className="account-grid">
        {ACCOUNTS.map((a) => (
          <div className={`account-card ${a.featured ? 'featured' : ''}`} key={a.code}>
            {a.featured && <span className="tag">For the 2026 Outreach</span>}
            <h3>{a.currency} Account <small>{a.code}</small></h3>
            <p className="acct-number">{a.number}</p>
            <p className="acct-meta">{BANK.name}<br />{BANK.accountName}</p>
            <button className="btn btn-purple copy-btn" onClick={() => copy(a.number)} aria-live="polite">
              {copied === a.number ? 'Copied ✓' : 'Copy account number'}
            </button>
          </div>
        ))}
      </div>
      <p className="trust">Registered with the CAC (RC: 7407091). Always confirm the account name reads "Al-Wustaa Charitable Foundation" before sending.</p>
    </section>
  );
}

export default Donations;
