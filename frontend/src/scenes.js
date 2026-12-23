// Page heroes and pinned stories. A scene is H[name](K) -> { size(w, h), tick(t, p) };
// t = seconds since start, p = 0..1 scroll progress. Captions (.c) are shared by the runner below.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, _, lang, cl, ss, mix, rnd, el, esc, eur, nf, img, LIME, TEAL, VIO, INK } from './util.js';

const H = {};
const c2d = K => el(K.art, '<canvas class="full"></canvas>').getContext('2d');

/* ---------- web: code types itself while the page next to it gets built ---------- */
H.web = K => {
  const V = `from django.shortcuts import render\nfrom .models import Product\n\ndef home(request):\n    products = Product.objects.filter(live=True)\n    return render(request, "home.html",\n                  {"products": products})`;
  const M = [`<nav>${_('Nova Bakery')}</nav>\n`, `<h1>${_('Warm bread, every morning')}</h1>\n`, `<a class="btn" href="/order/">${_('Order now')}</a>\n`, `{% for p in products %}\n  <article>{{ p.name }}, {{ p.price }} €</article>\n{% endfor %}`], Mt = M.join('');
  const TT = ['$ python manage.py test', 'Ran 12 tests in 0.8s', 'OK', '$ python manage.py check --deploy', 'System check identified no issues.', '$ git push origin main', _('Live:') + ' https://novabakery.example'];
  K.art.innerHTML = `<div class="ed"><div class="tb"><i></i><i></i><i></i><b>views.py</b><b>home.html</b><b>terminal</b></div><pre></pre></div><div class="br"><div class="tb"><i></i><i></i><i></i><u>novabakery.example</u></div><div class="mini"><div class="m1"><b>${_('Nova Bakery')}</b><span>${_('Products')}</span><span>${_('About us')}</span></div><div class="m2">${_('Warm bread, every morning')}</div><div class="m3">${_('Order now')}</div><div class="m4">${[[_('Sourdough'), '4,50'], [_('Bagel'), '1,20'], [_('Croissant'), '2,10']].map(([a, b], i) => `<div><i style="--c:${['#ffb45e', '#f3d08b', '#e88d5a'][i]}"></i><b>${a}</b>€ ${b}</div>`).join('')}</div></div></div>`;
  const ed = $('.ed', K.art), br = $('.br', K.art), pre = $('pre', K.art), tabs = $$('.ed b', K.art), parts = [1, 2, 3, 4].map(i => $('.m' + i, K.art)), ends = M.map((_, i) => M.slice(0, i + 1).join('').length);
  const hi = s => s.split('\n').map((l, i) => `<span><em>${i + 1}</em>${esc(l).replace(/("[^"]*"?|\{[%{]|[%}]\}|&lt;\/?[a-z0-9]+|\/?&gt;|\b(?:from|import|def|return|for|in|endfor|trans|True)\b|\d+)/g, m => `<s class="${m[0] === '"' ? 'q' : m[0] === '{' || m[1] === '}' ? 'g' : m[0] === '&' || m[0] === '/' ? 't' : /\d/.test(m) ? 'n' : 'k'}">${m}</s>`)}</span>`).join('\n');
  let last = '';
  return { tick(t, p) {
    const cyc = (V.length + Mt.length) / 46 + 7, u = K.still ? cyc - 2 : t % cyc, k = u * 46, term = p > .68; let tab, s, done = 0;
    if (term) { tab = 2; s = TT.slice(0, 1 + Math.floor((p - .68) / .26 * TT.length)).join('\n'); done = Mt.length; } else if (k < Mt.length + 40) { tab = 1; done = k; s = Mt.slice(0, k); } else { tab = 0; done = Mt.length; s = V.slice(0, k - Mt.length - 40); }
    if (p > .3) done = Mt.length;
    if (tab + s !== last) { last = tab + s; pre.innerHTML = term ? s.split('\n').map(l => `<span class="${l[0] === '$' ? 'cmd' : 'out'}">${esc(l)}</span>`).join('\n') + '<i class="cur"></i>' : hi(s) + '<i class="cur"></i>'; tabs.forEach((b, i) => b.classList.toggle('on', i === tab)); parts.forEach((e, i) => e.classList.toggle('on', done >= ends[i])); }
    const a = ss(.28, .42, p), b = ss(.62, .74, p), W = K.art.clientWidth, HH = K.art.clientHeight, mob = K.mob();
    const w = mix(mix(mob ? .74 : .6, 0, a) * W + a * 236, .46 * W, b), h = mix(mix(.56 * HH, HH * (mob ? .98 : .86), a), .4 * HH, b);
    br.style.width = w + 'px'; br.style.height = h + 'px'; br.style.transform = `translate(${mix(0, -(W - 236) / 2, a) * (1 - b)}px,${mix(0, -HH * (mob ? .01 : .07), a) * (1 - b)}px) rotate(${(1 - a) * (mob ? 0 : -1.5)}deg)`; br.style.borderRadius = mix(14, 32, a * (1 - b)) + 'px'; br.style.opacity = mix(1, .0, b);
    ed.style.opacity = mix(mix(1, .22, a), 1, b); ed.style.transform = `translate(${-a * (1 - b) * 40}px,${b * HH * .06}px) scale(${mix(1, 1.04, b)})`;
  } };
};

/* ---------- chatbot: one night of messages, 23:40 to 08:00 ---------- */
H.night = K => {
  const Q = [['23:41', _('Do you have a table for 4 tomorrow?'), _('Yes: 19:30 or 21:00. Which one shall I hold?')], ['00:15', _('Where is my parcel?'), _('On its way. It will be with you tomorrow afternoon.')], ['02:30', lang === 'en' ? '¿Habláis español?' : 'Do you speak English?', lang === 'en' ? 'Claro. ¿En qué puedo ayudarte?' : 'Of course. How can I help?'], ['05:05', _('How do I return something?'), _('I have sent the label to your email. Just stick it on the box.')], ['06:50', _('Is there a discount for bulk orders?'), _('The team should answer that one. I have noted your number and they will call you.')]];
  let sky = ''; for (let i = 0, x = 0; x < 1500; i++) { const w = 60 + rnd(i) * 90, h = 70 + rnd(i + 50) * 190; sky += `<g class="bg1"><rect x="${x}" y="${300 - h}" width="${w}" height="${h}" fill="#070917"/>`; for (let a = x + 12; a < x + w - 14; a += 20) for (let b = 300 - h + 14; b < 286; b += 24) sky += `<rect class="wi" x="${a}" y="${b}" width="9" height="12"/>`; sky += '</g>'; x += w + 4; }
  K.art.innerHTML = `<div class="dawn"></div><div class="stars"></div><div class="sun"></div><svg class="city" viewBox="0 0 1500 300" preserveAspectRatio="xMidYMax slice">${sky}</svg><div class="clk">23:40</div><div class="msgs">${Q.map(([h, q, a]) => `<div class="pr"><small>${h}</small><p>${q}</p><p class="a">${a}</p></div>`).join('')}</div>`;
  const W = $$('.wi', K.art).map((e, i) => [e, rnd(i + 7), rnd(i + 91)]), P = $$('.pr', K.art), clk = $('.clk', K.art), dawn = $('.dawn', K.art), sun = $('.sun', K.art), st = $('.stars', K.art), city = $('.city', K.art), G = $$('.bg1', K.art), caps = $$('.c', K.root); let lw = -1;
  return { size() {
    // houses behind the caption stay lower than its last line
    G.forEach(g => g.removeAttribute('transform')); const ms = $('.msgs', K.art); ms.style.bottom = ms.style.height = '';
    if (K.mob()) { const top = Math.min(...caps.map(c => c.offsetTop)); ms.style.bottom = K.v.clientHeight - top + 16 + 'px'; ms.style.height = Math.max(120, top - 100) + 'px'; return; } // phones: the messages end above the heading
    const v = K.v.getBoundingClientRect(), k = city.getScreenCTM().a, end = Math.max(...caps.map(c => c.offsetLeft + c.offsetWidth)) + 20, low = Math.max(...caps.map(c => c.offsetTop + c.offsetHeight / 2)) + 26;
    G.forEach(g => { const r = g.getBoundingClientRect(), d = low - (r.top - v.top); if (r.left - v.left < end && d > 0) g.setAttribute('transform', `translate(0 ${d / k})`); });
  }, tick(t, p) {
    const min = (23 * 60 + 40 + Math.round(p * 500)) % 1440; clk.textContent = String(min / 60 | 0).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0');
    const n = Math.max(K.still ? 2 : Math.min(2, (t - .6) / 1.7), .4 + p * 5.2); P.forEach((e, i) => { e.classList.toggle('q', n > i); e.classList.toggle('r', n > i + .45); });
    dawn.style.opacity = ss(.35, 1, p); st.style.opacity = 1 - ss(.4, .9, p); sun.style.transform = `translateY(${mix(60, 0, ss(.6, 1, p))}vh)`;
    const s = Math.floor(t * 1.5) + Math.floor(p * 40) * 1000; if (s !== lw) { lw = s; W.forEach(([e, a, b], i) => e.setAttribute('fill', a < mix(.34, .06, Math.sin(p * Math.PI)) + (rnd(i + Math.floor(t * 1.5 + b * 20)) > .985 ? .3 : 0) ? (b < .5 ? '#ffd27a' : '#ffe9b8') : '#141a38')); }
  } };
};

/* ---------- data: loose cells, then three clashing totals, then one chart ---------- */
H.cells = K => {
  const c = c2d(K), BAR = [5, 7, 6, 9, 11, 10, 13, 16], C = [], big = [128400, 119900, 124650].map(n => nf.format(n)); BAR.forEach((n, b) => { for (let l = 0; l < n; l++) C.push({ b, l }); });
  C.forEach((e, i) => { e.i = i; e.s = i % 27 === 3 && i < 80 ? big[i / 27 | 0] : ['#N/A', _('January'), '1.284', '37', '905,20', 'null', '12.40', _('February'), '4.116', '?', '218', 'BCN-02', '77,5', '3.300'][rnd(i) * 14 | 0]; e.hot = i % 27 === 3 && i < 80 ? i / 27 | 0 : -1; e.bad = /#N|null|\?/.test(e.s); });
  let w, h; const cap = [_('Sales'), _('Accounting'), _('Shop')];
  return {
    size(a, b) { w = a; h = b; const d = Math.min(devicePixelRatio, 2); c.canvas.width = w * d; c.canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); },
    tick(t, p) {
      const mob = w < 900, X = mob ? 20 : w * .5, Y = mob ? 80 : h * .13, W = mob ? w - 40 : w * .45, HH = mob ? h * .4 : h * .74, cw = mob ? 62 : 104, ch = mob ? 26 : 38; c.clearRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle';
      const A = ss(.27, .42, p), bw = W / 8, bh = HH / 17;
      const L = C.map(e => { const { i, b, l } = e, k = ss(0, 1, (p - .6 - (b * .012 + l * .006)) / .16), en = K.still ? 1 : ss(0, 1, t * 1.1 - rnd(i + 5) * .9), sp = mob ? .6 : 1;
        let x = X + rnd(i + 1) * W + Math.sin(t * .5 + i) * 10 * sp + K.mx * (rnd(i + 3) - .5) * 90, y = Y + rnd(i + 2) * HH + Math.cos(t * .4 + i * 2) * 10 * sp - (1 - en) * 300, r = (rnd(i + 4) - .5) * .8 + Math.sin(t * .3 + i) * .06, a = en * mix(1, .1, A), W1 = cw, H1 = ch, z = 0;
        if (e.hot >= 0) { a = 1; z = A; x = mix(x, X + W / 2 + (e.hot - 1) * (mob ? 0 : W * .06), A); y = mix(y, Y + HH * (.2 + e.hot * .3), A); r = mix(r, (e.hot - 1) * .05, A); W1 = mix(cw, mob ? w * .62 : W * .66, A); H1 = mix(ch, mob ? 68 : HH * .22, A); }
        return { e, z, k, x: mix(x, X + (b + .5) * bw, k), y: mix(y, Y + HH - (l + .5) * bh, k), r: r * (1 - k), a: mix(a, 1, k), W: mix(W1, bw * .74, k), H: mix(H1, bh * .84, k) }; }).sort((a, b) => a.z - b.z);
      L.forEach(o => { const { e, k } = o; c.save(); c.globalAlpha = o.a; c.translate(o.x, o.y); c.rotate(o.r); c.beginPath(); c.roundRect(-o.W / 2, -o.H / 2, o.W, o.H, mix(e.hot >= 0 ? 7 + 14 * A : 7, 4, k)); const col = e.hot >= 0 ? ['#d8d0ff', '#dfe4ec', '#bdf2fa'][e.hot] : e.bad ? '#ffd9d6' : '#eef1f6'; c.fillStyle = col; c.fill(); if (k > 0) { c.globalAlpha = o.a * k; c.fillStyle = e.b === 7 ? LIME : e.b > 3 ? TEAL : VIO; c.fill(); }
        if (k < 1) { c.globalAlpha = o.a * (1 - k); c.fillStyle = e.bad ? '#b3261e' : INK; const z = e.hot >= 0 ? mix(mob ? 10 : 15, mob ? Math.min(34, o.W * .118) : Math.min(76, o.H * .42, o.W * .118), A) : mob ? 13 : 17; c.font = e.hot >= 0 ? `800 ${z}px Syne` : `500 ${z}px "DM Sans"`; c.fillText(e.s + (e.hot >= 0 && A > .5 ? ' €' : ''), 0, e.hot >= 0 ? A * o.H * .1 : 0); if (e.hot >= 0 && A > .3) { c.globalAlpha = (A - .3) * 1.4 * (1 - k); c.font = `500 ${mob ? 13 : 17}px "DM Sans"`; c.fillText(cap[e.hot], 0, -o.H * .3); } } c.restore(); });
      const z = ss(.84, .92, p); if (z) { c.globalAlpha = z; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(X, Y + HH + 6); c.lineTo(X + W, Y + HH + 6); c.stroke(); c.fillStyle = INK; c.font = `700 ${mob ? 14 : 19}px "DM Sans"`; c.fillText(eur(119900), X + 7.5 * bw - (mob ? 6 : 0), Y + HH - 16 * bh - (mob ? 14 : 20)); Array.from({ length: 8 }, (_x, i) => new Intl.DateTimeFormat(lang, { month: 'short' }).format(new Date(2025, i, 5))).forEach((s, i) => { c.font = `500 ${mob ? 12 : 15}px "DM Sans"`; c.fillText(s, X + (i + .5) * bw, Y + HH + 26); }); c.globalAlpha = 1; }
    }
  };
};

/* ---------- training: a marker sketches the lesson ---------- */
H.sketch = K => {
  const D1 = [['M70 40C66 160 72 300 68 420C200 426 380 416 560 422', 0], ['M110 418C108 380 114 350 112 330C130 326 150 332 166 328C170 360 164 390 168 418', 0], ['M206 418C202 370 210 330 206 292C226 288 244 294 262 290C266 330 260 380 264 418', 0], ['M302 418C300 390 306 370 302 356C322 352 340 358 358 354C362 380 356 400 360 418', 0], ['M398 418C394 320 402 220 398 130C418 126 436 132 454 128C458 230 452 330 456 418', 0], ['M426 74C340 70 330 190 380 214C450 244 520 190 500 120C486 76 440 66 404 84', 1], ['M330 60C346 74 356 84 366 100M366 100C360 92 350 92 344 96M366 100C368 90 366 82 368 76', 1]];
  const mo = i => new Intl.DateTimeFormat(lang, { month: 'short' }).format(new Date(2025, i, 5)).toLowerCase();
  const X1 = [[150, 52, _('What happened here?'), 40, 1], [96, 462, mo(0), 28, 0], [206, 462, mo(1), 28, 0], [304, 462, mo(2), 28, 0], [396, 462, mo(3) + ': ' + _('campaign!'), 28, 0]];
  const D2 = [['M50 60C180 54 260 64 330 58C336 150 328 230 334 300C230 306 140 296 52 302C46 220 56 140 50 60', 0], ['M50 118C150 112 240 124 332 116M50 180C150 176 240 186 332 178M52 240C150 236 240 246 332 240M142 60C146 140 138 220 144 300M240 60C236 140 244 220 238 300', 0], ['M244 184C270 176 300 180 326 186C322 200 326 220 328 236C300 240 270 236 246 240C240 220 248 200 244 184', 1], ['M350 210C400 200 430 230 446 280M446 280C438 268 428 266 420 268M446 280C450 268 456 262 464 258', 1], ['M400 330C390 380 396 420 420 430C470 440 520 436 556 424C572 400 566 350 552 328C500 316 440 318 400 330', 0]];
  const X2 = [[58, 44, _('your own table'), 36, 0], [150, 220, _('returns'), 26, 0], [62, 220, mo(2), 26, 0], [256, 220, '412', 28, 1], [358, 190, _('why did it grow?'), 34, 1], [420, 392, _('answer'), 44, 1]];
  const mk = (D, X, id) => `<g id="${id}">${D.map(([d, a]) => `<path d="${d}" class="${a ? 'ac' : ''}"/>`).join('')}${X.map(([x, y, , z, a]) => `<text x="${x}" y="${y}" font-size="${z}" class="${a ? 'ac' : ''}"></text>`).join('')}</g>`;
  K.art.innerHTML = `<svg class="sk" viewBox="0 0 620 500">${mk(D1, X1, 's1')}${mk(D2, X2, 's2')}<g class="pen"><path d="M0 0 14 -34 70 -128 98 -112 42 -18Z" fill="#0a0c10" stroke="none"/><path d="M0 0 14 -34 42 -18Z" fill="#fff" stroke="none"/><path d="M70 -128 80 -145 108 -129 98 -112Z" fill="#adff2f" stroke="none"/></g></svg>`;
  const pen = $('.pen', K.art), sets = [[X1, '#s1'], [X2, '#s2']].map(([X, id]) => { const g = $(id, K.art), it = [...$$('path', g).map(e => { const L = e.getTotalLength(); e.style.strokeDasharray = L + ' ' + L; return { e, L, n: L }; }), ...$$('text', g).map((e, i) => ({ e, s: X[i][2], n: X[i][2].length * 26, x: X[i][0], y: X[i][1], z: X[i][3] }))]; return { g, it, n: it.reduce((s, o) => s + o.n, 0) }; });
  const draw = (S, k) => { let d = cl(k) * S.n, tip = null; S.it.forEach(o => { const f = cl(d / o.n); d -= o.n; if (o.s) { o.e.textContent = o.s.slice(0, Math.round(f * o.s.length)); if (f > 0 && f < 1) tip = [o.x + f * o.s.length * o.z * .4, o.y]; } else { o.e.style.strokeDashoffset = (1 - f) * o.L; o.e.style.visibility = f ? '' : 'hidden'; if (f > 0 && f < 1) { const q = o.e.getPointAtLength(f * o.L); tip = [q.x, q.y]; } } }); return tip; };
  let px = 560, py = 470;
  return { tick(t, p) { const a = K.still ? 1 : cl((t - .5) / 6), out = ss(.4, .5, p), k2 = ss(0, 1, (p - .5) / .36); const t1 = draw(sets[0], a), t2 = draw(sets[1], k2); sets[0].g.style.opacity = 1 - out; sets[1].g.style.opacity = k2 > 0 ? 1 : 0; const tip = (p > .48 ? t2 : t1) || [540 + Math.sin(t) * 6, 480 + Math.cos(t * 1.3) * 5]; px += (tip[0] - px) * .5; py += (tip[1] - py) * .5; pen.setAttribute('transform', `translate(${px} ${py}) rotate(${Math.sin(t * 9) * 2})`); } };
};

/* ---------- mission: a wall of controls that ends up as one button ---------- */
H.panel = K => {
  const J = ['KPI', 'ETL', 'SLA', 'ROAS', 'API', 'OKR', 'CRM', 'v2.7'], kind = i => ['kn', 'sl', 'tg', 'mt', 'jg', 'kn', 'tg'][rnd(i + 3) * 7 | 0], C = 7, R = 6;
  const one = i => { const k = kind(i), c = ['#fff', LIME, VIO, TEAL][rnd(i + 40) * 4 | 0]; return `<div class="ct ${k}" style="--c:${c};--d:${-rnd(i) * 4}s;--u:${1.2 + rnd(i + 8) * 2.4}s">${k === 'jg' ? `<b>${J[rnd(i + 60) * 8 | 0]}</b>` : k === 'mt' ? '<i></i><i></i><i></i><i></i>' : '<i></i>'}</div>`; };
  K.art.innerHTML = `<div class="pw"><div class="pl"></div><div class="pr2"><span></span></div>${Array.from({ length: C * R }, (_, i) => one(i)).join('')}<em class="l1">${_('Cold')}</em><em class="l2">${_('Shallow')}</em><button type="button" class="big"><span>${_('Start')}</span></button></div>`;
  const pw = $('.pw', K.art), pl = $('.pl', K.art), pr = $('.pr2', K.art), ct = $$('.ct', K.art), l1 = $('.l1', K.art), l2 = $('.l2', K.art), bg = $('.big', K.art), say = [_('That is all.'), _('Yes, one button.'), _('Start')]; let n = 0;
  bg.onclick = () => { $('span', bg).textContent = say[n++ % 3]; bg.classList.remove('go'); void bg.offsetWidth; bg.classList.add('go'); };
  return { tick(t, p) {
    const s = ss(.3, .42, p) * (1 - ss(.6, .7, p)), h = ss(.62, .8, p), W = pw.clientWidth, HH = pw.clientHeight, w = mix(1, .47, s);
    pl.style.width = w * 100 + '%'; const q = Math.min(W, HH) * .78; pl.style.transform = `scale(${mix(1, q / W, h)},${mix(1, q / HH, h)})`; pl.style.opacity = 1 - ss(.72, .82, p); pr.style.transform = `translateX(${(1 - s) * 30}%) scale(${mix(.8, 1, s)})`; pr.style.opacity = s; l1.style.opacity = l2.style.opacity = s;
    ct.forEach((e, i) => { const x = (i % C + .5) / C, y = ((i / C | 0) + .5) / R, on = K.still ? 1 : ss(0, .5, t - .2 - rnd(i) * 1.1), g = ss(0, 1, h * 1.8 - rnd(i + 20) * .8), X = mix(W * (.03 + x * .94) * mix(1, w, s) , W / 2, g), Y = mix(HH * (.04 + y * .92), HH / 2, g); e.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%) scale(${on * (1 - g) * mix(1, .56, s)}) rotate(${g * 200}deg)`; if (e.classList.contains('kn')) e.firstChild.style.transform = `rotate(${Math.sin(t * (.6 + rnd(i) * 1.6) + i) * 130 + K.mx * 120}deg)`; });
    const b = ss(.72, .88, p); bg.style.transform = `translate(-50%,-50%) scale(${b * (1 + .025 * Math.sin(t * 3))})`; bg.style.visibility = b > .05 ? '' : 'hidden';
  } };
};

/* ---------- references: a tilted wall of real screens ---------- */
H.wall = K => {
  const S = ['shop', 'stok', 'menu', 'topluluk', 'kurumsal'], col = k => { const l = S.map((_, i) => S[(i + k * 2) % 5]); return `<div class="wc">${[...l, ...l].map(s => `<img src="${img(s + '.webp')}" alt="">`).join('')}</div>`; };
  K.art.innerHTML = `<div class="wl">${[0, 1, 2, 3].map(col).join('')}</div><div class="live"></div>`; const wl = $('.wl', K.art), C = $$('.wc', K.art), lv = $('.live', K.art);
  return { tick(t, p) { const e = ss(.3, .85, p), mob = K.mob(); K.root.style.setProperty('--sc', 1 - e); wl.style.transform = `translate(${mix(mob ? 0 : 22, mob ? 0 : -24, e)}vw,${mix(mob ? -20 : 0, mob ? -22 : 0, e)}vh) rotateX(${mix(48, 10, e) - K.my * 8}deg) rotateY(${mix(0, 24, e)}deg) rotateZ(${mix(-32, -4, e) + K.mx * 5}deg) scale(${mix(1.02, .92, e)})`; C.forEach((c, i) => { const u = ((t * 1.7 + p * 38 + i * 13) % 50); c.style.transform = `translateY(${i % 2 ? -50 + u : -u}%)`; }); lv.style.opacity = ss(.55, .7, p); } };
};

/* ---------- use cases: a departures board ---------- */
H.board = K => {
  const mob = K.mob(), up = s => s.toLocaleUpperCase(lang);
  const F = [[[_('Retail'), _('Stock is off')], [_('Factory'), _('Stops not logged')], [_('Logistics'), _('KPIs come late')], [_('Clinic'), _('Reports by hand')], [_('Finance'), _('Closing drags on')]], [[_('HR'), _('Loose files')], [_('Hotel'), _('Tills don’t talk')], [_('Agency'), _('Margin unknown')], [_('E-shop'), _('Who drives sales')], [_('Services'), _('Three totals')]], [[_('First'), _('Urgent reports')], [_('Then'), _('One data model')], [_('Later'), _('Forecasting')], ['', ''], ['', _('No more guessing')]]];
  const G = Math.max(13, ...F.flat().map(r => up(r[0]).length + 1)); // width of the first column
  const N = Math.max(mob ? 17 : 36, (mob ? 0 : G) + Math.max(...F.flat().map(r => r[1].length)));
  const fit = r => mob ? up(r[1]).slice(0, N).padEnd(N) : (up(r[0]).padEnd(G) + up(r[1])).slice(0, N).padEnd(N), T3 = F.map(f => f.map(fit)), A = [...new Set(' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-,?' + T3.flat().join(''))];
  K.art.innerHTML = `<div class="bdh"${mob ? '' : ` style="grid-template-columns:${G}fr ${N - G}fr"`}>${mob ? '' : `<span>${_('Sector')}</span>`}<span>${_('Problem')}</span></div>${T3[0].map(() => `<div class="fr" style="--n:${N}">${'<i> </i>'.repeat(N)}</div>`).join('')}`;
  const C = $$('.fr', K.art).map(r => [...r.children].map(e => ({ e, a: 0, n: 0 }))), hd = $('.bdh', K.art); let cur = -1, acc = 0, lt = 0;
  return { tick(t, p) {
    const w = p > .46 ? 2 : Math.floor(Math.max(0, t) / 7) % 2; if (w !== cur) { cur = w; C.forEach((r, y) => r.forEach((c, x) => { c.g = Math.max(0, A.indexOf(T3[w][y][x])); c.n = K.still ? 1 : 3 + (rnd(x * 7 + y * 31 + w) * 7 | 0) + (x * .35 | 0) + y; })); const s = $$('span', hd); if (s[1]) { s[0].textContent = w === 2 ? _('When') : _('Sector'); s[1].textContent = w === 2 ? _('What happens') : _('Problem'); } }
    acc += t - lt; lt = t; if (acc < .055 && !K.still) return; acc = 0;
    C.forEach((r, y) => r.forEach((c, x) => { if (!c.n) return; c.n--; c.a = c.n ? 1 + (rnd(c.n * 3 + x * 13 + y * 5 + t) * (A.length - 1) | 0) : c.g; c.e.textContent = A[c.a]; c.e.classList.remove('f'); void c.e.offsetWidth; if (!K.still) c.e.classList.add('f'); }));
  } };
};

/* ---------- blog: fly through the letters into the show floor ---------- */
H.mask = K => {
  K.art.innerHTML = `<video src="${window.FX.video}mwc-hero.mp4" poster="${img('robot.webp')}" muted loop playsinline autoplay preload="auto"></video><div class="sh"></div><svg class="mk"><defs><mask id="mk"><rect width="100%" height="100%" fill="#fff"/><g class="mg"><text text-anchor="middle" font-family="Syne" font-weight="800" fill="#000">MWC</text></g></mask></defs><rect width="100%" height="100%" fill="#ffc400" mask="url(#mk)"/></svg>`;
  const g = $('.mg', K.art), tx = $('text', K.art), sv = $('.mk', K.art), sh = $('.sh', K.art), vd = $('video', K.art); let w, h, ox, oy; if (!K.still) vd.play().catch(() => { });
  return {
    size(a, b) { w = a; h = b; const mob = w < 900; tx.setAttribute('font-size', 100); tx.setAttribute('x', 0); tx.setAttribute('y', 0); const s = w * (mob ? .9 : .92) / tx.getBBox().width * 100, fs = Math.min(s, h * (mob ? .5 : .62) * 1.35); tx.setAttribute('font-size', fs); tx.setAttribute('x', w / 2); const y = h * (mob ? .34 : .56); tx.setAttribute('y', y); const e = tx.getExtentOfChar(1); ox = e.x + e.width * .5; oy = y - fs * .2; if (!mob) { const m = tx.getExtentOfChar(0); ox = m.x + m.width * .13; oy = y - fs * .35; } },
    tick(t, p) { const k = ss(0, 1, (p - .06) / .44), z = Math.exp(k * k * 5.2); g.setAttribute('transform', `translate(${ox * (1 - z)} ${oy * (1 - z)}) scale(${z})`); sv.style.visibility = k > .995 ? 'hidden' : ''; sh.style.opacity = ss(.45, .6, p); K.root.dataset.tone = p < .34 ? 'light' : 'dark'; }
  };
};

/* ---------- team: two named cursors build one screen together, then the client signs it off ---------- */
H.duo = K => {
  // [class, inner html, x, y, w, h (% of the board), start x, start y, who, start time]
  const P = [['p1', '<b>' + _('Branch sales') + '</b><span>' + new Intl.DateTimeFormat(lang, { month: 'long' }).format(new Date(2025, 11, 5)) + '</span>', 6, 7, 88, 13, -46, 64, 1, .7], ['p2', '<small>' + _('Total revenue') + '</small><b>' + eur(119900) + '</b>', 6, 25, 41, 23, 74, -18, 0, 1.1], ['p3', '<i></i><i></i><i></i><i></i><i></i><i></i>', 53, 25, 41, 47, -34, 26, 0, 3], ['p4', '<u></u><u></u><u></u>', 6, 53, 41, 19, 52, 44, 1, 2.6], ['p5', '<span>' + _('Approve') + '</span>', 6, 79, 88, 14, 14, -58, 1, 4.6]];
  const cur = (c, n) => `<div class="cu ${c}"><svg viewBox="0 0 26 30"><path d="M2 2 24 14 13 17 8 28Z"/></svg><b>${n}</b><em></em></div>`;
  K.art.innerHTML = `<div class="bo"><span class="nm">${_('Client panel')}</span>${P.map(([c, h, x, y, w, hh]) => `<div class="pc ${c}" style="left:${x}%;top:${y}%;width:${w}%;height:${hh}%">${h}</div>`).join('')}</div>${cur('cj', 'Jessica')}${cur('cc', 'Cengizhan')}${cur('cs', _('You'))}`;
  const bo = $('.bo', K.art), E = $$('.pc', K.art), C = ['.cj', '.cc', '.cs'].map(q => $(q, K.art)), pos = [[0, 0], [0, 0]], btn = $('.p5', K.art), sp = $('span', btn);
  const say = (e, s) => { const m = $('em', e); if (m.textContent !== s) { m.textContent = s; m.style.display = s ? '' : 'none'; } }; C.forEach(c => { $('em', c).style.display = 'none'; });
  return { tick(t, p) {
    const W = bo.offsetWidth, HH = bo.offsetHeight, X0 = bo.offsetLeft, Y0 = bo.offsetTop, mob = K.mob(), D = 1.25, sc = mob ? .4 : 1, last = [null, null];
    P.forEach(([, , x, y, w, h, sx, sy, who, t0], i) => { const k = ss(t0, t0 + D, t), ox = sx / 100 * W * (1 - k) * sc, oy = sy / 100 * HH * (1 - k) * (mob ? .5 : 1), held = t > t0 && t < t0 + D; E[i].style.transform = `translate(${ox}px,${oy}px) rotate(${(1 - k) * (i % 2 ? 9 : -8)}deg)`; E[i].classList.toggle('held', held); E[i].classList.toggle('set', k > .98); const gx = X0 + (x + w * .72) / 100 * W + ox, gy = Y0 + (y + h * .7) / 100 * HH + oy, a = ss(t0 - .75, t0, t); if (t > t0 - .75 || !last[who]) last[who] = last[who] ? [mix(last[who][0], gx, a), mix(last[who][1], gy, a)] : [gx, gy]; });
    [0, 1].forEach(j => { const id = t > 6 ? 1 : 0, q = last[j], aw = mob && j ? ss(.3, .5, p) : 0, rx = q[0] - aw * W * .46 + id * Math.sin(t * .9 + j * 2) * 16, ry = q[1] + id * (Math.cos(t * .8 + j) * 12 + (j ? -HH * .16 : 0)) - aw * HH * .12; pos[j] = [rx, ry]; C[j].style.transform = `translate(${rx}px,${ry}px)`; });
    say(C[0], t > 6.6 && p < .36 ? _('Does this match accounting?') : ''); say(C[1], t > 8.2 && p < .36 ? _('Yes, I checked every line.') : '');
    const g = ss(.42, .7, p), done = p > .76, bx = X0 + W * .74, by = Y0 + HH * .87; C[2].style.transform = `translate(${mix(mob ? -80 : -120, bx, g)}px,${mix(K.v.clientHeight * (mob ? .5 : 1), by, g) - Math.sin(g * 3.1) * 60}px) scale(${1 - .18 * ss(.73, .76, p) * (1 - ss(.76, .8, p))})`; btn.classList.toggle('ok', done); const T1 = done ? _('Approved') : _('Approve'); if (sp.textContent !== T1) sp.textContent = T1; say(C[2], done ? _('Now I get it.') : '');
    bo.style.transform = `rotate(${K.mx * 1.5}deg) scale(${1 + .03 * ss(.74, .8, p)})`;
  } };
};

/* ---------- web, five steps: six sticky notes become a page, get coloured, checked and launched ---------- */
H.five = K => {
  // label, [scattered x, y, rotation], block [x, y, w, h] in % of the window, colours
  const N = [[_('Goal'), [4, 6, -9], [4, 13, 92, 10], '#ffe27a', 'linear-gradient(90deg,#12151e,#2a3150)'], [_('Audience'), [38, 0, 6], [4, 27, 50, 32], '#d8ff93', 'linear-gradient(120deg,#adff2f,#22d3ee)'], [_('Content'), [70, 12, -5], [58, 27, 38, 32], '#a8f0fb', 'linear-gradient(140deg,#22d3ee,#8b5cf6)'], [_('Pages'), [8, 58, 7], [4, 63, 28, 30], '#d6c9ff', 'linear-gradient(160deg,#ece6ff,#a98bff)'], [_('Languages'), [40, 66, -7], [36, 63, 28, 30], '#ffd0ec', 'linear-gradient(160deg,#eaffc4,#adff2f)'], [_('Budget'), [73, 54, 10], [68, 63, 28, 30], '#ffd9b0', 'linear-gradient(160deg,#d3f7fd,#22d3ee)']];
  const code = ['class Page(models.Model):', '    title = CharField()', '    language = CharField()', '    live = BooleanField()', '', '<header>{% logo %}</header>', '<h1>{{ page.title }}</h1>', '{% for card in cards %}', '  {% include "card.html" %}', '{% endfor %}'];
  const chk = [_('Speed'), _('Accessibility'), _('Forms'), _('All browsers')];
  K.art.innerHTML = `<div class="fv"><div class="halo"></div><div class="fw"><div class="tb"><i></i><i></i><i></i><u>${_('yoursite.com')}</u></div>${N.map(([l], i) => `<div class="nt n${i}"><b>${l}</b><svg preserveAspectRatio="none" viewBox="0 0 100 100"><rect x="1" y="1" width="98" height="98" pathLength="100"/></svg><span><i></i><i></i><i></i></span></div>`).join('')}<div class="scan"></div></div><pre class="cd"></pre><div class="sw">${['#adff2f', '#22d3ee', '#a98bff', '#12151e'].map(c => `<i style="background:${c}"></i>`).join('')}<b>Aa</b></div><ul class="ck2">${chk.map(c => `<li><i class="fa-solid fa-check"></i>${c}</li>`).join('')}</ul><div class="lv"><i></i>${_('Live')}</div>${[0, 1, 2].map(() => '<em class="rg"></em>').join('')}</div>`;
  const fv = $('.fv', K.art), fw = $('.fw', K.art), E = $$('.nt', K.art), cd = $('.cd', K.art), sw = $('.sw', K.art), ck = $$('.ck2 li', K.art), sc = $('.scan', K.art), lv = $('.lv', K.art), rg = $$('.rg', K.art), halo = $('.halo', K.art), rail = $$('.rail i', K.root); let ln = -1;
  return { tick(t, p) {
    const at = i => ss(i / 6 - .02, i / 6 + .09, p), W = fw.clientWidth, HH = fw.clientHeight, a = at(1), b = at(2), c = ss(3 / 6 - .02, 4 / 6 - .05, p), d = at(4), e = ss(5 / 6, 5 / 6 + .12, p), mob = K.mob(), intro = K.still ? 1 : ss(0, 1.2, t);
    fw.style.setProperty('--f', b); fw.style.transform = `perspective(1400px) rotateY(${mix(0, mob ? -6 : -13, b) * (1 - e) + K.mx * 7}deg) rotateX(${mix(0, 5, b) * (1 - e) - K.my * 5}deg) translateY(${-e * 2 + Math.sin(t) * 5 * e}px) scale(${mix(.98, 1.03, e)})`;
    E.forEach((n, i) => { const [, s, q] = N[i], on = ss(i * .12, .6 + i * .12, intro * 1.4), gx = 6 + (i % 3) * 31, gy = 16 + (i / 3 | 0) * 40, x = mix(mix(s[0], gx, a), q[0], b), y = mix(mix(s[1], gy, a), q[1], b), w = mix(27, q[2], b), h = mix(31, q[3], b), f = ss(i / 6, (i + 1.4) / 7.4, c);
      n.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;transform:translateY(${(1 - on) * -120 + Math.sin(t * 1.2 + i * 1.7) * 6 * (1 - a)}px) rotate(${mix(s[2], (i % 2 ? 2 : -2), a) * (1 - b)}deg);opacity:${on};--n:${N[i][3]};--g:${N[i][4]};--l:${1 - ss(0, .5, b)};--d:${100 - b * 100};--p:${f};--o:${b * (1 - f)}`; });
    const cn = Math.floor(c * code.length * 1.25); if (cn !== ln) { ln = cn; cd.innerHTML = code.slice(0, cn).map(l => esc(l) || ' ').join('\n') + '<i class="cur"></i>'; }
    cd.style.opacity = ss(.48, .54, p) * (1 - ss(.66, .71, p)); cd.style.transform = `translateX(${(1 - ss(.48, .56, p)) * -40}px) rotate(-3deg)`;
    sw.style.opacity = ss(.33, .38, p) * (1 - ss(.63, .68, p)); sw.style.transform = `translateY(${(1 - ss(.33, .4, p)) * 40}px) rotate(4deg)`;
    const s2 = ss(4 / 6, 5 / 6 - .03, p); sc.style.opacity = s2 > 0 && s2 < 1 ? 1 : 0; sc.style.top = 6 + s2 * 90 + '%'; ck.forEach((l, i) => { const k = ss(i / 5, i / 5 + .18, s2); l.style.opacity = k * d; l.style.transform = `translateX(${(1 - k) * 40}px) scale(${mix(.8, 1, k)})`; });
    lv.style.opacity = e; lv.style.transform = `translateX(-50%) scale(${mix(.4, 1, e)})`; rg.forEach((r, i) => { const k = (t * .45 + i / 3) % 1; r.style.opacity = e * (1 - k) * .8; r.style.transform = `translate(-50%,-50%) scale(${.7 + k * .9})`; });
    halo.style.opacity = mix(.35, 1, e); halo.style.transform = `translate(-50%,-50%) rotate(${t * 12}deg) scale(${1 + e * .15})`; const st = Math.min(5, Math.floor(p * 6)); rail.forEach((r, i) => r.style.setProperty('--w', cl(p * 6 - 1 - i) * 100 + '%')); fv.dataset.s = st;
  } };
};

/* ---------- qr, four steps: a paper menu becomes a phone menu, a table full of codes, and one price change ---------- */
H.table = K => {
  const it = [[_('Burrata and rocket'), 16], ['Carbonara', 18], [_('Grilled tenderloin'), 34], [_('Sea bass fillet'), 28], ['Crème brûlée', 9]], Q = window.FX.qr, m = Q.length;
  const qr = `<svg viewBox="0 0 ${m} ${m}" shape-rendering="crispEdges"><path d="${Q.map((r, y) => [...r].map((v, x) => v === '1' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}"/></svg>`;
  K.art.innerHTML = `<div class="tv"><div class="tents">${[1, 2, 3, 4, 5, 6].map(n => `<div class="tn"><small>${_('Table')} ${n}</small>${qr}</div>`).join('')}</div><div class="flip"><div class="pp"><h4>${_('Menu')}</h4>${it.map(([a, b]) => `<p><span>${a}</span><b>${b} €</b></p>`).join('')}<i class="stain"></i><s>18 €</s></div><div class="ph"><h4>${_('Menu')}</h4>${it.map(([a, b], i) => `<div class="it"><u style="--c:${['#e9f3d0', '#ffd98a', '#c98a5e', '#bfe3ea', '#ffe7b0'][i]}"></u><span>${a}</span><b>€ ${b}</b></div>`).join('')}</div></div><div class="fl3">${['PDF', _('Photo'), 'Excel'].map(x => `<span>${x}</span>`).join('')}</div><div class="sw">${['#e0a95a', '#f3e6cf', '#7a2e1d', '#0b0806'].map(c => `<i style="background:${c}"></i>`).join('')}<b>Aa</b></div><div class="ed2"><span>Carbonara</span><button type="button" tabindex="-1" aria-hidden="true">−</button><b></b><button type="button" tabindex="-1" aria-hidden="true">+</button></div></div>`;
  const fp = $('.flip', K.art), tn = $$('.tn', K.art), fl = $$('.fl3 span', K.art), sw = $('.sw', K.art), ed = $('.ed2', K.art), eb = $('b', ed), pb = $$('.ph .it b', K.art)[1]; let lp = 0;
  return { tick(t, p) {
    const mob = K.mob(), n = K.steps || 5, at = (i, l = .1) => ss(i / n - .02, i / n + l, p), a = K.still ? 1 : ss(0, 1.1, t), des = ss(2 / n - .02, 2 / n + .1, p), qrs = at(3), man = at(4), up = at(1, .06);
    fp.style.transform = `translate(-50%,-50%) translate(${mix(mix(0, mob ? -86 : -150, qrs), mob ? -88 : -170, man) + K.mx * 14}px,${mix(-300, 0, a) + Math.sin(t) * 5}px) perspective(1200px) rotateZ(${mix(-7, 0, des)}deg) rotateY(${des * 180 + K.mx * 10}deg) scale(${mix(mix(1, .74, qrs), .94, man)})`;
    fl.forEach((e, i) => { const k = up * (1 - des), x = [-1, 1, -1][i], y = [-.34, -.04, .28][i]; e.style.opacity = k; e.style.transform = `translate(-50%,-50%) translate(${x * mix(40, mob ? 128 : 220, k)}px,${y * (mob ? 250 : 430)}px) rotate(${x * 6 + Math.sin(t + i) * 3}deg)`; });
    sw.style.opacity = des * (1 - qrs); sw.style.transform = `translate(${mob ? -30 : 130}px,${mix(60, mob ? 80 : 130, des)}px) rotate(5deg)`;
    tn.forEach((e, i) => { const k = ss(i * .1, .5 + i * .1, qrs), c = i % 2, r = i / 2 | 0, w = mob ? 74 : 138; e.style.opacity = k; e.style.transform = `translate(-50%,-50%) translate(${mix(-60, mix(mob ? 26 : 70, mob ? 44 : 130, man) + c * w * 1.12, k)}px,${(r - 1) * w * 1.32 * k + (1 - k) * 60 - Math.sin(t * 1.3 + i) * 3}px) rotate(${mix(-30, (i % 3 - 1) * 3, k)}deg) scale(${mix(.3, mix(1, .82, man), k)})`; e.classList.toggle('up', man > .5 && Math.floor(t * 3) % 9 === i); });
    const v = 18 + Math.round(ss(.4, 1, man) * 2 + ss(.96, 1, p)); if (v !== lp) { lp = v; eb.textContent = '€ ' + v; pb.textContent = '€ ' + v; pb.classList.remove('hit'); void pb.offsetWidth; pb.classList.add('hit'); }
    ed.style.opacity = man; ed.style.transform = `translate(-50%,0) translateY(${(1 - man) * 60}px)`;
  } };
};

/* ---------- automation: one invoice travels through six stations ---------- */
H.path = K => {
  const ic = ['envelope-open-text', 'file-lines', 'brain', 'shuffle', 'database', 'bell'], F = [[_('Supplier'), _('Nova Flour')], [_('Date'), '12/12'], [_('Total'), eur(480)]], ty = [_('Order'), _('Expense invoice'), _('Contract')], tr = [_('Sales'), _('Accounting'), _('Warehouse')];
  K.art.innerHTML = `<div class="gd"></div><div class="rail2">${ic.map(i => `<b><i class="fa-solid fa-${i}"></i></b>`).join('')}<u></u></div><div class="wv"><div class="orb"></div>
<div class="env2"><i></i><i></i></div><div class="doc"><b>${_('INVOICE')}</b><s></s><s></s><s></s><s></s><p><span>${_('Total')}</span><b>${eur(480)}</b></p><i class="bm"></i><em>${ty[1]}</em></div>
<div class="fd">${F.map(([a, b]) => `<span><small>${a}</small>${b}</span>`).join('')}</div><div class="ty">${ty.map((x, i) => `<span class="${i === 1 ? 'y' : ''}">${x}<u></u></span>`).join('')}</div><div class="try">${tr.map((x, i) => `<span class="${i === 1 ? 'y' : ''}"><i class="fa-solid fa-${['cart-shopping', 'calculator', 'boxes-stacked'][i]}"></i>${x}</span>`).join('')}</div>
<div class="tbx"><header><span>${_('Supplier')}</span><span>${_('Type')}</span><span>${_('Total')}</span></header>${[['Aqua BCN', _('Expense'), 126], [_('Nova Flour'), _('Expense'), 480], ['Luz Norte', _('Expense'), 212]].map(([a, b, c], i) => `<div class="${i === 1 ? 'y' : ''}"><span>${a}</span><span>${b}</span><b>${eur(c)}</b></div>`).join('')}</div>
<div class="nt3"><i class="fa-solid fa-circle-check"></i><div><b>${_('Invoice saved')}</b><span>${_('Nobody had to click anything.')}</span></div></div></div>`;
  const g = s => $(s, K.art), [env, doc, bm, tag, orb, tbx, nt, line, gd] = ['.env2', '.doc', '.bm', '.doc em', '.orb', '.tbx', '.nt3', '.rail2 u', '.gd'].map(g), nd = $$('.rail2 b', K.art), fd = $$('.fd span', K.art), tys = $$('.ty span', K.art), trs = $$('.try span', K.art);
  const put = (e, x, y, s, o, r = 0) => { e.style.opacity = o; e.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`; };
  return { tick(t, p) {
    const n = 6, mob = K.mob(), u = mob ? .56 : 1, at = (i, l = .09) => ss(i / n - .015, i / n + l, p), out = i => 1 - ss((i + 1) / n - .035, (i + 1) / n + .01, p), a = K.still ? 1 : ss(0, 1, t);
    const s1 = at(1), s2 = at(2), s3 = at(3), s4 = at(4), s5 = at(5), op = K.still ? 1 : ss(.6, 1.6, t);
    env.style.setProperty('--o', op); put(env, 0, 60 * u + (1 - a) * 200 + s1 * 260, u, a * (1 - s1), Math.sin(t) * 2);
    const dx = mix(0, -170 * u, s1 * (1 - s2)), dy = mix(mix(10, -70, op), 0, s1) * u + s3 * 60 * u; put(doc, dx, dy + Math.sin(t * 1.1) * 4, u * mix(mix(.62, .94, s1), .5, ss(.52, .64, p)), a * (1 - ss(.63, .67, p)), mix(-4, 0, s1));
    const sc = (t * .5) % 1; bm.style.opacity = s1 * out(1); bm.style.top = sc * 100 + '%'; fd.forEach((e, i) => put(e, (mix(-60, 170, ss(i * .2, .5 + i * .2, s1))) * u, (i - 1) * 104 * u, mob ? .78 : 1, ss(i * .2, .5 + i * .2, s1) * out(1)));
    orb.style.opacity = s2 * out(2); orb.style.transform = `translate(-50%,-50%) scale(${u * (1.05 + Math.sin(t * 2.4) * .04)}) rotate(${t * 40}deg)`; tys.forEach((e, i) => { const k = ss(i * .15, .5 + i * .15, s2); put(e, (i - 1) * (mob ? 112 : 235), (i === 1 ? -215 : -165) * u, (mob ? .72 : 1) * (i === 1 ? 1 + .06 * Math.sin(t * 3) : .92), k * out(2) * (i === 1 ? 1 : .5)); }); tag.style.opacity = ss(.42, .47, p);
    trs.forEach((e, i) => put(e, (i - 1) * (mob ? 112 : 230), 150 * u + (1 - s3) * 90, (mob ? .7 : 1) * (i === 1 ? 1 + .1 * ss(.6, .64, p) : 1), s3 * out(3))); 
    put(tbx, 0, (1 - s4) * 80, mob ? .62 : 1, s4 * mix(1, .3, s5)); tbx.style.setProperty('--in', ss(.68, .76, p)); put(nt, 0, mix(-160, 0, s5), mob ? .74 : 1 + .02 * Math.sin(t * 2), s5);
    const k = cl(p * n / (n - 1) * 1.02) ; line.style.transform = `scaleX(${k})`; nd.forEach((b, i) => b.classList.toggle('on', p >= i / n - .01)); gd.style.transform = `translateX(${-p * 600 - t * 12 % 60}px)`;
  } };
};

/* ---------- Jessica: what she works with, as a live graph; on scroll it sorts itself into four columns ---------- */
H.graph = K => {
  const N = [[_('Quality'), 0], ['Collibra', 1], [_('Governance'), 0], ['Informatica', 1], ['Azure', 2], ['SQL Server', 2], ['Talend', 1], ['Oracle', 2], ['Power BI', 3], ['Qlik', 3], [_('Strategy'), 0], ['Python', 3]], E = [[0, 1], [1, 2], [2, 10], [0, 3], [3, 5], [4, 5], [5, 7], [5, 8], [8, 9], [8, 11], [10, 8], [6, 5], [6, 4], [2, 11], [0, 7]], col = [LIME, VIO, TEAL, '#ffffff'], grp = [_('Govern'), _('Integrate'), _('Store'), _('Show')];
  const c = c2d(K), im = el(K.art, `<img class="pt" src="${img('jessica-cut.webp')}" alt="">`), D = N.map(([s, g]) => ({ e: el(K.art, `<span class="nd2" style="--c:${col[g]}">${s}</span>`), g, x: 0, y: 0 })), LB = grp.map(s => el(K.art, `<b class="gl2">${s}</b>`)); let w, h, hold = null;
  D.forEach(d => { d.e.onpointerdown = e => { hold = d; d.e.setPointerCapture(e.pointerId); }; d.e.onpointermove = e => { if (hold === d) { const r = K.v.getBoundingClientRect(); d.hx = e.clientX - r.left; d.hy = e.clientY - r.top; } }; d.e.onpointerup = d.e.onpointercancel = () => { hold = null; d.hx = null; }; });
  return {
    size(a, b) { w = a; h = b; const q = Math.min(devicePixelRatio, 2); c.canvas.width = w * q; c.canvas.height = h * q; c.setTransform(q, 0, 0, q, 0, 0); },
    tick(t, p) {
      const mob = K.mob(), cx = mob ? w / 2 : w * .72, cy = h * (mob ? .3 : .52), rx = mob ? w * .37 : Math.min(w * .205, 380), ry = h * (mob ? .17 : .335), e = ss(.38, .72, p), k = K.still ? 1 : ss(.2, 1.6, t), seen = [0, 0, 0, 0], gx = g => mob ? w * (.14 + g * .24) : w * (.1 + g * .125);
      im.style.opacity = 1 - ss(.34, .5, p); im.style.left = cx + 'px'; im.style.transform = `translate(-50%,${e * 12}%)`; im.style.bottom = mob ? h * .47 + 'px' : 0;
      D.forEach((d, i) => { const a = i / N.length * 6.283 + t * .07, r = 1 + .1 * Math.sin(t * .6 + i * 2), row = seen[d.g]++; let X = mix(cx, mix(cx + Math.cos(a) * rx * r, gx(d.g), e), k), Y = mix(cy, mix(cy + Math.sin(a) * ry * r, h * (mob ? .2 + row * .085 : .42 + row * .14), e), k); if (d.hx != null) { X = d.hx; Y = d.hy; } d.x += (X - d.x) * (d.x && !K.still ? .14 : 1); d.y += (Y - d.y) * (d.y && !K.still ? .14 : 1); d.e.style.transform = `translate(${d.x}px,${d.y}px) translate(-50%,-50%)`; d.e.style.opacity = k; });
      LB.forEach((l, g) => { l.style.opacity = e; l.style.transform = `translate(${gx(g)}px,${h * (mob ? .13 : .3)}px) translate(-50%,-50%)`; });
      c.clearRect(0, 0, w, h); c.lineWidth = 1.5; E.forEach(([a, b], i) => { const A = D[a], B = D[b]; c.strokeStyle = `rgba(255,255,255,${.28 * k})`; c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); c.stroke(); const f = (t * .35 + i * .37) % 1; c.fillStyle = col[A.g]; c.beginPath(); c.arc(mix(A.x, B.x, f), mix(A.y, B.y, f), 3.5, 0, 7); c.fill(); });
    }
  };
};

/* ---------- Cengizhan: his tools circle around him, then land one by one on the floors of a website ---------- */
H.orbit = K => {
  // icon, name, colour, floor it belongs to
  const T = [['python', 'Python', '#3673a5', 2], ['database', 'SQL', '#07708a', 1], ['js', 'JavaScript', '#b98a00', 3], ['git-alt', 'Git', '#e2492b', 0], ['', 'Django', '#0c4b33', 2], ['html5', 'HTML5', '#dd4b25', 3], ['github', 'GitHub', '#14161c', 0], ['css3-alt', 'CSS3', '#2060d8', 3]];
  const F = [_('Server'), _('Database'), 'Django', _('Interface'), _('Your site')], ln = (n, c = '') => `<p class="${c}">${'<i></i>'.repeat(n)}</p>`;
  const face = [ln(5, 'led') + ln(5, 'led'), ln(4, 'row') + ln(4, 'row') + ln(4, 'row'), ln(1) + ln(1) + ln(1) + ln(1), ln(1, 'wa') + ln(3, 'wb'), ln(4, 'na') + ln(1, 'he') + ln(3, 'ca')];
  const ring = c => `<svg class="ob ${c}"><path pathLength="100"/><path class="cm" pathLength="100"/><path pathLength="100"/><path class="cm" pathLength="100"/></svg>`;
  K.art.innerHTML = `${ring('bk2')}<img class="pt" src="${img('cengizhan-cut.webp')}" alt=""><div class="iso">${F.map((f, i) => `<div class="flr f${i}">${face[i]}<b>${f}</b></div>`).join('')}</div>${ring('fr3')}${T.map(([i, n, c]) => `<span class="tk" style="--c:${c}">${i ? `<i class="fa-${i === 'database' ? 'solid' : 'brands'} fa-${i}"></i>` : '<i class="dj">dj</i>'}<b>${n}</b></span>`).join('')}<div class="lv2"><i></i>${_('Live')}</div>`;
  const im = $('.pt', K.art), iso = $('.iso', K.art), FL = $$('.flr', K.art), tk = $$('.tk', K.art), lv = $('.lv2', K.art), obs = $$('.ob', K.art), TILT = [-.24, .3], seat = T.map((x, i) => T.slice(0, i).filter(y => y[3] === x[3]).length); let w = 0, h = 0, spin = 0, lt = 0, g = {};
  return {
    size(a, b) {
      w = a; h = b; const mob = K.mob(); g = mob ? { cx: w / 2, cy: h * .33, rx: w * .4, ry: h * .062, sx: w * .43, sy: h * .405, s: Math.min(w * .37, h * .168) } : { cx: w * .73, cy: h * .57, rx: Math.min(w * .225, h * .5), ry: h * .125, sx: w * .665, sy: h * .74, s: Math.min(h * .37, w * .205) };
      K.art.style.setProperty('--s', g.s + 'px'); im.style.left = g.cx + 'px'; im.style.bottom = mob ? h * .47 + 'px' : 0;
      obs.forEach((o, j) => $$('path', o).forEach((q, i) => { const n = i / 2 | 0, pt = a => { const x = Math.cos(a) * g.rx, y = Math.sin(a) * g.ry, c = Math.cos(TILT[n]), s = Math.sin(TILT[n]); return `${g.cx + x * c - y * s} ${g.cy + x * s + y * c}`; }; q.setAttribute('d', `M${pt(j ? 0 : Math.PI)}A${g.rx} ${g.ry} ${TILT[n] * 57.3} 0 1 ${pt(j ? Math.PI : Math.PI * 2)}`); }));
    },
    tick(t, p) {
      const mob = K.mob(), out = ss(.3, .46, p), on = K.still ? 1 : ss(.1, 1.3, t), base = mob ? 58 : 92, dt = Math.min(.05, t - lt); lt = t; spin += dt * (.34 + out * .5);
      const at = i => ss(.42 + i * .095, .53 + i * .095, p), gap = g.s * .29, live = ss(.9, .97, p);
      im.style.opacity = on * (1 - out); im.style.transform = `translate(calc(-50% + ${K.mx * -14}px),${(1 - on) * 14 + out * 26}%)`; obs.forEach(o => { o.style.opacity = on * (1 - ss(.34, .5, p)); });
      iso.style.transform = `translate(${g.sx + K.mx * 12}px,${g.sy + Math.sin(t) * 3}px) rotateX(60deg) rotateZ(${-45 + K.mx * 8}deg)`;
      FL.forEach((f, i) => { const k = at(i); f.style.opacity = ss(0, .35, k); f.style.transform = `translate(-50%,-50%) translateZ(${i * gap + (1 - k) * h * .5 + (i === 4 ? live * gap * .35 : 0)}px)`; });
      tk.forEach((e, i) => {
        const [, , , f] = T[i], r = i % 2, a = spin + (i >> 1) * Math.PI / 2 + r * Math.PI / 4, x = Math.cos(a) * g.rx, y = Math.sin(a) * g.ry, c = Math.cos(TILT[r]), s = Math.sin(TILT[r]), z = Math.sin(a), k = ss(.42 + f * .095, .55 + f * .095, p);
        const X = mix(g.cx + x * c - y * s, g.sx + g.s * (mob ? .86 : .92) + seat[i] * (mob ? 22 : 56) + (mob ? 6 : 16), k), Y = mix(g.cy + x * s + y * c + Math.sin(t * 1.3 + i) * 4, g.sy - f * gap * .866 - g.s * .02, k), S = mix(mix(.7, 1.08, (z + 1) / 2) * on, mob ? .56 : .56, k);
        e.style.transform = `translate(${X}px,${Y - Math.sin(k * 3.14) * 60}px) translate(-50%,-50%) scale(${S})`; e.style.zIndex = k > .02 ? 5 + seat[i] : z > 0 ? 4 : 1; e.style.opacity = on * mix(mix(.72, 1, (z + 1) / 2), 1, k); e.style.setProperty('--b', base + 'px');
      });
      lv.style.opacity = live; lv.style.transform = `translate(${g.sx}px,${g.sy - 4.35 * gap * .866 - g.s * (mob ? .62 : .56)}px) translate(-50%,-50%) scale(${mix(.4, 1, live) * (1 + .02 * Math.sin(t * 3))})`;
    }
  };
};

/* ---------- contact: a letter you can write on; it folds, gets a stamp and flies off ---------- */
H.letter = K => {
  K.art.removeAttribute('aria-hidden');
  K.art.innerHTML = `<div class="env"><div class="bk"></div><div class="lt"><label for="ltx">${_('Hello G-Fenix,')}</label><textarea id="ltx" rows="5" maxlength="220"></textarea></div><div class="flp"></div><svg class="fr2" viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 300 206 600 6V356Q600 380 576 380H24Q0 380 0 356Z" fill="#adff2f"/><path d="M8 372 246 194M592 372 354 194" stroke="#7fc40f" stroke-width="3" fill="none"/></svg><div class="stp" aria-hidden="true"><b>BCN</b><span>G-FENIX</span></div></div>`;
  const [env, lt, fp, stp, ta] = ['.env', '.lt', '.flp', '.stp', 'textarea'].map(s => $(s, K.art)), S = _('We have three branches and cannot see the sales in one place. Can you fix that?'); let own = false;
  // What the visitor writes here also lands in the real form below.
  ta.oninput = () => { own = true; const m = $('#cuMsg'); if (m) m.value = ta.value; }; ta.onfocus = () => { if (!own) { own = true; ta.value = ''; } };
  return { tick(t, p) {
    const o = K.still ? 1 : ss(.4, 1.2, t), r = K.still ? 1 : ss(1, 2, t), back = ss(.22, .44, p), shut = ss(.42, .56, p), st = ss(.56, .62, p), go = ss(.74, 1.2, p), up = r * (1 - back), mob = K.mob();
    fp.style.transform = `rotateX(${mix(0, 180, o * (1 - shut))}deg)`; fp.style.zIndex = o * (1 - shut) > .5 ? 1 : 4; lt.style.transform = `translateY(${-up * (mob ? 66 : 62)}%)`; ta.tabIndex = back > .5 ? -1 : 0; stp.style.opacity = st; stp.style.transform = `rotate(8deg) scale(${mix(2.4, 1, st)})`;
    env.style.transform = `translate(${go * go * (mob ? 40 : 60)}vw,${Math.sin(t * 1.2) * 6 + (1 - back) * (mob ? 46 : 90) * r - Math.sin(go * 1.6) * (mob ? 160 : 420)}px) rotate(${-3 + K.mx * 4 - go * 22}deg) scale(${1 - go * .45})`;
    if (!own) { const v = K.still ? S : S.slice(0, Math.max(0, (t - 2.2) * 24)); if (ta.value !== v) ta.value = v; }
  } };
};

/* ---------- shared runner ---------- */
// Phones: where each drawing ends (share of the screen height, per caption, measured at 402x690: an iPhone with Safari's bars).
// When a caption needs more room, the drawing shrinks to end above it.
const LOW = { web: [.64, .585, .41], cells: [.525, .47, .563], sketch: [.485, .525], duo: [.57, .64], panel: [.553, .553, .532], qr: [.5, .612], rings: [.45, .575], graph: [.532, .395], orbit: [.532, .478], letter: [.655, .503], table: [.576, .573, .589, .535, .598], five: [.49, .44, .535, .535, .538, .545] };
export default async function hx(root, still) {
  const v = $('.v', root), art = $('.art', root), caps = $$('.c', root), n = caps.length, K = { root, v, art, still, gsap, mx: 0, my: 0, steps: n, mob: () => innerWidth < 900 };
  await Promise.race([Promise.all(['800 60px Syne', '500 20px "DM Sans"', '700 30px Caveat', '400 15px "JetBrains Mono"'].map(f => document.fonts.load(f, 'ağşñç'))), new Promise(r => setTimeout(r, 2500))]);
  const fx = await (H[root.dataset.h] || window.FXGL.scenes[root.dataset.h])(K); let tp = 0, p = 0, t0 = null, lw = 0, lh = 0, room = [], z = 1; const low = LOW[root.dataset.h]; const board = root.dataset.h === 'board'; art.style.transformOrigin = board ? '50% 100%' : '50% 74px';
  const size = () => { const w = v.clientWidth, h = v.clientHeight; if (w === lw && (w < 900 || h === lh)) return; lw = w; lh = h; fx.size?.(w, h); room = caps.map((c, i) => w >= 900 ? 1 : low ? cl((c.offsetTop - 88) / (h * low[i] - 74), .42, 1) : board ? cl((art.offsetTop + art.offsetHeight - 14 - Math.max(...[...c.children].map(e => c.offsetTop + e.offsetTop + e.offsetHeight))) / art.offsetHeight, .5, 1) : 1); }; size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { K.mx = e.clientX / innerWidth - .5; K.my = e.clientY / innerHeight - .5; } });
  ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', onUpdate: s => { tp = s.progress; }, onRefresh: s => { tp = s.progress; } });
  gsap.ticker.add(t => {
    const r = root.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; t0 ??= t; p += (tp - p) * (still ? 1 : .14); if (Math.abs(tp - p) < 1e-4) p = tp;
    const f = Math.min(.09, .3 / n); let sum = 0, fits = 0; caps.forEach((c, i) => { const a = i ? ss(i / n, i / n + f, p) : 1, b = i < n - 1 ? 1 - ss((i + 1) / n - f, (i + 1) / n - .01, p) : 1; sum += a * b; fits += a * b * room[i]; c.style.opacity = a * b; c.style.visibility = a * b < .01 ? 'hidden' : 'visible'; c.style.setProperty('--dy', (1 - a) * 46 - (1 - b) * 46 + 'px'); });
    if (low || board) { if (sum > .1) z += (fits / sum - z) * (still || t === t0 ? 1 : .12); art.style.transform = z > .998 ? '' : `scale(${z})`; }
    fx.tick(still ? 60 : t - t0, p);
  });
}
