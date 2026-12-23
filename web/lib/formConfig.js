// Frontend form delivery configuration.
//
// The forms send straight from the browser to a client-side email service.
// help@pennyperks.in is bound to the Web3Forms access key (or the EmailJS
// template) in the service dashboard - it is never typed by the visitor and
// never passed through our own backend.
//
// Default: Web3Forms. To switch to EmailJS set NEXT_PUBLIC_FORM_PROVIDER=emailjs
// and the three EmailJS values below.
export const FORM_PROVIDER = process.env.NEXT_PUBLIC_FORM_PROVIDER || 'web3forms';
export const FORM_KEY = process.env.NEXT_PUBLIC_FORM_KEY || '';

export const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '',
};

// Optional Cloudflare Turnstile slot. Disabled by default: leave the key empty
// and no script or widget is rendered.
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

export const MIN_FILL_MS = 2000;
export const RATE_LIMIT_MS = 30_000;
export const RATE_LIMIT_KEY = 'pp-last-send';
