// הסרת הערות הקוד מן הקבצים שנארזים בתוסף (יוני, 28.12.2026, 227.2: ״א״ - שלא יהיו בחבילה הערות פיתוח). קוד המקור אינו משתנה; שורות הרישיון (@license, @preserve) נשארות.
//   cleanLiterals(js)   - הערות CSS שבתוך מחרוזות של קוד מכווץ (גיליונות הסגנון של הבתים). הערות הקוד עצמן יוצאות בכיווץ
//   cleanJs(js)         - קוד שאינו מכווץ (house-bridge.js, הסקריפטים שבדפים): terser בלי שינוי שמות ובלי דחיסה, רק בלי הערות
//   cleanHtml(html)     - דף: הערות HTML, הערות CSS ב־<style>, והסקריפטים שבתוכו
//   leftovers(text)     - מה נשאר (הערות שיש בהן מילים של הפיתוח), לבדיקה בסוף הבנייה
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), acorn = require('acorn');
const CSS = /\/\*[\s\S]*?\*\//g;
export function cleanLiterals(code) {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script' }), cut = [];
  // סימן: מחרוזת שכולה הערה אחת (למשל "/*__TM_LIB__*/" - המקום שבו מסך הבחירה של הקובץ היחיד מכניס את lib.js) אינה הערה, ונשארת - היא, וכל מקום שהיא כתובה בו.
  // (29.12.2026: בלי זה נמחק הסימן מן הקוד שמחפש אותו, והספרייה נכנסה לראש הדף - שני הבתים בקובץ היחיד לא עלו)
  const marks = new Set();
  (function find(n) {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(find); return; }
    const v = n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateElement' ? n.value.cooked : null;
    if (v && /^\s*\/\*(?:(?!\*\/)[\s\S])*\*\/\s*$/.test(v)) marks.add(v.trim());
    for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') find(n[k]);
  })(ast);
  (function walk(n) {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(walk); return; }
    if (n.type === 'TemplateElement' || (n.type === 'Literal' && typeof n.value === 'string')) {
      const t = code.slice(n.start, n.end);
      if (t.includes('/*')) for (const m of t.matchAll(CSS)) if (!marks.has(m[0])) cut.push([n.start + m.index, n.start + m.index + m[0].length]);
    }
    for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') walk(n[k]);
  })(ast);
  cut.sort((a, b) => b[0] - a[0]);
  let out = code; for (const [a, b] of cut) out = out.slice(0, a) + out.slice(b);
  acorn.parse(out, { ecmaVersion: 'latest', sourceType: 'script' });   // הקוד עדיין תקין
  return { code: out, n: cut.length };
}
export async function cleanJs(code) {
  const { minify } = await import('terser');
  const r = await minify(code, { compress: false, mangle: false, format: { comments: /@license|@preserve/i, ascii_only: false, max_line_len: 4000 } });
  if (typeof r.code !== 'string') throw new Error('strip-comments: terser produced no code');
  return cleanLiterals(r.code).code;
}
export async function cleanHtml(html) {
  const parts = html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<textarea\b[^>]*>[\s\S]*?<\/textarea>)/i), out = [];
  for (const p of parts) {
    let m;
    if ((m = p.match(/^(<script\b([^>]*)>)([\s\S]*?)(<\/script>)$/i))) {
      const data = /\btype\s*=\s*["']?(?!text\/javascript|module|application\/javascript)/i.test(m[2]);
      out.push(data || !m[3].trim() ? p : m[1] + (await cleanJs(m[3])).replace(/<\/script/gi, '<\\/script') + m[4]);
    } else if ((m = p.match(/^(<style\b[^>]*>)([\s\S]*?)(<\/style>)$/i))) out.push(m[1] + m[2].replace(CSS, '').replace(/^[ \t]+\n/gm, '') + m[3]);
    else if (/^<textarea/i.test(p)) out.push(p);
    else out.push(p.replace(/<!--[\s\S]*?-->/g, '').replace(/^[ \t]+\n/gm, ''));
  }
  return out.join('');
}
export function leftovers(text) {
  const L = []; for (const m of text.matchAll(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g)) if (/יוני|the user|the owner|[A-Z]{3,}_[A-Z0-9]*\d{2,}/.test(m[0])) L.push(m[0].slice(0, 90)); return L;
}
