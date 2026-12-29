// Build the unified plugin "בית המקדש" (the First and the Second Temple in one plugin, each on its own screen):
//
//   node tools/build-unified.mjs --rishon <built plugin dir of בית ראשון> --sheni <built plugin dir of בית שני> [--out dist-unified]
//                                [--version x.y.z] [--no-pack]
//
// Each house is taken AS BUILT (its plugin/ folder: index.html, bundle.js, manifest.json) and is not changed, except one line:
// <script src="../house-bridge.js"> at the top of its <head>. The result:
//
//   <out>/plugin/                 the plugin folder (manifest.json, index.html = the choice screen, house-bridge.js, icon/,
//                                 rishon/{index.html,bundle.js}, sheni/{index.html,bundle.js}, DEV_NOTES.md, .otzignore) -
//                                 NOTES_PRIVATE_485: DEV_NOTES.md there is two lines (the licence's), not the maintainers' notes
//   <out>/בית-המקדש-<ver>.otzplugin
//   <out>/בית המקדש - לצפייה בלי אוצריא - גרסה <ver>.html   one file: the choice screen and both houses inside it (and, in this file only,
//                                 unified/update-check.js: the button "בדיקת עדכונים" in the choice screen's bar - 2.0.18)
//
// The unified manifest is unified/manifest.json (id = בית ראשון's id, so the store updates the installed plugin).
// 2.0.4: ONE button in the books, "פתח בתוסף בית המקדש" (the user, 11.11.2026: "אם יש ספרים הנמצאים בשתי הבתים תאחד ותסיר כפתורים").
// ONE_BUTTON_700 (20.12.2026): until 6.0.2 the manifest carried two items of the SAME title on two DISJOINT programs of 77 books -
// and Otzaria, which shows a plugin's bound items only when ALL their programs match the open book, showed neither, in any book.
// Now: one item on one program of at most 77 books for both houses, written here from unified/books.json (each house's own books;
// the books of both houses with their default house). The shell's routing table (which book -> which house; the houses' base books
// and their lines, for the links of the line being read in a book of both) is written here too.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { cleanHtml, cleanJs, cleanLiterals, leftovers } from './strip-comments.mjs';   // NO_NOTES_702: הערות הפיתוח אינן נארזות

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const U = path.join(root, 'unified');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const log = (m) => console.log('[unified] ' + m);
const read = (p) => fs.readFileSync(p, 'utf8');
function newsHtml(md) {   // ### heading, - item, two-space - sub-item, "@גדול " a line in large letters in a frame, **bold**
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inl = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const out = []; let depth = 0, sec = false;
  const setDepth = (d) => { while (depth < d) { out.push('<ul>'); depth++; } while (depth > d) { out.push('</ul>'); depth--; } };
  for (const raw of md.replace(/\r/g, '').split('\n')) {
    if (!raw.trim()) continue;
    let m;
    // NEWS_CENTER_700: the topic - the bold at the head of a line - stands on a line of its own (b.h), and the dash after it goes
    const top = (h) => h.replace(/^<b>(.+?)<\/b>\s*—\s*/, '<b class="h">$1</b>');
    if ((m = raw.match(/^(\s*)-\s+(.*)$/))) { setDepth(m[1].length >= 2 ? 2 : 1); out.push('<li>' + top(inl(m[2])) + '</li>'); continue; }
    setDepth(0);
    const l = raw.trim();
    if ((m = l.match(/^###\s+(.*)$/))) {
      // NEWS_SINCE_501: a heading that names a version opens its section (<section data-ver>) - the choice screen shows only the versions
      // after the one that was installed (unified/shell.html)
      const vm = m[1].match(/גרסה\s+(\d+\.\d+\.\d+)/);
      if (vm) { if (sec) out.push('</section>'); out.push('<section data-ver="' + vm[1] + '">'); sec = true; }
      out.push('<h3>' + inl(m[1]) + '</h3>');
    }
    else if (l.indexOf('@גדול ') === 0) out.push('<div class="big">' + top(inl(l.slice('@גדול '.length))) + '</div>');
    else out.push('<p>' + inl(l) + '</p>');
  }
  setDepth(0);
  if (sec) out.push('</section>');
  return out.join('\n');
}
function licenseHtml(md) {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inl = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const out = []; let ol = false;
  const endOl = () => { if (ol) { out.push('</ol>'); ol = false; } };
  for (const raw of md.replace(/\r/g, '').split('\n')) {
    const l = raw.trim();
    if (!l) { endOl(); continue; }
    let m;
    if ((m = l.match(/^##\s+(.*)$/))) { endOl(); out.push('<h3>' + inl(m[1]) + '</h3>'); }
    else if ((m = l.match(/^#\s+(.*)$/))) { endOl(); out.push('<h2>' + inl(m[1]) + '</h2>'); }
    else if (/^-{3,}$/.test(l)) { endOl(); out.push('<hr>'); }
    else if ((m = l.match(/^(\d+)\.\s+(.*)$/))) { if (!ol) { out.push('<ol>'); ol = true; } out.push('<li value="' + m[1] + '">' + inl(m[2]) + '</li>'); }
    else { endOl(); out.push('<p>' + inl(l) + '</p>'); }
  }
  endOl();
  return out.join('\n');
}

const src = { rishon: opt('--rishon', path.join(root, 'plugin')), sheni: opt('--sheni') };
if (!src.sheni) throw new Error('--sheni <the built plugin folder of בית שני> is required');
const out = path.resolve(opt('--out', path.join(root, 'dist-unified')));
const manifest = JSON.parse(read(path.join(U, 'manifest.json')));
if (opt('--version')) manifest.version = opt('--version');
// --trial (יוני, 29.12.2026, 22:05: ״לגרסת הניסיון של אוצריא תקרא שם אחר, שלא יתפס לי ההורדה מהחנות״): מזהה ושם אחרים - גרסת הניסיון מותקנת לצד התוסף שבחנות, ואינה מחליפה אותו
const TRIAL = argv.includes('--trial');
if (TRIAL) { manifest.id = 'com.beit-hamikdash.trial'; manifest.name = 'המקדש - ניסיון'; if (manifest.contributes && manifest.contributes.toolTab) { manifest.contributes.toolTab.title = manifest.name; manifest.contributes.toolTab.order = 51; } }
const version = manifest.version;
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('bad version ' + version);

// ---------- the two houses ----------
const NAMES = { rishon: 'בית ראשון', sheni: 'בית שני' };
const LIB_TAG = '<script src="./lib.js"></script>', LIB_TAG_ROOT = '<script src="../lib.js"></script>';
const BASE_BOOKS = { rishon: [10, 39], sheni: [89, 337] };   // the books each house reads by its own table (ui_READ): I Kings, II Chronicles; Middot, the Rambam
const houses = {};
// the houses' base books with their titles and the lines their places are mapped from (unified/base-books.json, written by
// tools196/gen_words.py with the houses' own 72-words.js): for the links of the line being read in a book of both houses
const BASE = JSON.parse(read(path.join(U, 'base-books.json')));
for (const h of ['rishon', 'sheni']) {
  const dir = path.resolve(src[h]);
  const m = JSON.parse(read(path.join(dir, 'manifest.json')));
  const html = await cleanHtml(read(path.join(dir, 'index.html')));
  const bundle = cleanLiterals(read(path.join(dir, 'bundle.js'))).code;
  if (!html.includes('<script src="./bundle.js"></script>')) throw new Error(h + ': index.html does not load ./bundle.js as expected');
  // LIB_SHARED_486 (tools/lib-split.mjs): three.js is the house's lib.js, loaded by its page before bundle.js
  if (!fs.existsSync(path.join(dir, 'lib.js'))) throw new Error(h + ': no lib.js beside bundle.js (LIB_SHARED_486: build the house with the build of 4.8.6 or later)');
  if (html.split(LIB_TAG).length !== 2 || html.indexOf(LIB_TAG) > html.indexOf('<script src="./bundle.js"></script>')) throw new Error(h + ': index.html must load ./lib.js once, before ./bundle.js');
  const lib = read(path.join(dir, 'lib.js'));
  const st = (m.contributes && m.contributes.startup) || {};
  const items = (st.toolbarItems || []).map((t) => t.id);
  // the book ids in the toolbar programs' conditions ("reader.book.id" == N). 2.0.2: the button shows in 77 books of each house (the
  // books with the most links to its sources; tools196/gen_manifest_books.py), some of them in both lists; the shell routes a click by
  // the BUTTON's id, and by the book only for the house's own books (an event with no button id) - BASE_BOOKS, which must be listed
  const listed = [];
  JSON.stringify(st.programs || [], (k, v) => {
    if (v && typeof v === 'object' && v.op === 'equals' && v.left && v.left.$context === 'reader.book.id' && v.right != null) listed.push(typeof v.right === 'object' ? v.right.$literal : v.right);
    return v;
  });
  const books = BASE_BOOKS[h];
  for (const b of books) if (!listed.includes(b)) throw new Error(h + ': the manifest does not show the button in its own book ' + b);
  log(h + ': the button shows in ' + listed.length + ' books');
  houses[h] = { dir, manifest: m, html, bundle, lib, cfg: { name: NAMES[h], version: m.version, page: h + '/index.html', items, books, base: BASE[h] } };
  for (const b of books) if (!houses[h].cfg.base.some((x) => x.id === b)) throw new Error(h + ': the words table has no base book ' + b);
  log(h + ': ' + m.name + ' ' + m.version + ', buttons ' + items.join(',') + ', books ' + books.join(','));
}
// DEEP_PLACE_486: the titles of each house's places (unified/places.json, tools/places-index.mjs) - the shell's first guess of the house
// that holds a name another plugin asks for (unified/shell.html openPlace)
{
  const pf = path.join(U, 'places.json');
  const PL = fs.existsSync(pf) ? JSON.parse(read(pf)) : {};
  for (const h of ['rishon', 'sheni']) houses[h].cfg.places = Array.isArray(PL[h]) ? PL[h] : [];
  log('places by name: ' + houses.rishon.cfg.places.length + ' + ' + houses.sheni.cfg.places.length + ' titles' + (fs.existsSync(pf) ? '' : ' (no unified/places.json: node tools/places-index.mjs dist-unified/plugin)'));
}
// LIB_SHARED_486: one lib.js for both houses - the two builds make it from the same source with the same options
if (houses.rishon.lib !== houses.sheni.lib) throw new Error('the houses\' lib.js differ (LIB_SHARED_486): build both from the same shared/00-lib.js and tools');
log('lib.js (three.js), one copy for both houses: ' + Buffer.byteLength(houses.rishon.lib) + ' bytes');
// ---------- ONE_BUTTON_700 (20.12.2026): ONE button in the books, bound to ONE program ----------
// 2.0.4 wrote two toolbar items of the same title on two DISJOINT programs (77 + 77 books). That never showed the button: Otzaria
// shows a plugin's bound toolbar items only when EVERY one of their programs gives a non-empty output for the open book
// (lib/plugins/declarative/services/declarative_toolbar_binding_service.dart, _rebuildPlugin: one empty output -> all the plugin's
// items are replaced by none; docs/plugin-sdk/API_REFERENCE.md: "הקבוצה מוחלפת אטומית"). No book is in both lists, so no book had
// the button (the owner, 19-20.12.2026: not in I Kings, not in II Chronicles; and on 11.11.2026, when 11 books WERE in both lists,
// he saw two buttons in exactly those). So: one item, one program, and the books of both houses in it - at most 77 (a program
// holds 256 value nodes). The shell chooses the house by the book (unified/shell.html, routeOf), as it did.
const BOOKS = JSON.parse(read(path.join(U, 'books.json')));
const UNI_ID = 'open-beit-hamikdash', UNI_PROGRAM = 'beit-hamikdash-books';
const UNI_ITEM = { title: 'פתח בתוסף בית המקדש', icon: 'menorah_24_regular',
  // 2.0.18: "כפתורים באוצריא" - the choice screen's switch (unified/shell.html, BAR_KEYS.reader) writes this key of the plugin's storage;
  // never written = shown (Otzaria's `when`, from 0.9.97: docs/plugin-sdk/API_REFERENCE.md, "when — תרומה תלוית-הגדרה")
  when: { storage: { key: 'tm.ui.readerButton', notEquals: false } } };
const MAX_BOOKS = 77;   // a program holds 256 value nodes: 13 for the two fixed checks, 2 a group of 16, 3 a book (tools196/gen_manifest_books.py)
// the value nodes of a program, counted as Otzaria's compiler counts them (declarative_program_compiler.dart: _ValueBudget.visit in
// _validateCondition, _validateValue, _validateLiteral) - the build fails here, and not the registration there, silently
function programNodes(p) {
  let n = 0;
  const lit = (v) => { n++; if (Array.isArray(v)) v.forEach(lit); else if (v && typeof v === 'object') Object.values(v).forEach(lit); };
  const val = (v) => {
    n++;
    if (Array.isArray(v)) { v.forEach(val); return; }
    if (!v || typeof v !== 'object') return;
    const k = Object.keys(v);
    if (k.length === 1 && k[0][0] === '$') {
      if (k[0] === '$literal') lit(v.$literal);
      else if (k[0] === '$concat') v.$concat.forEach(val);
      return;
    }
    Object.values(v).forEach(val);
  };
  const cond = (c) => {
    n++;
    if (c.op === 'and' || c.op === 'or') { n++; c.conditions.forEach(cond); }
    else if (c.op === 'not') cond(c.condition);
    else if (c.op === 'equals' || c.op === 'notEquals') { val(c.left); val(c.right); }
    else if (c.op === 'exists' || c.op === 'notEmpty') val(c.value);
    else throw new Error(p.id + ': a condition this count does not know: ' + c.op);
  };
  if (p.when) cond(p.when);
  for (const c of p.commands) {
    if (c.type !== 'data.choose') throw new Error(p.id + ': a command this count does not know: ' + c.type);
    cond(c.args.condition); val(c.args.whenTrue); val(c.args.whenFalse);
  }
  Object.values(p.outputs).forEach(val);
  return n;
}
{
  const st = manifest.contributes.startup;
  const common = Object.keys(BOOKS.common).map(Number);
  const all = [...BOOKS.rishon, ...BOOKS.sheni, ...common];
  if (new Set(all).size !== all.length || !all.every((i) => Number.isInteger(i) && i > 0)) throw new Error('books.json: a book twice, or not a number');
  for (const h of ['rishon', 'sheni']) for (const b of BASE_BOOKS[h]) if (!BOOKS[h].includes(b)) throw new Error('books.json: ' + h + ' lacks its own book ' + b);
  for (const k of common) if (!NAMES[BOOKS.common[k]]) throw new Error('books.json: the book ' + k + ' of both houses has no default house');
  if (all.length > MAX_BOOKS) throw new Error('books.json: ' + all.length + ' books - the one program holds ' + MAX_BOOKS);
  const program = (tpl, ids) => {
    const p = JSON.parse(JSON.stringify(tpl));
    const cond = p.commands[0].args.condition;
    if (p.commands.length !== 1 || cond.op !== 'and' || cond.conditions.length !== 3 || !JSON.stringify(cond.conditions[2]).includes('reader.book.id')) throw new Error(p.id + ': not the program of the books as tools196/gen_manifest_books.py writes it');
    const groups = [];
    for (let i = 0; i < ids.length; i += 16) groups.push({ op: 'or', conditions: ids.slice(i, i + 16).map((n) => ({ op: 'equals', left: { $context: 'reader.book.id' }, right: n })) });
    cond.conditions[2] = { op: 'or', conditions: groups };
    p.id = UNI_PROGRAM;
    p.version = 3;   // (1 until 2.0.3: each house's own list; 2 until 6.0.2: two disjoint lists)
    return p;
  };
  const tR = houses.rishon.manifest.contributes.startup, tS = houses.sheni.manifest.contributes.startup;
  if (tR.programs.length !== 1 || tS.programs.length !== 1 || tR.toolbarItems.length !== 1 || tS.toolbarItems.length !== 1) throw new Error('each house must bring one program and one toolbar item');
  const one = program(tR.programs[0], all), nodes = programNodes(one);
  if (nodes > 256) throw new Error('the one program has ' + nodes + ' value nodes - Otzaria allows 256');
  const t0 = tR.toolbarItems[0];
  if (!t0.binding || typeof t0.binding.visibleOutput !== 'string' || !(t0.binding.visibleOutput in one.outputs)) throw new Error('the toolbar item\'s binding names no output of the program');
  st.programs = [one];
  st.toolbarItems = [Object.assign({}, t0, UNI_ITEM, { id: UNI_ID, binding: { program: UNI_PROGRAM, visibleOutput: t0.binding.visibleOutput } })];
  const perms = new Set([...manifest.permissions, ...houses.rishon.manifest.permissions, ...houses.sheni.manifest.permissions]);
  manifest.permissions = [...perms];
  for (const h of ['rishon', 'sheni']) houses[h].cfg.books = BOOKS[h];
  log('one button, one program: ' + all.length + ' books (' + BOOKS.rishon.length + ' of the First Temple, ' + BOOKS.sheni.length + ' of the Second, ' + common.length + ' of both), ' + nodes + ' value nodes of 256');
}

// ---------- the shell ----------
const bridge = (argv.includes('--diag') ? 'window.__tmDiagKey=true;\n' : '') + await cleanJs(read(path.join(U, 'house-bridge.js')));   // --diag: גרסת מדידה - Ctrl+Shift+B מודד מה עולה כל דבר לכרטיס המסך (S.diag, shared/frag/speed-test.js)
const homePic = (h) => 'data:image/webp;base64,' + fs.readFileSync(path.join(U, 'home-' + h + '.webp')).toString('base64');   // HOME_800: שתי התמונות של מסך הבחירה - צילומים מן המודל
function shell(standalone, sourcesHtml) {
  const cfg = { standalone, item: UNI_ID, houses: {}, common: BOOKS.common };   // ONE_BUTTON_700: the one button's id
  for (const h of ['rishon', 'sheni']) cfg.houses[h] = houses[h].cfg;
  let s = read(path.join(U, 'shell.html'));
  s = s.replace(/\/\*__CONFIG__\*\/[\s\S]*?\/\*__END_CONFIG__\*\//, () => JSON.stringify(cfg));
  s = s.split('__PLUGIN_VERSION__').join(version);
  s = s.replace('__HOME_RISHON__', () => homePic('rishon')).replace('__HOME_SHENI__', () => homePic('sheni'));
  // the license dialog of the choice screen: LICENSE.md (the repository's root) as it is - its words unchanged, only its markdown
  // made HTML (headings, paragraphs, numbered lists, bold, the rule) - the user: "שהבאנר יוביל לרישיון במלל שלו" (22.11.2026)
  s = s.replace('__LICENSE_HTML__', () => licenseHtml(read(path.join(root, 'LICENSE.md'))));
  // the unified plugin's "מה חדש" of this version, on the choice screen: unified/news.md (also README.md's "מה חדש")
  s = s.replace('__UNIFIED_NEWS_HTML__', () => newsHtml(read(path.join(U, 'news.md'))));
  // NEWS_SHARED_441: the choice screen opens "מה חדש" by itself only when the news has a part for both houses
  s = s.split('__UNIFIED_NEWS_SHARED__').join(/^###\s*בשני הבתים/m.test(read(path.join(U, 'news.md'))) ? 'true' : 'false');
  s = s.replace('<!--__HOUSE_SOURCES__-->', () => sourcesHtml || '');
  // 2.0.2: the words index (unified/words-index.js, written by tools196/gen_words.py with the houses' own lines): the shell counts with
  // it in which house the words of Otzaria's search field are found. Not in the one-file HTML (no Otzaria there, no search field button).
  if (!s.includes('/*__WORDS_INDEX__*/')) throw new Error('shell.html has no /*__WORDS_INDEX__*/');
  s = s.replace('/*__WORDS_INDEX__*/', () => (standalone ? '' : read(path.join(U, 'words-index.js')).replace(/<\/script/gi, '<\\/script')));
  return s;
}
const BRIDGE_TAG = '<script src="../house-bridge.js"></script>';
function houseHtml(h) {
  const html = houses[h].html;
  const i = html.indexOf('<meta charset="UTF-8">');
  if (i < 0) throw new Error(h + ': no <meta charset> in index.html');
  const at = i + '<meta charset="UTF-8">'.length;
  return (html.slice(0, at) + '\n' + BRIDGE_TAG + html.slice(at)).replace(LIB_TAG, LIB_TAG_ROOT);   // LIB_SHARED_486: at the plugin's root
}

// ---------- the plugin folder ----------
const P = path.join(out, 'plugin');
fs.rmSync(P, { recursive: true, force: true });
fs.mkdirSync(path.join(P, 'icon'), { recursive: true });
for (const h of ['rishon', 'sheni']) {
  fs.mkdirSync(path.join(P, h), { recursive: true });
  fs.writeFileSync(path.join(P, h, 'index.html'), houseHtml(h), 'utf8');
  fs.writeFileSync(path.join(P, h, 'bundle.js'), houses[h].bundle, 'utf8');
}
fs.writeFileSync(path.join(P, 'house-bridge.js'), bridge, 'utf8');
fs.writeFileSync(path.join(P, 'lib.js'), houses.rishon.lib, 'utf8');   // LIB_SHARED_486
// UPDATE_OTZ_486 (the user, 7.12.2026 00:18: "בתוסף באוצריא אני רוצה שיהיה את אותו הכפתור של בדיקת עדכונים כמו בHTML, ורק שיוריד את הקובץ
// אוצפלאגין"; 00:36 "269. כן" - the network opened to the two addresses of the branch html only): unified/update-check.js goes into the
// plugin's choice screen too; in Otzaria it reads version.txt and downloads the .otzplugin through Otzaria (network.fetchStream,
// network.download), in the one-file HTML as before
{
  const page0 = await cleanHtml(shell(false));
  if (page0.split('</body>').length !== 2) throw new Error('shell.html: one </body> expected');
  const upd0 = '<script>' + (await cleanJs(read(path.join(U, 'update-check.js')).split('__PLUGIN_VERSION__').join(version))).replace(/<\/script/gi, '<\\/script') + '</script>';
  fs.writeFileSync(path.join(P, 'index.html'), page0.replace('</body>', () => upd0 + '\n</body>'), 'utf8');
}
fs.writeFileSync(path.join(P, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
execFileSync('rsvg-convert', ['-w', '256', '-h', '256', path.join(U, 'icon.svg'), '-o', path.join(P, 'icon', 'icon.png')]);
try { execFileSync('convert', [path.join(P, 'icon', 'icon.png'), '-strip', path.join(P, 'icon', 'icon.png')]); } catch (_) {}
// NOTES_PRIVATE_485 (the user, 6.12.2026 04:28: "יש סיכוי שהMD יהיה פרטי?"; told that the notes file is inside the store's package,
// in every user's plugin folder, 04:31: "א", "אני רוצה שרק מהגרסה הבאה לא יהיה MD גלוי"): the maintainers' notes NO LONGER TRAVEL WITH
// THE PLUGIN - unified/DEV_NOTES.md is not copied into the plugin folder. Until 4.8.4 it was, so that whoever got the plugin's
// file had the history; from now the notes go with the source alone (unified/DEV_NOTES.md in the repository and in "קוד המקור
// <ver>.zip") and, on the user's computer, as a file of their own beside the plugin's (the delivery).
// 04:34: "תעלה עכשיו גרסה חדשה ללא עדכון אבל כזו שתדרוס את הMD" - so that the notes are overwritten in every installed copy whether
// Otzaria's update clears the plugin's folder or only writes over it (not known), a file OF THE SAME NAME stays in the package, and
// holds nothing but the licence's line the user approved (22.11.2026): NOTES_STUB. The .otzignore keeps asking the store's packer
// for it (the packer leaves *.md out by itself). Any other .md in the plugin folder, or other words in this one, fail the build.
const NOTES_STUB = '# בית המקדש — תוסף לאוצריא\n\nכל הזכויות שמורות. אין לשנות את התוסף. פרטים ברישיון שבמאגר.\n';
fs.writeFileSync(path.join(P, 'DEV_NOTES.md'), NOTES_STUB, 'utf8');
fs.writeFileSync(path.join(P, '.otzignore'), "# the store's packer leaves *.md out; this one file (two lines) is kept, to overwrite the older one of the same name\n!DEV_NOTES.md\n", 'utf8');
for (const f of fs.readdirSync(P, { recursive: true })) if (/\.md$/i.test(String(f)) && String(f) !== 'DEV_NOTES.md') throw new Error('a .md file in the plugin folder: ' + f + ' (NOTES_PRIVATE_485: none may be published)');
if (fs.readFileSync(path.join(P, 'DEV_NOTES.md'), 'utf8') !== NOTES_STUB) throw new Error('DEV_NOTES.md in the plugin folder is not the two lines (NOTES_PRIVATE_485)');
execFileSync('node', ['--check', path.join(P, 'house-bridge.js')], { stdio: 'inherit' });
execFileSync('node', ['--check', path.join(P, 'lib.js')], { stdio: 'inherit' });
// 2.0.2: the store's validator must be able to read every file (tools/safe-lines.mjs --check: its own search for regular-expression
// literals, timed; a file on which it does not come back fails the build here and not in the store's run)
{
  const list = [];
  const walk = (d) => { for (const f of fs.readdirSync(d)) { const q = path.join(d, f); if (fs.statSync(q).isDirectory()) walk(q); else if (/\.(js|html?)$/i.test(f)) list.push(q); } };
  walk(P);
  execFileSync('node', [path.join(root, 'tools', 'safe-lines.mjs'), '--check', ...list], { stdio: 'inherit', timeout: 180000 });
  // 2.0.2 (11.11.2026): the plugin carries the store's tag "מראה תואם לאוצריא", and the store refuses an update whose pages break its
  // design rules (DESIGN_GUIDE.md: no literal colours, px font sizes or px radii in the rules of a <style> block - variables only).
  // tools/design-check.py holds the same rules; a page that breaks them fails the build here and not in the store.
  execFileSync('python3', ['-I', path.join(root, 'tools', 'design-check.py'), ...list.filter((f) => /\.html?$/i.test(f))], { stdio: 'inherit', timeout: 60000 });
}
{ const bad = []; for (const f of ['index.html', 'house-bridge.js', 'rishon/index.html', 'rishon/bundle.js', 'sheni/index.html', 'sheni/bundle.js']) for (const t of leftovers(read(path.join(P, f)))) bad.push(f + ': ' + t); if (bad.length) throw new Error('NO_NOTES_702: הערות פיתוח נשארו בחבילה:\n' + bad.join('\n')); log('אין הערות פיתוח בחבילה'); }
log('plugin folder: ' + P);

// ---------- the .otzplugin ----------
if (!argv.includes('--no-pack')) {
  const zip = path.join(out, 'בית-המקדש-' + (TRIAL ? 'ניסיון-' : '') + version + '.otzplugin');
  if (fs.existsSync(zip)) fs.unlinkSync(zip);
  execFileSync('zip', ['-r', '-X', '-9', '-q', zip, 'manifest.json', 'index.html', 'house-bridge.js', 'lib.js', 'icon', 'rishon', 'sheni', 'DEV_NOTES.md'], { cwd: P, stdio: 'inherit' });   // NOTES_PRIVATE_485: DEV_NOTES.md - the two lines
  log('packed: ' + zip + ' (' + fs.statSync(zip).size + ' bytes)');
}

// ---------- one HTML file for viewing without Otzaria ----------
{
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const inlineScript = (code) => '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>';
  let parts = '';
  for (const h of ['rishon', 'sheni']) {
    let doc = houseHtml(h);
    // 10.11.2026 (the user: "בקובץ ה-HTML בלבד! הוסף מתג בסוף התפריט עם בדיקת עדכונים מגיט"): unified/update-check.js goes into this file only
    doc = doc.replace(BRIDGE_TAG, () => inlineScript(bridge));
    doc = doc.replace('<script src="./bundle.js"></script>', () => inlineScript(houses[h].bundle));
    // LIB_SHARED_486: three.js is held once in this file (the textarea src-lib); the choice screen puts it into the house's page in
    // place of this mark when it makes the house's frame (unified/shell.html, frameFor)
    if (doc.split(LIB_TAG_ROOT).length !== 2) throw new Error(h + ': the page does not load ../lib.js once');
    doc = doc.replace(LIB_TAG_ROOT, () => '<script>/*__TM_LIB__*/</script>');
    parts += '<textarea id="src-' + h + '" hidden aria-hidden="true">' + esc(doc) + '</textarea>\n';
  }
  parts += '<textarea id="src-lib" hidden aria-hidden="true">' + esc(houses.rishon.lib.replace(/<\/script/gi, '<\\/script')) + '</textarea>\n';
  // 2.0.10 (the user, 14.11.2026: "תוסיף לשם הHTML את שם הגרסה")
  const file = path.join(out, TRIAL ? 'בית המקדש - גרסת ניסיון ' + version + ' - בלי אוצריא.html' : 'בית המקדש - לצפייה בלי אוצריא - גרסה ' + version + '.html');
  // 2.0.18 (the user: "במקום זה יהיה גם כפתור בדיקת העדכונים ולא כמו שהוא עכשיו בתוך התפריט"): unified/update-check.js goes into the
  // CHOICE SCREEN of this file (its bar), no longer into each house's page
  const upd = inlineScript(await cleanJs(read(path.join(U, 'update-check.js')).split('__PLUGIN_VERSION__').join(version)));
  const page = await cleanHtml(shell(true, parts));
  if (page.split('</body>').length !== 2) throw new Error('shell.html: one </body> expected');
  // הסימן של lib.js: פעם אחת בדף של כל בית, ופעם אחת בקוד שמכניס את הספרייה במקומו (29.12.2026: הסרת ההערות מחקה אותו מן הקוד, ושני הבתים בקובץ היחיד לא עלו)
  if (page.split('/*__TM_LIB__*/').length !== 4) throw new Error('standalone: the mark of lib.js is expected three times (each house once, and the choice screen), found ' + (page.split('/*__TM_LIB__*/').length - 1));
  fs.writeFileSync(file, page.replace('</body>', () => upd + '\n</body>'), 'utf8');
  log('standalone: ' + file + ' (' + fs.statSync(file).size + ' bytes)');
}
log('done: ' + manifest.name + ' ' + version);
