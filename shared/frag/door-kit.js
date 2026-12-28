  // ===== DOOR_702 (shared/frag/door-kit.js) - כנף של שער מצופה טסים, בשני הבתים. יוני, 28.12.2026: על ריבועים בולטים שבאמצעם טבור - ״הדלתות לא מוגזמות קצת?״ (22:33); על טס חלק -
  // ״חזרת לעיצוב הישן שהוא גם לא יפה. תמצא משהו באמצע, לא מוגזם מדי ולא בנאלי מדי״ (23:24). מן השלוש שבגיליון 499 בחר: ״ג זו האפשרות הכי טובה לשער״ (23:33) - לוחות שקועים
  // במסגרת מדורגת, שדה מורם מעט בכל לוח, מסמרים קטנים בשורה, טבעת, ובלוח הגדול סבכה דקה של מעוינים.
  // צורת הדלתות אינה מתוארת במקורות - בחירת מודל.
  // מסגרת מדורגת סביב מלבן, בגרונג: prof - [[היסט פנימה, בליטה], ...]. במישור xy, הבליטה אל +z
  function tm_frameG(W, H, prof) {
    const P = [], N = [], U = [], I = [], C = (o) => [[-W / 2 + o, -H / 2 + o], [W / 2 - o, -H / 2 + o], [W / 2 - o, H / 2 - o], [-W / 2 + o, H / 2 - o]], IN = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    for (let k = 0; k < prof.length - 1; k++) { const [o0, z0] = prof[k], [o1, z1] = prof[k + 1], A = C(o0), B = C(o1), dz = z1 - z0, dq = o1 - o0, L = Math.hypot(dz, dq) || 1;
      for (let s = 0; s < 4; s++) { const t = (s + 1) % 4, b = P.length / 3, n = [-dz / L * IN[s][0], -dz / L * IN[s][1], dq / L]; for (const [p, z] of [[A[s], z0], [A[t], z0], [B[t], z1], [B[s], z1]]) { P.push(p[0], p[1], z); N.push(...n); U.push(p[0] / 1.4, p[1] / 1.4); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
  }
  // לוח מורם שדפנותיו משופעות (פניו סגורות)
  function tm_fieldG(W, H, bev, z) { const w = W - 2 * bev, h = H - 2 * bev, f = new PlaneGeometry(w, h).translate(0, 0, z), u = f.attributes.uv, p = f.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 1.4, p.getY(i) / 1.4); return tm_mgI([tm_frameG(W, H, [[0, 0], [bev, z]]), f]); }
  // סבכה נמוכה של מעוינים, חתוכה לגבולות הלוח
  function tm_latticeG(W, H, n, t, e) {
    const A = [], cw = W / n, m = Math.max(1, Math.round(H / (cw * 1.55))), ch = H / m, L = []; const clip = (x0, y0, x1, y1) => { let a = 0, b = 1; const dx = x1 - x0, dy = y1 - y0; for (const [p, q] of [[-dx, x0 + W / 2], [dx, W / 2 - x0], [-dy, y0 + H / 2], [dy, H / 2 - y0]]) { if (Math.abs(p) < 1e-9) { if (q < 0) return null; continue; } const r = q / p; if (p < 0) a = Math.max(a, r); else b = Math.min(b, r); } return a < b - 1e-6 ? [x0 + a * dx, y0 + a * dy, x0 + b * dx, y0 + b * dy] : null; };
    for (const s of [1, -1]) for (let i = -m - n; i <= m + n; i++) { const c = clip(-W / 2 + i * cw, -H / 2 * s, -W / 2 + (i + m) * cw, H / 2 * s); if (c) L.push(c); }
    for (const [x0, y0, x1, y1] of L) { const l = Math.hypot(x1 - x0, y1 - y0); if (l < 0.05) continue; const g = new CylinderGeometry(t * 0.5, t * 0.75, l, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 2 * e / t).rotateZ(Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2).translate((x0 + x1) / 2, (y0 + y1) / 2, 0); A.push(g); }
    for (let i = 0; i <= 2 * n; i++) for (let j = 0; j <= 2 * m; j++) { if ((i + j) % 2) continue; const x = -W / 2 + i * cw / 2, y = -H / 2 + j * ch / 2; if (Math.abs(x) > W / 2 - 0.05 || Math.abs(y) > H / 2 - 0.05) continue; A.push(new SphereGeometry(t * 0.75, 6, 2, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(x, y, e * 0.6)); }
    return tm_mgI(A);
  }
  // הטבעת: לוחית מדורגת, אוזן וטבעת תלויה
  function tm_ringPullG(k) { return tm_mgI([new LatheGeometry([[0.31, 0], [0.31, 0.02], [0.28, 0.04], [0.245, 0.042], [0.225, 0.028], [0.17, 0.03], [0.13, 0.06], [0.07, 0.085], [0.001, 0.09]].map((p) => new Vector2(p[0] * k, p[1] * k)).reverse(), 20).rotateX(Math.PI / 2), new TorusGeometry(0.055 * k, 0.026 * k, 5, 10).rotateY(Math.PI / 2).translate(0, 0, 0.1 * k), new TorusGeometry(0.235 * k, 0.034 * k, 7, 26).rotateX(-0.1).translate(0, -0.21 * k, 0.12 * k)]); }
  // כנף מצופה. w, h, d - הכנף. המסגרת הבולטת (עמודים ושלבים) - של H2.doors
  function tm_metalDoor(w, h, d) {
    const B = [], st = Math.min(0.85, w * 0.17), rl = Math.min(0.8, h * 0.045), rz = 0.16, F = (h < 7 ? [0, 0.46, 1] : [0, 0.27, 0.73, 1]).map((f) => Math.min(h - rl, Math.max(0, f * h - rl / 2)));
    for (const sd of [-1, 1]) {
      const put = (g, x, y, z) => { if (sd < 0) g.rotateY(Math.PI); B.push(g.translate(x, y, sd * z)); }, z0 = d / 2, zf = d / 2 + rz, nail = (x, y, r) => put(new SphereGeometry(r, 7, 2, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, 0.62), x, y, zf - 0.004); let big = 0, bk = 0;
      for (let k = 0; k < F.length - 1; k++) if (F[k + 1] - F[k] > big + 0.01) { big = F[k + 1] - F[k]; bk = k; }
      for (let k = 0; k < F.length - 1; k++) {
        const y0 = F[k] + rl, y1 = F[k + 1], x0 = st, x1 = w - st, W = x1 - x0, H = y1 - y0, xc = (x0 + x1) / 2, yc = (y0 + y1) / 2, s = Math.min(1, Math.min(W, H) / 2.2); if (W < 0.4 || H < 0.6) continue;
        put(tm_frameG(W, H, [[0, rz], [0.05 * s, rz], [0.09 * s, rz * 0.62], [0.17 * s, rz * 0.62], [0.2 * s, rz * 0.66], [0.235 * s, rz * 0.6], [0.29 * s, 0.03], [0.33 * s, 0]]), xc, yc, z0);
        const m = 0.33 * s + 0.12 * s, fw = W - 2 * m, fh = H - 2 * m; if (fw < 0.3 || fh < 0.3) continue; put(tm_fieldG(fw, fh, Math.min(0.13 * s, fw * 0.18), 0.055), xc, yc, z0);
        if (k === bk) put(tm_latticeG(fw - 0.3 * s, fh - 0.3 * s, Math.max(2, Math.round(fw / 1.15)), 0.085 * s, 0.035), xc, yc, z0 + 0.054);
      }
      const r = Math.min(0.062, 0.045 + w * 0.003), sp = 1.12; for (const x of [st * 0.5, w - st * 0.5]) { const n = Math.max(2, Math.round((h - 0.7) / sp)); for (let i = 0; i <= n; i++) nail(x, 0.35 + i * (h - 0.7) / n, r); } for (const y of F) { const n = Math.max(2, Math.round((w - 2 * st) / sp)); for (let i = 1; i < n; i++) nail(st + i * (w - 2 * st) / n, y + rl / 2, r); }
      put(tm_ringPullG(Math.min(1, st / 0.62)), w - st * 0.5, h > 12 ? 3.1 : Math.min(2.7, h * 0.5), zf);
    }
    return { body: tm_mgI(B), trim: null };
  }
  // ===== DOOR_702 END
