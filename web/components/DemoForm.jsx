'use client';

import { useRef, useState } from 'react';
import {
  INDIAN_MOBILE,
  isRateLimited,
  normalisePhone,
  sendEnquiry,
} from '@/lib/sendForm';
import { MIN_FILL_MS, TURNSTILE_SITE_KEY } from '@/lib/formConfig';

const FAIL_MESSAGE = 'Something went wrong. Please try again or write to help@pennyperks.in.';

export default function DemoForm({ source = 'Website', compact = false, kind = 'enquiry' }) {
  const [form, setForm] = useState({ name: '', business: '', type: 'Restaurant', phone: '', city: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');
  const startedAt = useRef(null);

  const onChange = (e) => {
    if (startedAt.current === null) startedAt.current = Date.now();
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Honeypot: a real visitor never fills this. Pretend success, send nothing.
    if (honeypot.trim()) {
      setStatus('success');
      return;
    }
    // Minimum fill time (from the first keystroke).
    if (startedAt.current !== null && Date.now() - startedAt.current < MIN_FILL_MS) {
      setError('Please take a moment to check your details and try again.');
      return;
    }
    // One send per 30 seconds.
    if (isRateLimited()) {
      setError('Please wait 30 seconds before sending another message.');
      return;
    }

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!INDIAN_MOBILE.test(normalisePhone(form.phone))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!compact && !form.message.trim()) {
      setError('Please write a short message.');
      return;
    }

    const name = form.name.trim();
    const type = form.type;
    const subject = kind === 'demo'
      ? `Demo request from ${name} (${type})`
      : `New website enquiry from ${name} (${type})`;

    setStatus('sending');
    setError('');
    try {
      await sendEnquiry({
        subject,
        fields: {
          name,
          business: form.business.trim(),
          type,
          phone: normalisePhone(form.phone),
          city: form.city.trim(),
          email: form.email.trim() || 'Not provided',
          message: form.message.trim(),
          page_url: window.location.href,
          timestamp: new Date().toISOString(),
          source,
        },
      });
      setStatus('success');
    } catch {
      setStatus('error');
      setError(FAIL_MESSAGE);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-busy={status === 'sending'}>
      <div className={`grid gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`name-${source}`}>Name *</label>
          <input id={`name-${source}`} name="name" required value={form.name} onChange={onChange} className="field" placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`business-${source}`}>Business name</label>
          <input id={`business-${source}`} name="business" value={form.business} onChange={onChange} className="field" placeholder="Restaurant / institution name" autoComplete="organization" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`type-${source}`}>Type *</label>
          <select id={`type-${source}`} name="type" value={form.type} onChange={onChange} className="field">
            <option>Restaurant</option>
            <option>School</option>
            <option>College</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`phone-${source}`}>Phone *</label>
          <input id={`phone-${source}`} name="phone" required type="tel" inputMode="tel" value={form.phone} onChange={onChange} className="field" placeholder="+91 98765 43210" autoComplete="tel" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`city-${source}`}>City</label>
          <input id={`city-${source}`} name="city" value={form.city} onChange={onChange} className="field" placeholder="City" autoComplete="address-level2" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`email-${source}`}>Email (optional)</label>
          <input id={`email-${source}`} name="email" type="email" inputMode="email" value={form.email} onChange={onChange} className="field" placeholder="you@example.com" autoComplete="email" />
        </div>
        {!compact && (
          <div className="md:col-span-2">
            <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`message-${source}`}>Message *</label>
            <textarea id={`message-${source}`} name="message" required value={form.message} onChange={onChange} className="field min-h-[120px]" placeholder="Tell us about your outlet or campus" />
          </div>
        )}
      </div>

      {/* Honeypot - hidden from people and assistive tech, tempting to bots. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`company-website-${source}`}>Company website</label>
        <input
          id={`company-website-${source}`}
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          className="h-px w-px"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Optional Turnstile slot - disabled by default (no site key = nothing rendered). */}
      {TURNSTILE_SITE_KEY ? <div id="turnstile-slot" data-sitekey={TURNSTILE_SITE_KEY} className="cf-turnstile" /> : null}

      {error && <p role="alert" className="text-[14px] leading-6 text-[#FF8A5A]">{error}</p>}
      <div className="btn-row form-actions-sticky pt-2">
        <button type="submit" className="btn btn-primary btn-md" disabled={status === 'sending' || status === 'success'}>
          {status === 'sending' ? 'Sending…' : 'Book a free demo'} <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
      {status === 'success' && (
        <p role="status" className="form-success flex flex-wrap items-center gap-2 text-[14px] leading-6 text-[#FFB27A]">
          <span className="success-check inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current">
            <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8.5 6.5 12 13 4.5" />
            </svg>
          </span>
          Thanks. We&apos;ve received your message and will get back to you.
        </p>
      )}
    </form>
  );
}
