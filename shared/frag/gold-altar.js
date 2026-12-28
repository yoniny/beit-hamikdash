  // ===== GOLD_ALTAR_702 (shared/frag/gold-altar.js) - גוף מזבח הזהב, בשני הבתים. יוני, 28.12.2026: ״אני רוצה עוד!״ (11:05), ״לא לשכוח גם את... ובי המקדש״ (11:13), ״גם בזה אפשר לטפל״ (09:38).
  // המידות, הקרנות ומקום הזר - כמו שהיו (שמות ל, ב-ג: אמה על אמה, שתי אמות קומתו, ״ממנו קרנותיו״, ״ועשית לו זר זהב סביב״). עד כאן - תיבה חלקה ופס דק. עכשיו: עמודי פינה מעוגלים, בסיס ושפה
  // מדורגים, לוחות שקועים ובהם חרוזים וציצים, וזר של עלים וחבל שזור. הפיתוחים - בחירת מודל: המקורות אינם מתארים אותם
  // W - הרוחב, H - הגובה עד הגג, hn, hh - רוחב הקרן וגובהה. סביב הראשית, y מן הרצפה. body - הגוף והקרנות, crown - הזר
  function tm_goldAltarG(W, H, hn, hh) {
    const hw = W / 2, st = 0.145, rec = 0.026, B = [], C = [], ix = (g) => { if (!g.index) { const n = g.attributes.position.count, a = []; for (let i = 0; i < n; i++) a.push(i); g.setIndex(a); } return g; };
    const box = (a, b, c, x, y, z) => uvWorldBox(new BoxGeometry(a, b, c), a, b, c).translate(x, y, z), dome = (rx, ry, t, x, y, z, rot, off, n) => { const g = new SphereGeometry(1, n || 7, 3, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(rx, ry, t); if (off) g.translate(off, 0, 0); if (rot) g.rotateZ(rot); return g.translate(x, y, z); };
    const rod = (L, r, y, z) => new CylinderGeometry(r, r, L, 10).rotateZ(Math.PI / 2).translate(0, y, z);
    B.push(box(W - 2 * rec, H - 0.004, W - 2 * rec, 0, H / 2 - 0.002, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {   // עמודי הפינה, ומעליהם - גוש אחד איתם - הקרנות
      B.push(ix(tm_vkBox(st, st, 0.013, [[0.006, 0], [0, 0.012], [0, H]], { top: true })).translate(sx * (hw - st / 2), 0, sz * (hw - st / 2)));
      B.push(ix(tm_vkBox(hn, hn, 0.013, [[0, 0], [0, hh + 0.06 - 0.022], [0.006, hh + 0.06 - 0.006], [0.02, hh + 0.06]], { top: true })).translate(sx * (hw - hn / 2), H - 0.06, sz * (hw - hn / 2)));
    }
    const yB = 0.17, yT = H - 0.12, yM = H * 0.37, face = [], cr = [], iw = W - 2 * st;
    face.push(box(iw + 0.02, yB, rec, 0, yB / 2, hw - rec / 2), box(iw + 0.02, H - yT, rec, 0, (H + yT) / 2, hw - rec / 2), box(iw + 0.02, 0.075, rec, 0, yM, hw - rec / 2));
    for (const [y, r] of [[yB, 0.017], [yB - 0.05, 0.01], [yT, 0.015], [yT + 0.045, 0.009], [yM - 0.037, 0.01], [yM + 0.037, 0.01]]) face.push(rod(iw + 0.02, r, y, hw - r - 0.001));
    const zp = hw - rec + 0.001;
    for (const [y0, y1, big] of [[yB + 0.017, yM - 0.047, false], [yM + 0.047, yT - 0.015, true]]) {
      const x0 = -iw / 2 + 0.05, x1 = iw / 2 - 0.05, a0 = y0 + 0.05, a1 = y1 - 0.05, nx = Math.round((x1 - x0) / 0.042), ny = Math.round((a1 - a0) / 0.042), cy = (a0 + a1) / 2;   // שורת חרוזים סביב הלוח
      for (let i = 0; i <= nx; i++) for (const y of [a0, a1]) face.push(dome(0.013, 0.013, 0.013, x0 + (x1 - x0) * i / nx, y, zp, 0, 0, 6)); for (let i = 1; i < ny; i++) for (const x of [x0, x1]) face.push(dome(0.013, 0.013, 0.013, x, a0 + (a1 - a0) * i / ny, zp, 0, 0, 6));
      const ros = (x, y, R, n) => { for (let i = 0; i < n; i++) face.push(dome(R * 0.27, R * 0.15, 0.016, x, y, zp, i * 2 * Math.PI / n, R * 0.52)); for (let i = 0; i < n; i++) face.push(dome(R * 0.12, R * 0.06, 0.011, x, y, zp, (i + 0.5) * 2 * Math.PI / n, R * 0.86)); face.push(new LatheGeometry([[0.001, 0.02], [R * 0.12, 0.017], [R * 0.19, 0.006], [R * 0.21, 0]].map((p) => new Vector2(p[0], p[1])), 14).rotateX(Math.PI / 2).translate(x, y, zp)); };
      if (big) {   // הלוח העליון: ציץ גדול בתוך טבעת, ומניפת עלים מעליו ומתחתיו
        const R = Math.min(0.215, (x1 - x0) * 0.42); ros(0, cy, R * 0.9, 12); face.push(new TorusGeometry(R * 1.12, 0.011, 7, 40).translate(0, cy, zp + 0.004));
        for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) face.push(dome(0.062, 0.02, 0.014, 0, cy + s * (R * 1.12 + 0.045), zp, s * Math.PI / 2 + k * 0.42, 0.075));
      } else for (const x of [-0.2, 0, 0.2]) { face.push(dome(0.075, 0.021, 0.015, x, cy - 0.055, zp, Math.PI / 2, 0.055)); for (const s of [-1, 1]) for (const [a, l] of [[0.62, 0.062], [1.12, 0.05]]) face.push(dome(l, 0.018, 0.014, x, cy - 0.055, zp, Math.PI / 2 + s * a, l * 0.85)); face.push(dome(0.024, 0.024, 0.018, x, cy - 0.065, zp, 0, 0, 10)); }   // הלוח התחתון: שלושה ציצים פתוחים
    }
    // הזר: חבל שזור לאורך שפת הגג, ועליו עלים עומדים, וחרוז בין עלה לעלה
    const LR = W - 2 * hn, nl = Math.max(5, Math.round(LR / 0.07)), zc = hw - 0.016;
    cr.push(tm_ringBody(Array.from({ length: 25 }, (_, i) => [0.0125, i / 24 * LR]), 8, (a, u) => 1 + 0.2 * Math.cos(3 * a + u * LR * 130), null, [1, 1]).rotateZ(Math.PI / 2).translate(LR / 2, H + 0.011, zc)); cr.push(box(LR, 0.03, 0.012, 0, H + 0.024, zc));
    for (let i = 0; i < nl; i++) { const x = -LR / 2 + (i + 0.5) * LR / nl; for (const s of [-1, 1]) { const g = dome(0.034, 0.027, 0.011, x, H + 0.055, zc + s * 0.003, Math.PI / 2, 0, 9); if (s < 0) { g.translate(-x, 0, -zc + 0.003); g.rotateY(Math.PI); g.translate(x, 0, zc - 0.003); } cr.push(g); } if (i) cr.push(new SphereGeometry(0.0095, 7, 5).translate(x - LR / nl / 2, H + 0.052, zc)); }
    for (let f = 0; f < 4; f++) for (const [L, T] of [[face, B], [cr, C]]) for (const g of L) T.push(ix(g.clone()).rotateY(f * Math.PI / 2));
    for (const g of face.concat(cr)) g.dispose();
    return { body: tm_mgI(B), crown: tm_mgI(C) };
  }
  // tm_clipG - חיתוך של גוף במישור: נשאר מה ש־n·p קטן מ־d (לתצוגת השכבות של בית ראשון: חצי מן המזבח בזהב המפותח, והחצי השני פתוח)
  function tm_clipG(g, n, d) {
    const q = g.index ? g.toNonIndexed() : g, K = Object.keys(q.attributes), S = K.map((k) => q.attributes[k].itemSize), O = K.map(() => []), P = q.attributes.position, v = (i) => K.map((k, a) => { const r = []; for (let c = 0; c < S[a]; c++) r.push(q.attributes[k].array[i * S[a] + c]); return r; }), pi = K.indexOf("position");
    const dist = (w) => n[0] * w[pi][0] + n[1] * w[pi][1] + n[2] * w[pi][2] - d, mix = (a, b, t) => a.map((r, k) => r.map((x, c) => x + (b[k][c] - x) * t));
    for (let i = 0; i < P.count; i += 3) {
      const T = [v(i), v(i + 1), v(i + 2)], D = T.map(dist), R = [];
      for (let k = 0; k < 3; k++) { const a = T[k], b = T[(k + 1) % 3], da = D[k], db = D[(k + 1) % 3]; if (da <= 0) R.push(a); if ((da < 0 && db > 0) || (da > 0 && db < 0)) R.push(mix(a, b, da / (da - db))); }
      for (let k = 1; k + 1 < R.length; k++) for (const w of [R[0], R[k], R[k + 1]]) w.forEach((r, a) => O[a].push(...r));
    }
    const o = new BufferGeometry(); K.forEach((k, a) => o.setAttribute(k, new Float32BufferAttribute(O[a], S[a]))); return o;
  }
  // ===== GOLD_ALTAR_702 END
