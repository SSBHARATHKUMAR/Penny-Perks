'use client';

import { useState } from 'react';
import { COMPANY } from '@/lib/content';

export default function DemoForm({ source = 'Website', compact = false }) {
  const [form, setForm] = useState({ name: '', business: '', type: 'Restaurant', phone: '', city: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.business || !form.phone || !form.city) {
      setError(`Something went wrong. Please try again or write to ${COMPANY.emails.hello}.`);
      return;
    }
    const subject = encodeURIComponent(`Demo request — ${form.business || form.name} (${source})`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nType: ${form.type}\nPhone: ${form.phone}\nCity: ${form.city}\n\nMessage:\n${form.message}\n\nSource: ${source}`
    );
    window.location.href = `mailto:${COMPANY.emails.sales}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const firstName = form.name.trim().split(/\s+/)[0] || 'there';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`name-${source}`}>Name *</label>
          <input id={`name-${source}`} name="name" required value={form.name} onChange={onChange} className="field" placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`business-${source}`}>Business name *</label>
          <input id={`business-${source}`} name="business" required value={form.business} onChange={onChange} className="field" placeholder="Restaurant / institution name" autoComplete="organization" />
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
          <input id={`phone-${source}`} name="phone" required type="tel" inputMode="tel" value={form.phone} onChange={onChange} className="field" placeholder="+91" autoComplete="tel" />
        </div>
        <div className={compact ? '' : 'md:col-span-2'}>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`city-${source}`}>City *</label>
          <input id={`city-${source}`} name="city" required value={form.city} onChange={onChange} className="field" placeholder="City" autoComplete="address-level2" />
        </div>
        {!compact && showMessage && (
          <div className="md:col-span-2">
            <label className="mb-2 block hud text-[#8A8A8A]" htmlFor={`message-${source}`}>Message</label>
            <textarea id={`message-${source}`} name="message" value={form.message} onChange={onChange} className="field min-h-[120px]" placeholder="Tell us about your outlet or campus" />
          </div>
        )}
      </div>
      {!compact && !showMessage && (
        <button type="button" onClick={() => setShowMessage(true)} className="inline-flex min-h-[44px] items-center text-[14px] text-[#8A8A8A] underline underline-offset-4 hover:text-paper">
          Add a message
        </button>
      )}
      {error && <p role="alert" className="text-[14px] text-[#FF8A5A]">{error}</p>}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="pill pill-solid">
          Book a free demo <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
      {sent && (
        <p className="flex flex-wrap items-center gap-2 text-[14px] text-[#9FC4FF]">
          Thanks, {firstName}. We&apos;ll call you within one working day.
          <span className="placeholder-chip">[confirm response time]</span>
        </p>
      )}
    </form>
  );
}
