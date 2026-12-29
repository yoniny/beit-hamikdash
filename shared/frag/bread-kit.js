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
  // CHAVITIN_TRAY_702 (יוני, 29.12.2026, 18:58, על הכהן השנים עשר: ״מה הוא תופס? מה זה העב"מ הזה?״; 19:07, על השאלה כמה קרבות בבוקר: ״ג״ - מתג): עד כאן צלוחית שטוחה, ועליה חמש דסקיות צהובות וחלקות. עכשיו כלי כסף עמוק, ובו מה
  // שקרב בבוקר - אפוי ומטוגן בשמן (״ואופה החלה מעט ואחר כך קולה אותה על המחבת״, רמב״ם, מעשה הקרבנות יג, ג; 341:234). לרמב״ם (יג, ד; 341:235): ״חולק כל חלה וחלה לשנים באמד... ולוקח החציים וכופל כל אחד מהן לשנים״ - שנים עשר
  // חצאים, כל אחד מקופל; לראב״ד (5258:25): ״לשש חלות בשחרית ושש בין הערבים״ - שלמות. ועליהן ״חצי קמץ לבונה״ (רמב״ם שם). צורת הכלי, המידות והסידור - בחירת מודל. ctx.shared.chavitinLoaves: set("rambam" | "raavad")
  const CHAV_R = 0.165;   // רדיוס חלה
  // חצי חלה כפולה: שתי שכבות של רבע עיגול, מחוברות בקפל (לאורך x); הקשת - שולי החלה, והצלע השלישית - מקום החלוקה
  function tm_foldLoafG(R, T, sd) {
    const HP = Math.PI / 2, lay = (up) => {
      const S = new Shape(), n = 14; S.moveTo(0, 0); S.lineTo(R, 0);
      for (let k = 1; k <= n; k++) { const a = k / n * HP, q = R * (1 + 0.035 * Math.sin(a * 5 + sd) + 0.02 * Math.sin(a * 11 + sd * 2)); S.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
      for (let k = 1; k < 6; k++) S.lineTo(0.007 * Math.sin(k * 2.3 + sd * 3), R * (1 - k / 6)); S.closePath();
      const e = new ExtrudeGeometry(S, { depth: T * 0.62, bevelEnabled: true, bevelSize: T * 0.24, bevelThickness: T * 0.19, bevelSegments: 2, curveSegments: 4 }).rotateX(-HP); if (up) e.rotateX(-0.13).translate(0, T, 0); return e;
    };
    const L = [lay(0), lay(1), new CylinderGeometry(T * 0.98, T * 0.98, R * 0.99, 10, 6).rotateZ(HP).translate(R * 0.5, T * 0.98, 0)].map((q) => (q.index ? q.toNonIndexed() : q));
    for (const q of L) {
      const P = q.attributes.position, U = q.attributes.uv, C7 = new Float32Array(P.count * 3);   // שולי החלה והקפל שזופים יותר; במקום החלוקה - לבה, בהיר
      for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k), rr = Math.hypot(x, z) / R, e = Math.min(1, Math.max(0, (rr - 0.74) / 0.26)), f = Math.min(1, Math.max(0, 1 + z / (0.13 * R))), c = Math.max(0, 1 - x / (0.05 * R)) * (rr < 0.97 ? 1 : 0), d = 1 - 0.3 * e * e - 0.16 * f * f; C7[k * 3] = Math.min(1.25, d + 0.3 * c); C7[k * 3 + 1] = Math.min(1.25, d * (1 - 0.12 * e) + 0.38 * c); C7[k * 3 + 2] = Math.min(1.3, d * (1 - 0.25 * e) + 0.6 * c); U.setXY(k, x * 2.1 + sd * 0.37, (z + y * 0.6) * 2.1 + sd * 0.21); P.setY(k, y + (Math.sin(x * 23 + sd) * Math.cos(z * 19 - sd * 1.3) * 0.5 + Math.sin(x * 47 + z * 31 + sd * 2) * 0.25) * T * 0.18); }
      q.setAttribute("color", new BufferAttribute(C7, 3)); q.computeVertexNormals();
    }
    return L;
  }
  function tm_chavitinBowl(silver, SH) {
    const g = new Group(), PI = Math.PI, m1 = tm_breadMat(0xe2ac62, { roughness: 0.66 }), m2 = tm_breadMat(0xcf9246, { roughness: 0.62 }), F3 = [0xf0c27c, 0xe0aa60, 0xe8b66c].map((c) => tm_breadMat(c, { roughness: 0.66, vertexColors: true }));
    const put = (geo, mat, par, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
    put(tm_vkLathe([[0.17, 0], [0.236, 0.004], [0.245, 0.02], [0.236, 0.034], [0.282, 0.062], [0.316, 0.1], [0.33, 0.128], [0.35, 0.138], [0.352, 0.147], [0.338, 0.152], [0.318, 0.14], [0.3, 0.1], [0.262, 0.064], [0.19, 0.044]], 44, { bot: true, top: true }), silver, g);
    g.name = "chavitinBowl"; const ram = new Group(), rav = new Group(), AX = new Vector3(Math.SQRT1_2, 0, Math.SQRT1_2); g.add(ram); g.add(rav);
    // שנים עשר החצאים: שישה סביב, ארבעה עליהם, ושניים בראש; קודקודם באמצע, וקשתם אל הדופן
    let sd = 0; for (const [n, y, r0, tilt, a0] of [[6, 0.05, 0.075, 0.24, 0], [4, 0.1, 0.03, 0.16, 0.5], [2, 0.146, -0.02, 0.05, 1.1]]) for (let k = 0; k < n; k++) {
      sd++; const a = a0 + (k + 0.16 * Math.sin(sd * 2.3)) / n * 2 * PI, o = new Group(), q = new Group(); for (const e of tm_foldLoafG(CHAV_R * (1 + 0.05 * Math.sin(sd * 1.7)), 0.019, sd)) put(e, F3[sd % 3], q);
      q.quaternion.setFromAxisAngle(AX, tilt); o.add(q); o.position.set(Math.cos(a) * r0, y + 0.008 * (k % 2), Math.sin(a) * r0); o.rotation.y = -a - PI / 4 + 0.16 * Math.sin(sd * 3.1); ram.add(o);
    }
    // שש החלות: שלוש, ושלוש עליהן
    for (let k = 0; k < 6; k++) { const up = k > 2, a = (k % 3) * 2 * PI / 3 + (up ? PI / 3 : 0) + 0.2, rr = up ? 0.082 : 0.104, m = put(tm_loafG(CHAV_R, 0.04, k + 3), k % 2 ? m2 : m1, rav, Math.cos(a) * rr, up ? 0.108 + 0.01 * (k % 2) : 0.062 + 0.008 * k, Math.sin(a) * rr); m.quaternion.setFromAxisAngle(new Vector3(-Math.sin(a), 0, Math.cos(a)), up ? 0.1 : 0.2); }
    const lev = new MeshStandardMaterial({ color: 0xefe3c4, roughness: 0.5 }), lg = new SphereGeometry(0.0115, 7, 5);
    for (let k = 0; k < 15; k++) { const a = k * 2.4, q = 0.0125 * Math.sqrt(k), m = put(lg, lev, g, Math.cos(a) * q, 0.199 - q * 0.3, Math.sin(a) * q); m.scale.set(1 + 0.35 * Math.sin(k), 0.8, 1 + 0.3 * Math.cos(k * 1.7)); }   // הלבונה
    const show = (v) => { ram.visible = v !== "raavad"; rav.visible = v === "raavad"; }; tm_chavLoaves(SH).add(show); return g;
  }
  const tm_chavLoaves = (SH) => SH.chavitinLoaves || (SH.chavitinLoaves = { mode: "rambam", L: [], add(f) { this.L.push(f); f(this.mode); }, set(m) { this.mode = m === "raavad" ? "raavad" : "rambam"; for (const f of this.L) f(this.mode); return this.mode; } });
