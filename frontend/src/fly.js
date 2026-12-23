// Particle storyteller. A .fly section holds .step blocks; particles alternate
// between writing a step's heading and forming that step's shape on the other side.
import * as T from 'three';
import logo from './logo.png';

const R = Math.random, TAU = Math.PI * 2, S = 400;

/* ---------- 2D drawn shapes: white ink on a 400x400 canvas, origin centred ---------- */
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const box = (c, x, y, w, h, r, lw) => { rr(c, x, y, w, h, r); lw ? (c.lineWidth = lw, c.stroke()) : c.fill(); };
const line = (c, w, ...p) => { c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
const DRAW = {
  check: { z: .7, ry: -.35, rx: .08, d: c => { c.lineCap = c.lineJoin = 'round'; line(c, 52, [-150, 10], [-45, 115], [160, -115]); } },
  bulb: { z: .8, ry: -.3, rx: .05, d: c => { c.beginPath(); c.arc(0, -50, 122, Math.PI * .72, Math.PI * .28); c.lineTo(46, 92); c.lineTo(-46, 92); c.closePath(); c.lineWidth = 17; c.stroke(); line(c, 10, [-26, 84], [-40, -30], [0, 0], [40, -30], [26, 84]); [112, 136, 160].forEach((y, i) => box(c, -46 + i * 8, y, 92 - i * 16, 13, 6)); c.lineCap = 'round'; [[-172, -50], [172, -50], [-122, -172], [122, -172], [0, -196]].forEach(([x, y]) => line(c, 12, [x, y], [x * 1.12, -50 + (y + 50) * 1.12])); } },
  clock: { z: .5, ry: -.38, rx: .1, d: c => { c.lineCap = 'round'; c.lineWidth = 30; c.beginPath(); c.arc(0, 0, 168, 0, TAU); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = i % 3 ? 128 : 116; line(c, i % 3 ? 7 : 13, [Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a) * 138, Math.sin(a) * 138]); } line(c, 24, [0, 0], [-52, -48]); line(c, 17, [0, 0], [64, -82]); c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill(); } },
};

const ink = draw => {
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d', { willReadFrequently: true });
  c.translate(S / 2, S / 2); c.scale(.96, .96); c.fillStyle = c.strokeStyle = '#fff'; draw(c);
  const d = c.getImageData(0, 0, S, S).data, on = []; for (let i = 0; i < S * S; i++) if (d[i * 4 + 3] > 128) on.push(i); return on;
};
const tilt = (a, ry, rx) => { const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx); for (let o = 0; o < a.length; o += 3) { const x = a[o] * cy + a[o + 2] * sy, z = -a[o] * sy + a[o + 2] * cy, y = a[o + 1]; a[o] = x; a[o + 1] = y * cx - z * sx; a[o + 2] = y * sx + z * cx; } return a; };

export default async function fly(root, still, gsap) {
  const stage = root.querySelector('.stage'), canvas = stage.querySelector('canvas'), steps = [...root.querySelectorAll('.step')];
  const small = innerWidth < 900, N = small ? 9000 : 17000;
  await Promise.race([Promise.all([document.fonts.load('800 60px Syne', 'ağşñç'), document.fonts.ready]), new Promise(r => setTimeout(r, 2500))]);
  const im = new Image(); im.src = logo; await im.decode();
  const cache = {};
  const local = name => {
    if (cache[name]) return cache[name];
    const a = new Float32Array(N * 3), put = (n, x, y, z) => { a[n * 3] = x; a[n * 3 + 1] = y; a[n * 3 + 2] = z; }; let ry = 0, rx = .05;
    if (name === 'tangle') { // a ball of tangled threads
      const K = Array.from({ length: 34 }, () => ({ f: [1, 1, 1].map(() => 1 + (R() * 3 | 0)), o: [R() * TAU, R() * TAU, R() * TAU], r: 1.05 + R() * 1.2, a: R() * TAU, b: R() * TAU })); rx = .2;
      for (let n = 0; n < N; n++) { if (R() < .1) { const t = R() * TAU, q = Math.acos(2 * R() - 1), r = .4 + R() ** .5 * 2.5; put(n, r * Math.sin(q) * Math.cos(t), r * Math.cos(q), r * Math.sin(q) * Math.sin(t)); continue; }
        const k = K[n % K.length], t = R() * TAU, v = k.f.map((f, i) => Math.sin(t * f + k.o[i])), l = Math.hypot(...v) || 1, r = k.r * (.72 + .28 * Math.min(1, l)), j = () => (R() - .5) * .05, ca = Math.cos(k.a), sa = Math.sin(k.a), cb = Math.cos(k.b), sb = Math.sin(k.b), x = v[0] * ca - v[1] * sa, y0 = v[0] * sa + v[1] * ca, y = y0 * cb - v[2] * sb, z = y0 * sb + v[2] * cb; put(n, x / l * r + j(), y / l * r + j(), z / l * r + j()); }
    }
    else if (name === 'lattice') { ry = -.5; rx = .28; for (let n = 0; n < N; n++) put(n, ((R() * 8 | 0) - 3.5) * .6 + (R() - .5) * .27, ((R() * 7 | 0) - 3) * .6 + (R() - .5) * .27, ((R() * 3 | 0) - 1) * .8 + (R() - .5) * .27); }
    else if (name === 'bars') { ry = -.5; rx = .26; const H = [.8, 1.25, 1, 1.8, 2.2, 2.9, 3.7]; for (let n = 0; n < N; n++) { let b; do b = R() * 7 | 0; while (R() > H[b] / 3.7); const f = R(); let u = R() - .5, v = R() - .5; if (f < .4) v = .5; else if (f < .6) v = -.5; else if (f < .9) u = R() < .5 ? .5 : -.5; put(n, (b - 3) * .74 + u * .5, -1.9 + (f > .9 ? H[b] : R() * H[b]), v * .5); } }
    else {
      const d = name === 'logo' ? { z: .5, ry: -.22, d: c => c.drawImage(im, -190, -190, 380, 380) } : DRAW[name]; ry = d.ry; rx = d.rx || 0;
      const L = (d.layers || [d.d]).map(ink), all = L.reduce((s, l) => s + l.length, 0);
      for (let n = 0; n < N; n++) { let q = R() * all | 0, k = 0; while (q >= L[k].length) q -= L[k++].length; const i = L[k][q], stray = R() < .05; put(n, ((i % S) + R() - S / 2) / S * 5.2 + (stray ? (R() - .5) * 3 : 0), (S / 2 - (i / S | 0) - R()) / S * 5.2 + (stray ? (R() - .5) * 3 : 0), (R() - .5) * d.z + (d.layers ? (k - 1) * .75 : 0) + (stray ? R() - .5 : 0)); }
    }
    return cache[name] = tilt(a, ry, rx);
  };

  /* ---------- states in world space ---------- */
  let states = []; const first = steps[0].dataset.from, lead = first ? 1 : 0; // data-from: what the first shape is made out of
  const build = () => {
    const w = innerWidth, h = stage.clientHeight, u = 7.279 / h, half = w * u / 2, mob = w < 900, top = stage.getBoundingClientRect();
    const shape = (el, name = el.dataset.shape) => {
      const mid = el.dataset.side === 'c'; let sc = mob ? Math.min(.56, half / 2.75) : mid ? .62 : Math.min(1, half / 5.82), c = mid ? [0, mob ? 1.35 : 1.35] : mob ? [0, 1.55] : [(el.dataset.side === 'r' ? -1 : 1) * half * .48, 0];
      if (mob) { // phones: the shape fills the space between the bar and the text, never behind it
        const t = el.querySelector('h1,h2').getBoundingClientRect().top - top.top, lo = Math.max(150, t - 10), hi = 62, room = (lo - hi) * u; sc = Math.min(sc, room / 5.5); c = [0, (h / 2 - (lo + hi) / 2) * u]; }
      const src = local(name), p = new Float32Array(N * 3), g = new Float32Array(N);
      for (let n = 0; n < N; n++) { p[n * 3] = src[n * 3] * sc; p[n * 3 + 1] = src[n * 3 + 1] * sc; p[n * 3 + 2] = src[n * 3 + 2] * sc; g[n] = Math.min(1, Math.max(0, (src[n * 3] + 2.5) / 5)); }
      return { p, g, c, sway: name === 'tangle' ? 2.4 : 1 };
    };
    const word = el => {
      const hd = el.querySelector('h1,h2'), cs = getComputedStyle(hd), cv = document.createElement('canvas'), k = Math.min(1, 1500 / w); cv.width = w * k; cv.height = h * k;
      const c = cv.getContext('2d', { willReadFrequently: true }); c.scale(k, k); c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; c.letterSpacing = cs.letterSpacing; c.fillStyle = '#fff'; const m = c.measureText('H'), A = m.fontBoundingBoxAscent, B = m.fontBoundingBoxDescent;
      const walk = document.createTreeWalker(hd, NodeFilter.SHOW_TEXT), r = document.createRange();
      while (walk.nextNode()) { const nd = walk.currentNode; for (const t of nd.data.matchAll(/\S+/g)) { r.setStart(nd, t.index); r.setEnd(nd, t.index + t[0].length); const b = r.getBoundingClientRect(); c.fillText(t[0], b.left - top.left, b.top - top.top + (b.height - A - B) / 2 + A); } }
      const W = cv.width, d = c.getImageData(0, 0, W, cv.height).data, on = []; let lo = 1e9, hi = 0; for (let i = 0; i < d.length / 4; i++) if (d[i * 4 + 3] > 110) { on.push(i); const x = i % W; if (x < lo) lo = x; if (x > hi) hi = x; }
      const p = new Float32Array(N * 3), g = new Float32Array(N);
      for (let n = 0; n < N; n++) { const i = on[R() * on.length | 0], x = (i % W) + R(), y = (i / W | 0) + R(); p[n * 3] = (x / k - w / 2) * u; p[n * 3 + 1] = (h / 2 - y / k) * u; p[n * 3 + 2] = (R() - .5) * .05; g[n] = (x - lo) / (hi - lo || 1); }
      return { p, g, c: [0, 0], sway: 0, word: 1 };
    };
    states = first ? [shape(steps[0], first), shape(steps[0])] : [shape(steps[0])]; steps.slice(1).forEach(s => states.push(word(s), shape(s)));
  };

  /* ---------- gl ---------- */
  const U = { m: { value: 0 }, i: { value: still ? 0 : 1 }, t: { value: 0 }, s: { value: 1 }, ang: { value: new T.Vector2() }, ca: { value: new T.Vector4() }, cb: { value: new T.Vector4() } };
  const g = new T.BufferGeometry(), at = (n, z) => { const b = new T.BufferAttribute(new Float32Array(N * z), z); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; };
  const pa = at('position', 3), pb = at('pb', 3), ga = at('ga', 1), gb = at('gb', 1), dl = at('dl', 1), rnd = at('rnd', 1); for (let n = 0; n < N; n++) rnd.array[n] = R();
  const mat = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute vec3 pb;attribute float ga,gb,dl,rnd;uniform float m,i,t,s;uniform vec2 ang;uniform vec4 ca,cb;varying vec3 c;varying float a;
vec3 place(vec3 p,vec4 k){float y=ang.x*k.w,x=ang.y*k.w;p.xz=mat2(cos(y),-sin(y),sin(y),cos(y))*p.xz;p.yz=mat2(cos(x),sin(x),-sin(x),cos(x))*p.yz;return p+k.xyz;}
void main(){float d=dl*.45,k=smoothstep(d,d+.55,m),arc=sin(k*3.14159);
vec3 v=mix(place(position,ca),place(pb,cb),k);
v+=arc*vec3(sin(rnd*31.+v.y*1.3),cos(rnd*47.+v.x*.9),sin(rnd*77.)*1.4)*.62;
float still=mix(ca.w,cb.w,k);v+=vec3(sin(t*.6+rnd*40.),cos(t*.5+rnd*70.),sin(t*.4+rnd*90.))*(.004+.014*still);
float e=smoothstep(rnd*.4,rnd*.4+.6,i);v+=e*vec3(sin(rnd*91.)*3.4,cos(rnd*57.)*2.6,sin(rnd*133.)*2.);
float h=mix(ga,gb,k);vec3 L=vec3(.68,1.,.18),E=vec3(.13,.83,.93),V=vec3(.6,.42,1.);c=h<.5?mix(L,E,h*2.):mix(E,V,h*2.-1.);a=mix(.95,.5+.5*rnd,still);
vec4 q=modelViewMatrix*vec4(v,1.);gl_Position=projectionMatrix*q;gl_PointSize=s*(1.2+rnd*mix(1.1,1.9,still))*10./-q.z;}`,
    fragmentShader: `varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,a*smoothstep(.5,.15,d));}` });
  const re = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 60), pts = new T.Points(g, mat);
  cam.position.z = 10; pts.frustumCulled = false; sc.add(pts);
  let seg = -1;
  const load = k => {
    if (k === seg) return; seg = k; const A = states[k], B = states[k + 1] || A; pa.array.set(A.p); pb.array.set(B.p); ga.array.set(A.g); gb.array.set(B.g);
    // write left to right: whoever lands on (or leaves) the left edge of the words goes first
    const o = B.word ? B.g : A.word ? A.g : rnd.array; for (let n = 0; n < N; n++) dl.array[n] = o[n] * .85 + rnd.array[n] * .15;
    [pa, pb, ga, gb, dl].forEach(b => b.needsUpdate = true); U.ca.value.set(A.c[0], A.c[1], 0, A.sway); U.cb.value.set(B.c[0], B.c[1], 0, B.sway);
  };
  const size = () => { const w = innerWidth, h = stage.clientHeight, pr = Math.min(devicePixelRatio, 2); re.setPixelRatio(pr); re.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); U.s.value = pr * (w < 900 ? 1.1 : 1.3) * Math.max(1, h / 900); build(); seg = -1; };
  size(); let lw = innerWidth, tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => { if (innerWidth !== lw || innerWidth >= 900) { lw = innerWidth; size(); } }, 200); });
  let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  /* ---------- timeline ---------- */
  const pos = { v: 0 }, n = steps.length - 1;
  steps.slice(1).forEach(s => { gsap.set(s, { autoAlpha: 1 }); gsap.set(s.querySelector('h1,h2'), { clipPath: 'inset(-20% 100% -20% -2%)' }); gsap.set(s.querySelectorAll('.more>*'), { autoAlpha: 0, y: 34 }); });
  if (n) {
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: still ? true : .5 } });
    if (lead) tl.to(pos, { v: 1, duration: .72 }, .02);
    steps.slice(1).forEach((s, i) => {
      const at = .12 + lead * .95 + i * 1.55;
      tl.to(steps[i], { autoAlpha: 0, duration: .16 }, at)
        .to(pos, { v: lead + i * 2 + 1, duration: .5 }, at + .04)
        .to(pos, { v: lead + i * 2 + 2, duration: .5 }, at + .62)
        .to(s.querySelector('h1,h2'), { clipPath: 'inset(-20% -2% -20% -2%)', duration: .34 }, at + .6)
        .to(s.querySelectorAll('.more>*'), { autoAlpha: 1, y: 0, duration: .2, stagger: .06 }, at + .78);
    });
    tl.to({}, { duration: .3 });
  }
  gsap.ticker.add(t => {
    if (root.getBoundingClientRect().bottom < 0) { canvas.style.visibility = 'hidden'; return; } canvas.style.visibility = '';
    const k = Math.min(Math.floor(pos.v), Math.max(0, states.length - 2)); load(k); U.m.value = pos.v - k; U.t.value = still ? 0 : t;
    U.ang.value.x += ((still ? 0 : Math.sin(t * .35) * .16 + mx * .5) - U.ang.value.x) * .06; U.ang.value.y += ((still ? 0 : my * .25) - U.ang.value.y) * .06; re.render(sc, cam);
  });
  if (!still) gsap.to(U.i, { value: 0, duration: 2.2, ease: 'power2.inOut' });
}
