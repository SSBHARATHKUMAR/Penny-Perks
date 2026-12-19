'use client';

import { useState } from 'react';
import { COMPANY } from '@/lib/content';

export default function LmsEarlyAccessForm() {
  const [form, setForm] = useState({ institution: '', contact: '', books: '', students: '' });
  const [sent, setSent] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`LMS early access — ${form.institution || 'Penny Perks'}`);
    const body = encodeURIComponent(
      `Institution: ${form.institution}\nContact: ${form.contact}\nNumber of books: ${form.books}\nNumber of students: ${form.students}`
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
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
      <button type="submit" className="pill pill-solid">
        Join the early access list <span className="arrow" aria-hidden="true">→</span>
      </button>
      {sent && <p className="text-[14px] text-[#9FC4FF]">Opening your email app.</p>}
    </form>
  );
}
