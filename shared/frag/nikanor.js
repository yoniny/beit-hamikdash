  // HOUSES: sheni
  // ===== NIKANOR_702 (shared/frag/nikanor.js) - דלתות שער ניקנור. יוני, 28.12.2026, 17:10: ״צריך לשפר גם את שער ניקנור הוא צריך להיות נחושת (!) שדומה במקצת לזהב״.
  // מידות ב, ג: ״מפני שנחשתן מצהיב״; יומא לח. (107:902): ״מפני שנחושתן מוצהבת היתה. רבי אליעזר בן יעקב אומר: נחשת קלוניתא היתה, והיתה מאירה כשל זהב״. הגוף - נחושת מוצהבת וממורטת; הפיתוחים שעליה -
  // אותה נחושת, ממורקת ובהירה יותר. צורת הפיתוחים (ציצים, מניפה, חרוזים וטבעות) - בחירת מודל: המקורות אינם מתארים אותה.
  // לכל כנף: w - רוחבה, h - גובהה, d - עוביה; משני הצדדים. body - מתמזג בגוף הכנף; trim - הפיתוחים
  function tm_nikanorDress(w, h, d) {
    const B = [], T = [], st = Math.min(0.85, w * 0.17), rl = Math.min(0.8, h * 0.045), rz = 0.16, F = [0, 0.27, 0.73, 1].map((f) => Math.min(h - rl, Math.max(0, f * h - rl / 2))), K = Math.min(1, w / 4);
    const box = (A, a, b, c, x, y, z) => A.push(uvWorldBox(new BoxGeometry(a, b, c), a, b, c).translate(x, y, z)), dome = (A, rx, ry, t, x, y, z, sd, rot, off, sg) => { const g = new SphereGeometry(1, sg || 8, 3, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(rx, ry, t); if (off) g.translate(off, 0, 0); if (rot) g.rotateZ(rot); if (sd < 0) g.rotateY(Math.PI); A.push(g.translate(x, y, z)); };
    const lathe = (A, prof, x, y, z, sd, n) => { const g = new LatheGeometry(prof.map(([r, q]) => new Vector2(r, q)), n || 28).rotateX(Math.PI / 2); if (sd < 0) g.rotateY(Math.PI); A.push(g.translate(x, y, z)); };
    // ציץ: עלים סביב טבור, בתוך טבעת
    const ros = (x, y, R, n, z, sd) => { for (let i = 0; i < n; i++) dome(T, R * 0.27, R * 0.15, R * 0.13, x, y, z, sd, i * 2 * Math.PI / n, R * 0.5); if (n > 9) for (let i = 0; i < n; i++) dome(T, R * 0.13, R * 0.07, R * 0.1, x, y, z, sd, (i + 0.5) * 2 * Math.PI / n, R * 0.84); lathe(T, [[0.001, R * 0.2], [R * 0.1, R * 0.17], [R * 0.17, R * 0.09], [R * 0.21, R * 0.02], [R * 0.24, 0]], x, y, z, sd, 14); };
    const ringM = (x, y, R, z, sd) => lathe(B, [[R * 1.13, 0], [R * 1.1, 0.07], [R * 1.04, 0.1], [R * 0.99, 0.06], [R * 0.97, 0]], x, y, z, sd, 36);
    for (const sd of [-1, 1]) {
      const zp = sd * (d / 2 + 0.005), zf = sd * (d / 2 + rz);
      for (let k = 0; k < 3; k++) {
        const y0 = F[k] + rl + 0.12, y1 = F[k + 1] - 0.12, x0 = st + 0.12, x1 = w - st - 0.12, W = x1 - x0, H = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; if (W < 0.4 || H < 0.6) continue; const e = 0.15;
        for (const [a, b, x, y] of [[W, e, cx, y0 + e / 2], [W, e, cx, y1 - e / 2], [e, H - 2 * e, x0 + e / 2, cy], [e, H - 2 * e, x1 - e / 2, cy]]) box(B, a, b, 0.11, x, y, zp + sd * 0.05);   // כרכוב סביב השקע
        { const r = 0.05, s = 0.24, bx = (W - 2 * e - 0.16), by = (H - 2 * e - 0.16), nx = Math.max(2, Math.round(bx / s)), ny = Math.max(2, Math.round(by / s)); for (let i = 0; i <= nx; i++) for (const y of [y0 + e + 0.08, y1 - e - 0.08]) dome(T, r, r, r, x0 + e + 0.08 + bx * i / nx, y, zp, sd, 0, 0, 6); for (let i = 1; i < ny; i++) for (const x of [x0 + e + 0.08, x1 - e - 0.08]) dome(T, r, r, r, x, y0 + e + 0.08 + by * i / ny, zp, sd, 0, 0, 6); }   // חרוזים
        const iw = W - 2 * e - 0.4, ih = H - 2 * e - 0.4;
        if (k === 0) { const R = Math.min(iw / 2, ih / 2) * 0.86; ringM(cx, cy, R, zp, sd); ros(cx, cy, R * 0.92, 12, zp, sd); const gx = iw / 2 - 0.12, gy = ih / 2 - 0.12; for (const a of [-1, 1]) for (const b of [-1, 1]) for (let q = -1; q <= 1; q++) dome(T, 0.27 * K, 0.09 * K, 0.07, cx + a * gx, cy + b * gy, zp, sd, Math.atan2(-b, -a * sd) + q * 0.55, 0.3 * K); }   // הלוח התחתון: ציץ גדול בתוך טבעת, ועלים בפינות
        else if (k === 1) { const nc = w > 3 ? 2 : 1, nr = Math.max(2, Math.round(ih / (iw / nc))), cw = iw / nc, ch = ih / nr; for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) { const x = cx - iw / 2 + (i + 0.5) * cw, y = cy - ih / 2 + (j + 0.5) * ch, a = Math.min(cw, ch) * 0.92; B.push(new CylinderGeometry(0.52, 0.707, 0.1, 4, 1).rotateY(Math.PI / 4).scale(a, 1, a).rotateX(sd * Math.PI / 2).translate(x, y, zp + sd * 0.03)); ros(x, y, a * 0.36, 8, zp + sd * 0.08, sd); } }   // האמצעי: טבלאות, ובכל אחת ציץ
        else { const R = Math.min(iw / 2, ih * 0.62), by = cy - ih / 2 + 0.12; for (let i = 0; i <= 8; i++) dome(T, R * 0.36, R * 0.095, 0.1, cx, by, zp, sd, 0.12 + i * (Math.PI - 0.24) / 8, R * 0.56); { const g = new TorusGeometry(R, 0.075 * (0.5 + K / 2), 6, 30, Math.PI); if (sd < 0) g.rotateY(Math.PI); B.push(g.translate(cx, by, zp)); } lathe(T, [[0.001, 0.16], [R * 0.12, 0.13], [R * 0.18, 0.04], [R * 0.2, 0]], cx, by, zp, sd, 18); const ry = by + R + (cy + ih / 2 - by - R) / 2; if (cy + ih / 2 - by - R > 0.7) ros(cx, ry, Math.min(0.62 * K + 0.1, (cy + ih / 2 - by - R) * 0.42), 8, zp, sd); }   // העליון: מניפה, ומעליה ציץ
      }
      // מסמרים בעמודי הכנף ובשלביה, ופס של ציצים קטנים בשלב האמצעי
      const nail = (x, y) => dome(T, 0.095, 0.095, 0.075, x, y, zf, sd, 0, 0, 8); for (const x of [st * 0.5, w - st * 0.5]) { const n = Math.round(h / 1.0); for (let i = 0; i <= n; i++) nail(x, 0.32 + i * (h - 0.64) / n); }
      for (const y of F) { const n = Math.max(2, Math.round((w - 2 * st) / 0.8)); for (let i = 0; i < n; i++) dome(T, 0.13, 0.13, 0.05, st + (i + 0.5) * (w - 2 * st) / n, y + rl / 2, zf, sd, Math.PI / 4, 0, 4); }
      // הטבעת, על טבלה עגולה
      const hy = h > 12 ? 3.1 : Math.min(2.7, h * 0.5), hx = w - st * 0.5 - 0.1; lathe(T, [[0.001, 0.14], [0.09, 0.12], [0.13, 0.05], [0.26, 0.05], [0.31, 0.03], [0.33, 0]], hx, hy, zf, sd, 22); T.push(new TorusGeometry(0.27, 0.04, 8, 28).rotateX(-sd * 0.12).translate(hx, hy - 0.26, zf + sd * 0.13));
    }
    return { body: tm_mgI(B), trim: tm_mgI(T) };
  }
  // ===== NIKANOR_702 END
