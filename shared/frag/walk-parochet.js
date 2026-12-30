  // HOUSES: sheni
  // ===== WALK_PAROCHET_800 (יוני, 30.12.2026, 01:12: ״כשהוא עובר מההיכל לקודש הקודשים, תאלץ אותו לעבור רק בין הפרוכות ולא לדלג״). ״החיצונה היתה פרופה מן הדרום, והפנימית מן הצפון.
  // מהלך ביניהן עד שמגיע לצפון״ (יומא ה, א). עדכון, 13:57: ״במצב הליכה בין הפרוכות נוצר רק בלגן ולא הליכה״; 14:00: ״לא עובר״. נמצא: הפרוכת נעלמה כשהתקרב אליה (ככנף של דלת, WALK_LEAF_701),
  // והמבט, שהולך תמיד מאחוריו, התהפך שלוש פעמים בשלוש שניות. עכשיו זו דרך קבועה: מי שלוחץ אל הפרוכת - הולך לאורכה עד קצהּ הפתוח, נכנס, הולך בין שתיהן, ויוצא בקצה שכנגד; מתקדם כל זמן
  // שלוחצים, עומד כשעוזבים, ו־↓ מחזיר. אין שם קיר שיעצור אותו. המבט שמאחוריו אינו מסתובב (ent_walkerRailCam), והפרוכת שבינו לבין העין שקופה למחצה. לפני שנכנס בפתח - סיבוב מוציא
  // אותו מן הדרך. בפרוכת אחת (רבי יוסי) - עובר בקצה הפתוח שלה.
  // o: { y - הרצפה, hz - חצי הרוחב, list() - [{ x, z, i }] הפרוכות המוצגות (z - אמצע מקום הכניסה), near([x, z] או null), ghost(i, מידה), cloud(דק או לא), say(מה לכתוב על המסך, או null), out(dir, x, z) - הדרך שאחרי הפרוכת האחרונה }
  function tm_walkParochet(o) {
    const M = 0.6, H = Math.hypot; let R = null, lx = NaN, lz = NaN, was = false, endT = -1e9; const K = new Map();
    const round = (P) => { const Q = [P[0]]; for (let i = 1; i + 1 < P.length; i++) { const [ax, az] = P[i - 1], [bx, bz] = P[i], [cx, cz] = P[i + 1], la = H(bx - ax, bz - az), lc = H(cx - bx, cz - bz), r = Math.min(0.55, la * 0.48, lc * 0.48); if (r < 0.04) { Q.push(P[i]); continue; }
      const px = bx - (bx - ax) / la * r, pz = bz - (bz - az) / la * r, qx = bx + (cx - bx) / lc * r, qz = bz + (cz - bz) / lc * r; for (let k = 0; k <= 5; k++) { const t = k / 5, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; Q.push([a * px + b * bx + c * qx, a * pz + b * bz + c * qz]); } } Q.push(P[P.length - 1]); return Q; };
    const make = (P0, dir) => { const P = round(P0.filter((p, i) => !i || H(p[0] - P0[i - 1][0], p[1] - P0[i - 1][1]) > 0.02)), S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + H(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, S, len: S[S.length - 1], s: 0, dir, free: 0, yw: null }; };
    const at = (r, s) => { s = Math.max(0, Math.min(r.len, s)); let i = 1; while (i < r.P.length - 1 && r.S[i] < s) i++; const a = r.P[i - 1], b = r.P[i], l = r.S[i] - r.S[i - 1] || 1, t = (s - r.S[i - 1]) / l; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    const plan = (x, z, ux, uz, L) => {
      const A = L[0], B = L[L.length - 1], two = L.length > 1, xm = (A.x + B.x) / 2;
      if (two && x < A.x - 0.05 && x > B.x + 0.05) { const to = uz * (B.z - A.z) >= 0 ? B : A, dir = to === B ? -1 : 1; return make([[x, z], [xm, z + Math.sign(to.z - z) * 0.3], [xm, to.z], [to.x + dir * M, to.z], ...o.out(dir, to.x, to.z)], dir); }   // התחיל לעמוד שם
      const dir = x > A.x ? -1 : x < B.x ? 1 : 0; if (!dir) return null; const p = dir < 0 ? A : B, q = dir < 0 ? B : A, xs = p.x - dir * M, d = Math.sign(p.z - z) || 1, P = [[x, z]];
      if (Math.abs(p.z - z) > 0.5) P.push([xs, z + d * Math.min(0.5, Math.abs(p.z - z) * 0.4)]); P.push([xs, p.z]); if (two) P.push([xm, p.z], [xm, q.z]); P.push([q.x + dir * M, q.z], ...o.out(dir, q.x, q.z)); const r = make(P, dir); r.in = H(xs - x, 0) + Math.abs(p.z - z) - 0.4; return r;   // in - עד כאן עוד לא נכנס בפתח
    };
    // a: { x, z, y, ux, uz - הכיוון שהוא לוחץ אליו, fwd, turn, len - אורך הצעד, ms, yaw, third - המבט שמאחוריו, cx - מקום העין }. ← null, או { x, z, yaw, moved, dir, end }; a.off - יצא מן הדרך, ו־a.yaw - לאן הוא פונה
    return { step(a) {
      const now = performance.now(), L = o.list().sort((p, q) => q.x - p.x), jump = !(H(a.x - lx, a.z - lz) < 0.4); lx = a.x; lz = a.z; if (jump) R = null;
      const A = L[0], B = L[L.length - 1], near = L.length && Math.abs(a.y - o.y) < 2.5 && Math.abs(a.z) < o.hz + 0.6 && a.x < A.x + 7 && a.x > B.x - 7;
      if (!near) R = null; if (near) o.near([a.x, a.z]); else if (was) o.near(null); was = !!near;
      if (near && !R && a.fwd > 0 && !a.back) { const p = a.x > A.x ? A : a.x < B.x ? B : null, t = p ? a.ux * (p.x - a.x > 0 ? 1 : -1) : 1; if (!p || (t > 0.35 && Math.abs(a.x - p.x) - a.len * t < M + 0.05)) R = plan(a.x, a.z, a.ux, a.uz, L); }
      let out = null;
      if (R) {
        // לאן היה פונה אילו הסתובב חופשי (החצים, או גרירה): לפני שנכנס בפתח, מי שפנה מן הפרוכת והלאה - יוצא מן הדרך; ומי שפנה אליה - ממשיך בה
        const ang = (v) => Math.atan2(Math.sin(v), Math.cos(v)); R.free = (R.yw == null ? 0 : ang(R.free + ang(a.yaw - R.yw))) * (a.turn ? 1 : Math.exp(-a.ms / 300)); const vy = (R.yw == null ? a.yaw : R.yw) + R.free;
        if (R.in > 0 && R.s < R.in && Math.abs(R.free) > 0.12 && Math.sin(vy) * R.dir < -0.15) { R = null; a.yaw = vy; a.off = true; }
        else { const s0 = R.s; R.s = Math.max(0, Math.min(R.len, R.s + Math.sign(a.fwd) * a.len * 0.8)); const p = at(R, R.s), q = at(R, R.s + 0.9), e = R.s + 0.9 > R.len ? at(R, R.len - 0.9) : null, yw = e ? Math.atan2(p[0] - e[0] || 1e-9, p[1] - e[1]) : Math.atan2(q[0] - p[0], q[1] - p[1]), yb = R.yw == null ? a.yaw : R.yw, dy = ang(yw - yb);
          out = { x: p[0], z: p[1], yaw: R.yw = yb + dy * (1 - Math.exp(-a.ms / 130)), moved: Math.abs(R.s - s0), dir: R.dir, end: Math.max(0, Math.min(1, 1 - (R.len - 1.4 - R.s) / 4.6)) }; lx = p[0]; lz = p[1];
          if (R.s >= R.len || (R.s <= 0 && a.fwd < 0)) { R = null; endT = now; } }
      }
      // הפרוכת שבינו לבין העין - שקופה למחצה (במבט שמאחוריו; ואחרי שיצא - עד שגם העין עברה)
      const vx = (out ? out.x + out.dir * 0.25 : a.x), hid = (p) => a.third && (out || now - endT < 1600) && (a.cx - p.x) * (vx - p.x) < 0, veil = L.length > 1 && L.every(hid) ? 0.13 : 0.24;
      for (const p of L) { const w = hid(p) ? veil : 1, k0 = K.has(p.i) ? K.get(p.i) : 1; if (k0 !== w) { const k = Math.abs(k0 - w) < 0.02 ? w : k0 + (w - k0) * (1 - Math.exp(-a.ms / 130)); K.set(p.i, k); o.ghost(p.i, k); } }
      // WALK_SAY_800 (יוני, 30.12.2026, 15:05: ״איך אמור המשתמש לדעת מכך?״; 15:07: ״רק שם לא בכל מקום״): מה לכתוב על המסך - ליד הפרוכת (כשפניו אליה), בדרך אל הפתח, ביניהן, וכשנעצר
      if (o.say) { let s = null;
        if (out) { if (R && !a.fwd) s = { st: "stop" }; else if (R && (out.dir > 0 || out.x > B.x - 0.4)) s = { st: R.s < R.in ? "to" : "go" }; if (s) { s.dir = out.dir; s.two = L.length > 1; s.z = A.z; } }
        else if (near && now - endT > 1500) { const dir = a.x > A.x ? -1 : a.x < B.x ? 1 : 0; if (dir && Math.sin(a.yaw) * dir > 0.3) s = { st: "near", dir, two: L.length > 1, z: A.z }; }
        o.say(s); }
      o.cloud(!!(a.third && (out ? out.dir > 0 : now - endT < 700 && a.cx < (B ? B.x : 0))));   // ביציאה העין עומדת בתוך הענן, ומביטה החוצה, אל הפרוכת: הענן דק לאותו זמן
      return out;
    },
    // כשאינו בדרך: הפרוכת היא קיר. d - הצעד: אינו חוצה אותה (מי שהולך לאורכה, או אחורנית אליה)
    wall(x, z, y, d) {
      const L = o.list().sort((p, q) => q.x - p.x); if (!L.length || Math.abs(y - o.y) > 2.5 || Math.abs(z) > o.hz + 0.6) return; const A = L[0], B = L[L.length - 1], m = M - 0.05;
      if (x >= A.x) { if (x + d.x < A.x + m) d.x = Math.max(d.x, Math.min(0, A.x + m - x)); } else if (x <= B.x) { if (x + d.x > B.x - m) d.x = Math.min(d.x, Math.max(0, B.x - m - x)); }
    }, off() { R = null; lx = NaN; for (const [i, k] of K) if (k !== 1) o.ghost(i, 1); K.clear(); if (was) o.near(null); was = false; o.cloud(false); if (o.say) o.say(null); } };
  }
  // גוף שנעשה שקוף למחצה לזמן מה: עותקים של חומריו (k - 1: כרגיל)
  function tm_ghostly(G) {
    let L = null; const cache = new Map(), cl = (m) => { let c = cache.get(m); if (!c) { c = m.clone(); c.transparent = true; cache.set(m, c); } for (const t of ["map", "normalMap", "roughnessMap"]) if (t in m && c[t] !== m[t]) c[t] = m[t]; if (m.color && c.color) c.color.copy(m.color); return c; };
    return (k) => {
      if (k >= 0.999) { if (L) for (const [o, m, c] of L) if (o.material === c) o.material = m; L = null; return; }
      if (!L) { L = []; G.traverse((o) => { if ((o.isMesh || o.isInstancedMesh) && o.material) { const m = o.material, c = Array.isArray(m) ? m.map(cl) : cl(m); o.material = c; L.push([o, m, c]); } }); }
      for (const [, , c] of L) for (const q of Array.isArray(c) ? c : [c]) { q.opacity = k; q.depthWrite = k > 0.96; }
    };
  }
  // ===== WALK_PAROCHET_800 END
