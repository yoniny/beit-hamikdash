  // ===== PANES_702 (shared/frag/panes.js) - מקום התפריט וכרטיס ההסבר. יוני, 28.12.2026: ״אני רוצה שבהגדרות יהיה מתג של אפשרות לחלונית צד שנפתח בכל נגיעה עם העכבר באזור, ובד״כ סגורה
  // (למבט מלא)״ (17:18); ״ברירת מחדל צריך להיות פתוח שניהם, גם התפריט וגם הכרטיס. אני רוצה שיהיה בהגדרות אופציה כזאת״ (17:24); ״את שני המתגים תעשה ברור ומעוצב יפה - כמו״כ תוסיף שבריחוף
  // מעל המתג יהיה הסבר מה הוא עושה״ (17:27). והמדווח (#170): ״להעביר את הניוט וכן את ההסברים לחלונית צד מחוץ למראה״.
  //   ""       - כרגיל (ברירת המחדל): התפריט מימין והכרטיס משמאל, פתוחים, מעל התמונה
  //   "beside" - ליד התמונה: שני הטורים קבועים בצדדים, לכל הגובה, והתמונה - מה שביניהם; דבר אינו מכסה אותה
  //   "auto"   - נסתרים בצדדים: התמונה על כל המסך; נגיעה של העכבר בצד ימין פותחת את התפריט, ובצד שמאל - את ההסבר; כשהעכבר יוצא, נסגרים
  // PANES_HALF_800 (יוני, 30.12.2026, 17:07: ״לבחור רק חצי, נגיד רק התפריט נסתר, או רק הכרטיס נסתר והתפריט לא... נראה לי שברירת מחדל צריך להיות נסתר, זה יותר נוח״; 17:16: ״הכרטיס במצב הליכה לא נסתר - למרות שהוא מוגדר לי כך״):
  //   "auto-r" - רק התפריט נסתר; "auto-l" - רק הכרטיס נסתר. מי שלא בחר דבר ויש לו עכבר - שניהם נסתרים ("auto"); במסך מגע - כרגיל. מי שבחר - הבחירה שלו
  //   בהליכה הכרטיס עומד בימין (בשמאל - התמונה הקטנה), וגם שם הוא נסתר לפי ההגדרה: הלשונית שלו מתחת ללשונית התפריט, או ליד התפריט הפתוח
  // נשמר ב־"tm.panes", מפתח אחד לשני הבתים. בטלפון - כרגיל. במצגת השמאל תפוס (הכתובית), והכרטיס - כרגיל
  const TM_PANES_CSS = `
#tm-panel,#tm-xcard{--tm-slide:.24s cubic-bezier(.2,.7,.3,1)}
html.tm-beside #tm-panel{top:var(--topbar-h,56px);right:0;width:var(--tm-pr,248px);height:calc(100vh - var(--topbar-h,56px));max-height:none;border-radius:0;border-width:0 0 0 1px;background:rgb(var(--tm-ui-rgb));backdrop-filter:none;box-shadow:-6px 0 18px rgba(0,0,0,.16);padding:14px 16px}
#tm-xcard.side{left:0;border-radius:0;border-width:0 1px 0 0;padding:14px 16px 12px;font-size:13.5px;box-shadow:6px 0 18px rgba(0,0,0,.16);backdrop-filter:none;background:rgb(var(--tm-ui-rgb))}
#tm-xcard.side .tt{font-size:15.5px}
#tm-xcard.side .r{max-height:30vh}
html.tm-beside #tm-compass{left:calc(12px + var(--tm-pl,0px))}
html.tm-auto-r #tm-panel,html.tm-auto-l #tm-xcard:not(.held){transition:transform var(--tm-slide),visibility 0s}
html.tm-auto-r:not(.tm-or) #tm-panel{transform:translateX(calc(100% + 16px));visibility:hidden;transition:transform var(--tm-slide),visibility 0s .24s}
html.tm-auto-l.tm-wr:not(.tm-ol) #tm-xcard:not(.held){transform:translateX(calc(100% + 16px + var(--tm-rg,0px)))!important}
html.tm-auto-l:not(.tm-ol) #tm-xcard:not(.held){transform:translateX(calc(-100% - 16px));visibility:hidden;transition:transform var(--tm-slide),visibility 0s .24s}
.tm-edge{position:fixed;top:calc(50% + 20px);transform:translateY(-50%);z-index:28;display:none;flex-direction:column;align-items:center;gap:7px;width:28px;padding:12px 0;border:1px solid var(--tm-ui-edge);background:rgba(var(--tm-ui-rgb),.82);color:var(--tm-ui-title);font:600 12.5px/1 'Segoe UI',Arial,sans-serif;cursor:pointer;box-shadow:var(--tm-ui-shadow);transition:opacity .2s,background .15s;direction:rtl}
.tm-edge span{writing-mode:vertical-rl;max-height:38vh;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tm-edge svg{width:16px;height:16px;flex:none}
.tm-edge:hover,.tm-edge:focus-visible{background:var(--tm-ui-on);color:var(--tm-ui-on-ink);outline:none}
.tm-edge.r{right:0;border-radius:12px 0 0 12px;border-right:0}
.tm-edge.l{left:0;border-radius:0 12px 12px 0;border-left:0}
.tm-edge.l span{transform:rotate(180deg)}
html.tm-wr .tm-edge.l{left:auto;right:var(--tm-rg,0px);border-radius:12px 0 0 12px;border-left:1px solid var(--tm-ui-edge);border-right:0}
html.tm-wr.tm-auto-r .tm-edge.r{transform:translateY(calc(-100% - 5px))}
html.tm-wr.tm-auto-r .tm-edge.l{transform:translateY(5px)}
html.tm-wr .tm-edge.l span{transform:none;max-height:30vh}
.tm-edge.l.new{animation:tm-edgen 1.6s ease-out}
@keyframes tm-edgen{0%,55%{background:var(--tm-ui-on);color:var(--tm-ui-on-ink)}100%{}}
.tm-edge.show{display:flex}
html.tm-or .tm-edge.r,html.tm-ol .tm-edge.l{opacity:0;pointer-events:none}
@media (prefers-reduced-motion:reduce){#tm-panel,#tm-xcard{--tm-slide:.01s linear}.tm-edge.l.new{animation:none}}
#tm-settings .pn{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#tm-settings .pc{position:relative;display:flex;flex-direction:column;gap:7px;min-width:0;padding:8px 8px 10px;border:1px solid var(--tm-ui-line);border-radius:12px;background:transparent;color:var(--tm-ui-ink);font:inherit;text-align:right;cursor:pointer;transition:background .15s,border-color .15s}
#tm-settings .pc.wide{grid-column:1 / -1;flex-direction:row;align-items:center;gap:12px}
#tm-settings .pc.wide>svg{width:44%;flex:none}
#tm-settings .pc.wide .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
#tm-settings .pc:hover,#tm-settings .pc:focus-visible{background:var(--tm-ui-btn);border-color:var(--tm-ui-edge);outline:none}
#tm-settings .pc.on{border-color:var(--tm-ui-on);box-shadow:inset 0 0 0 1px var(--tm-ui-on);background:var(--tm-ui-btn)}
#tm-settings .pc>svg{display:block;width:100%;height:auto;border-radius:7px;border:1px solid var(--tm-ui-line)}
#tm-settings .pc .rw{display:flex;align-items:center;justify-content:space-between;gap:6px}
#tm-settings .pc .n{font-size:13px;font-weight:600;color:var(--tm-ui-title);line-height:1.25}
#tm-settings .pc .d{font-size:11.5px;line-height:1.4;color:var(--tm-ui-dim)}
#tm-settings .pc .k{flex:none;position:relative;width:34px;height:20px;border-radius:10px;border:1px solid var(--tm-ui-edge);background:rgba(240,228,200,.14);box-sizing:border-box;transition:background .15s}
#tm-settings .pc .k::before{content:"";position:absolute;top:3px;right:3px;width:12px;height:12px;border-radius:50%;background:var(--tm-ui-dim);box-shadow:0 1px 2px rgba(0,0,0,.35);transition:right .15s,background .15s}
#tm-settings .pc.on .k{background:var(--tm-ui-on);border-color:var(--tm-ui-on)}
#tm-settings .pc.on .k::before{right:17px;background:#fff8e8}
#tm-settings .pnow{margin:0 0 8px;font-size:11.5px;line-height:1.45;color:var(--tm-ui-dim)}
#tm-settings .pnow b{color:var(--tm-ui-ink);font-weight:600}
@keyframes tm-pcr{0%,18%{transform:translateX(34px)}38%,72%{transform:none}92%,100%{transform:translateX(34px)}}
@keyframes tm-pcl{0%,18%{transform:translateX(-38px)}38%,72%{transform:none}92%,100%{transform:translateX(-38px)}}
@keyframes tm-pcm{0%{transform:translate(-34px,8px)}20%,74%{transform:none}94%,100%{transform:translate(-34px,8px)}}
@keyframes tm-pcm2{0%{transform:translate(34px,8px)}20%,74%{transform:none}94%,100%{transform:translate(34px,8px)}}
@keyframes tm-pcv{0%{transform:scaleX(1.86)}45%,100%{transform:none}}
#tm-settings .pc .pr{transform:translateX(34px)}
#tm-settings .pc .pl{transform:translateX(-38px)}
#tm-settings .pc .vw{transform-origin:center;transform-box:fill-box}
#tm-settings .pc:hover .pr,#tm-settings .pc:focus-visible .pr{animation:tm-pcr 3.4s ease-in-out infinite}
#tm-settings .pc:hover .pl,#tm-settings .pc:focus-visible .pl{animation:tm-pcl 3.4s ease-in-out infinite}
#tm-settings .pc:hover .mL,#tm-settings .pc:focus-visible .mL{animation-name:tm-pcm2!important}
#tm-settings .pc .mL{transform-box:view-box;translate:-96px 0}
#tm-settings .pc:hover .mr,#tm-settings .pc:focus-visible .mr{animation:tm-pcm 3.4s ease-in-out infinite}
#tm-settings .pc:hover .vw,#tm-settings .pc:focus-visible .vw{animation:tm-pcv .9s ease-out}
@media (prefers-reduced-motion:reduce){#tm-settings .pc svg *{animation:none!important}}
#tm-tip.set{max-width:270px;padding:10px 13px 11px;border-radius:12px;font-size:12.5px;line-height:1.55;box-shadow:0 10px 30px rgba(10,6,2,.5)}
#tm-tip.set b{display:block;margin-bottom:3px;font-size:13px;color:var(--tm-ui-title)}
#tm-tip.set div+div{margin-top:4px}
#tm-tip.set i{font-style:normal;font-weight:700;color:var(--tm-ui-accent)}
#tm-xcard .swr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px;padding:7px 10px;border:1px solid var(--tm-ui-edge);border-radius:9px;background:var(--tm-ui-btn);font-size:12.5px;font-weight:600;color:var(--tm-ui-title);cursor:pointer}
#tm-xcard .swr input{flex:none;position:relative;width:36px;height:20px;margin:0;border-radius:10px;border:1px solid var(--tm-ui-edge);background:rgba(240,228,200,.14);-webkit-appearance:none;appearance:none;cursor:pointer;transition:background .15s}
#tm-xcard .swr input::before{content:"";position:absolute;top:2px;right:3px;width:14px;height:14px;border-radius:50%;background:var(--tm-ui-dim);transition:right .15s,background .15s}
#tm-xcard .swr input:checked{background:var(--tm-ui-on);border-color:var(--tm-ui-on)}
#tm-xcard .swr input:checked::before{right:17px;background:#fff8e8}
#tm-xcard .swr input:focus-visible{outline:2px solid var(--tm-ui-accent);outline-offset:2px}
#tm-xcard.min .swr,#tm-xcard.min .vwr{display:none}
#tm-xcard .vwr{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 7px}
#tm-xcard .vwr button{flex:1 1 auto;min-width:0;padding:6px 8px;border:1px solid var(--tm-ui-edge);border-radius:9px;background:var(--tm-ui-btn);font:inherit;font-size:12.5px;font-weight:600;color:var(--tm-ui-title);cursor:pointer}
#tm-xcard .vwr button.w2{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;flex:1 1 40%;padding:6px 6px 7px;line-height:1.25}
#tm-xcard .vwr button.w2 small{font-size:11.5px;font-weight:500;opacity:.78}
#tm-xcard .vwr button.w2 span{font-size:13px;font-weight:700}
#tm-xcard .vwr button.on{background:var(--tm-ui-on);border-color:var(--tm-ui-on);color:var(--tm-ui-on-ink)}
#tm-xcard .vwr button:focus-visible{outline:2px solid var(--tm-ui-accent);outline-offset:2px}
`;
  function tm_panes(ctx, E) {
    const H = document.documentElement, KEY = "tm.panes", OK = ["beside", "auto", "auto-r", "auto-l"];
    // PANES_HALF_800: מי שלא בחר - נסתרים; במסך מגע (שהאצבע היא הכלי העיקרי בו) ובטלפון - כרגיל
    const def = () => { try { return !E.isPhone() && !window.matchMedia("(pointer:coarse)").matches ? "auto" : ""; } catch (_) { return ""; } };
    const raw = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } }, rd = () => { const v = raw(); return v == null ? def() : OK.includes(v) ? v : ""; };
    const st = document.createElement("style"); st.id = "tm-panes-css"; st.textContent = TM_PANES_CSS; document.head.appendChild(st);
    const P = { want: rd(), l: 0, r: 0, listeners: [] };
    const W = () => window.innerWidth || 0, shownPanel = () => E.panel.style.display !== "none";
    P.hid = (s) => !E.isPhone() && (P.want === "auto" || P.want === "auto-" + s);   // s: "r" - התפריט, "l" - הכרטיס
    P.mode = () => (E.isPhone() ? "" : P.want === "beside" ? (W() < 900 ? "" : "beside") : P.want ? "auto" : "");   // חלון צר מתשע מאות פיקסלים אין בו מקום לשני טורים קבועים
    P.panelW = () => Math.round(Math.max(228, Math.min(270, W() * 0.17)));
    P.cardW = () => Math.round(Math.max(290, Math.min(430, W() * 0.24)));
    P.rightGap = () => { const m = P.mode(); return m === "beside" ? (shownPanel() ? P.panelW() + 12 : 12) : P.hid("r") ? 12 : shownPanel() ? 242 : 12; };
    const tourOn = () => { const b = document.getElementById("tm-tour-box"); return !!(b && b.style.display !== "none" && b.getBoundingClientRect().width > 0); };
    // מה שמכוסה מימין ומשמאל (״ליד התמונה״): מרכז התמונה, המצפן והסרגל שלמטה - לפי מה שנשאר
    P.sync = () => {
      const m = P.mode(); H.classList.toggle("tm-beside", m === "beside"); H.classList.toggle("tm-auto", m === "auto"); H.classList.toggle("tm-auto-r", P.hid("r")); H.classList.toggle("tm-auto-l", P.hid("l")); H.classList.toggle("tm-wr", !!P.wr && P.card);
      { const g = P.wr && !P.hid("r") && shownPanel() ? Math.round(W() - E.panel.getBoundingClientRect().left) + 4 : 0; if (g !== P.rg) { P.rg = g; H.style.setProperty("--tm-rg", g + "px"); } }
      const r = m === "beside" && shownPanel() ? P.panelW() : 0, l = m === "beside" && P.card && E.open() ? P.cardW() : 0;
      if (r !== P.r) { P.r = r; } H.style.setProperty("--tm-pr", P.panelW() + "px");
      if (l !== P.l) { P.l = l; H.style.setProperty("--tm-pl", l + "px"); if (E.bar) E.bar(); }
      if (!tourOn() && typeof ctx.shared.viewPane === "function") ctx.shared.viewPane(l, r);
      edges();
    };
    // ----- נסתרים בצדדים -----
    const SV = "http://www.w3.org/2000/svg", ico = (d) => { const s = document.createElementNS(SV, "svg"); s.setAttribute("viewBox", "0 0 16 16"); s.setAttribute("aria-hidden", "true"); const p = document.createElementNS(SV, "path"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "1.6"); p.setAttribute("stroke-linecap", "round"); s.appendChild(p); return s; };
    const edge = (cls, text, d, tipT) => { const b = document.createElement("button"); b.type = "button"; b.className = "tm-edge " + cls; b.setAttribute("aria-label", text); b.dataset.tip = tipT; b.appendChild(ico(d)); const s = document.createElement("span"); s.textContent = tm_en(text); b.appendChild(s); document.body.appendChild(b); return b; };
    const eR = edge("r", "תפריט", "M3 4h10M3 8h10M3 12h10", "התפריט נסתר כאן. קירוב העכבר פותח אותו, והוא נסגר כשהעכבר יוצא ממנו."), eL = edge("l", "הסבר", "M8 7v5M8 3.6v.4", "ההסבר נסתר כאן. קירוב העכבר פותח אותו, והוא נסגר כשהעכבר יוצא ממנו.");
    const T = { r: 0, l: 0 }, open = { r: false, l: false };
    const set = (s, on) => { clearTimeout(T[s]); T[s] = 0; if (open[s] === on) return; open[s] = on; H.classList.toggle(s === "r" ? "tm-or" : "tm-ol", on); };
    const later = (s, on, ms) => { if (T[s]) return; T[s] = setTimeout(() => { T[s] = 0; set(s, on); }, ms); }, stay = (s) => { clearTimeout(T[s]); T[s] = 0; };
    const held = () => !P.card;   // המצגת: הכרטיס כרגיל
    const edges = () => {
      const hr = P.hid("r"), hl = P.hid("l"); E.xcard.classList.toggle("held", hl && held()); eR.classList.toggle("show", hr && shownPanel()); eL.classList.toggle("show", hl && E.open() && !held());
      if (!hr) set("r", false); if (!hl) { set("l", false); return; }
      const t = (E.title() || "").trim(), s = eL.lastChild, x = t.length > 34 ? t.slice(0, 32) + "…" : t; if (x && s.textContent !== x) s.textContent = x;
    };
    P.mark = () => { if (!P.hid("l") || held() || open.l) return; edges(); eL.classList.remove("new"); void eL.offsetWidth; eL.classList.add("new"); };   // כרטיס שהתחלף מעצמו בהליכה: רק הלשונית מסמנת
    P.shut = (s) => { stay(s); set(s, false); };   // סגירה לצד, מיד (תחילת מצגת)
    P.peek = (ms) => { if (!P.hid("l") || held()) return; set("l", true); T.l = setTimeout(() => { T.l = 0; if (!over("l", P.at)) set("l", false); }, ms || 5000); };   // כרטיס חדש: מוצג חמש שניות, ונסגר לצד
    const typing = (el) => { const a = document.activeElement; return !!(a && el.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox"); };
    const over = (s, e) => { if (!e) return false; const el = s === "r" ? E.panel : E.xcard, r = el.getBoundingClientRect(); if (typing(el)) return true; return s === "r" || P.wr ? e.x > r.left - 26 && (s === "r" || e.x < r.right + 26) && e.y > r.top - 40 && e.y < r.bottom + 40 : e.x < r.right + 26 && e.y > r.top - 40 && e.y < r.bottom + 40; };
    const onEdge = (b, e) => { const r = b.getBoundingClientRect(); return r.width > 0 && e.x >= r.left - 4 && e.y >= r.top - 4 && e.y <= r.bottom + 4; };   // (בהליכה שתי הלשוניות בימין: מי שעל לשונית ההסבר - אינו פותח את התפריט)
    document.addEventListener("pointermove", (e) => {
      if (P.mode() !== "auto" || e.pointerType === "touch") return; P.at = { x: e.clientX, y: e.clientY }; H.classList.remove("tm-hello");
      if (e.buttons) return; const top = E.barH();
      for (const s of ["r", "l"]) {
        if (!P.hid(s)) continue; if (s === "l" && (held() || !E.open())) continue; if (s === "r" && !shownPanel()) continue;
        if (open[s]) { if (over(s, P.at)) stay(s); else later(s, false, 420); }
        else if (e.clientY > top && (s === "r" ? e.clientX >= W() - 12 && !(P.wr && P.hid("l") && onEdge(eL, P.at)) : !P.wr && e.clientX <= 12)) later(s, true, 70); else if (T[s]) stay(s);
      }
    }, { passive: true });
    H.addEventListener("pointerleave", (e) => { if (P.mode() !== "auto" || e.pointerType === "touch") return; P.at = null; for (const s of ["r", "l"]) if (P.hid(s) && open[s] && !typing(s === "r" ? E.panel : E.xcard)) { stay(s); later(s, false, 900); } });
    for (const [b, s] of [[eR, "r"], [eL, "l"]]) { b.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") { stay(s); if (P.wr) { const o = s === "r" ? "l" : "r"; stay(o); set(o, false); } set(s, true); } }); b.addEventListener("click", (e) => { e.stopPropagation(); stay(s); set(s, true); }); }
    // נגיעה או לחיצה בתמונה סוגרת; Esc - גם
    document.addEventListener("pointerdown", (e) => { if (P.mode() !== "auto") return; const t = e.target; if (e.pointerType === "touch") for (const [s, el, b] of [["r", E.panel, eR], ["l", E.xcard, eL]]) if (open[s] && !el.contains(t) && !b.contains(t)) set(s, false); }, true);
    // הכפתור ☰ שבסרגל העליון: כאן הוא פותח וסוגר את התפריט הנסתר, ואינו מבטל אותו
    E.burger.addEventListener("click", (e) => { if (!P.hid("r") || !shownPanel()) return; e.stopImmediatePropagation(); e.preventDefault(); stay("r"); set("r", !open.r); }, true);
    // ----- הבחירה בהגדרות -----
    P.set = (m) => { P.want = OK.includes(m) ? m : ""; try { localStorage.setItem(KEY, P.want); } catch (_) {} apply(); };
    const apply = () => { if (P.want && !E.isPhone() && !shownPanel()) E.burger.click(); P.sync(); if (E.place) E.place(); P.sync(); if (E.bar) E.bar(); for (const f of P.listeners) { try { f(P.want); } catch (_) {} } };
    P.hide = (s, on) => { const r = s === "r" ? on : P.hid("r"), l = s === "l" ? on : P.hid("l"); P.set(r && l ? "auto" : r ? "auto-r" : l ? "auto-l" : ""); };   // צד אחד, והשני נשאר כמו שהוא
    const other = () => { const v = rd(); if (v !== P.want) { P.want = v; apply(); } };
    // בפתיחה הראשונה, כשאיש עוד לא בחר: התפריט נראה ארבע שניות ונכנס ללשונית שלו - כדי שיֵדעו איפה הוא. חלון ״מה חדש״ פתוח - אחרי שנסגר
    const hello = () => { try { if (raw() != null || !P.hid("r") || !shownPanel() || localStorage.getItem("tm.panes.seen") === "1") return; const nw = document.getElementById("tm-news"); if (nw && nw.getClientRects().length) { setTimeout(hello, 500); return; } localStorage.setItem("tm.panes.seen", "1"); set("r", true); T.r = setTimeout(() => { T.r = 0; if (!over("r", P.at)) set("r", false); }, 4000); } catch (_) {} }; setTimeout(hello, 1800);
    window.addEventListener("storage", (e) => { if (!e || e.key == null || e.key === KEY) other(); }); window.addEventListener("focus", other); document.addEventListener("visibilitychange", other);
    window.addEventListener("resize", () => P.sync()); setInterval(() => { if (!document.hidden && P.want) P.sync(); }, 400);
    // ציור קטן של המסך לכל בחירה: הסרגל, התמונה והטורים. בריחוף הציור זז ומראה מה קורה
    const svg = (k) => {
      const hill = '<path d="M0 74 q26 -14 52 -8 t50 -3 t50 6 v13 h-152z" fill="#b9ab7c"/>', house = '<g fill="#f1e8d2" stroke="#b79a5c" stroke-width=".8"><rect x="52" y="40" width="48" height="26"/><rect x="62" y="28" width="28" height="38"/><rect x="71" y="46" width="10" height="20" fill="#c9a84c"/></g>';
      const col = (x, w, c, card) => '<g class="' + c + '"><rect x="' + x + '" y="12" width="' + w + '" height="70" fill="#33271b" stroke="#c9a84c" stroke-width=".9"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (x + 5) + '" y="' + (19 + i * (card ? 8 : 11)) + '" width="' + (w - 10 - (i % 2 ? 6 : 0)) + '" height="' + (card ? 2.4 : 5) + '" rx="1.2" fill="' + (i ? "#a98f58" : "#f2d48a") + '"/>').join("") + "</g>";
      const kr = k === "auto-r", kl = k === "auto-l"; void kr;
      const mouse = '<path class="' + (kl ? "mr mL" : "mr") + '" d="M121 44 l0 13 l3.2 -2.8 l2.2 5 l2.4 -1.1 l-2.2 -4.8 l4.2 -.4z" fill="#fff" stroke="#1a1200" stroke-width=".9"/>';
      const sky = (x, w) => '<rect x="' + x + '" y="12" width="' + w + '" height="70" fill="#a9cdea"/>';
      return '<svg viewBox="0 0 152 82" aria-hidden="true">' + (k === "beside" ? '<g clip-path="inset(0)"><svg class="vw" x="42" y="0" width="76" height="82" viewBox="38 0 76 82" preserveAspectRatio="xMidYMid slice">' + sky(0, 152) + hill + house + "</svg></g>" + col(118, 34, "") + col(0, 42, "", true) : sky(0, 152) + hill + house + col(118, 34, kl ? "" : "pr") + col(0, 38, kl ? "pl one" : "", true) + mouse) + '<rect x="0" y="0" width="152" height="12" fill="#221a11"/><circle cx="145" cy="6" r="2" fill="#c9a84c"/><rect x="118" y="4.6" width="20" height="2.8" rx="1.4" fill="#f2d48a"/></svg>';
    };
    P.section = (sec) => {
      const now = document.createElement("div"); now.className = "pnow"; sec.appendChild(now); const g = document.createElement("div"); g.className = "pn"; sec.appendChild(g);
      const C = [["r", "התפריט נסתר בצד", "מקרבים את העכבר לצד ימין — והוא נפתח.", "התפריט נסתר, והתמונה רחבה יותר. לשונית קטנה בימין מראה איפה הוא.\nמקרבים אליה את העכבר — והתפריט נפתח. מרחיקים אותו — והוא נסגר."],
        ["l", "הכרטיס נסתר בצד", "מקרבים את העכבר לצד שמאל — והוא נפתח.", "כרטיס ההסבר נסתר, ולשונית קטנה בשמאל נושאת את שמו.\nמקרבים אליה את העכבר — וההסבר נפתח. מרחיקים אותו — והוא נסגר.\nכשבוחרים מקום חדש, ההסבר שלו מוצג חמש שניות ונסגר לצד.\nבמצב הליכה הלשונית שלו עומדת בימין."],
        ["beside", "ליד התמונה", "התמונה באמצע, ודבר אינו מכסה אותה.", "התפריט והכרטיס עומדים בשני טורים קבועים בצדי המסך, והתמונה ביניהם. התמונה צרה יותר, אבל דבר אינו מסתיר אותה.\nסוגרים את הכרטיס או את התפריט — והתמונה מתרחבת."]], L = [];
      const isOn = (k) => (k === "beside" ? P.want === "beside" : P.want === "auto" || P.want === "auto-" + k);
      for (const [k, n, d, t] of C) {
        const b = document.createElement("button"); b.type = "button"; b.className = "pc" + (k === "beside" ? " wide" : ""); b.setAttribute("role", "switch"); b.dataset.tipT = n; b.dataset.tip = t; b.innerHTML = svg(k === "beside" ? k : "auto-" + k);
        const tx = k === "beside" ? document.createElement("span") : b; if (tx !== b) { tx.className = "tx"; b.appendChild(tx); }
        const rw = document.createElement("span"); rw.className = "rw"; const nm = document.createElement("span"); nm.className = "n"; nm.textContent = n; const kk = document.createElement("span"); kk.className = "k"; rw.appendChild(nm); rw.appendChild(kk); tx.appendChild(rw);
        const ds = document.createElement("span"); ds.className = "d"; ds.textContent = d; tx.appendChild(ds); b.addEventListener("click", (e) => { e.stopPropagation(); if (k === "beside") P.set(isOn(k) ? "" : k); else P.hide(k, !isOn(k)); }); g.appendChild(b); L.push([k, b]);
      }
      const NOW = { beside: "עכשיו: ליד התמונה.", auto: "עכשיו: התפריט והכרטיס נסתרים בצדדים.", "auto-r": "עכשיו: התפריט נסתר, והכרטיס פתוח.", "auto-l": "עכשיו: הכרטיס נסתר, והתפריט פתוח.", "": "עכשיו: שניהם פתוחים, מעל התמונה." };
      const paint = () => { for (const [k, b] of L) { const on = isOn(k); b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false"); } now.textContent = ""; const bb = document.createElement("b"); bb.textContent = NOW[P.want] || NOW[""]; now.appendChild(bb); };
      P.listeners.push(paint); paint();
    };
    ctx.shared.panes = P; return P;
  }
  // ===== PANES_702 END
