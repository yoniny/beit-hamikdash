  // ===== ENGLISH_702 (shared/frag/english.js) - אנגלית חלקית. יוני, 27.12.2026, 18:08: ״יהיה לך בקלות לעשות אנגלית כאופציה בהגדרות?״; 18:10: ״תעשה את זה וזהו! אגב המתג צריך להיות קטן כי הוא כמעט לא שימושי״.
  // מתורגמים: התפריט, הכפתורים, שמות המקומות, התוויות וכיתובי ההדגמות; ובראש כל כרטיס - תקציר קצר באנגלית. המקורות, השיטות ותוכן הכרטיסים - בעברית. המתג - בתחתית חלון ההגדרות; נשמר ב־"tm.lang"
  // המילון: tools/en/dict.json (עברית → אנגלית), ומשם tools/en-dict.mjs בונה את shared/frag/en-dict.js (המפתח - גיבוב של העברית). מחרוזת שאינה במילון נשארת בעברית. כשהמתג כבוי - הכול כמו שהיה, בלי שום עבודה
  var TM_EN = { on: false, set(v) { try { localStorage.setItem("tm.lang", v ? "en" : "he"); } catch (_) {} } }; try { TM_EN.on = localStorage.getItem("tm.lang") === "en"; } catch (_) {}
  function tm_enKey(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  // התרגום של מחרוזת שלמה; ואם אין - היא עצמה. מספר בסופה או סימן בתחילתה (▶, ✕, ▾) - נשמרים
  function tm_en(s) {
    if (!TM_EN.on || typeof s !== "string" || !/[א-ת]/.test(s)) return s; const t = s.trim(), D = TM_EN_D, g = (x) => D[tm_enKey(x)]; let r = g(t); if (r) return s.replace(t, r);
    const m = /^([^א-ת״"'׳(]*)([\s\S]*?)([\s\d.:…%✓✕▾▴▸◂]*)$/.exec(t); if (m && m[2] && (r = g(m[2].trim()))) return m[1] + r + m[3];
    if (/\d/.test(t) && (r = g(t.replace(/\d+/g, "#")))) { const N = t.match(/\d+/g); let i = 0; return s.replace(t, r.replace(/#/g, () => N[i++] ?? "")); }   // תבנית עם מספרים: ״ההדגמה — #% עברו״
    const q = /^(.{2,60}?(?::| —| ·)) +([\s\S]+)$/.exec(t); if (q && (r = g(q[1]))) return s.replace(t, () => r + " " + tm_en(q[2]));   // כותרת קבועה ושם אחריה: ״אתה ליד: שער המזרח״
    if (window.__enMiss) window.__enMiss.add(t); return s;   // (לבדיקה: מה שאינו במילון)
  }
  // תקציר באנגלית לכרטיס (המפתח: "≡", אות הבית - r או s - ואחריה שם המקום)
  function tm_enCard(title) { return TM_EN.on && title ? TM_EN_D[tm_enKey("≡" + TM_HOUSE1 + String(title).trim())] || "" : ""; }
  // הטקסטים שבדף: מתורגמים כשהם נוצרים או משתנים. תוכן הכרטיסים (‎.b) אינו נוגע
  function tm_enDom(root) {
    if (!TM_EN.on || !root) return;
    // החלונות שכולם טקסט - משמאל לימין; הסרגלים, הכרטיס והמצגת - במקומם
    try { document.documentElement.classList.add("tm-en"); const st = document.createElement("style"); st.textContent = "html.tm-en #tm-panel,html.tm-en #tm-help,html.tm-en #tm-printdlg,html.tm-en #tm-settings,html.tm-en #tm-confirm,html.tm-en #tm-tip{direction:ltr}html.tm-en #tm-panel :is(summary,.cap,.s,.n,h1,h2,h3,p,label,.grp),html.tm-en #tm-panel>div,html.tm-en #tm-help :is(p,li,h2,h3,div),html.tm-en #tm-printdlg :is(p,div,h2,h3){text-align:left}html.tm-en #tm-panel input{direction:ltr;text-align:left}html.tm-en #tm-nav .lab{letter-spacing:-.01em}"; document.head.appendChild(st); } catch (_) {}
    const SKIP = "#tm-xcard .b, #tm-xcard .r, #tm-card .b, #tm-news .bd, .tm-no-en, textarea, input, script, style";
    const one = (n) => { const s = n.nodeValue; if (!s || !/[א-ת]/.test(s)) return; const p = n.parentElement; if (!p || p.closest(SKIP)) return; const e = tm_en(s); if (e === s) return; n.nodeValue = e; p.style.unicodeBidi = "plaintext"; };
    const attr = (el) => { for (const a of ["title", "aria-label", "placeholder"]) { const v = el.getAttribute(a); if (v && /[א-ת]/.test(v)) { const e = tm_en(v); if (e !== v) el.setAttribute(a, e); } } };
    const walk = (x) => { if (x.nodeType === 3) return one(x); if (x.nodeType !== 1) return; attr(x); const w = document.createTreeWalker(x, 5); let q; while ((q = w.nextNode())) if (q.nodeType === 3) one(q); else attr(q); };
    walk(root); new MutationObserver((L) => { for (const m of L) if (m.type === "characterData") one(m.target); else if (m.type === "attributes") attr(m.target); else for (const a of m.addedNodes) walk(a); }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"] });
  }
  // ===== ENGLISH_702 END
