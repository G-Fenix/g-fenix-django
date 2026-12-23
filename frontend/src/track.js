// Horizontal panels driven by vertical scroll, on desktop and on phones.
// Backgrounds, stars and content are three layers so the stars stay still while colours slide past.
import { $, $$, cl, ss, img } from './util.js';

const COL = { lime: '#adff2f', teal: '#22d3ee', violet: '#a98bff', white: '#ffffff', dark: '#080a0f', ice: '#dfe7ff' };

export default function track(w, still, gsap) {
  const v = $('.wk-v', w), t = $('.wk-t', w), P = $$('.pn', w), n = P.length;
  P.forEach(p => p.classList.toggle('dk', p.dataset.c === 'dark'));
  if (still) { w.classList.add('plain'); P.forEach(p => { p.style.background = COL[p.dataset.c]; p.style.setProperty('--e', 0); p.style.setProperty('--q', 1); }); cine(P, () => .5); return; }
  const bg = document.createElement('div'); bg.className = 'wk-bg'; bg.innerHTML = P.map(p => `<i class="${p.dataset.c === 'dark' ? 'dk' : ''}" style="background:${COL[p.dataset.c]}"></i>`).join(''); const sky = document.createElement('canvas'); sky.className = 'sky'; v.prepend(bg, sky);
  // data-split (desktop): the left half drops in from above while the right half slides in from the right
  const halves = 'split' in w.dataset ? ['hl', 'hr'].map(c => { const d = document.createElement('div'); d.className = c; d.innerHTML = `<div>${bg.innerHTML}</div>`; $$('i', d).forEach((e, i) => e.style.setProperty('--i', i)); bg.after(d); return d.firstChild; }) : null; let split = false;
  const hold = P.map(p => +p.dataset.hold || .6), U = hold.reduce((a, b) => a + b, 0) + n - 1, start = []; hold.reduce((a, h, i) => (start[i] = a, a + h + 1), 0);
  const per = () => innerWidth < 900 ? 75 : 95; const size = () => { split = !!halves && innerWidth >= 900; w.classList.toggle('sp', split); w.style.height = 100 + U * per() + 'svh'; }; size(); let lw = innerWidth; addEventListener('resize', () => { if (lw !== innerWidth) { lw = innerWidth; size(); } });
  const pips = $('.pips', w), B = pips ? $$('button', pips) : []; const go = i => { const H = w.offsetHeight - v.offsetHeight; scrollTo({ top: w.getBoundingClientRect().top + scrollY + (start[i] + hold[i] * .3) / U * H, behavior: 'smooth' }); }; B.forEach((b, i) => { b.onclick = () => go(i); });
  t.addEventListener('focusin', e => { const i = P.indexOf(e.target.closest('.pn')); if (i >= 0 && i !== cur && e.target.matches(':focus-visible')) go(i); v.scrollLeft = 0; });
  let u = 0, x = 0, cur = -1; const q = P.map(() => 0);
  // which colour is behind a given x: the star field asks, so its dots stay readable
  (window.gfSkies ||= []).push({ cv: sky, light: px => P[cl(Math.floor(px / innerWidth + x), 0, n - 1)].dataset.c !== 'dark' });
  const film = cine(P, i => q[i]);
  gsap.ticker.add(() => {
    const r = w.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return; const to = cl(-r.top / (r.height - v.offsetHeight)) * U; u += (to - u) * .16; if (Math.abs(to - u) < .0004) u = to;
    x = 0; for (let i = 0; i < n; i++) { q[i] = cl((u - start[i]) / hold[i]); if (i < n - 1) x += ss(0, 1, u - start[i] - hold[i]); }
    bg.style.transform = `translate3d(${-x * 100}vw,0,0)`; t.style.transform = split ? 'none' : bg.style.transform; if (split) { halves[0].style.transform = `translate3d(0,${x * 100}%,0)`; halves[1].style.transform = `translate3d(${-x * 50}vw,0,0)`; }
    P.forEach((p, i) => { const e = x - i; if (split || Math.abs(e) < 1.2) { p.style.setProperty('--e', e.toFixed(4)); p.style.setProperty('--q', q[i].toFixed(4)); } p.classList.toggle('in', Math.abs(e) < .5); });
    const k = Math.round(x); if (k !== cur) { cur = k; B.forEach((b, i) => b.setAttribute('aria-current', i === k)); w.classList.toggle('on-dark', P[k].dataset.c === 'dark'); } B.forEach((b, i) => b.style.setProperty('--w', (i < k ? 1 : i === k ? q[i] : 0) * 100 + '%')); film(x);
  });
}

// The "3D cinematic" panel: a film of a computer taken apart plays on the laptop's own screen.
function cine(P, get) {
  const i = P.findIndex(p => $('canvas.film', p)); if (i < 0) return () => { }; const p = P[i], cv = $('canvas.film', p), c = cv.getContext('2d'), N = 46, F = [], caps = $$('.ph3>*', p), lap = $('.lap', p); let on = false, last = -1;
  const load = () => { on = true; for (let k = 0; k < N; k++) { const m = F[k] = new Image(); m.onload = () => { last = -1; if (get(i) === .5) draw(); }; m.src = img(`pc/${k}.webp`); } };
  const draw = () => {
    const q = get(i), f = q < .5 ? ss(.04, .42, q) * (N - 1) : N - 1 - ss(.52, .9, q) * (N - 1) * .64; let k = Math.round(f); const s = Math.min(caps.length - 1, Math.floor(q * caps.length * .999)); caps.forEach((e, j) => e.classList.toggle('on', j === s)); lap.style.setProperty('--z', ss(.02, .4, q) * (1 - ss(.86, 1, q) * .6));
    while (k > 0 && !(F[k] && F[k].complete && F[k].naturalWidth)) k--; const m = F[k], key = k + '|' + cv.clientWidth; if (!m || !m.naturalWidth || key === last) return; last = key; const d = Math.min(devicePixelRatio, 2), W = cv.width = cv.clientWidth * d, H = cv.height = cv.clientHeight * d, z = Math.max(W / m.naturalWidth, H / m.naturalHeight); c.drawImage(m, (W - m.naturalWidth * z) / 2, (H - m.naturalHeight * z) / 2, m.naturalWidth * z, m.naturalHeight * z);
  };
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '1200px' }).observe(p.closest('.wk')); draw();
  return x => { if (on && Math.abs(x - i) < 1.1) draw(); };
}
