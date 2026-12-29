  // ===== SLICED_800 (shared/frag/sliced.js; יוני, 29.12.2026: ״תוקע״, ״חלקים לא יופיעו״): בנאים שנבנים במנות. מה שנבנה רק בפעם הראשונה שמציגים אותו (שווקים, מעיין, עולם של הדגמה) הקפיא את
  // החלון מחצית השנייה ועד שש שניות. עכשיו הוא נבנה מראש, בזמן פנוי אחרי הטעינה, במנות של כשמונה אלפיות כשהמצלמה נחה; ומי שלוחץ לפני שנגמר - הוא נשלם שם במנות, והכתובית ״מכין…״ מוצגת.
  //   const build = tm_sliced("id", (הסימן @slices בהערת כוכבית) function* () { ... }, { ctx: ctx2, need: (title) => bool });
  //   build()       בונה עד הסוף (ממשיך מן המקום שבו נעצרה המנה הקודמת); בפעם השנייה - אינו עושה דבר
  //   (hold: true - NEAR_LIST_800, DOWN_GRID_800: הקרניים של המנה שואלות את התיבות פעם אחת)
  //   build.step(ms) בונה מנה; ← true כשהכול בנוי.   build.done, build.running
  // העצירות (yield) נוספות בבנייה, בין פקודה לפקודה (tools/slices.mjs). מה שהבנאי מוסיף לרשימת ההנפשות (ctx.animated) נכנס אליה רק כשהכול בנוי, כדי ששום הנפשה לא תפגוש דבר שעוד אינו קיים
  function tm_sliced(id, gen, o) {
    o = o || {}; let it = null, done = false, run = false, val, pend = [], at = 0; const A = o.ctx && Array.isArray(o.ctx.animated) ? o.ctx.animated : null;
    const go = (until) => {
      if (done || run) return done; run = true; const n0 = A ? A.length : 0;
      const work = () => { if (!it) it = gen(); let t = performance.now(); for (;;) { const r = it.next(), n = performance.now(); if (n - t > 25 && window.__tmSliceLog) window.__tmSliceLog.push([id, at, r.value, Math.round(n - t)]); at = r.value; t = n; if (r.done) { done = true; val = r.value; break; } if (until && n >= until) break; } };
      try { const H = o.hold && o.ctx && o.ctx.shared && o.ctx.shared.rayHold; if (H) H(work); else work(); }   // (hold: הבנאי שואל הרבה פעמים את גובה הקרקע, ואינו מזיז גוף שהקרן פוגשת)
      catch (e) { done = true; f.err = String((e && e.stack) || e).slice(0, 400); console.warn("[" + id + "] build", e && e.message); }
      if (A && A.length > n0) pend.push(...A.splice(n0)); if (done && A && pend.length) { A.push(...pend); pend = []; }
      run = false; if (done) { it = null; if (o.after) { try { o.after(); } catch (_) {} } } return done;
    };
    const f = () => { go(0); return val; }; f.step = (ms) => go(performance.now() + (ms || 8)); f.id = id; f.need = o.need || null; f.pri = o.pri || 0;
    Object.defineProperty(f, "done", { get: () => done }); Object.defineProperty(f, "running", { get: () => run });
    const L = tm_sliced.list || (tm_sliced.list = []); L.push(f); return f;
  }
  // ===== SLICED_800 END
