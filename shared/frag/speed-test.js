  // ===== SPEED_TEST_800 (יוני, 29.12.2026: ״יכול להיות שבאוצריה, בתוסף, זה יותר גרוע מאשר ה־HTML? תן לי היגיון, ואז נעשה בדיקה גם״) =====
  // בדיקת מהירות מובנית: Ctrl + Shift + B, או חמש לחיצות על השורה ״כרטיס המסך״ שבהגדרות. עוברת לבד בין מבטים, הולכת, ומתחילה הדגמה; ובסוף - טבלה, ו״העתק״.
  // אותה בדיקה באוצריא, בקובץ ה־HTML ובכל דפדפן. מי שלא הפעיל אותה - אינו רואה דבר, ואין לה עבודה עד שהופעלה
  var ent_speed = (() => {
    const S = { on: false, rows: [] }, sl = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
    // כל התמונות שבזמן ms (או עד stop): כמה זמן עבר בין כל אחת לקודמתה
    const frames = (ms, stop) => new Promise((res) => { const a = [], t0 = now(); let p = t0; const f = () => { const n = now(); a.push(n - p); p = n; if (n - t0 > ms || (stop && stop(n - t0))) res(a); else requestAnimationFrame(f); }; requestAnimationFrame(f); });
    const sec = (ms) => (ms < 95 ? Math.round(ms) + " אלפיות" : (Math.round(ms / 100) / 10) + " שנ׳"), maxOf = (a) => a.reduce((m, x) => Math.max(m, x), 0);
    // הזמן הרגיל בין תמונה לתמונה (האמצעי), באלפיות; וכמה ממנו - הכנת הציור במעבד (השאר: כרטיס המסך, והחלון)
    const mid = (a) => { const b = a.slice().sort((x, y) => x - y); return b.length ? Math.round(b[b.length >> 1]) + " אלפיות" : "-"; };
    const cost = async (ms) => { const R0 = renderer.render, own = Object.prototype.hasOwnProperty.call(renderer, "render"); let q = 0, dp = 0; renderer.render = function () { const t = dp++ ? 0 : now(); try { return R0.apply(this, arguments); } finally { if (!--dp) q += now() - t; } };
      let a = []; try { a = await frames(ms); } finally { if (own) renderer.render = R0; else delete renderer.render; } return { a, cpu: q / Math.max(1, a.length) }; };
    const PL = () => (ctx.shared.tamid ? ["שער הקרבן", "שווקי ירושלים — מצפון־מזרח להר הבית", "המסבה", "מעיין השילוח", "הר הבית"] : ["לשכת הגזית", "גן המלך — ליד מי השילוח", "שכבות הכסא — שן מצופה זהב מופז", "פתח התאים והלולין", "הר הבית והחצר הגדולה"]);
    const DEMO = () => (ctx.shared.tamid ? "סדר עבודת הבוקר" : "הכנסת הארון — ״דבקו שערים״");
    const btn = (t) => { const U = ctx.ui; if (!U || !U.placeButton) return null; const b = U.placeButton(t); if (b) return b; const k = (U.placeTitles && U.placeTitles() || []).map((x) => (typeof x === "string" ? x : x.t)).find((x) => x && x.indexOf(t) === 0); return k ? U.placeButton(k) : null; };
    const note = (t) => { let d = document.getElementById("tm-speed"); if (!d) { d = document.createElement("div"); d.id = "tm-speed"; d.dir = "rtl"; d.style.cssText = "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:99999;background:rgba(24,18,10,.94);color:#f3e6c4;border:1px solid #c9a84c;border-radius:12px;padding:14px 18px;font:15px/1.6 'Segoe UI',Arial,sans-serif;max-width:92vw;max-height:80vh;overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.5)"; document.body.appendChild(d); } d.textContent = t || ""; return d; };
    const add = (what, stall, rest) => S.rows.push([what, stall == null ? "" : sec(stall), rest || ""]);
    S.run = async () => {
      if (S.on) return S.rows; S.on = true; S.rows = []; const T0 = now(), np0 = (renderer.info.programs || []).length;
      try {
        const L = window.__loadTimes || [], at = (k) => { const r = L.find((x) => x.step.indexOf(k) === 0); return r ? r.ms : null; };
        const all = at("overlay removed"), cp = at("compile shaders"); if (all != null) S.rows.push(["כניסה", "", sec(all) + (cp != null ? " (מתוכן הכנת התצוגה " + sec(cp) + ")" : "")]);
        { const w = document.getElementById("tm-nav-walk"); if (w && ent_wm.on) { w.click(); await sl(900); } }   // (מי שהתחיל אותה בתוך מצב הליכה: 29.12.2026, 22:30 - בטבלה של יוני מאוצריא חסרו שורות ההליכה)
        // קצב החלון עצמו: כמה זמן עובר בין תמונה לתמונה כשהמודל אינו מצייר דבר - מה שהדפדפן, או אוצריא, מוסיפים מעצמם
        { note("בדיקת מהירות: קצב החלון"); const R0 = renderer.render; renderer.render = () => {}; let a = []; try { await sl(200); a = await frames(1500); } finally { renderer.render = R0; } add("החלון עצמו, בלי ציור", maxOf(a), mid(a) + " לתמונה"); }
        for (const t of PL()) { const b = btn(t); if (!b) continue; note("בדיקת מהירות: " + t.split(" — ")[0]); await sl(120); const t0 = now(); b.click(); const c = now() - t0, a = await frames(5000), st = Math.max(c, maxOf(a)); const m = await cost(2500); add(t.split(" — ")[0], st, mid(m.a) + " לתמונה, מתוכן במעבד " + Math.round(m.cpu)); }
        { note("בדיקת מהירות: הליכה"); await sl(120); const w = document.getElementById("tm-nav-walk"); if (w && !ent_wm.on) { const t0 = now(); w.click(); const c = now() - t0; add("כניסה להליכה", Math.max(c, maxOf(await frames(3500)))); const p = { x: ent_wm.x, z: ent_wm.z }; let d = 0; const iv = setInterval(() => { d += Math.hypot(ent_wm.x - p.x, ent_wm.z - p.z); p.x = ent_wm.x; p.z = ent_wm.z; }, 60); ent_walk.fwd = true; const a = await frames(8000); ent_walk.fwd = false; clearInterval(iv); const tot = a.reduce((q, x) => q + x, 0); add("הליכה", maxOf(a), mid(a) + " לתמונה, " + (Math.round(10000 * d / tot) / 10) + " אמות בשנייה"); w.click(); await sl(900); } }
        { const b = btn(DEMO()); if (b) { note("בדיקת מהירות: הדגמה"); await sl(120); const tEl = document.getElementById("toast"), t0 = now(); let cap = 0, end = 0; b.click(); const c = now() - t0; const a = await frames(45000, (n) => { const on = tEl && tEl.classList.contains("show") && /מכין/.test(tEl.textContent); const u = now() - t0; if (on && !cap) cap = u; if (cap && !on && !end) end = u; return end ? u > end + 2500 : !cap && u > 9000; }); add(DEMO().split(" — ")[0], Math.max(c, maxOf(a)), cap ? "כתובית אחרי " + sec(cap) + ", מוכן אחרי " + sec(end || now() - t0) : "בלי כתובית"); } }
      } catch (e) { S.rows.push(["תקלה בבדיקה", "", String(e && e.message)]); }
      S.on = false; S.show(np0, now() - T0); return S.rows;
    };
    S.show = (np0, ms) => {
      const d = note(""), W0 = window.innerWidth + "×" + window.innerHeight + " ×" + (Math.round(window.devicePixelRatio * 100) / 100), oz = !!window.Otzaria;
      const head = ["בית המקדש " + (ctx.shared.tamid ? "השני" : "הראשון") + ", גרסה " + ((ctx.ui && ctx.ui.news && ctx.ui.news.ver) || ""), oz ? "באוצריא" : "בדפדפן", (ent_gpu.name || ent_gpu.kind) + ", חלון " + W0, "תוכניות ציור: " + np0 + " בתחילה, " + (renderer.info.programs || []).length + " בסוף"];
      const h = document.createElement("div"); h.style.cssText = "font-weight:700;color:#ffd97a;margin-bottom:6px"; h.textContent = "בדיקת מהירות — " + head[0] + " — " + head[1]; d.appendChild(h);
      for (const q of head.slice(2)) { const p = document.createElement("div"); p.style.cssText = "font-size:13px;opacity:.85"; p.textContent = q; d.appendChild(p); }
      const t = document.createElement("table"); t.style.cssText = "border-collapse:collapse;margin:10px 0;width:100%"; const rows = [["מה", "הקפיאה הארוכה ביותר", "עוד"]].concat(S.rows);
      rows.forEach((r, i) => { const tr = document.createElement("tr"); for (const c of r) { const td = document.createElement(i ? "td" : "th"); td.textContent = c; td.style.cssText = "border-bottom:1px solid rgba(201,168,76,.35);padding:4px 10px;text-align:right"; tr.appendChild(td); } t.appendChild(tr); }); d.appendChild(t);
      const mk = (x, f) => { const b = document.createElement("button"); b.type = "button"; b.textContent = x; b.style.cssText = "margin-inline-start:8px;padding:6px 14px;border-radius:8px;border:1px solid #c9a84c;background:#3a2c14;color:#ffe9a8;cursor:pointer;font:inherit"; b.addEventListener("click", f); d.appendChild(b); return b; };
      const cp = mk("העתק", () => { const tx = head.join("\n") + "\n" + rows.map((r) => r.join(" | ")).join("\n"); const ok = () => { cp.textContent = "הועתק"; }; try { navigator.clipboard.writeText(tx).then(ok, old); } catch (_) { old(); } function old() { const a = document.createElement("textarea"); a.value = tx; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); ok(); } catch (_) {} a.remove(); } });
      mk("סגור", () => { d.remove(); const r = document.getElementById("tm-reset-all"); if (r) r.click(); });
    };
    window.addEventListener("keydown", (e) => { if (e.ctrlKey && e.shiftKey && !e.altKey && (e.code === "KeyB" || e.key === "B" || e.key === "נ")) { e.preventDefault(); e.stopImmediatePropagation(); if (document.documentElement.classList.contains("tm-ready")) S.run(); } }, true);
    { let n = 0, t = 0; document.addEventListener("click", (e) => { const g = e.target && e.target.closest && e.target.closest("#tm-gpu"); if (!g) return; const T = now(); n = T - t < 700 ? n + 1 : 1; t = T; if (n >= 5) { n = 0; try { document.body.click(); } catch (_) {} S.run(); } }); }
    window.__speed = S; return S;
  })();
