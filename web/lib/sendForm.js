import {
  EMAILJS,
  FORM_KEY,
  FORM_PROVIDER,
  RATE_LIMIT_KEY,
  RATE_LIMIT_MS,
} from './formConfig';

// Shared client-side sender used by every form on the site.
// Web3Forms (default) or EmailJS (documented alternative), straight from the
// browser. No mailto:, no navigation, no request to our own backend.

export const INDIAN_MOBILE = /^[6-9]\d{9}$/;

export function normalisePhone(value) {
  return String(value || '').replace(/[^\d]/g, '').replace(/^91(?=\d{10}$)/, '');
}

export function isRateLimited() {
  try {
    const last = Number(window.localStorage.getItem(RATE_LIMIT_KEY) || 0);
    return Date.now() - last < RATE_LIMIT_MS;
  } catch {
    return false;
  }
}

function markSent() {
  try {
    window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    /* storage can be unavailable - the in-session guard still applies */
  }
}

export async function sendEnquiry({ subject, fields }) {
  if (FORM_PROVIDER === 'emailjs') {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS.serviceId,
        template_id: EMAILJS.templateId,
        user_id: EMAILJS.publicKey,
        template_params: { subject, ...fields },
      }),
    });
    if (!res.ok) throw new Error(`EmailJS responded ${res.status}`);
    markSent();
    return;
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: FORM_KEY,
      subject,
      from_name: fields.name || fields.institution || 'Website visitor',
      ...fields,
    }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok || data.success === false) {
    throw new Error(data.message || `Web3Forms responded ${res.status}`);
  }
  markSent();
}
