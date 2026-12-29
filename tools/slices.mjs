// PERF_800: בנאים שנבנים במנות. פונקציה שלפניה כתוב /*@slices*/ (function* () { ... }) מקבלת בבנייה עצירה (yield) אחרי כל פקודה שיש בה עבודה, וכן בסוף כל סיבוב של
// לולאה חיצונית - כך שאפשר לבנות אותה מעט בכל פעם (tm_sliced, shared/90-entry.js) ולא בבת אחת, בלי לכתוב את העצירות ביד.
// העצירות אינן משנות את סדר הבנייה ואת תוצאתה. נקרא מ־tools/assemble.mjs ומ־tools/build-sheni.mjs, לפני בדיקת התחביר.
import { parseExpressionAt } from 'acorn';

const MARK = '/*@slices*/';
// קריאות קלות: לולאה שיש בה רק כאלה אינה נחתכת (לולאות על קודקודים - אלפי סיבובים)
const LIGHT = /^(getX|getY|getZ|getW|setX|setY|setZ|setW|setXY|setXYZ|setXYZW|push|set|get|has|add|sin|cos|min|max|abs|hypot|sqrt|floor|ceil|round|atan2|pow|exp|sign|fillRect|moveTo|lineTo|beginPath|stroke|fill|arc|addColorStop)$/;

const kids = (n) => { const L = []; for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q && typeof q.type === 'string') L.push(q); } else if (v && typeof v.type === 'string') L.push(v); } return L; };
const isFn = (n) => n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression' || n.type === 'FunctionDeclaration';
// האם יש בקטע (בלי פונקציות פנימיות) עבודה של ממש: קריאה שאינה קלה, או new
function heavy(n) {
  if (isFn(n)) return false;
  if (n.type === 'NewExpression') return true;
  if (n.type === 'CallExpression') { const c = n.callee, nm = c.type === 'MemberExpression' ? (c.property.name || '') : c.type === 'Identifier' ? c.name : ''; if (!(nm && LIGHT.test(nm))) return true; }
  return kids(n).some(heavy);
}
function badThis(n) { if (n.type === 'FunctionExpression' || n.type === 'FunctionDeclaration') return false; if (n.type === 'ThisExpression' || (n.type === 'Identifier' && n.name === 'arguments')) return true; return kids(n).some(badThis); }

export function addSlices(code) {
  const ins = []; let i = 0, fns = 0;
  for (;;) {
    const a = code.indexOf(MARK, i); if (a < 0) break;
    const s = a + MARK.length; let fn = parseExpressionAt(code, s, { ecmaVersion: 'latest' }); if (fn.type === 'SequenceExpression') fn = fn.expressions[0]; i = fn.end;   // (ארגומנט, ואחריו עוד ארגומנטים)
    if (fn.type !== 'FunctionExpression' || !fn.generator) throw new Error('slices: אחרי הסימן צריכה לבוא function* - ' + code.slice(s, s + 80));
    if (fn.body.body.some(badThis)) throw new Error('slices: this או arguments בתוך בנאי - ' + code.slice(s, s + 80));
    fns++;
    const Y = ';yield 0;';   // (המספר נכתב בסוף, לפי הסדר בקובץ - כדי לדעת איזו מנה ארוכה: window.__tmSliceLog)
    const block = (list, depth) => { for (const st of list) stmt(st, depth); };
    const loopBody = (b, depth) => {
      if (!heavy(b)) return;
      if (b.type === 'BlockStatement') { block(b.body, depth); ins.push([b.end - 1, Y]); }
      else { ins.push([b.start, '{']); stmt(b, depth); ins.push([b.end, Y + '}']); }   // (גם לולאה שגופה לולאה)
    };
    const stmt = (st, depth) => {
      switch (st.type) {
        case 'ForStatement': case 'ForOfStatement': case 'ForInStatement': case 'WhileStatement': if (depth < 3) loopBody(st.body, depth + 1); ins.push([st.end, Y]); return;
        case 'BlockStatement': block(st.body, depth); return;
        case 'IfStatement': if (st.consequent.type === 'BlockStatement') block(st.consequent.body, depth); if (st.alternate && st.alternate.type === 'BlockStatement') block(st.alternate.body, depth); if (heavy(st)) ins.push([st.end, Y]); return;
        case 'TryStatement': block(st.block.body, depth); return;
        case 'VariableDeclaration': case 'ExpressionStatement': if (heavy(st)) ins.push([st.end, Y]); return;
        default: return;
      }
    };
    block(fn.body.body, 0);
  }
  if (!fns) return { code, fns: 0, yields: 0 };
  // מן הסוף אל ההתחלה; במקום אחד - לפי סדר ההוספה (סוגר של לולאה פנימית לפני החיצונית)
  const order = ins.map((x, k) => [x[0], k, x[1]]).sort((p, q) => q[0] - p[0] || q[1] - p[1]);
  const parts = []; let end = code.length;
  for (const [pos, , text] of order) { parts.push(code.slice(pos, end)); parts.push(text); end = pos; }
  parts.push(code.slice(0, end));
  let num = 0; const text = parts.reverse().map((t) => t.replace(/^;yield 0;(\}?)$/, (_, b) => ';yield ' + ++num + ';' + b)).join('');
  return { code: text, fns, yields: num };
}
