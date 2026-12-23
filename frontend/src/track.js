// Horizontal panels driven by vertical scroll, on desktop and on phones.
// Colours, the background light and content are three layers, so the light stays still while colours slide past.
import { $, $$, cl, ss, img } from './util.js';

const COL = { lime: '#adff2f', teal: '#22d3ee', violet: '#a98bff', white: '#ffffff', dark: '#080a0f', ice: '#dfe7ff' };

export default function track(w, still, gsap) {
  const v = $('.wk-v', w), t = $('.wk-t', w), P = $$('.pn', w), n = P.length;
  P.forEach(p => p.classList.toggle('dk', p.dataset.c === 'dark'));
  if (still) { w.classList.add('plain'); P.forEach(p => { p.style.background = COL[p.dataset.c]; p.style.setProperty('--e', 0); p.style.setProperty('--q', 1); }); cine(P, () => .5); return; }
  const bg = document.createElement('div'); bg.className = 'wk-bg'; bg.innerHTML = P.map(p => `<i class="${p.dataset.c === 'dark' ? 'dk' : ''}" style="background:${COL[p.dataset.c]}"></i>`).join(''); const sky = document.createElement('canvas'); sky.className = 'sky'; v.prepend(bg, sky);
  // data-split: the text half drops in from above while the picture half slides in from the right.
  // Desktop: text left, picture right. Phones: picture on top, text below; --sl is the line between them.
  const halves = 'split' in w.dataset ? ['hl', 'hr'].map(c => { const d = document.createElement('div'); d.className = c; d.innerHTML = `<div>${bg.innerHTML}</div>`; $$('i', d).forEach((e, i) => e.style.setProperty('--i', i)); bg.after(d); return d.firstChild; }) : null; let split = false;
  const hold = P.map(p => +p.dataset.hold || .6), U = hold.reduce((a, b) => a + b, 0) + n - 1, start = []; hold.reduce((a, h, i) => (start[i] = a, a + h + 1), 0);
  const per = () => innerWidth < 900 ? 75 : 95; let sl = 0; const size = () => {
    split = !!halves; w.classList.toggle('sp', split); w.style.height = 100 + U * per() + 'svh'; sl = 0;
    if (split && innerWidth < 900) { // the text gets the room it needs, the picture takes the rest
      const H = v.offsetHeight, need = Math.max(...P.map(p => { const c = [...$('.tx', p).children]; return c[c.length - 1].getBoundingClientRect().bottom - c[0].getBoundingClientRect().top; }));
      sl = Math.round(cl(H - need - 16 - 88, H * .34, H * .56)); w.style.setProperty('--sl', sl + 'px');
    }
  }; size(); let lw = innerWidth; addEventListener('resize', () => { if (lw !== innerWidth) { lw = innerWidth; size(); } }); document.fonts.ready.then(size);
  const pips = $('.pips', w), B = pips ? $$('button', pips) : []; const go = i => { const H = w.offsetHeight - v.offsetHeight; scrollTo({ top: w.getBoundingClientRect().top + scrollY + (start[i] + hold[i] * .3) / U * H, behavior: 'smooth' }); }; B.forEach((b, i) => { b.onclick = () => go(i); });
  t.addEventListener('focusin', e => { const i = P.indexOf(e.target.closest('.pn')); if (i >= 0 && i !== cur && e.target.matches(':focus-visible')) go(i); v.scrollLeft = 0; });
  let u = 0, x = 0, cur = -1; const q = P.map(() => 0);
  // which colour is behind a given x: the background light, the navbar and the cursor ask
  const at = (px, py = 0) => { const W = innerWidth, H = v.offsetHeight; return P[cl(!split || py < sl ? Math.floor(px / W + x) : sl ? Math.ceil(x - (py - sl) / (H - sl)) : !split ? Math.floor(px / W + x) : px < W / 2 ? Math.ceil(x - py / H) : Math.floor(px / W * 2 - 1 + x), 0, n - 1)].dataset.c; };
  const rgb = h => `rgb(${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',')})`;
  // light panels as [left, right, top, bottom] in pixels
  const rects = () => { const W = innerWidth, H = v.offsetHeight, o = []; P.forEach((p, i) => { if (p.dataset.c === 'dark' || Math.abs(i - x) >= 1) return; if (sl) o.push([(i - x) * W, (i - x + 1) * W, 0, sl], [0, W, Math.max(sl, sl + (x - i) * (H - sl)), sl + (x - i + 1) * (H - sl)]); else if (split) { o.push([0, W / 2, (x - i) * H, (x - i + 1) * H], [Math.max(W / 2, W / 2 + (i - x) * W / 2), Math.min(W, W + (i - x) * W / 2), 0, H]); } else o.push([(i - x) * W, (i - x + 1) * W, 0, H]); }); return o; };
  (window.gfSkies ||= []).push({ cv: sky, light: (px, py) => at(px, py) !== 'dark', color: (px, py) => rgb(COL[at(px, py)]), rects });
  const film = cine(P, i => q[i]);
  gsap.ticker.add(() => {
    const r = w.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return; const to = cl(-r.top / (r.height - v.offsetHeight)) * U; u += (to - u) * .16; if (Math.abs(to - u) < .0004) u = to;
    x = 0; for (let i = 0; i < n; i++) { q[i] = cl((u - start[i]) / hold[i]); if (i < n - 1) x += ss(0, 1, u - start[i] - hold[i]); }
    bg.style.transform = `translate3d(${-x * 100}vw,0,0)`; t.style.transform = split ? 'none' : bg.style.transform; if (split) { halves[0].style.transform = `translate3d(0,${x * 100}%,0)`; halves[1].style.transform = `translate3d(${-x * (sl ? 100 : 50)}vw,0,0)`; }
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
