// HOUSES: sheni
  // AVIT_FACADE_702 (יוני, 27.12.2026: ״מה שאמרת לי שלא מצאת מקור לחזית ההיכל, תחפש על זה״; ״87. כן״): חזית ההיכל כדגם ירושלים שבמוזיאון ישראל (פרופ׳
  // אבי־יונה), שנשען על חזית ארבעת העמודים שבמטבעות בר־כוכבא. הצורה והמידות נמדדו מתמונות הדגם, ביחס לרוחב מאה אמה: שני עמודים עגולים מחורצים משיש אדמדם
  // משני צדי הפתח, שתי אומנות מרובעות בפינות, כותרות קורינתיות מזהב, קורה, אפריז של גפן זהב, כרכוב מדורג, ובראשו שיני זהב מדורגות וחודים. מסגרת הפתח
  // נסוגה בחמש מדרגות (חמש המלתראות). הפתח עצמו כמו במודל: ארבעים על עשרים (מידות ג, ז)
  // השיש (AVIT_EVEN_702, יוני 27.12.2026, על התמונה: ״למה זה לא אחיד?״): כבתצלומים - עורקים דקים ואלכסוניים, באריח אחד לכל רוחב החזית (110 אמה), ולכן אין ציור
  // שחוזר. עד כאן לולאות גדולות, שחזרו ארבע פעמים. שיש העמודים: ורוד בהיר, ועליו כתמים אדמדמים ופסים בהירים לאורך העמוד
  function avf_tex(draw, n, tu, tv) {
    const cv = document.createElement("canvas"); cv.width = cv.height = n; draw(cv.getContext("2d"), n);
    const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / tu, 1 / tv); return t;
  }
  function avf_red(c, s) {
    const r = (k) => hash(k * 2.317 + 401.3); c.fillStyle = "#ecdfd6"; c.fillRect(0, 0, s, s);
    const spot = (x, y, w, h, K, al) => { for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) { if (x + ox + w < 0 || x + ox - w > s || y + oy + h < 0 || y + oy - h > s) continue; c.save(); c.translate(x + ox, y + oy); c.scale(w, h); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${K},${al})`); g.addColorStop(0.55, `rgba(${K},${al * 0.6})`); g.addColorStop(1, `rgba(${K},0)`); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } };
    for (let i = 0; i < 26; i++) { const x = r(i) * s, y = r(i + 60) * s; for (let k = 0; k < 9; k++) spot(x + (r(i * 9 + k + 100) - 0.5) * s * 0.16, y + (r(i * 9 + k + 400) - 0.5) * s * 0.2, (0.02 + 0.05 * r(i * 9 + k + 700)) * s, (0.02 + 0.07 * r(i * 9 + k + 1000)) * s, r(i + 1300) > 0.4 ? "205,146,126" : "214,172,150", 0.20); }
    for (let i = 0; i < 110; i++) spot(r(i + 1500) * s, r(i + 1700) * s, (0.004 + 0.012 * r(i + 1900)) * s, (0.05 + 0.16 * r(i + 2100)) * s, r(i + 2300) > 0.45 ? "250,245,238" : "196,150,134", 0.30);
  }
  // גפן הזהב שבאפריז: גל של זמורה, ובכל חצי גל סליל, עלה ואשכול. הרקע שיש אפור־סגלגל
  function avf_vine() {
    const W = 1024, H = 256, mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; }, A = mk(), B = mk(), a = A.getContext("2d"), b = B.getContext("2d");
    a.fillStyle = "#a79ea4"; a.fillRect(0, 0, W, H); b.fillStyle = "rgb(60,150,0)"; b.fillRect(0, 0, W, H);   // B: אדום - בליטה, ירוק - חספוס, כחול - מתכת
    const st = (f, w) => { for (const [c, k, ox] of [["#5d3f10", 1.5, 0], ["#c8962a", 1, 0], ["#f3d684", 0.35, -w * 0.18]]) { a.save(); a.translate(0, ox); a.strokeStyle = c; a.lineWidth = w * k; a.lineCap = a.lineJoin = "round"; a.beginPath(); f(a); a.stroke(); a.restore(); } b.strokeStyle = "rgb(210,70,235)"; b.lineWidth = w; b.lineCap = b.lineJoin = "round"; b.beginPath(); f(b); b.stroke(); };
    const dot = (x, y, r) => { a.fillStyle = "#5d3f10"; a.beginPath(); a.arc(x, y, r * 1.2, 0, 7); a.fill(); a.fillStyle = "#cf9d30"; a.beginPath(); a.arc(x, y, r, 0, 7); a.fill(); a.fillStyle = "#f6dd92"; a.beginPath(); a.arc(x - r * 0.25, y - r * 0.3, r * 0.4, 0, 7); a.fill(); b.fillStyle = "rgb(235,70,235)"; b.beginPath(); b.arc(x, y, r, 0, 7); b.fill(); };
    const n = 4, P = W / n;
    for (const ox of [-W, 0, W]) st((c) => { for (let i = 0; i <= 160; i++) { const t = i / 160, x = ox + t * W, y = H / 2 + Math.sin(t * Math.PI * n) * H * 0.3; if (i) c.lineTo(x, y); else c.moveTo(x, y); } }, 15);
    for (let k = -1; k <= n; k++) {
      const up = k % 2 === 0 ? 1 : -1, cx = (k + 0.5) * P, cy = H / 2 - up * H * 0.04;
      st((c) => { for (let i = 0; i <= 60; i++) { const t = i / 60, r = H * 0.27 * (1 - t * 0.82), q = up * (Math.PI * 0.95 + t * Math.PI * 3.1); const x = cx + Math.cos(q) * r * 1.05, y = cy - Math.sin(q) * r; if (i) c.lineTo(x, y); else c.moveTo(x, y); } }, 12);
      for (let i = 0; i < 5; i++) { const q = i * 1.256; dot(cx + Math.cos(q) * 11, cy + Math.sin(q) * 11, 9); }   // הפרח שבלב הסליל
      const gx = (k + 1) * P, gy = H / 2 + up * H * 0.26;                       // האשכול, ועליו עלה
      for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) dot(gx + (i - (3 - r) / 2) * 15, gy + up * (r * 13 - 16), 8.5);
      st((c) => { c.moveTo(gx - 34, gy - up * 34); c.quadraticCurveTo(gx - 6, gy - up * 58, gx + 6, gy - up * 34); c.quadraticCurveTo(gx + 30, gy - up * 56, gx + 38, gy - up * 26); }, 11);
    }
    const tx = (c, srgb) => { const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
    const map = tx(A, true), mb = tx(B, false);
    return new MeshStandardMaterial({ map, metalnessMap: mb, metalness: 1, roughnessMap: mb, roughness: 1, bumpMap: mb, bumpScale: 1.6, envMapIntensity: 1.2 });
  }
  // הבנייה: o = { F (רצפת האולם), X (פני החזית הקיימת), top (ראש הכרכוב), back (עד איפה מצופים הצדדים), gold } ← קבוצה
  function avf_build(o) {
    const G = new Group(); G.name = "avitFacade";
    const mW = new MeshStandardMaterial({ map: avf_tex(nat_marble({ base: "#eeece6", vein: [140, 146, 158], cloud: [[186, 190, 198, 0.20], [255, 254, 250, 0.32]], n: 190, ang: 0.62, w: 1.15, a: 0.5, seed: 17 }), 2048, 110, 110), roughness: 0.4, metalness: 0.02, envMapIntensity: 0.75 });
    const mR = new MeshStandardMaterial({ map: avf_tex(avf_red, 1024, 21, 46), roughness: 0.42, metalness: 0.02, envMapIntensity: 0.7 });
    const mG = new MeshStandardMaterial({ color: 0xd2a544, metalness: 0.62, roughness: 0.38, envMapIntensity: 1.3, emissive: 0x4a3510, emissiveIntensity: 0.4 });
    const mV = avf_vine();
    const Lw = [], Lr = [], Lg = [], Lv = [], F = o.F, XF = o.X + 2.4, H = o.top - F, yS = F + H * 0.732, yC = F + H * 0.811, yA = F + H * 0.872, yF = F + H * 0.923, YT = o.top;
    const tb = (L, x0, x1, y0, y1, z0, z1) => {
      if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3 || z1 - z0 < 1e-3) return;
      const b = new BoxGeometry(x1 - x0, y1 - y0, z1 - z0); b.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      const p = b.attributes.position, n = b.attributes.normal, uv = b.attributes.uv;
      for (let i = 0; i < p.count; i++) { if (Math.abs(n.getX(i)) > 0.5) uv.setXY(i, p.getZ(i), p.getY(i)); else if (Math.abs(n.getZ(i)) > 0.5) uv.setXY(i, p.getX(i) + 31, p.getY(i)); else uv.setXY(i, p.getX(i), p.getZ(i)); }
      L.push(b);
    };
    const W = 50, WO = 16.4, YO = 72.4;                       // חצי הרוחב; מסגרת הפתח מבחוץ
    // הכותל: לוחות שיש, וביניהם קווי זהב דקים (כבדגם: שניים מעל צדי הפתח, ואחד לרוחב בגובה ראש המסגרת)
    tb(Lw, o.X - 0.05, XF, F - 1, yC, -W, -WO); tb(Lw, o.X - 0.05, XF, F - 1, yC, WO, W); tb(Lw, o.X - 0.05, XF, YO, yC, -WO, WO);
    for (const s of [-1, 1]) {
      const z0 = s < 0 ? -W - 1 : W - 0.05, z1 = s < 0 ? -W + 0.05 : W + 1;
      tb(Lw, o.back + 3.7, XF, F - 1, yC, z0, z1); tb(Lw, o.back, o.back + 3.7, F + 10, yC, z0, z1);   // הצד (פשפש בית החליפות שבקרן - גלוי)
      tb(Lg, XF, XF + 0.05, YO + 0.5, yC, s * 15.5 - 0.07, s * 15.5 + 0.07);
      const a = s > 0 ? WO : -43.2, b = s > 0 ? 43.2 : -WO; tb(Lg, XF, XF + 0.05, YO - 0.07, YO + 0.07, a, b);
      tb(Lg, o.back + 7, XF - 6, YO - 0.07, YO + 0.07, s < 0 ? -W - 1.05 : W + 1, s < 0 ? -W - 1 : W + 1.05);
    }
    // מסגרת הפתח: חמש נסיגות, ושפה בולטת סביבן
    for (let i = 0; i < 5; i++) {
      const w0 = 10.15 + i * 1.04, w1 = i < 4 ? w0 + 1.04 : 15.4, y0 = F + 40 + i * 1.84, y1 = i < 4 ? y0 + 1.84 : YO - 0.8, xf = o.X + 0.65 + i * 0.42;   // (עמוק, שהנסיגות ייראו גם כשהשמש ממול)
      tb(Lw, o.X - 0.05, xf, F - 0.5, y1, w0, w1); tb(Lw, o.X - 0.05, xf, F - 0.5, y1, -w1, -w0); tb(Lw, o.X - 0.05, xf, y0, y1, -w0, w0);
    }
    for (const s of [-1, 1]) tb(Lw, o.X, XF + 0.7, F - 1, YO - 0.8, s > 0 ? 15.4 : -WO, s > 0 ? WO : -15.4);
    tb(Lw, o.X, XF + 0.7, YO - 1.4, YO - 0.7, -WO, WO); tb(Lw, o.X, XF + 1.1, YO - 0.7, YO, -WO - 0.35, WO + 0.35);
    // עלה של כותרת: רשת מעוקלת. fr(s, r, y) - המקום לפי סטייה לרוחב, בליטה וגובה
    const leaf = (fr, h, w, y0, r0, curl) => {
      const NU = 8, NV = 9, P = [], I = [], U = [];
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
        const v = j / NV, u = (i / NU) * 2 - 1, c = Math.max(0, (v - 0.62) / 0.38);
        const y = y0 + h * (v < 0.8 ? v : 0.8 + 0.16 * Math.sin(((v - 0.8) / 0.2) * Math.PI * 0.8)), hw = w * (0.55 + 0.5 * Math.sin(v * Math.PI * 0.8)) * (1 - 0.62 * Math.pow(v, 7)) * (1 + 0.13 * Math.cos(v * Math.PI * 9));
        const r = r0 + 0.10 * w * v + curl * c * c + 0.16 * w * Math.pow(1 - Math.abs(u), 3) - 0.20 * w * u * u + 0.05 * w * Math.cos(u * Math.PI * 4) * (1 - c);
        P.push(...fr(u * hw, r, y)); U.push(u, v);
      }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; I.push(a, b, d, a, d, c, a, d, b, a, c, d); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I.filter((_, k) => k % 12 < 6)); g.computeVertexNormals();
      const g2 = g.clone(); const q = g2.index.array; for (let k = 0; k < q.length; k += 3) { const t = q[k + 1]; q[k + 1] = q[k + 2]; q[k + 2] = t; } g2.computeVertexNormals();   // גם הצד האחורי
      Lg.push(g, g2);
    };
    const tube = (pts, r, n, m) => { const g = new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(p[0], p[1], p[2]))), n, r, m || 6, false); Lg.push(g); };
    const volute = (fr, y0, y1, r0, r1, R) => { const P = [fr(0, r0, y0), fr(0, r0 + (r1 - r0) * 0.45, y0 + (y1 - y0) * 0.55)]; for (let k = 0; k <= 22; k++) { const t = k / 22, q = Math.PI / 2 - t * Math.PI * 3.4, rr = R * (1 - 0.8 * t); P.push(fr(0, r1 + Math.cos(q) * rr, y1 - R + Math.sin(q) * rr)); } tube(P, R * 0.27, 56); };
    // העמודים העגולים
    const RB = 3.35, RT = 2.95, xc = XF + 0.75, HC = yC - yS;
    for (const s of [-1, 1]) {
      const cz = s * 26, NS = 24 * 6, ys = [F + 3, F + 3.35, F + 30, F + 50, yS - 0.8, yS - 0.4, yS], P = [], U = [], I = [];
      ys.forEach((y, j) => { const t = (y - F - 3) / (yS - F - 3), R = RB + (RT - RB) * Math.pow(t, 1.35), fl = j === 0 || j === ys.length - 1 ? 0 : j === 1 || j === ys.length - 2 ? 0.6 : 1;
        for (let i = 0; i <= NS; i++) { const a = (i / NS) * Math.PI * 2, r = R * (1 - 0.075 * fl * Math.pow(Math.abs(Math.sin(a * 12)), 0.75)); P.push(xc + Math.cos(a) * r, y, cz + Math.sin(a) * r); U.push(a * 3.3 + s * 5, y); } });
      for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i < NS; i++) { const a = j * (NS + 1) + i, b = a + 1, c = a + NS + 1, d = c + 1; I.push(a, c, b, b, c, d); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); Lr.push(g);
      // הבסיס: לוח מרובע, טבעת גדולה, שקע וטבעת קטנה
      const bp = [[4.35, 0], [4.35, 0.12], [4.62, 0.4], [4.62, 0.75], [4.35, 1.02], [3.95, 1.1], [3.78, 1.35], [3.85, 1.62], [4.08, 1.75], [4.08, 2.05], [3.85, 2.25], [3.5, 2.32], [3.38, 2.6]].map(([r, y]) => new Vector2(r, y));
      const bg = new LatheGeometry(bp, 48); bg.translate(xc, F + 0.45, cz); { const uv = bg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 22, uv.getY(i) * 3); } Lr.push(bg);
      tb(Lr, o.X, xc + 4.7, F - 2.6, F + 0.45, cz - 4.7, cz + 4.7);
      // הכותרת
      const fr = (d, r, y) => fr0(0, d, r, y), fr0 = (a0, d, r, y) => { const a = a0 + d / Math.max(0.5, r); return [xc + Math.cos(a) * r, y, cz + Math.sin(a) * r]; };
      const bell = new LatheGeometry([[RT * 0.98, 0], [RT * 1.08, 0.25], [RT * 1.0, 0.5], [RT * 1.0, HC * 0.45], [RT * 1.1, HC * 0.7], [RT * 1.3, HC * 0.88]].map(([r, y]) => new Vector2(r, y)), 32); bell.translate(xc, yS, cz); Lg.push(bell);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; leaf((d, r, y) => fr0(a + Math.PI / 8, d, r, y), HC * 0.70, 1.15, yS + 0.35, RT * 1.02, 1.0); leaf((d, r, y) => fr0(a, d, r, y), HC * 0.44, 1.25, yS + 0.35, RT * 1.08, 0.95); }
      for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; for (const e of [-0.09, 0.09]) volute((d, r, y) => fr0(a + e, d, r, y), yS + HC * 0.48, yC - HC * 0.12, RT * 1.1, RT * 1.5, HC * 0.15); const m = (k * Math.PI) / 2; leaf((d, r, y) => fr0(m, d, r, y), HC * 0.24, 0.8, yS + HC * 0.72, RT * 1.36, 0.25); }
      { const sh = new Shape(), A = RT * 1.78, q = RT * 1.36; for (let k = 0; k < 4; k++) { const c = (x, z) => { const t = (k * Math.PI) / 2; return [x * Math.cos(t) - z * Math.sin(t), x * Math.sin(t) + z * Math.cos(t)]; }; const p0 = c(A, -A + 0.5), p1 = c(A, A - 0.5), m = c(q, 0), p2 = c(A - 0.5, A); if (!k) sh.moveTo(p0[0], p0[1]); sh.quadraticCurveTo(m[0], m[1], p1[0], p1[1]); sh.lineTo(p2[0], p2[1]); } const ag = new ExtrudeGeometry(sh, { depth: HC * 0.12, bevelEnabled: false, curveSegments: 8 }); ag.rotateX(-Math.PI / 2); ag.translate(xc, yC - HC * 0.12, cz); Lg.push(ag); }
      void fr;
    }
    // האומנות המרובעות: בפינות החזית, ובקצה האחורי של כל צד
    const pil = (x0, x1, z0, z1, faces) => {
      tb(Lw, x0, x1, F + 1.6, yS, z0, z1); tb(Lw, x0 - 0.4, x1 + 0.4, F - 2.6, F + 1.1, z0 - 0.4, z1 + 0.4); tb(Lw, x0 - 0.2, x1 + 0.2, F + 1.1, F + 1.6, z0 - 0.2, z1 + 0.2);
      tb(Lg, x0 + 0.05, x1 - 0.05, yS, yC - HC * 0.12, z0 + 0.05, z1 - 0.05); tb(Lg, x0 - 0.35, x1 + 0.35, yS, yS + 0.45, z0 - 0.35, z1 + 0.35); tb(Lg, x0 - 1.3, x1 + 1.3, yC - HC * 0.12, yC, z0 - 1.3, z1 + 1.3);
      for (const f of faces) {
        const alongZ = f === "px", sg = f === "nz" ? -1 : 1, a = alongZ ? z0 : x0, b = alongZ ? z1 : x1, L = b - a;
        const fr = (u) => (d, r, y) => (alongZ ? [x1 + r, y, u + d] : [u + d * -sg, y, (sg > 0 ? z1 : z0) + sg * r]);
        for (const t of [0.0, 0.33, 0.67, 1.0]) leaf(fr(a + L * t), HC * 0.70, L * 0.17, yS + 0.4, 0.1, 0.85);
        for (const t of [0.165, 0.5, 0.835]) leaf(fr(a + L * t), HC * 0.44, L * 0.19, yS + 0.4, 0.25, 0.85);
        for (const [t, e] of [[0.02, -1], [0.98, 1]]) { const R = HC * 0.16, P = [], u0 = a + L * (t + (e > 0 ? -0.28 : 0.28)), u1 = a + L * t, y1 = yC - HC * 0.12 - R, F2 = fr(0); P.push(F2(u0 * (alongZ ? 1 : -sg), 0.35, yS + HC * 0.5)); for (let k = 0; k <= 22; k++) { const q = k / 22, an = Math.PI / 2 - q * Math.PI * 3.4, rr = R * (1 - 0.8 * q); P.push(F2((u1 + e * Math.cos(an) * rr) * (alongZ ? 1 : -sg), 0.75, y1 + Math.sin(an) * rr)); } tube(P, R * 0.27, 56); }
        leaf(fr(a + L * 0.5), HC * 0.26, L * 0.12, yS + HC * 0.70, 0.7, 0.2);
      }
    };
    for (const s of [-1, 1]) {
      const zo = s > 0 ? [43.2, W + 1.7] : [-W - 1.7, -43.2], f = s > 0 ? "pz" : "nz", zs = s > 0 ? [W, W + 1.7] : [-W - 1.7, -W];
      pil(XF - 6, XF + 1.1, zo[0], zo[1], ["px", f]);
      pil(o.back + 0.4, o.back + 6.6, zs[0], zs[1], [f]);
    }
    // הקורה, האפריז והכרכוב: שכבות, סביב החזית ושני הצדדים
    const band = (L, y0, y1, p) => { tb(L, o.X - 5.2, XF + p, y0, y1, -W - p, W + p); for (const s of [-1, 1]) tb(L, o.back, o.X - 5.2, y0, y1, s > 0 ? W - 0.05 : -W - p, s > 0 ? W + p : -W + 0.05); };
    { const h = yA - yC; band(Lw, yC, yC + h * 0.3, 1.9); band(Lw, yC + h * 0.3, yC + h * 0.62, 2.15); band(Lw, yC + h * 0.62, yC + h * 0.88, 2.4); band(Lw, yC + h * 0.88, yA, 2.95); }
    band(Lw, yA, yF, 1.95);
    { const y0 = yA + 0.35, y1 = yF - 0.2, per = 12.5, q = (P, uv) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); Lv.push(g); };
      const e = W + 1.95, x = XF + 2.02, n = Math.round((2 * e) / per); q([x, y0, e, x, y0, -e, x, y1, -e, x, y1, e], [0, 0, n, 0, n, 1, 0, 1]);
      const xb = o.back, xf = XF + 1.95, m = (xf - xb) / per; q([xb, y0, e + 0.07, xf, y0, e + 0.07, xf, y1, e + 0.07, xb, y1, e + 0.07], [0, 0, m, 0, m, 1, 0, 1]); q([xf, y0, -e - 0.07, xb, y0, -e - 0.07, xb, y1, -e - 0.07, xf, y1, -e - 0.07], [0, 0, m, 0, m, 1, 0, 1]); }
    { const h = YT - yF; [[0, 0.12, 2.5], [0.12, 0.2, 2.2], [0.2, 0.34, 3.0], [0.34, 0.42, 2.75], [0.42, 0.58, 3.7], [0.58, 0.66, 3.45], [0.66, 0.86, 4.5], [0.86, 1, 5.0]].forEach(([a, b, p]) => band(Lw, yF + h * a, yF + h * b, p)); }
    // שיני הזהב: כולן באותה צורה - חמש מדרגות רחבות, ועל פניהן עלה תמר; ועליהן, לסירוגין, חודים (״כליא עורב״ בדגם). AVIT_EVEN_702: עד כאן ראש השן היה
    // צר, ומרחוק נראו אלה שיש עליהן חוד כפירמידות, והאחרות כקטומות
    { const w = 5.7, h = 4.6, sh = (k, g) => { const s = new Shape(), a = [[-w / 2, 0]]; for (let i = 0; i < 5; i++) { a.push([-w / 2 + i * w * 0.083, (h * (i + 1)) / 5]); a.push([-w / 2 + (i + 1) * w * 0.083, (h * (i + 1)) / 5]); } const all = a.concat(a.slice().reverse().map(([x, y]) => [-x, y])); all.forEach(([x, y], i) => (i ? s.lineTo(x * k, y * k + g) : s.moveTo(x * k, y * k + g))); s.closePath(); return s; };
      const g0 = new ExtrudeGeometry(sh(1, 0), { depth: 0.9, bevelEnabled: false }), g1 = mergeGeometries([-1.05, -0.55, 0, 0.55, 1.05].map((q) => { const l = h * (0.72 - 0.17 * Math.abs(q)), b = new CylinderGeometry(0.16, 0.34, l, 6); b.scale(1, 1, 1.9); b.translate(0, l / 2, 0); b.rotateZ(-q); b.translate(0, 0.35, 0); return b; })); g0.translate(0, 0, -0.45);
      const cone = new ConeGeometry(0.33, 2.7, 8); cone.translate(0, h + 1.25, 0);
      const put = (x, z, rot, sp) => { for (const g of sp ? [g0, g1, cone] : [g0, g1]) { const c = g.index ? g.toNonIndexed() : g.clone(); c.rotateY(rot); c.translate(x, YT, z); Lg.push(c); } };
      const e = W + 2.6, xf = XF + 2.6, n = Math.round((2 * e) / 5.9); for (let i = 0; i <= n; i++) put(xf, -e + (2 * e * i) / n, Math.PI / 2, i % 2 === 0);
      const m = Math.round((xf - o.back) / 5.9); for (let i = 1; i <= m; i++) for (const s of [-1, 1]) put(xf - ((xf - o.back) * i) / m, s * e, 0, i % 2 === 0); }
    const join = (L, mat, name) => { const Q = L.map((g) => (g.index ? g.toNonIndexed() : g)); for (const g of Q) for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k); const m = new Mesh(mergeGeometries(Q), mat); m.name = name; m.castShadow = m.receiveShadow = true; G.add(m); return m; };
    const M = [join(Lw, mW, "avitMarble"), join(Lr, mR, "avitColumns"), join(Lg, mG, "avitGold"), join(Lv, mV, "avitVine")];
    return { g: G, meshes: M };
  }
