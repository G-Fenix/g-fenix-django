import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hx from './scenes.js';
import track from './track.js';
import { $, $$, _, lang, cl, esc, eur, nf, el } from './util.js';

gsap.registerPlugin(ScrollTrigger);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, D = window.FX.data || {};
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

/* ---------- pinned horizontal panels ---------- */
$$('.wk').forEach(w => track(w, still, gsap));

/* ---------- experience: click a project, it opens right below ---------- */
if ($('#jobs')) {
  const box = $('#jobs'), PR = D.projects, L = D.labels, DOM = { sg: [L.sg, '#a98bff'], dei: [L.dei, '#22d3ee'], abi: [L.abi, '#adff2f'] };
  const yr = p => { const y = p.period.match(/\d{4}/g).map(Number), now = !y[1] && /[–-]/.test(p.period); return [y[0], now ? new Date().getFullYear() : y[1] || y[0], now]; };
  const last = Math.max(...PR.map(p => yr(p)[1])), n = last - 2015;
  const node = (x, c) => `<div class="dg ${c}"><i class="fa-solid ${x.i}"></i><b>${x.l}</b>${x.s ? `<small>${x.s}</small>` : ''}${(x.pills || []).map(s => `<span>${s}</span>`).join('')}</div>`;
  box.innerHTML = `<div class="chips f1"><button aria-pressed="true" data-d="">${_('All')}, ${PR.length}</button>${Object.entries(DOM).map(([k, [t, c]]) => `<button aria-pressed="false" data-d="${k}" style="--c:${c}"><i></i>${t}, ${PR.filter(p => p.domain === k).length}</button>`).join('')}</div><p class="tip"><i class="fa-solid fa-hand-pointer"></i>${_('Tap a project: the problem and the solution open right below it.')}</p><div class="yrs"><b></b><span style="--n:${n}">${Array.from({ length: n }, (_x, i) => `<i>${2016 + i}</i>`).join('')}</span><b></b></div>${PR.map((p, i) => { const [a, b, now] = yr(p), g = D.diagrams[i], [, c] = DOM[p.domain]; return `<div class="job" data-d="${p.domain}" style="--c:${c};--n:${n}"><button aria-expanded="false" aria-controls="job${i}"><b>${p.title}</b><span class="bar"><i class="${b - a < 2 && !now ? 'n' : ''}" style="left:${(a - 2016) / n * 100}%;width:${(b - a + 1) / n * 100}%">${now ? _('Ongoing') : a === b ? a : a + '–' + b}</i></span><em><span>${_('Details')}</span><i class="fa-solid fa-plus"></i></em></button><div class="jb" id="job${i}"><div><p class="who2">${p.role} · ${p.sector}</p><div class="dgs"><div>${g.src.map(x => node(x, 's')).join('')}</div><u></u><div>${node(g.core, 'k')}</div><u></u><div>${g.out.map(x => node(x, 'o')).join('')}</div></div><div class="ps"><div><h3>${L.problem}</h3><p>${p.problem}</p></div><div><h3>${L.solution}</h3><p>${p.solution}</p></div></div><p class="jr"><b>${L.role}</b> ${p.jrole}</p><div class="chips">${p.stack.map(s => `<span class="tag">${s}</span>`).join('')}</div></div></div></div>`; }).join('')}`;
  const F = $$('.f1 button', box), J = $$('.job', box); F.forEach(b => b.onclick = () => { press(F, b); J.forEach(r => { r.hidden = !!b.dataset.d && r.dataset.d !== b.dataset.d; }); ScrollTrigger.refresh(); });
  const open = (j, v) => { j.classList.toggle('open', v); $('button', j).setAttribute('aria-expanded', v); $('.jb', j).inert = !v; };
  J.forEach(j => { open(j, false); $('button', j).onclick = () => { const v = !j.classList.contains('open'); J.forEach(o => o !== j && open(o, false)); open(j, v); setTimeout(() => { const r = j.getBoundingClientRect(); if (v && r.top < 80) scrollBy({ top: r.top - 90, behavior: still ? 'auto' : 'smooth' }); ScrollTrigger.refresh(); }, 450); }; }); open(J[0], true);
  if (!still) gsap.from($$('.bar i', box), { scaleX: 0, duration: .9, ease: 'power3.out', stagger: .05, scrollTrigger: { trigger: box, start: 'top 72%' } });
}

/* ---------- calculator ---------- */
if ($('#i1')) {
  const shown = { v: 0 }, calc = () => {
    const [k, h, e, p] = [1, 2, 3, 4].map(i => { const n = $('#i' + i); n.style.setProperty('--v', (n.value - n.min) / (n.max - n.min) * 100 + '%'); return +n.value; });
    $('#o1').textContent = k; $('#o2').textContent = h + ' ' + _('hours'); $('#o3').textContent = eur(e); $('#o4').textContent = lang === 'tr' ? '%' + p : p + (lang === 'en' ? '%' : ' %');
    const hrs = k * h * 46, days = hrs / 8, save = days * p / 100, unit = Math.max(1, Math.ceil(days / 138)), n = Math.round(days / unit), s = Math.round(save / unit);
    gsap.to(shown, { v: hrs * e, duration: .5, overwrite: true, onUpdate: () => $('#tot').textContent = eur(shown.v) });
    $('.days').innerHTML = Array.from({ length: Math.max(n, 69) }, (_x, i) => `<i class="${i < s ? 's' : i < n ? 'a' : ''}"></i>`).join('');
    $('#k1').textContent = _('{n} working days a year').replace('{n}', nf.format(days)) + (unit > 1 ? ' ' + _('(1 square = {n} days)').replace('{n}', unit) : ''); $('#k2').textContent = _('{n} days you could get back').replace('{n}', nf.format(save));
  }; $$('.calc input').forEach(i => i.oninput = calc); calc();
}

/* ---------- QR menu: owner panel drives guest phone ---------- */
if ($('#menu')) {
  const L = ['en', 'tr', 'es', 'ca'], it = (n, d, p, v) => ({ n, d, p, v });
  const M = [{ n: ['Kitchen', 'Mutfak', 'Cocina', 'Cuina'], items: [it(['Burrata and rocket', 'Burrata ve roka', 'Burrata y rúcula', 'Burrata i ruca'], ['Tomato, basil', 'Domates, fesleğen', 'Tomate, albahaca', 'Tomàquet, alfàbrega'], 16, 1), it(['Pasta carbonara', 'Makarna carbonara', 'Pasta carbonara', 'Pasta carbonara'], ['Egg, guanciale', 'Yumurta, guanciale', 'Huevo, guanciale', 'Ou, guanciale'], 18), it(['Grilled tenderloin', 'Izgara bonfile', 'Solomillo a la brasa', 'Filet a la brasa'], ['250 g, root vegetables', '250 g, kök sebze', '250 g, verduras', '250 g, verdures'], 34), it(['Sea bass fillet', 'Levrek fileto', 'Filete de lubina', 'Filet de llobarro'], ['Lemon, capers', 'Limon, kapari', 'Limón, alcaparras', 'Llimona, tàperes'], 28), it(['Crème brûlée', 'Crème brûlée', 'Crema quemada', 'Crema catalana'], ['Vanilla', 'Vanilya', 'Vainilla', 'Vainilla'], 9, 1)] }, { n: ['Bar', 'Bar', 'Bar', 'Bar'], items: [it(Array(4).fill('Aperol Spritz'), ['Orange, prosecco', 'Portakal, prosecco', 'Naranja, prosecco', 'Taronja, prosecco'], 11, 1), it(Array(4).fill('Mojito'), ['Mint, lime', 'Nane, misket limonu', 'Menta, lima', 'Menta, llima'], 12, 1), it(['Craft IPA', 'IPA bira', 'Cerveza IPA', 'Cervesa IPA'], ['Draught, 33 cl', 'Fıçı, 33 cl', 'Barril, 33 cl', 'Barril, 33 cl'], 8, 1), it(['House red', 'Ev şarabı', 'Tinto de la casa', 'Negre de la casa'], ['Glass', 'Kadeh', 'Copa', 'Copa'], 7, 1)] }];
  const own = Math.max(0, L.indexOf(lang)); let cat = 0, g = own, vegan = false;
  const phone = () => { $('#menu .lst').innerHTML = M[cat].items.filter(x => !vegan || x.v).map(x => `<div class="it" style="${x.off ? 'opacity:.6' : ''}"><span>${x.n[g]}<i>${x.d[g]}</i></span><b>${x.off ? ['Sold out', 'Tükendi', 'Agotado', 'Esgotat'][g] : '€ ' + x.p}</b></div>`).join(''); $('#menu h4').textContent = M[cat].n[g]; $$('#menu [data-l]').forEach(b => b.setAttribute('aria-pressed', L.indexOf(b.dataset.l) === g)); };
  const panel = () => { $('#own').innerHTML = M[cat].items.map((x, i) => `<div class="ow"><span>${x.n[own]}</span><span class="num"><button data-i="${i}" data-s="-1" aria-label="${_('Lower the price')}: ${x.n[own]}">−</button><b>€ ${x.p}</b><button data-i="${i}" data-s="1" aria-label="${_('Raise the price')}: ${x.n[own]}">+</button></span><button class="off" data-o="${i}" aria-pressed="${!!x.off}">${x.off ? _('Sold out') : _('In stock')}</button></div>`).join(''); };
  $('#own').onclick = e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.o ? `[data-o="${b.dataset.o}"]` : `[data-i="${b.dataset.i}"][data-s="${b.dataset.s}"]`; if (b.dataset.o) { const x = M[cat].items[b.dataset.o]; x.off = !x.off; } else M[cat].items[b.dataset.i].p = Math.max(1, M[cat].items[b.dataset.i].p + +b.dataset.s); panel(); $('#own ' + f).focus({ preventScroll: true }); phone(); gsap.fromTo('#menu', { boxShadow: '0 0 0 6px #adff2f' }, { boxShadow: '0 0 0 1.5px #555b69', duration: .9, clearProps: 'boxShadow' }); };
  const C = $$('[data-cat]'); C.forEach(b => b.onclick = () => { cat = +b.dataset.cat; press(C, b); panel(); phone(); }); $('#menu .lg3').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { g = L.indexOf(b.dataset.l); phone(); } }; $('#veg').onclick = e => { vegan = !vegan; e.currentTarget.setAttribute('aria-pressed', vegan); phone(); };
  panel(); phone();
}

/* ---------- chat demo ---------- */
if ($('#chat')) {
  const box = $('#chat .ms'), B = $$('[data-sc]'); let run = 0;
  const play = async b => {
    const me = ++run, list = D.chat[b.dataset.sc]; box.innerHTML = ''; press(B, b); B.forEach(x => x.style.setProperty('--w', '0%')); const wait = t => new Promise(r => setTimeout(r, still ? 0 : t));
    for (const [i, m] of list.entries()) {
      if (m.r === 'bot') { el(box, '<div class="m bot ty"><i></i><i></i><i></i></div>'); await wait(750); if (me !== run) return; box.lastElementChild.remove(); } else { await wait(650); if (me !== run) return; }
      const d = el(box, `<div class="m ${m.r}">${esc(m.t)}</div>`); if (!still) gsap.from(d, { y: 16, opacity: 0, duration: .3 }); b.style.setProperty('--w', (i + 1) / list.length * 100 + '%'); box.scrollTop = 1e5; await wait(420); if (me !== run) return;
    }
  };
  B.forEach(b => b.onclick = () => play(b)); $('#rep').onclick = () => play(B.find(b => b.getAttribute('aria-pressed') === 'true'));
  ScrollTrigger.create({ trigger: '#chat', start: 'top 80%', once: true, onEnter: () => play(B[0]) });
}

/* ---------- three reports, one number ---------- */
if ($('#recon')) { const r = $('#recon'), b = $('#one'); let on = false; const set = v => { on = v; r.classList.toggle('on', v); b.textContent = v ? _('Start over') : _('Make the numbers agree'); $$('.rp', r).forEach(c => { const n = $('.d', c), o = { v: +n.dataset.now || +c.dataset.v }, to = v ? 119900 : +c.dataset.v; gsap.to(o, { v: to, duration: still ? 0 : 1.1, ease: 'power2.inOut', onUpdate: () => { n.textContent = eur(o.v); n.dataset.now = o.v; } }); }); }; b.onclick = () => set(!on); set(false); }

/* ---------- training planner ---------- */
if ($('#plan')) {
  const st = { goal: 'pbi', time: 'half', fmt: 'on' }, G = { pbi: [_('Power BI and dashboards'), [_('Reading your own report together'), _('Building your first dashboard from scratch'), _('Five common mistakes'), _('Sharing the dashboard with the team')]], ai: [_('AI for non-technical people'), [_('Writing prompts for your own work'), _('What never to paste: privacy'), _('Your own small assistant'), _('Checking the output')]], lit: [_('Data literacy basics'), [_('Reading charts and spotting traps'), _('Asking the right question'), _('Practice with your own data'), _('Telling a number in one sentence')]] }, H = { short: [_('90 minutes'), 2], half: [_('Half day, 3–4 hours'), 3], full: [_('Full day, 6 hours'), 4] }, F = { on: _('On-site, Barcelona area'), re: _('Remote, live') };
  const draw = () => { const [t, l] = G[st.goal], [h, n] = H[st.time]; $('#plan').innerHTML = `<p>${_('Our suggestion')}</p><div class="d">${t}</div><ol class="kv">${l.slice(0, n).map(x => `<li>${x}</li>`).join('')}<li>${_('Length')} <b>${h}</b></li><li>${_('Format')} <b>${F[st.fmt]}</b></li><li>${_('Language')} <b>${_('English or Spanish')}</b></li></ol>`; if (!still) gsap.from($$('#plan .d,#plan li'), { opacity: 0, x: 24, duration: .35, stagger: .04 }); };
  $$('[data-k]').forEach(b => b.onclick = () => { st[b.dataset.k] = b.dataset.o; press($$(`[data-k=${b.dataset.k}]`), b); draw(); }); draw();
}

/* ---------- use cases ---------- */
if ($('#cases')) {
  const B = $$('#cases .cl button'), P = $$('#cases .cs1'), show = (b, first) => { press(B, b); P.forEach(p => { p.hidden = p.id !== b.dataset.c; }); const d = $('#' + b.dataset.c); if (!still && !first) { gsap.from($$('.an', d), { opacity: 0, y: 26, duration: .5, stagger: .07, ease: 'power2.out' }); gsap.fromTo($$('.road i', d), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }); } if (!first && innerWidth < 900) $('#cases .cd2').scrollIntoView({ behavior: 'smooth' }); ScrollTrigger.refresh(); };
  B.forEach(b => b.onclick = () => show(b)); show(B[0], true);
}

/* ---------- reading list ---------- */
if ($('#read')) { const B = $$('[data-r]'), A = $$('#read a'); B.forEach(b => b.onclick = () => { press(B, b); A.forEach(a => { a.hidden = b.dataset.r !== '' && !a.dataset.t.includes(b.dataset.r); }); if (!still) gsap.from(A.filter(a => !a.hidden), { opacity: 0, y: 24, duration: .4, stagger: .04, clearProps: 'all' }); ScrollTrigger.refresh(); }); }

/* ---------- contact ---------- */
if ($('#cuForm')) {
  // Barcelona time; working hours are Mon-Fri, 9-18 GMT
  const open = $('#open'), tick = () => { const d = new Date(), on = d.getUTCDay() % 6 && d.getUTCHours() >= 9 && d.getUTCHours() < 18; open.innerHTML = `<p>${_('In Barcelona it is now')}</p><div class="d">${new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' }).format(d)}</div><p class="${on ? 'on' : ''}">${on ? _('We are at work right now.') : _('We are closed right now. We will read your message on the next working day.')}</p>`; }; tick(); setInterval(tick, 20000);

  const f = $('#cuForm'), T = f.dataset, btn = $('#cuBtn'), label = btn.innerHTML, sub = $('#cuSubject'), done = $('#cuSuccess'), chips = $$('[data-topic]', f); let own = false;
  sub.addEventListener('input', () => { own = !!sub.value; });
  chips.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); if (!own) sub.value = chips.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.textContent.trim()).join(', '); });
  $$('[required]', f).forEach(e => { e.addEventListener('invalid', () => e.setCustomValidity(e.type === 'checkbox' ? _('Please accept the privacy policy to continue.') : e.validity.typeMismatch ? _('Please check the email address.') : _('Please fill in this field.'))); ['input', 'change'].forEach(n => e.addEventListener(n, () => e.setCustomValidity(''))); });
  f.onsubmit = async e => {
    e.preventDefault(); $$('[required]', f).forEach(x => x.setCustomValidity('')); if (!f.checkValidity()) { f.reportValidity(); return; }
    btn.disabled = true; btn.textContent = T.sending; $('#cuErr').hidden = true;
    try { const d = new FormData(f), r = await fetch(f.action, { method: 'POST', body: d, headers: { 'X-CSRFToken': d.get('csrfmiddlewaretoken') } }); if (!r.ok) throw 0; f.hidden = true; done.hidden = false; done.focus(); ScrollTrigger.refresh(); } catch { $('#cuErr').hidden = false; }
    btn.disabled = false; btn.innerHTML = label;
  };
  $('#cuResend').onclick = () => { f.reset(); own = false; press(chips, null); done.hidden = true; f.hidden = false; ScrollTrigger.refresh(); $('#cuFirst').focus(); };

  // Google Maps only loads after cookie consent (see the cookie banner in layout.html)
  const box = $('#cuMapConsent'), fr = $('.map iframe'), load = () => { if (!fr.dataset.src) return; fr.src = fr.dataset.src; fr.removeAttribute('data-src'); fr.hidden = false; box.remove(); };
  $('#cuMapLoad').onclick = () => window.gfConsent.accept(); document.addEventListener('gf:consent', e => { if (e.detail === 'accepted') load(); }); if (window.gfConsent.get() === 'accepted') load();
}

/* ---------- gallery videos: loaded and played only while on screen ---------- */
$$('.vids video').forEach(v => new IntersectionObserver(e => { if (still) return; e[0].isIntersecting ? v.play().catch(() => { }) : v.pause(); }, { threshold: .15 }).observe(v));

/* ---------- vision cards ---------- */
$$('.mini-globe').forEach(cv => {
  const c = cv.getContext('2d'), P = []; for (let i = 0; i < 620; i++) { const y = 1 - i / 619 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
  const C = [[41.4, 2.2], [42.7, 23.3], [41, 29], [51.5, -.1], [40.4, -74], [-34.6, -58.4]].map(([a, b]) => { a *= Math.PI / 180; b *= Math.PI / 180; return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)]; });
  const draw = t => { const r = cv.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const q = Math.min(devicePixelRatio, 2), S = cv.clientWidth; if (cv.width !== S * q) cv.width = cv.height = S * q; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, S, S); const R = S * .44, a = Math.sin((still ? 0 : t) * .25) * .7 - .15, X = ([x, y, z], k = 1) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a), y1 = y * .85 - z1 * .5, z2 = z1 * .85 + y * .5; return [S / 2 + x1 * R * k, S / 2 - y1 * R * k, z2]; };
    P.forEach(p => { const [x, y, z] = X(p); c.fillStyle = `rgba(10,12,16,${z > 0 ? .25 + z * .6 : .08})`; c.beginPath(); c.arc(x, y, z > 0 ? 1.4 + z * 1.6 : 1.2, 0, 7); c.fill(); });
    const A = C[0]; C.slice(1).forEach((B, i) => { c.lineWidth = 2.5; c.strokeStyle = '#6a3df0'; c.beginPath(); let on = false; const e = still ? 1 : cl((t * .4 + i * .37) % 2); for (let k = 0; k <= 40 * e; k++) { const f = k / 40, v = A.map((x, j) => x * (1 - f) + B[j] * f), l = Math.hypot(...v), [x, y, z] = X(v.map(x => x / l), 1 + Math.sin(f * Math.PI) * .22); if (z > -.15) on ? c.lineTo(x, y) : c.moveTo(x, y), on = true; else on = false; } c.stroke(); });
    C.forEach((p, i) => { const [x, y, z] = X(p); if (z < 0) return; c.fillStyle = i ? '#6a3df0' : '#0a0c10'; c.beginPath(); c.arc(x, y, i ? 5 : 9, 0, 7); c.fill(); }); };
  gsap.ticker.add(draw);
});
$$('.tune').forEach(t => { const s = $('.tp', t); $$('button', t).forEach(b => b.onclick = () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); s.classList.toggle(b.dataset.u, v); }); });

/* ---------- entrances ---------- */
$$('.bento>*,.lk>*,.qt>*,.who').forEach(e => e.addEventListener('pointermove', v => { const r = e.getBoundingClientRect(); e.style.setProperty('--x', v.clientX - r.left + 'px'); e.style.setProperty('--y', v.clientY - r.top + 'px'); }));
if (!still) {
  $$('.cut').forEach(c => gsap.from($$('img', c), { y: 110, ease: 'none', scrollTrigger: { trigger: c.closest('section'), start: 'top bottom', end: 'top top', scrub: true } }));
  $$('.hd h2').forEach(h => gsap.from(h, { backgroundPosition: '100% 0', y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.bento,.lk,.qt,.pj,.rows,.shots,.vids,#read,.vs,.ch4').forEach(p => gsap.from(p.children, { opacity: 0, y: 60, rotateX: -12, transformPerspective: 900, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: p, start: 'top 84%' } }));
  $$('.proc,.cvt').forEach(p => { const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 55%', scrub: .5 } }); tl.fromTo(p, { '--w': '0%' }, { '--w': '100%', ease: 'none', duration: 1 }, 0); [...p.children].forEach((c, i) => tl.from(c, { opacity: .12, y: 30, duration: .22 }, i / p.children.length * .85)); });
  $$('.stack').forEach(s => { const C = $$('.sc', s); C.forEach((c, i) => { if (i < C.length - 1) gsap.to(c, { scale: 1 - (C.length - 1 - i) * .035, ease: 'none', scrollTrigger: { trigger: C[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }); }); });
  $$('.vs li').forEach(l => gsap.from(l, { x: l.closest('.vs>div').previousElementSibling ? 40 : -40, opacity: 0, duration: .6, scrollTrigger: { trigger: l, start: 'top 90%' } }));
}

/* ---------- boot ---------- */
(async () => {
  // headings never clip: long words in any language shrink to fit
  const fit = () => $$('.fx h1,.fx h2').forEach(h => { h.style.fontSize = ''; let s = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > h.clientWidth + 1 && s > 20) h.style.fontSize = (s -= 2) + 'px'; });
  document.fonts.ready.then(fit); let fw = innerWidth; addEventListener('resize', () => { if (fw !== innerWidth) { fw = innerWidth; fit(); } });
  const F = $('.fly');
  if (F) {
    const S = $$('.step', F); await document.fonts.load('800 60px Syne'); fit(); F.style.height = 100 + (S.length - 1 + (S[0].dataset.from ? .6 : 0)) * (innerWidth < 900 ? 115 : 135) + 'svh';
    await window.FXGL.fly(F, still, gsap).catch(e => { console.error(e); F.classList.add('plain'); F.style.height = 'auto'; });
  }
  await Promise.all($$('.hx').map(h => hx(h, still).catch(e => console.error(h.dataset.h, e))));
  fit(); ScrollTrigger.sort(); ScrollTrigger.refresh(); document.documentElement.dataset.ready = 1;
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
