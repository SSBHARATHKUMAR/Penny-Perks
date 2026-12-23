'use client';

import { useRef, useState } from 'react';
import { isRateLimited, sendEnquiry } from '@/lib/sendForm';
import { MIN_FILL_MS } from '@/lib/formConfig';

const FAIL_MESSAGE = 'Something went wrong. Please try again or write to help@pennyperks.in.';

export default function LmsEarlyAccessForm() {
  const [form, setForm] = useState({ institution: '', contact: '', books: '', students: '' });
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
    if (honeypot.trim()) {
      setStatus('success');
      return;
    }
    if (startedAt.current !== null && Date.now() - startedAt.current < MIN_FILL_MS) {
      setError('Please take a moment to check your details and try again.');
      return;
    }
    if (isRateLimited()) {
      setError('Please wait 30 seconds before sending another message.');
      return;
    }
    if (!form.institution.trim() || !form.contact.trim()) {
      setError('Please add your institution name and a contact.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      await sendEnquiry({
        subject: `LMS early access from ${form.institution.trim()}`,
        fields: {
          name: form.contact.trim(),
          institution: form.institution.trim(),
          contact: form.contact.trim(),
          books: form.books,
          students: form.students,
          page_url: window.location.href,
          timestamp: new Date().toISOString(),
          source: 'LMS early access',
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
      <div className="grid gap-4">
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor="lms-institution">Institution name</label>
          <input id="lms-institution" name="institution" required value={form.institution} onChange={onChange} className="field" autoComplete="organization" />
        </div>
        <div>
          <label className="mb-2 block hud text-[#8A8A8A]" htmlFor="lms-contact">Contact</label>
          <input id="lms-contact" name="contact" required value={form.contact} onChange={onChange} className="field" autoComplete="email" inputMode="email" placeholder="name@institution.edu" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block hud text-[#8A8A8A]" htmlFor="lms-books">Number of books</label>
            <input id="lms-books" name="books" inputMode="numeric" value={form.books} onChange={onChange} className="field" />
          </div>
          <div>
            <label className="mb-2 block hud text-[#8A8A8A]" htmlFor="lms-students">Number of students</label>
            <input id="lms-students" name="students" inputMode="numeric" value={form.students} onChange={onChange} className="field" />
          </div>
        </div>
      </div>

      {/* Honeypot - hidden from people and assistive tech, tempting to bots. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="lms-company-website">Company website</label>
        <input id="lms-company-website" name="company_website" tabIndex={-1} autoComplete="off" className="h-px w-px" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {error && <p role="alert" className="text-[14px] leading-6 text-[#FF8A5A]">{error}</p>}
      <div className="btn-row form-actions-sticky">
        <button type="submit" className="btn btn-primary btn-md" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Join the early access list'} <span className="arrow" aria-hidden="true">→</span>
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
