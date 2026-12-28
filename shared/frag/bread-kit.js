  // HOUSES: sheni
  // ===== BREAD_702 (shared/frag/bread-kit.js) - חלות ורקיקים (הנזיר: במדבר ו, טו; מנחת מאפה תנור: ויקרא ב, ד). יוני, 28.12.2026: ״אני רוצה עוד!״. עד כאן - דסקיות של ארבע עשרה צלעות, בצבע אחד
  // R - רדיוס, H - עובי, sd - זרע: אין שתי חלות שוות. תחתית שטוחה, שוליים מעוגלים, וראש שיש בו גבשושיות; המידות כמו שהיו. הצבע - מן החומר (בצק או אפוי), והמרקם - כתמי השחמה ושלפוחיות
  function tm_loafG(R, H, sd) {
    sd = sd || 1; const g = tm_vkSpin([[0.001, 0], [0.8, 0], [0.92, 0.05], [0.99, 0.24], [1.0, 0.46], [0.955, 0.7], [0.86, 0.88], [0.66, 0.98], [0.4, 1.0], [0.2, 0.985], [0.001, 0.98]], 40, 2), P = g.attributes.position, U = g.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x), f = 1 + 0.03 * Math.sin(2 * a + sd * 1.7) + 0.022 * Math.sin(3 * a + sd * 2.9) + 0.012 * Math.sin(7 * a + sd), t = Math.max(0, (y - 0.5) / 0.5);
      U.setXY(i, x * 0.48 + 0.5 + sd * 0.37, z * 0.48 + 0.5 + sd * 0.21);
      P.setXYZ(i, x * f * R, H * (y + t * (0.1 * Math.sin(x * 6.1 + sd) * Math.cos(z * 5.3 - sd * 1.3) + 0.06 * Math.sin(x * 13 + z * 9 + sd * 2) * (1 - r * 0.6))), z * f * R);
    }
    return tm_spinNormals(g);
  }
  // רקיק: דק, גלי, ובו שלפוחיות
  function tm_waferG(R, sd) {
    sd = sd || 1; const T = 0.05, g = tm_vkSpin([[0.001, 0], [0.45, 0], [0.75, 0], [0.97, 0.01], [1.0, 0.5], [0.97, 0.99], [0.75, 1], [0.45, 1], [0.22, 1], [0.001, 1]], 40, 3), P = g.attributes.position, U = g.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x), f = 1 + 0.035 * Math.sin(2 * a + sd) + 0.02 * Math.sin(5 * a + sd * 1.9), w = r * r * (0.055 * Math.sin(3 * a + sd * 2.2) + 0.03 * Math.sin(2 * a - sd)) + 0.012 * Math.sin(x * 9 + sd) * Math.sin(z * 8 - sd);
      U.setXY(i, x * 0.48 + 0.5 + sd * 0.29, z * 0.48 + 0.5 + sd * 0.43); P.setXYZ(i, x * f * R, (y * T + w + 0.02) * R, z * f * R);
    }
    return tm_spinNormals(g);
  }
  // המרקם: רקע לבן (הצבע בא מן החומר), כתמי השחמה רכים, ושלפוחיות קטנות עם שוליים כהים. LOAF_CRUST_700 (״למה זה מחורר?״): בלי נקודות כהות קטנות
  let tm_crustT = null;
  function tm_crustTex() {
    if (tm_crustT) return tm_crustT;
    const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"); let q = 97; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    x.fillStyle = "#fbf3e2"; x.fillRect(0, 0, N, N);
    const blot = (px, py, R, a, col) => { for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { if (px + ox + R < 0 || px + ox - R > N || py + oy + R < 0 || py + oy - R > N) continue; const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, R); g.addColorStop(0, "rgba(" + col + "," + a + ")"); g.addColorStop(0.55, "rgba(" + col + "," + a * 0.55 + ")"); g.addColorStop(1, "rgba(" + col + ",0)"); x.fillStyle = g; x.fillRect(px + ox - R, py + oy - R, 2 * R, 2 * R); } };
    for (let i = 0; i < 26; i++) blot(r() * N, r() * N, 18 + r() * 34, 0.16 + r() * 0.16, "150,92,38"); for (let i = 0; i < 34; i++) blot(r() * N, r() * N, 5 + r() * 9, 0.2 + r() * 0.2, "122,68,26"); for (let i = 0; i < 40; i++) blot(r() * N, r() * N, 4 + r() * 10, 0.5, "255,250,238");
    tm_crustT = new CanvasTexture(c); tm_crustT.colorSpace = SRGBColorSpace; tm_crustT.wrapS = tm_crustT.wrapT = RepeatWrapping; tm_crustT.anisotropy = 4; return tm_crustT;
  }
  const tm_breadMat = (color, o) => new MeshStandardMaterial(Object.assign({ color, map: tm_crustTex(), roughness: 0.88 }, o || {}));
