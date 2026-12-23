/* The site's living background, plus everything that needs to know which colour is behind a point:
   the navbar, its dropdowns and the custom cursor.
   Slow folds of light, like silk: lime, teal and violet on dark sections, a satin sheen on coloured and white ones. */
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tones = [...document.querySelectorAll('[data-tone]')];
  const skies = window.gfSkies = window.gfSkies || []; // horizontal panels register here (frontend/src/track.js)
  const inside = (r, y) => r.height && y >= r.top && y < r.bottom;

  /* ---------- what is behind a point ---------- */
  const isLight = el => el.dataset.tone === 'light';
  window.gfLightAt = (x, y) => {
    for (const s of skies) if (inside(s.cv.getBoundingClientRect(), y)) return s.light(x, y - s.cv.getBoundingClientRect().top);
    return tones.some(el => isLight(el) && inside(el.getBoundingClientRect(), y));
  };

  const DARK = [11, 13, 20], known = new WeakMap();
  const parse = s => [...s.matchAll(/rgba?\(([^)]+)\)/g)].map(m => m[1].split(',').map(Number)).map(c => ({ c: c.slice(0, 3), a: c[3] ?? 1 }));
  const lum = c => (c[0] * .299 + c[1] * .587 + c[2] * .114) / 255;
  /* main colour of a section: its own background, or the one painted on ::before */
  function ownColor(el) {
    if (known.has(el)) return known.get(el);
    let out = null;
    for (const cs of [getComputedStyle(el), getComputedStyle(el, '::before')]) {
      if (out) break;
      const flat = parse(cs.backgroundColor)[0]; if (flat && flat.a > .5) { out = flat.c; break; }
      const stops = parse(cs.backgroundImage).filter(s => s.a > .5); if (!stops.length) continue;
      if (cs.backgroundImage.startsWith('linear')) out = [0, 1, 2].map(i => stops.reduce((a, s) => a + s.c[i], 0) / stops.length);
      else if (parse(cs.backgroundImage).pop().a > .5) out = stops[stops.length - 1].c;
    }
    known.set(el, out); return out;
  }
  const sections = [...document.querySelectorAll('.fx > *')];
  function colorAt(x, y) {
    for (const s of skies) { const r = s.cv.getBoundingClientRect(); if (inside(r, y)) return parse(s.color(x, y - r.top))[0].c; }
    const el = sections.find(e => inside(e.getBoundingClientRect(), y)); if (!el) return DARK;
    const c = ownColor(el) || DARK;
    if (isLight(el) && lum(c) < .4) return parse(getComputedStyle(el).getPropertyValue('--sky') || 'rgb(255,196,0)')[0].c;
    return c;
  }

  /* ---------- navbar: every item, the dropdown and the phone menu follow the section below ---------- */
  const nav = document.getElementById('gfNavbar');
  const items = [...nav.querySelectorAll('.gf-logo,.gf-nav-item,.gf-lang-pill,.gf-mobile-toggle')];
  const sheets = [nav, ...document.querySelectorAll('.gf-mega-panel,.gf-mobile-nav')];
  function tint() {
    if (nav.classList.contains('is-hidden')) return;
    const y = nav.offsetHeight / 2, W = innerWidth, light = window.gfLightAt(W / 2, y);
    nav.classList.toggle('on-light', light);
    const open = nav.classList.contains('is-open'); // with a menu open the whole bar has one colour
    const hits = items.map(e => { if (open) return light; const r = e.getBoundingClientRect(); return r.width > 0 && window.gfLightAt(r.left + r.width / 2, y); });
    items.forEach((e, i) => e.classList.toggle('on-light', hits[i]));
    // same mix as the bar itself: once scrolled it lies on the section as frosted glass
    const c = colorAt(W / 2, y), [over, k] = !nav.classList.contains('is-scrolled') ? [c, 0] : light ? [[255, 255, 255], .38] : [[8, 10, 15], .45];
    const css = `rgb(${c.map((v, i) => Math.round(v + (over[i] - v) * k)).join(',')})`;
    sheets.forEach(s => { if (s._c !== css) { s._c = css; s.style.setProperty('--sheet', css); } if (s !== nav) s.classList.toggle('on-light', light); });
  }

  /* ---------- light ---------- */
  const cv = document.getElementById('gf-light');
  const gl = cv && cv.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  let draw = () => { };
  if (gl) {
    const MAX = 8, sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;
uniform vec2 res,ptr;uniform float t,on;uniform vec4 L[${MAX}];
float fold(vec2 p){
  for(int i=0;i<4;i++){float f=float(i);p+=vec2(.62*sin(p.y*1.25+t*.21+f*1.7),.5*cos(p.x*1.1-t*.17+f*2.3));}
  return sin(p.x*1.15+p.y*.75);
}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),uv=px/res;
  float asp=res.x/res.y;vec2 p=(uv-.5)*vec2(max(asp,.72),1.)*2.1,m=(ptr-.5)*vec2(max(asp,.72),1.)*2.1;
  float near=exp(-dot(p-m,p-m)*2.2)*on;
  p+=(p-m)*near*.28;
  float e=.035,h=fold(p),hx=fold(p+vec2(e,0.))-h,hy=fold(p+vec2(0.,e))-h;
  vec3 n=normalize(vec3(-hx/e*.55,-hy/e*.55,1.));
  float sheen=pow(max(dot(n,normalize(vec3(-.55,.62,.56))),0.),7.),edge=pow(1.-n.z,1.6);
  float lit=0.;for(int i=0;i<${MAX};i++){vec4 r=L[i];lit=max(lit,step(r.x,uv.x)*step(uv.x,r.y)*step(r.z,uv.y)*step(uv.y,r.w));}
  // dark: colour glows out of the black in slow, wide pools and leaves the rest quiet
  float w=.5+.5*sin(p.x*.8-p.y*.55+t*.09),pool=smoothstep(.12,.95,.5+.5*sin(p.x*.62+p.y*.9-t*.11+1.2));
  vec3 lime=vec3(.60,.94,.16),teal=vec3(.10,.74,.90),vio=vec3(.50,.33,1.);
  vec3 c=mix(vio,teal,smoothstep(.12,.62,w));c=mix(c,lime,smoothstep(.74,1.,w)*.75);
  float rib=pow(1.-abs(h),7.),thread=pow(1.-abs(sin(h*3.1+p.x*.5)),14.);   // the crest of a fold, and fine threads running along it
  float a=(edge*.5+sheen*.46+rib*.4+thread*.16)*(.16+.84*pool)+near*(.05+sheen*.16+thread*.12);
  vec3 glow=c*a*.85+mix(vec3(.13,.17,.42),c,.35)*.27*pool;
  glow+=(hash(gl_FragCoord.xy+fract(t))-.5)/170.;glow=max(glow,0.);
  vec4 dark=vec4(glow,max(max(glow.r,glow.g),glow.b));
  // light: white satin on the lit side of a fold, a breath of shadow on the other
  float hi=sheen*.5+near*.1,lo=edge*.1*(1.-sheen);hi+=thread*.16*pool;
  vec4 satin=vec4(vec3(hi)+vec3(.05,.04,.16)*lo,hi+lo);
  gl_FragColor=mix(dark,satin,lit);
}`));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = {}; ['res', 'ptr', 't', 'on', 'L[0]'].forEach(n => { u[n] = gl.getUniformLocation(pr, n); });
    const ptr = { x: .5, y: .5, tx: .5, ty: .5, on: 0, to: 0 }, rects = new Float32Array(MAX * 4); let turn = 0, last = -1;
    addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; ptr.tx = e.clientX / innerWidth; ptr.ty = e.clientY / innerHeight; if (!ptr.to) { ptr.x = ptr.tx; ptr.y = ptr.ty; } ptr.to = 1; }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { ptr.to = 0; });
    let lost = false; cv.addEventListener('webglcontextlost', () => { lost = true; cv.style.display = 'none'; });

    draw = now => {
      if (lost) return;
      const W = innerWidth, H = cv.clientHeight, w = Math.round(W * .5), h = Math.round(H * .5);
      let n = 0; const put = (x0, x1, y0, y1) => { if (n < MAX && x1 > 0 && x0 < W && y1 > 0 && y0 < H) rects.set([x0 / W, x1 / W, y0 / H, y1 / H], n++ * 4); };
      rects.fill(-1);
      tones.forEach(el => { if (isLight(el)) { const r = el.getBoundingClientRect(); put(0, W, r.top, r.bottom); } });
      const seen = []; skies.forEach(s => { const r = s.cv.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= H) return; seen.push([s, r]); s.rects().forEach(([x0, x1, y0, y1]) => put(x0, x1, r.top + Math.max(0, y0), r.top + Math.min(r.height, y1))); });
      // the light moves on its own at 30 fps; while scrolling it is redrawn every frame so it stays glued to the section edges
      const y = scrollY; turn ^= 1; if (y === last && (calm || turn)) return; last = y;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      ptr.x += (ptr.tx - ptr.x) * .09; ptr.y += (ptr.ty - ptr.y) * .09; ptr.on += (ptr.to - ptr.on) * .06;
      gl.uniform2f(u.res, w, h); gl.uniform2f(u.ptr, ptr.x, ptr.y); gl.uniform1f(u.on, calm ? 0 : ptr.on); gl.uniform1f(u.t, (calm ? 12 : 12 + now / 1000) + y * .0009); gl.uniform4fv(u['L[0]'], rects);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      // panels paint their own colour above this canvas, so they get a copy of what lies behind them
      seen.forEach(([s, r]) => { const c = s.cv, ch = Math.round(r.height * .5); if (c.width !== w || c.height !== ch) { c.width = w; c.height = ch; } const x = c.getContext('2d'); x.clearRect(0, 0, w, ch); x.drawImage(cv, 0, Math.round(-r.top * .5)); });
    };
  }

  let frame = 0;
  (function loop(now) { if (!(frame++ % 4)) tint(); draw(now || 0); requestAnimationFrame(loop); })();

  /* The name in the footer: its colours follow the pointer */
  const name = document.querySelector('.gf-footer-wordmark');
  if (name && !calm) document.querySelector('.gf-footer').addEventListener('pointermove', e => name.style.setProperty('--mx', (e.clientX / innerWidth).toFixed(3)), { passive: true });

  /* The G-Chat robot looks towards the pointer */
  const bot = document.querySelector('.gf-bot');
  if (bot) document.addEventListener('mousemove', e => {
    const r = bot.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
    bot.style.setProperty('--ex', (dx / d * 5 * k).toFixed(1) + 'px');
    bot.style.setProperty('--ey', (dy / d * 4 * k).toFixed(1) + 'px');
  }, { passive: true });
})();
