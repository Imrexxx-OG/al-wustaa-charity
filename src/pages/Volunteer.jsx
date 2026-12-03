import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle';
import { OUTREACH as O } from '../data';

const ROLES = ['Doctor', 'Nurse / Midwife', 'Pharmacist', 'Lab Scientist', 'Medical / Nursing Student', 'Registration & Crowd Management', 'Logistics & Setup', 'Media & Photography', 'Other'];
const SLOTS = ['Day One (26 Dec)', 'Day Two (27 Dec)', 'Both days'];
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const EMPTY = { name: '', phone: '', role: '', slot: 'Both days', location: '', message: '', company: '' };

export default function Volunteer() {
  usePageTitle('Volunteer | Al-Wustaa Charitable Foundation');
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^\+?\d{10,15}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid phone number, e.g. 08012345678.';
    if (!v.role) e.role = 'Please choose how you would like to help.';
    return e;
  };

    const submit = async (ev) => {
    ev.preventDefault();
    if (ENDPOINT && v.company) return; // spam trap only matters when posting to a form service
    const errs = validate();
    setErrors(errs);
    const firstBad = Object.keys(errs)[0];
    if (firstBad) {
      const el = document.getElementById(firstBad);
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el?.focus({ preventScroll: true });
      return;
    }

    const payload = { name: v.name.trim(), phone: v.phone.trim(), role: v.role, availability: v.slot, location: v.location.trim(), message: v.message.trim() };

    if (ENDPOINT) {
      setStatus('sending');
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error('bad response');
        setStatus('done');
      } catch {
        setStatus('error');
      }
    } else {
      const text = [
        `Volunteer sign-up: ${O.edition} Medical Outreach`,
        `Name: ${payload.name}`, `Phone: ${payload.phone}`, `Role: ${payload.role}`,
        `Available: ${payload.availability}`, payload.location && `Location: ${payload.location}`, payload.message && `Note: ${payload.message}`,
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/${O.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus('done');
    }
  };

  if (status === 'done') {
    return (
      <section className="page-simple">
        <h1>Jazakumullahu khayran</h1>
        <p>
          {ENDPOINT
            ? 'Your sign-up has been received. The team will contact you before the outreach.'
            : 'WhatsApp should have opened with your details. Press Send there to complete your sign-up. If it did not open, call the inquiry numbers on the outreach page.'}
        </p>
        <Link className="btn btn-purple" to="/outreach">Back to outreach details</Link>
      </section>
    );
  }

  const field = (id, label, input, hint) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {input}
      {errors[id] && <p className="error" id={`${id}-err`} role="alert">{errors[id]}</p>}
      {hint && !errors[id] && <p className="hint">{hint}</p>}
    </div>
  );
  const a11y = (id) => ({ id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-err` : undefined });

  return (
    <section className="page-simple form-page">
      <p className="eyebrow">{O.edition} Medical Outreach · {O.dates}</p>
      <h1>Volunteer with us</h1>
      <p className="section-lead">Doctors, nurses, students and helpers are all welcome. Tell us how you can help at {O.venue}.</p>

      <form onSubmit={submit} noValidate>
        {field('name', 'Full name', <input {...a11y('name')} value={v.name} onChange={set('name')} autoComplete="name" />)}
        {field('phone', 'Phone / WhatsApp number', <input {...a11y('phone')} type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" />)}
        {field('role', 'How would you like to help?',
          <select {...a11y('role')} value={v.role} onChange={set('role')}>
            <option value="">Select a role</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>)}
        {field('slot', 'Availability', <select id="slot" value={v.slot} onChange={set('slot')}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>)}
        {field('location', 'Where are you based? (optional)', <input id="location" value={v.location} onChange={set('location')} autoComplete="address-level2" />)}
        {field('message', 'Anything else? (optional)', <textarea id="message" rows="3" value={v.message} onChange={set('message')} />)}
        <div className="hp" aria-hidden="true">
          <label htmlFor="hp_check">Leave this empty</label>
          <input id="hp_check" name="hp_check" tabIndex="-1" autoComplete="off" value={v.company} onChange={set('company')} />
        </div>

        {status === 'error' && <p className="error" role="alert">Something went wrong. Please try again or call {O.phones[0]}.</p>}
        <button className="btn btn-purple" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : ENDPOINT ? 'Submit sign-up' : 'Send via WhatsApp'}
        </button>
        <p className="hint">Your details are used only to coordinate volunteers for this outreach.</p>
      </form>
    </section>
  );
}
