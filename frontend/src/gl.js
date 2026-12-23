// Scenes that need three.js. Loaded only on the pages that use them.
import * as T from 'three';
import logo from './logo.png';
import fly from './fly.js';
import { $, _, lang, cl, ss, mix, rnd, el, esc, LIME, TEAL, VIO, INK } from './util.js';

const H = {};
const gl = K => { const cv = el(K.art, '<canvas class="full"></canvas>'), re = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); re.setPixelRatio(Math.min(devicePixelRatio, 2)); return re; };

/* ---------- qr: a real code built from blocks; it lies flat, then turns into the menu ---------- */
H.qr = K => {
  const Q = window.FX.qr, m = Q.length, re = gl(K), sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 100), G = new T.Group(), on = []; cam.position.z = 14;
  Q.forEach((r, y) => [...r].forEach((v, x) => v === '1' && on.push([x - m / 2 + .5, m / 2 - y - .5]))); const u = 4.7 / m;
  const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ color: '#0b0e15', roughness: .5 }), on.length), O = new T.Object3D(); im.castShadow = true;
  const base = new T.Mesh(new T.BoxGeometry(5.5, 5.5, .3), new T.MeshStandardMaterial({ color: '#ffffff', roughness: .8 })); base.position.z = -.15; base.receiveShadow = true;
  const sun = new T.DirectionalLight('#fff', 2.4); sun.position.set(-5, 6, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); re.shadowMap.enabled = true;
  sc.add(new T.HemisphereLight('#fff', '#cfe8a0', 1.7), sun, G); G.add(im, base);
  const ph = el(K.art, `<div class="ph hxp"><h4>${_('Menu')}</h4><div class="lg3"><u>${lang.toUpperCase()}</u>${['EN', 'ES', 'TR', 'CA'].filter(l => l !== lang.toUpperCase()).slice(0, 2).map(l => `<span>${l}</span>`).join('')}</div>${[[_('Burrata and rocket'), _('Tomato, basil'), 16], ['Carbonara', _('Egg, guanciale'), 18], [_('Grilled tenderloin'), _('250 g, root vegetables'), 34], [_('Sea bass fillet'), _('Lemon, capers'), 28], ['Crème brûlée', _('Vanilla'), 9], ['Aperol Spritz', _('Orange, prosecco'), 11]].map(([a, b, c]) => `<div class="it"><span>${a}<i>${b}</i></span><b>€ ${c}</b></div>`).join('')}</div>`), hit = new T.Vector3(99, 99, 0), ray = new T.Raycaster(), pl = new T.Plane(), nv = new T.Vector3();
  return {
    size(w, h) { re.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const hh = Math.tan(cam.fov * Math.PI / 360) * 14, hw = hh * cam.aspect; K.o = w < 900 ? [0, hh * .42, hw / 3.2] : [hw * .48, 0, 1]; },
    tick(t, p) {
      const f = ss(.08, .34, p), g = p * 2.6 - 1.25, [x, y, s] = K.o; G.position.set(x, y, 0); G.scale.setScalar(Math.min(1, s) * mix(.9, 1, f)); G.rotation.set(mix(-.92, 0, f) + K.my * .15 * (1 - f), K.mx * .35 * (1 - f), mix(.62 + Math.sin(t * .25) * .08, 0, f)); G.updateMatrixWorld();
      ray.setFromCamera({ x: K.mx * 2, y: -K.my * 2 }, cam); nv.set(0, 0, 1).applyQuaternion(G.quaternion); pl.setFromNormalAndCoplanarPoint(nv, G.position); if (ray.ray.intersectPlane(pl, hit)) G.worldToLocal(hit);
      on.forEach(([a, b], i) => { const X = a * u, Y = b * u, d = Math.hypot(X - hit.x, Y - hit.y), rise = K.still ? 1 : ss(0, 1, t * .9 - (a + b + m) / m * .7), gone = ss(0, .35, g - (a - b + m) / m / 2 * .8), hgt = (.22 + .16 * Math.sin(t * 1.5 + a * .5 + b * .35) + .7 * Math.exp(-d * d * 2.2)) * (1 - f * .8) * rise * (1 - gone) + .002; O.position.set(X, Y, hgt / 2 + gone * 1.5); const q = u * 1.01 * (1 - gone) * (.2 + .8 * rise) + 1e-4; O.scale.set(q, q, hgt); O.updateMatrix(); im.setMatrixAt(i, O.matrix); });
      im.instanceMatrix.needsUpdate = true; const e = ss(.62, .86, p); base.scale.setScalar(1 - e + 1e-4); re.render(sc, cam);
      const z = ss(.55, .85, p); ph.style.transform = `translate(-50%,${mix(K.mob() ? -110 : 110, 0, z)}vh) rotate(${mix(14, -3 + K.mx * 6, z)}deg)`;
    }
  };
};

/* ---------- automation: an assembly line for paperwork ---------- */
H.line = K => {
  const re = gl(K), sc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 200), mat = (c, r = .6) => new T.MeshStandardMaterial({ color: c, roughness: r }), bx = (w, h, d, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };
  re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap; const sun = new T.DirectionalLight('#fff', 2.6); sun.position.set(-6, 14, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 10, bottom: -10, far: 50 }); sun.shadow.radius = 5; sc.add(new T.HemisphereLight('#fff', '#c9d2e4', 2), sun);
  const fl = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: .16 })); fl.rotation.x = -Math.PI / 2; fl.position.y = -1.2; fl.receiveShadow = true; sc.add(fl);
  const belt = bx(80, .34, 2.1, mat('#1b202c')); belt.position.y = -.17; sc.add(belt); for (const z of [-1.12, 1.12]) { const r = bx(80, .5, .14, mat('#aab3c6', .3)); r.position.set(0, -.14, z); sc.add(r); } for (let i = -9; i <= 9; i++) for (const z of [-.95, .95]) { const l = bx(.18, 1, .18, mat('#8d97ad')); l.position.set(i * 3, -.75, z); sc.add(l); }
  const rib = []; for (let i = 0; i < 60; i++) { const r = new T.Mesh(new T.BoxGeometry(.05, .02, 2), mat('#39415a')); r.position.y = .005; sc.add(r); rib.push(r); }
  const MX = [-4.6, 0, 4.6], MC = [VIO, TEAL, LIME], lab = [_('Reads'), _('Sorts'), _('Sends')].map(s => { const c = document.createElement('canvas'); c.width = 512; c.height = 180; const x = c.getContext('2d'); x.font = '800 104px Syne'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = INK; x.fillText(s, 256, 94, 490); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; });
  const Mc = MX.map((x, i) => { const g = new T.Group(), b = bx(2.5, 2.3, 2.7, mat(MC[i], .5)), top = bx(1.5, .5, 1.5, mat('#1b202c')), lamp = new T.Mesh(new T.SphereGeometry(.2, 20, 14), new T.MeshStandardMaterial({ color: '#fff', emissive: MC[i], emissiveIntensity: .2 })), l = new T.Mesh(new T.PlaneGeometry(2.2, .77), new T.MeshBasicMaterial({ map: lab[i], transparent: true })); b.position.y = 1.15; top.position.y = 2.5; lamp.position.y = 2.92; l.position.set(0, 1.2, 1.36); g.add(b, top, lamp, l); for (const s of [-1, 1]) { const h = new T.Mesh(new T.PlaneGeometry(1.9, 1.15), new T.MeshBasicMaterial({ color: '#0d1018' })); h.rotation.y = s * Math.PI / 2; h.position.set(s * 1.256, .6, 0); g.add(h); } g.position.x = x; sc.add(g); return { g, lamp, x }; });
  const N = 13, sp = 2.45, L = N * sp, col = [LIME, TEAL, VIO].map(c => new T.Color(c)), white = new T.Color('#fff'), I = Array.from({ length: N }, (_, i) => { const m = bx(1, 1, 1, mat('#ffffff')), s = bx(1.02, .02, .18, mat('#0a0c10')); m.add(s); s.position.y = .505; sc.add(m); return { m, s, i }; });
  let z0 = 30, run = 0, lt = 0, W = 1, HH = 1, low = [0, 0], dy = null; const cap = [...K.root.querySelectorAll('.c')], v3 = new T.Vector3();
  return {
    size(w, h) { re.setSize(w, h, false); cam.aspect = w / h; W = w; HH = h; low = cap.map(c => { const e = c.lastElementChild; return c.offsetTop + e.offsetTop + e.offsetHeight; }); z0 = w < 900 ? 50 : Math.max(23, 40 / cam.aspect); cam.updateProjectionMatrix(); },
    tick(t, p) {
      run += Math.min(.05, t - lt) * mix(1.5, 4.2, ss(.35, .8, p)); lt = t; const mob = K.mob(), q = ss(.3, .9, p); cam.position.set(mix(-5, 5, q) + K.mx * 2, 8.6 - K.my, z0 * mix(1, .84, q)); cam.lookAt(mix(-.6, .8, q), mob ? 5.4 : 3.15, 0);
      cam.clearViewOffset(); cam.updateMatrixWorld(); let top = HH; MX.forEach(x => [-1.3, 1.3].forEach(s => { v3.set(x + s, 2.35, -1.35).project(cam); if (Math.abs(v3.x) < 1.1) top = Math.min(top, (1 - v3.y) / 2 * HH); })); MX.forEach(x => { v3.set(x, 3.15, 0).project(cam); if (Math.abs(v3.x) < 1.1) top = Math.min(top, (1 - v3.y) / 2 * HH); });
      const want = Math.max(0, mix(low[0], low[1] ?? low[0], ss(.38, .55, p)) + (mob ? 14 : 26) - top); dy = dy === null ? want : dy + (want - dy) * .12; cam.setViewOffset(W, HH, 0, -dy, W, HH);
      rib.forEach((r, i) => { r.position.x = ((i * .8 + run) % 48) - 24; }); const near = [0, 0, 0];
      I.forEach(({ m, i }) => { const x = ((i * sp + run) % L) - L / 2 - .4, a = ss(-5, -4.2, x), b = ss(-.4, .4, x), c = ss(4.2, 5, x); MX.forEach((X, k) => { near[k] = Math.max(near[k], 1 - Math.min(1, Math.abs(x - X) / 1.1)); });
        m.position.set(x, .05 + mix(.1 + rnd(i) * .16, 0, a) + mix(.04, .34, c), (1 - a) * (rnd(i + 9) - .5) * .7); m.rotation.set((1 - a) * (rnd(i + 2) - .5) * .5, (1 - a) * (rnd(i + 3) - .5) * 2.4, (1 - a) * (rnd(i + 5) - .5) * .5); m.scale.set(mix(.95, 1, c), mix(.05, .7, c), mix(1.25, 1.05, c)); m.material.color.copy(white).lerp(col[i % 3], b); m.children[0].visible = c > .5; });
      Mc.forEach((o, k) => { const e = near[k]; o.g.scale.set(1 + e * .04, 1 - e * .05 + Math.sin(t * 40) * .006 * e, 1 + e * .04); o.lamp.material.emissiveIntensity = .2 + e * 2.4; }); re.render(sc, cam);
    }
  };
};

/* ---------- vision: greetings orbiting the logo ---------- */
H.rings = async K => {
  const re = gl(K), sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 100), G = new T.Group(); sc.add(G);
  const W = [['Merhaba  Hello  Hola  Bon dia  ', LIME, 2.05, .86, .16], ['Bonjour  Hallo  Ciao  Olá  Hej  ', TEAL, 3.15, .8, -.11], ['Salut  Merhaba  Hei  Ahoj  Hello  Szia  ', VIO, 4.3, .74, .075]];
  const R = W.map(([s, col, r, h, v], i) => { const c = document.createElement('canvas'), x = c.getContext('2d'), F = '800 150px Syne, "DM Sans"'; x.font = F; const per = 2 * Math.PI * r, w1 = x.measureText(s).width, need = per / h * 200, n = Math.max(1, Math.round(need / w1)); c.width = Math.min(8192, w1 * n); c.height = 200; const k = c.width / (w1 * n); x.scale(k, 1); x.font = F; x.textBaseline = 'middle'; x.fillStyle = col; for (let j = 0; j < n; j++) x.fillText(s, j * w1, 104); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16;
    const g = new T.CylinderGeometry(r, r, h, 160, 1, true), f = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: true, side: T.FrontSide, depthWrite: false })), b = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: true, side: T.BackSide, opacity: .28, depthWrite: false })), o = new T.Group(); f.renderOrder = 3; b.renderOrder = 1; o.add(f, b); G.add(o); return { o, f, b, v, i }; });
  const im = new Image(); im.src = logo; await im.decode(); const lt = new T.Texture(im); lt.colorSpace = T.SRGBColorSpace; lt.needsUpdate = true; const lg = new T.Mesh(new T.PlaneGeometry(2.3, 2.3), new T.MeshBasicMaterial({ map: lt, transparent: true })); lg.renderOrder = 2; G.add(lg);
  return {
    size(w, h) { re.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); cam.position.z = 15; const hh = Math.tan(18 * Math.PI / 180) * 15, hw = hh * cam.aspect; K.o = w < 900 ? [0, hh * .42, hw / 4.4] : [hw * .46, 0, Math.min(1, hw / 9.6)]; },
    tick(t, p) { const [x, y, s] = K.o, e = ss(.35, .95, p), mob = K.mob(), k = K.still ? 1 : ss(0, 1.6, t); G.position.set(mix(x, mob ? 0 : -x * .9, ss(.3, .7, p)), y, 0); G.scale.setScalar(s * mix(.6, 1, k)); G.rotation.set(.5 + K.my * .5 + e * .5, 0, -.18 + K.mx * .3); R.forEach(({ o, f, b, v, i }) => { o.rotation.set(Math.sin(t * .22 + i * 2) * .22 * .4 + (i - 1) * .07 + e * (i - 1) * .32, t * v + (1 - k) * 3 * (i % 2 ? 1 : -1) + p * 3 * Math.sign(v), (i - 1) * .05 + e * (i - 1) * .55); f.material.opacity = k; b.material.opacity = .28 * k; }); lg.rotation.set(-G.rotation.x, Math.sin(t * .6) * .5, -G.rotation.z); re.render(sc, cam); }
  };
};

window.FXGL = { scenes: H, fly };
