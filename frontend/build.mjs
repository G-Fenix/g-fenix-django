// Builds static/js/fx.js, static/js/fx-gl.js, static/css/fx.css and the per-language text files.
import { buildSync } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname, out = path.join(here, '..', 'static'), loc = path.join(here, '..', 'locale');
const opt = { bundle: true, minify: true, target: ['es2021', 'chrome100', 'safari15.4', 'firefox100'], logLevel: 'warning' };
buildSync({ ...opt, entryPoints: [path.join(here, 'src/main.js')], outfile: path.join(out, 'js/fx.js') });
buildSync({ ...opt, entryPoints: [path.join(here, 'src/gl.js')], outfile: path.join(out, 'js/fx-gl.js'), loader: { '.png': 'dataurl' } });
buildSync({ ...opt, entryPoints: [path.join(here, 'css/fx.css')], outfile: path.join(out, 'css/fx.css') });

// Texts used by the scripts: _('...') in src/, translated in locale/<lang>/LC_MESSAGES/django.po
const src = fs.readdirSync(path.join(here, 'src')).filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(here, 'src', f), 'utf8')).join('\n');
const keys = [...new Set([...src.matchAll(/\b_\('((?:[^'\\]|\\.)*)'\)/g)].map(m => m[1].replace(/\\'/g, "'")))];
const unq = s => JSON.parse(`"${s}"`);
let bad = 0;
for (const lang of ['tr', 'es', 'ca']) {
  const po = fs.readFileSync(path.join(loc, lang, 'LC_MESSAGES/django.po'), 'utf8').replace(/\r/g, ''), M = {};
  for (const m of po.matchAll(/^msgid ((?:".*"\n)+)msgstr ((?:".*"(?:\n|$))+)/gm)) { const j = s => s.trim().split('\n').map(l => unq(l.slice(1, -1))).join(''); M[j(m[1])] = j(m[2]); }
  const miss = keys.filter(k => !M[k]); if (miss.length) { bad = 1; console.error(lang, 'missing:', miss); }
  fs.writeFileSync(path.join(out, `js/fx-${lang}.js`), 'window.FX_I18N=' + JSON.stringify(Object.fromEntries(keys.filter(k => M[k]).map(k => [k, M[k]]))) + ';\n');
}
console.log(keys.length + ' script texts');
process.exitCode = bad;
