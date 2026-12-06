# tools/refs-check.py - REFS_CHECK_486 (the user, 6.12.2026 17:32: every source link checked against the library before every release).
# Reads the links collected by tools/refs-collect.mjs in the Otzaria library itself (seforim.db - read only), and says which of them
# open another place than their label says, which open nothing, and which chapters / pages of the plugin's tables are off.
#
#   python3 tools/refs-check.py <refs-all.json> [--db <seforim.db>] [--known <tools/refs-known.json>]
#
# A link is "ok" when its label's place (the chapter and verse, or the page and side) stands in the line's own reference (heRef), and a
# name of its label stands in the book's title or in that reference. A label with "שם" depends on the card around it: counted, not read.
# A link read by hand and found right although the rule above misses it (a commentary whose section begins a verse earlier, a book with
# no chapters in its references) goes into tools/refs-known.json with the reason - it is not reported again while it stays the same.
# Exit code: 0 - no problem; 1 - problems (listed); 2 - the library could not be read.
import json, os, re, sqlite3, sys

args = sys.argv[1:]
if not args:
    print(__doc__ if __doc__ else 'usage: refs-check.py <refs-all.json> [--db <seforim.db>] [--known <refs-known.json>]'); sys.exit(2)
def opt(k, d):
    return args[args.index(k) + 1] if k in args else d
here = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(args[0], encoding='utf-8'))
dbp = os.path.expanduser(opt('--db', '~/mnt/otzaria/books/seforim.db'))
known_p = opt('--known', os.path.join(here, 'refs-known.json'))
known, known_un = {}, {}
if os.path.exists(known_p):
    for k in json.load(open(known_p, encoding='utf-8')):
        if 'book' in k: known[(k['label'], k['book'], k['index'])] = k.get('why', '')
        else: known_un[(k['house'], k['at'].split(':')[0], k['label'])] = k.get('why', '')   # by file: the line number moves with the code   # a link that resolves to nothing where the house never shows it
try:
    con = sqlite3.connect('file:' + dbp + '?mode=ro&immutable=1', uri=True)
    cur = con.cursor()
    cur.execute('select count(*) from book').fetchone()
except Exception as e:
    print('the library could not be read:', dbp, e); sys.exit(2)

TITLE, LINE = {}, {}
def title(b):
    if b not in TITLE:
        r = cur.execute('select title from book where id=?', (b,)).fetchone()
        TITLE[b] = r[0] if r else None
    return TITLE[b]
def heref(b, i):
    k = (b, i)
    if k not in LINE:
        r = cur.execute('select heRef from line where bookId=? and lineIndex=?', (b, i)).fetchone()
        LINE[k] = (r[0] or '') if r else None
    return LINE[k]

def n(s):
    s = re.sub(r'[֑-ׇ]', '', s or '')
    s = re.sub(r'[\'"׳״]', '', s)
    return re.sub(r'\s+', ' ', s).strip()
def heb(num):
    U = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט']; T = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ']; H = ['', 'ק', 'ר', 'ש', 'ת']
    s = H[num // 100] if num // 100 < 5 else 'ת' + H[num // 100 - 4]
    r = num % 100
    if r == 15: return s + 'טו'
    if r == 16: return s + 'טז'
    return s + T[r // 10] + U[r % 10]
def parts(h):
    return [n(p) for p in (h or '').split(',')]
def contains(seq, sub):
    return bool(sub) and any(seq[k:k + len(sub)] == sub for k in range(len(seq)))

VAR = {'מידות': 'מדות', 'תהלים': 'תהילים', 'רבנו': 'רבינו', 'המאירי': 'מאירי', 'המפרש': 'מפרש', 'רמבם': 'משנה תורה', 'הרמבם': 'משנה תורה',
       'רשי': 'רשי', 'תויט': 'תוספות יום טוב', 'דהי': 'דברי הימים', 'תפאי': 'יכין'}
STOP = {'על', 'פירוש', 'ספר', 'הלכות', 'משנה', 'פרק', 'נוסח', 'וראו', 'ראו', 'ועוד', 'לפי', 'בית'}
NUM = r'[א-ת]{1,4}'

res = {'ok': 0, 'context': 0, 'known': 0, 'unstructured': 0}
problems = []
for r in data['refs']:
    lab, b, i = r['label'], r['book'], r['index']
    h, t = heref(b, i), title(b)
    where = ', '.join(r.get('at', [])[:3])
    if (lab, b, i) in known:
        res['known'] += 1; continue
    if t is None or h is None:
        problems.append(('אין שורה כזאת', lab, b, i, where, h)); continue
    if h == '':
        # a heading line (a chapter's, a mishnah's in a commentary - OTZ_CM opens there by design): the next line with a reference speaks for it
        for k in range(1, 5):
            hk = heref(b, i + k)
            if hk: h = hk; break
    if h == '' or ',' not in h:
        res['unstructured'] += 1; continue   # a book whose lines carry no chapter in their references: nothing to read the place by
    L = n(re.sub(r'\s*\([^)]*\)', '', lab.split(' — ')[0]))
    L = re.sub(r'(' + NUM + r')\s*[–-]\s*' + NUM + r'$', r'\1', L)
    if re.search(r'(^| )שם( |$)', L):
        res['context'] += 1; continue
    m = re.search(r'(' + NUM + r'), (' + NUM + r')$', L)
    if m: locs, head = [m.group(1), m.group(2)], L[:m.start()]
    else:
        m = re.search(r'(' + NUM + r'[.:])$', L) or re.search(r' (' + NUM + r')$', L)
        locs, head = ([m.group(1)], L[:m.start()]) if m else ([], L)
    P = parts(h)
    if re.match(r'(יכין|בועז)( |$)', n(t)): locs = locs[:1]   # Tiferet Yisrael numbers its notes, not the mishnayot: the chapter is read
    tail = ' '.join(L.split()[-2:])
    loc_ok = (contains(P, locs) if locs else True) or (len(L.split()) >= 2 and tail in P)
    words = [VAR.get(w, w) for w in head.split() if w not in STOP and len(w) >= 2]
    hay = n(t) + ' ' + n(h)
    # a link made by V(book, ch, verse) opens the verse itself - its label may name the commentator who reads it ("רש״י ז, טו", 70-ui.js)
    name_ok = r.get('kind') == 'V' or (not words) or any(w in hay for w in words)
    if loc_ok and name_ok: res['ok'] += 1
    else: problems.append(('המקום' if not loc_ok else 'השם', lab, b, i, where, h))

# the tables: the first verse / mishnah / halacha of every chapter (base + 1), and every page
tab = []
for e in data.get('base', []):
    h = heref(e['book'], e['index'] + 1)
    if h is None or not contains(parts(h), [heb(e['ch']), 'א']):
        tab.append(('פרק', e['house'], e['book'], title(e['book']), e['ch'], e['index'] + 1, h))
for e in data.get('pages', []):
    h = heref(e['book'], e['index'])
    if h is None or not contains(parts(h), [n(e['daf'])]):
        tab.append(('דף', e['house'], e['book'], title(e['book']), e['daf'], e['index'], h))

un = [u for u in data.get('unresolved', []) if (u['house'], u['at'].split(':')[0], u['label']) not in known_un]
print(f"קישורים: {len(data['refs'])} | תקינים {res['ok']} | תלויים ב״שם״ {res['context']} | ספרים בלי פרקים בהפניות {res['unstructured']} | נבדקו ביד {res['known']} | בעיות {len(problems)}")
print(f"טבלאות: {len(data.get('base', []))} פרקים, {len(data.get('pages', []))} דפים | בעיות {len(tab)}")
print(f"קישורים שלא נפתחים כלל (אין להם שורה בטבלה): {len(un)}")
for p in problems: print('  [' + p[0] + ']', p[1], '|', p[2], p[3], '|', p[5], '|', p[4])
for p in tab: print('  [טבלה: ' + p[0] + ']', p[1], p[2], p[3], p[4], '-> שורה', p[5], '|', p[6])
for u in un: print('  [לא נפתח]', u['house'], u['at'], u['label'], u['kind'], u['args'])
sys.exit(1 if (problems or tab or un) else 0)
