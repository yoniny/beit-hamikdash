// tools/refs-collect.mjs - REFS_CHECK_486 (the user, 6.12.2026 17:32: every source link checked against the library before every release,
// "3. נכון"; the first check found seven links that opened another place than their label). Collects every source link of both houses
// as the plugin opens it - a book id and a line index - for tools/refs-check.py, which reads them in the Otzaria library on the user's
// computer (that library is the measure: the plugin opens lines of the library installed with Otzaria).
//
//   node tools/refs-collect.mjs <dist-unified/plugin> <out.json>
//
// 1. The sources (src/, sheni/src/, shared/ - shared counts for both houses): every pair ["label", target], the target being
//    { book: N, index: M } (also with quoted keys), ["L", book, line], ["V", book, ch, verse], V(...) / P(...) / MI(...) / RB(...) /
//    MN(...) (with or without ui_), or a Sefaria-style string ("Rashi_on_Zevachim.62.2").
// 2. Each house opened headless (its own page, as a plugin by itself): the helpers resolve in the page (window.__TM_REFS, 70-ui.js), and
//    the tables themselves are listed too - the first line of every chapter (ui_BASE) and every page (ui_PAGES): a source in brackets
//    inside a card's text opens through them.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const [pluginArg, outArg] = process.argv.slice(2);
if (!pluginArg || !outArg) { console.error('usage: node tools/refs-collect.mjs <dist-unified/plugin> <out.json>'); process.exit(2); }
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const plugin = path.resolve(pluginArg);

// ---------- 1. the pairs in the sources ----------
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.js$/.test(e.name) && e.name !== '00-lib.js') files.push(p); } };
for (const d of ['src', 'sheni/src', 'shared']) walk(path.join(ROOT, d));
const LABEL = String.raw`\[\s*"((?:[^"\\\n]|\\.){1,200})"\s*,\s*`;
const T = [
  ['idx', String.raw`\{\s*"?book"?\s*:\s*(\d+)\s*,\s*"?index"?\s*:\s*(\d+)\s*\}`],
  ['L', String.raw`\[\s*"L"\s*,\s*(\d+)\s*,\s*(\d+)`],
  ['V', String.raw`\[\s*"V"\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\]`],
  ['V', String.raw`(?:ui_)?V\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)`],
  ['MN', String.raw`(?:ui_)?MN\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)`],
  ['MI', String.raw`(?:ui_)?MI\(\s*(\d+)\s*(?:,\s*(\d+)\s*)?\)`],
  ['RB', String.raw`(?:ui_)?RB\(\s*(\d+)\s*(?:,\s*(\d+)\s*)?\)`],
  ['P', String.raw`(?:ui_)?P\(\s*(\d+)\s*,\s*"([^"]+)"\s*\)`],
  ['sef', String.raw`"([A-Z][A-Za-z_]+\.\d+(?:\.\d+)*)"`],
];
const pairs = [];
for (const f of files) {
  const rel = path.relative(ROOT, f), houses = rel.startsWith('sheni/') ? ['sheni'] : rel.startsWith('src/') ? ['rishon'] : ['rishon', 'sheni'];
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, n) => {
    for (const [kind, t] of T) {
      const re = new RegExp(LABEL + t, 'g');
      let m;
      while ((m = re.exec(line))) {
        const label = m[1].replace(/\\"/g, '"'), args = m.slice(2).filter((x) => x !== undefined);
        for (const h of houses) pairs.push({ house: h, at: rel + ':' + (n + 1), label, kind, args });
      }
    }
  });
}

// ---------- 2. each house: resolve, and list its tables ----------
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, timeout: 60000, protocolTimeout: 300000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist', '--lang=he', '--allow-file-access-from-files', '--no-first-run']
});
const out = { generated: new Date().toISOString(), refs: [], base: [], pages: [], unresolved: [] };
try {
  for (const house of ['rishon', 'sheni']) {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(plugin, house, 'index.html')).href, { waitUntil: 'load' });
    const t0 = Date.now();
    while (!(await page.evaluate(() => !!window.__TM_REFS).catch(() => false))) {
      if (Date.now() - t0 > 300000) throw new Error(house + ': window.__TM_REFS never came (the house did not get ready)');
      await new Promise((r) => setTimeout(r, 1000));
    }
    const mine = pairs.filter((p) => p.house === house);
    const res = await page.evaluate((mine) => {
      const R = window.__TM_REFS, out = [];
      for (const p of mine) {
        const a = p.args.map((x) => (/^\d+$/.test(x) ? +x : x));
        let t = null;
        try {
          if (p.kind === 'idx' || p.kind === 'L') t = { book: a[0], index: a[1] };
          else if (p.kind === 'V') t = R.V(a[0], a[1], a[2]);
          else if (p.kind === 'MN') t = R.MN(a[0], a[1], a[2]);
          else if (p.kind === 'MI') t = R.MI(a[0], a[1] || 0);
          else if (p.kind === 'RB') t = R.RB(a[0], a[1] || 0);
          else if (p.kind === 'P') t = R.P(a[0], a[1]);
          else if (p.kind === 'sef') { const r = R.sef(a[0]); t = r && typeof r === 'object' ? r : null; }
        } catch (_) { t = null; }
        out.push(Object.assign({}, p, { book: t && t.book != null ? t.book : null, index: t && t.index != null ? t.index : null }));
      }
      const base = [], pages = [];
      for (const b of Object.keys(R.BASE || {})) for (const c of Object.keys(R.BASE[b])) base.push([+b, +c, R.BASE[b][c]]);
      for (const b of Object.keys(R.PAGES || {})) for (const d of Object.keys(R.PAGES[b])) pages.push([+b, d, R.PAGES[b][d]]);
      return { out, base, pages };
    }, mine);
    for (const r of res.out) (r.book != null && r.index != null ? out.refs : out.unresolved).push(r);
    for (const [b, c, i] of res.base) out.base.push({ house, book: b, ch: c, index: i });
    for (const [b, d, i] of res.pages) out.pages.push({ house, book: b, daf: d, index: i });
    await page.close();
    console.log(house + ': ' + res.out.length + ' links, ' + res.base.length + ' chapters, ' + res.pages.length + ' pages');
  }
} finally {
  await browser.close();
}
// one entry per (label, book, index): the same link in many places is read once (its places are kept)
const seen = new Map();
for (const r of out.refs) {
  const k = r.label + '|' + r.book + '|' + r.index;
  if (seen.has(k)) { const s = seen.get(k); if (!s.at.includes(r.at)) s.at.push(r.at); continue; }
  seen.set(k, { label: r.label, book: r.book, index: r.index, kind: r.kind, house: r.house, at: [r.at] });
}
out.refs = [...seen.values()];
fs.writeFileSync(outArg, JSON.stringify(out, null, 0));
console.log('distinct links ' + out.refs.length + ', chapters ' + out.base.length + ', pages ' + out.pages.length + ', unresolved ' + out.unresolved.length + ' -> ' + outArg);
