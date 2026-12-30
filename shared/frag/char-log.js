  // ===== CHAR_LOG_603 (shared/frag/char-log.js; חלק ד, מראה מציאותי): עצי הסקה למדורות ולמערכות, בשני הבתים - קליפה כהה ומבוקעת,
  // והקצוות חרוכים: שחור, ובשוליו גחלת לוחשת. tm_charLogMat() - מערך של שלושה חומרים לגליל (צד, ראש, תחתית), אחד לכל הבית.
  // tm_charLog(mesh) - נותן לגליל את החומרים, וממפה את קצותיו כך שהתמונה כולה על כל קצה. הצורות והצבעים - בחירות מודל
  let TM_LOG_M = null;
  function tm_charLogMat() {
    if (TM_LOG_M) return TM_LOG_M;
    const mk = (draw) => { const c = document.createElement("canvas"); c.width = c.height = 128; draw(c.getContext("2d")); const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t; };
    let q = 7717; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    const bark = mk((x) => { x.fillStyle = "#3e2c1e"; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 90; i++) { x.strokeStyle = r() < 0.5 ? "rgba(20,12,6,0.7)" : "rgba(110,86,62,0.5)"; x.lineWidth = 1 + r() * 2.5; const X = r() * 128; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + (r() - 0.5) * 12, 40, X + (r() - 0.5) * 12, 90, X + (r() - 0.5) * 8, 128); x.stroke(); }
      for (let i = 0; i < 30; i++) { x.fillStyle = "rgba(12,8,6,0.75)"; x.fillRect(r() * 128, r() * 128, 4 + r() * 10, 2 + r() * 3); } });
    // LOG_END_800 (סריקה, E-025: ״הגזרים נראים כצינורות חלולים״): עד כאן הקצה היה עיגול שחור ובשפתו טבעת גחלת שלמה. עכשיו עץ חרוך: טבעות העץ נראות בו, כתמי אפר, סדקים לוחשים מן הלב החוצה, וגחלת בשפה במקומות אחדים
    const end = mk((x) => { const C2 = (a, q) => [64 + Math.cos(a) * q, 64 + Math.sin(a) * q]; x.fillStyle = "#33231a"; x.fillRect(0, 0, 128, 128);
      for (let k = 1; k < 9; k++) { x.strokeStyle = k % 2 ? "rgba(104,76,56,0.6)" : "rgba(14,9,7,0.65)"; x.lineWidth = 1.4 + r() * 1.6; x.beginPath(); x.ellipse(64 + (r() - 0.5) * 4, 64 + (r() - 0.5) * 4, k * 7, k * 7 * (0.93 + r() * 0.12), 0, 0, 6.2832); x.stroke(); }
      for (let i = 0; i < 26; i++) { const [X, Y] = C2(r() * 6.2832, r() * 54); x.fillStyle = r() < 0.6 ? "rgba(12,8,6,0.5)" : "rgba(156,144,132,0.24)"; x.beginPath(); x.ellipse(X, Y, 3 + r() * 8, 2 + r() * 5, r() * 3, 0, 6.2832); x.fill(); }
      for (let i = 0; i < 6; i++) { let a = i * 1.05 + r() * 0.6, q = 6 + r() * 14; const E = 38 + r() * 20, P = [C2(a, q)]; while (q < E) { q += 7 + r() * 6; a += (r() - 0.5) * 0.32; P.push(C2(a, q)); }
        for (const [w, c] of [[4.4, "rgba(150,40,8,0.5)"], [1.5, "#f07a26"]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); P.forEach((z, n) => (n ? x.lineTo(z[0], z[1]) : x.moveTo(z[0], z[1]))); x.stroke(); } }
      x.strokeStyle = "#0d0908"; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 61, 0, 6.2832); x.stroke();
      for (let i = 0; i < 4; i++) { const a = r() * 6.2832, w = 0.3 + r() * 0.55; x.strokeStyle = "rgba(196,62,12,0.85)"; x.lineWidth = 5; x.beginPath(); x.arc(64, 64, 59, a, a + w); x.stroke(); x.strokeStyle = "rgba(255,146,60,0.9)"; x.lineWidth = 2; x.beginPath(); x.arc(64, 64, 59, a + 0.07, a + w - 0.07); x.stroke(); } });
    const side = new MeshStandardMaterial({ map: bark, bumpMap: bark, bumpScale: 1.5, roughness: 0.95 });
    const tip = new MeshStandardMaterial({ map: end, emissive: 0xffffff, emissiveMap: end, emissiveIntensity: 0.7, roughness: 0.9 });
    TM_LOG_M = [side, tip, tip];
    return TM_LOG_M;
  }
  function tm_charLog(m) {
    if (!m) return m; m.material = tm_charLogMat(); const g0 = m.geometry, pa = g0.attributes.position, na = g0.attributes.normal, uv = g0.attributes.uv, R = (g0.parameters && g0.parameters.radiusTop) || 0.2;
    for (let i = 0; i < pa.count; i++) if (Math.abs(na.getY(i)) > 0.5) uv.setXY(i, pa.getX(i) / (2 * R) + 0.5, pa.getZ(i) / (2 * R) + 0.5);
    uv.needsUpdate = true; return m;
  }
  // FRESH_LOG_603 (יוני, 16.12.2026: ״עצי המערכה, רק תראה שזה טופל גם בהדגמות״): העצים החדשים שמביאים בהדגמות (סידור המערכה בעבודת הבוקר)
  // - עצים שלא נשרפו עדיין: קליפה חומה־אפרפרה, והקצוות חתוכים, עץ בהיר וטבעות. tm_freshLogMat() - מערך של שלושה חומרים חדשים בכל קריאה
  // (צד, ראש, תחתית), כי ההדגמה מדליקה אותם (emissive) בשעת השריפה
  function tm_freshLogMat(emissive) {
    const mk = (draw) => { const c = document.createElement("canvas"); c.width = c.height = 128; draw(c.getContext("2d")); const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t; };
    let q = 9917; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    const bark = mk((x) => { x.fillStyle = "#6e5a46"; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 80; i++) { x.strokeStyle = r() < 0.5 ? "rgba(52,40,30,0.6)" : "rgba(160,140,118,0.45)"; x.lineWidth = 1 + r() * 2.5; const X = r() * 128; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + (r() - 0.5) * 12, 40, X + (r() - 0.5) * 12, 90, X + (r() - 0.5) * 8, 128); x.stroke(); } });
    const cut = mk((x) => { x.fillStyle = "#d9b98a"; x.fillRect(0, 0, 128, 128);
      for (let k = 1; k < 9; k++) { x.strokeStyle = "rgba(150,108,62," + (0.35 + r() * 0.3).toFixed(2) + ")"; x.lineWidth = 1 + r(); x.beginPath(); x.arc(64 + (r() - 0.5) * 3, 64 + (r() - 0.5) * 3, k * 7, 0, 6.2832); x.stroke(); }
      x.strokeStyle = "#5a4634"; x.lineWidth = 6; x.beginPath(); x.arc(64, 64, 61, 0, 6.2832); x.stroke(); });
    const e = emissive || 0x000000;
    const side = new MeshStandardMaterial({ map: bark, bumpMap: bark, bumpScale: 1.2, roughness: 0.92, emissive: e, emissiveIntensity: 0 });
    const end = new MeshStandardMaterial({ map: cut, roughness: 0.85, emissive: e, emissiveIntensity: 0 });
    return [side, end, end];
  }
  function tm_freshLog(m, mats) {   // כמו tm_charLog - הקצוות ממופים כך שהתמונה כולה על כל קצה
    if (!m) return m; m.material = mats; const g0 = m.geometry, pa = g0.attributes.position, na = g0.attributes.normal, uv = g0.attributes.uv, R = (g0.parameters && g0.parameters.radiusTop) || 0.2;
    let bx = 0, by = 0, bz = 0; for (let i = 0; i < pa.count; i++) { bx = Math.max(bx, Math.abs(pa.getX(i))); by = Math.max(by, Math.abs(pa.getY(i))); bz = Math.max(bz, Math.abs(pa.getZ(i))); }
    const axis = bx >= by && bx >= bz ? 0 : by >= bz ? 1 : 2;   // ציר הגליל - הארוך שבשלושה
    for (let i = 0; i < pa.count; i++) { const n = [na.getX(i), na.getY(i), na.getZ(i)], p = [pa.getX(i), pa.getY(i), pa.getZ(i)];
      if (Math.abs(n[axis]) > 0.5) { const o = [0, 1, 2].filter((k) => k !== axis); uv.setXY(i, p[o[0]] / (2 * R) + 0.5, p[o[1]] / (2 * R) + 0.5); } }
    uv.needsUpdate = true; return m;
  }
  // BARK_TEX_603: קליפה אפורה־ניטרלית (לצביעה בגוון של כל מין עץ: מערכת הפרה - ארז, אורן, ברוש ותאנה), אחת לכל הבית
  let TM_BARK = null;
  function tm_barkTex() {
    if (TM_BARK) return TM_BARK;
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); let q = 5521; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    x.fillStyle = "#b4b0aa"; x.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 80; i++) { x.strokeStyle = r() < 0.5 ? "rgba(60,56,52,0.55)" : "rgba(235,232,226,0.45)"; x.lineWidth = 1 + r() * 2.5; const X = r() * 128; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + (r() - 0.5) * 12, 40, X + (r() - 0.5) * 12, 90, X + (r() - 0.5) * 8, 128); x.stroke(); }
    TM_BARK = new CanvasTexture(c); TM_BARK.wrapS = TM_BARK.wrapT = RepeatWrapping; TM_BARK.colorSpace = SRGBColorSpace;
    return TM_BARK;
  }
  // WOOD_PILES_603: מבנה העץ בחתך (טבעות על בהיר, וקליפה כהה בשוליים), אחד לכל הבית; tm_woodMats(tint) - [צד, חתך, חתך] בגוון של מין העץ
  let TM_CUT = null;
  function tm_cutTex() {
    if (TM_CUT) return TM_CUT;
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); let q = 3301; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    x.fillStyle = "#e6d6bc"; x.fillRect(0, 0, 128, 128);
    for (let k = 1; k < 9; k++) { x.strokeStyle = "rgba(140,110,76," + (0.35 + r() * 0.3).toFixed(2) + ")"; x.lineWidth = 1 + r(); x.beginPath(); x.arc(64 + (r() - 0.5) * 3, 64 + (r() - 0.5) * 3, k * 7, 0, 6.2832); x.stroke(); }
    for (let k = 0; k < 3; k++) { x.strokeStyle = "rgba(90,70,50,0.5)"; x.lineWidth = 1; x.beginPath(); x.moveTo(64, 64); const a = r() * 6.28; x.lineTo(64 + Math.cos(a) * 55, 64 + Math.sin(a) * 55); x.stroke(); }
    x.strokeStyle = "#5a4a3a"; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 60, 0, 6.2832); x.stroke();
    TM_CUT = new CanvasTexture(c); TM_CUT.colorSpace = SRGBColorSpace; return TM_CUT;
  }
  function tm_woodMats(tint) {
    const side = new MeshStandardMaterial({ color: tint, map: tm_barkTex(), bumpMap: tm_barkTex(), bumpScale: 1.2, roughness: 0.93 });
    const end = new MeshStandardMaterial({ color: new Color(tint).lerp(new Color(0xffffff), 0.55), map: tm_cutTex(), roughness: 0.85 });
    return [side, end, end];
  }
  // (מיפוי החתך: הקצוות של גליל יחידה שסובב לאורך x - כל קצה מקבל את התמונה כולה)
  function tm_capUV(geo, axis) {
    const pa = geo.attributes.position, na = geo.attributes.normal, uv = geo.attributes.uv; let R = 0;
    for (let i = 0; i < pa.count; i++) { const o = [0, 1, 2].filter((k) => k !== axis); R = Math.max(R, Math.hypot(pa.getComponent(i, o[0]), pa.getComponent(i, o[1]))); }
    for (let i = 0; i < pa.count; i++) if (Math.abs(na.getComponent(i, axis)) > 0.5) { const o = [0, 1, 2].filter((k) => k !== axis); uv.setXY(i, pa.getComponent(i, o[0]) / (2 * R) + 0.5, pa.getComponent(i, o[1]) / (2 * R) + 0.5); }
    uv.needsUpdate = true; return geo;
  }
  // ===== CHAR_LOG_603 END
