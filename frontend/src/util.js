// Small helpers shared by every scene.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const mix = (a, b, k) => a + (b - a) * k;
export const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
export const el = (p, h) => { p.insertAdjacentHTML('beforeend', h); return p.lastElementChild; };
export const LIME = '#adff2f', TEAL = '#22d3ee', VIO = '#a98bff', INK = '#0a0c10';

export const lang = document.documentElement.lang || 'en';
// Text inside animations: English is the key, translations come from locale/*.po through build.mjs.
export const _ = s => (window.FX_I18N || {})[s] || s;
export const nf = new Intl.NumberFormat({ en: 'en-GB', tr: 'tr-TR', es: 'es-ES', ca: 'ca-ES' }[lang] || 'en-GB', { maximumFractionDigits: 0, useGrouping: 'always' });
export const eur = n => lang === 'en' ? '€' + nf.format(n) : nf.format(n) + ' €';
export const img = f => window.FX.img + f;
