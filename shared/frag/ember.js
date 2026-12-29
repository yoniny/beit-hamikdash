  // ===== EMBER_702 (shared/frag/ember.js) - גחלים לוחשות, והקטורת שעליהן, בשני הבתים. יוני, 28.12.2026, 22:38, על גיליון 497: ״לא נראה גחלים ולא נראה קטורת, חפש מקורות״.
  // המקורות (ספריית אוצריא, אות באות):
  // הגחלים - ״ונוטל מן הגחלים שנתאכלו במערכה שניה״ (רמב״ם, תמידין ומוספין ג, ה; 344:36); ״מביא מן הלוחשות״ - לא כבויות ולא שלהבת (פסחים עה:; 106:2329); ״גחלים בוערות נראות
  //   כמתנענעות ולוחשות זו לזו״ (רש״י פסחים כז:; 2162:1164). לכן: גוש שחור ואפר על גבו, אש בסדקיו ובין גחלת לגחלת, והאור שבהן נע. בלי שלהבת.
  // הסידור - ״צבר את הגחלים על גבי המזבח, ורדדן בשולי המחתה״ (תמיד ו, ב; 138:207); ״לפיכך הוא מרקען ופושטן שלא יהיו משפעים אילך ואילך״ (ברטנורא; 634:210); ״מרקען ומפשט אותן על
  //   פני כל המזבח״ (תוספות יום טוב ו, ג; 944:202). לכן: שכבה אחת שטוחה על כל הגג, מקרן לקרן ועד הזר, ולא ערמה. שלושת קבין (יומא מג:; 107:1094) הם 0.0375 אמה מעוקבת
  //   (ארבעים סאה - שלוש אמות מעוקבות), ועל גג של אמה הם שכבה של גחלת אחת.
  // הקטורת - ״ומתחיל ומשליך הקטרת על האש בנחת כמי שמרקד סלת עד שתתרדד על כל האש״ (רמב״ם שם ג, ח; 344:39). לכן: אבקה, דק, על גב כל הגחלים.
  // בחירת מודל: גודל הגחלת, הגוונים, וכמה מן הגחלים נראה מתחת לקטורת.
  //   tm_vkCoals(w, d, h, n, seed) - ערמה של גחלים (במחתה, בתנור). tm_ketoretG(W, hn, seed, side) - השכבה שעל גג המזבח: W - רוחבו, hn - רוחב הקרן, side - ‏0 הכול, ‏1- חציה הצפוני, 1 הדרומי.
  //   tm_emberMat() - החומר של כל הגחלים; tm_emberMat(true) -> { mat, U } - חומר לשכבת המזבח, ומה שמשתנה בה: U.x - כמה מן הקטורת כבר פזורה (0-1, מן הצד הרחוק, המערבי, אל הקרוב),
  //   U.y - רידוד (0 - צבורות, 1 - מרודדות), U.z - כמה מן הגחלים כבר על המזבח (0-1).
  // הצבע שבכל קודקוד אינו צבע אלא נתון: אדום - כמה הוא נמוך ולוהט, ירוק - מספר אקראי של הגחלת, כחול - 1 במצע האש שמתחתיהן.
  let tm_emberU = null;
  function tm_emberUnit() {
    if (tm_emberU) return tm_emberU; const g = new IcosahedronGeometry(1, 1), p = g.attributes.position, K = new Map(), P = [], I = [];
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = v.map((q) => Math.round(q * 1e4)).join(); let j = K.get(k); if (j == null) { j = P.length; K.set(k, j); P.push(v); } I.push(j); } g.dispose(); return (tm_emberU = { P, I });
  }
  // L: [x, y, z, r, seed] לכל גחלת; F: מלבנים של מצע האש [x0, z0, x1, z1]; H(i) - היסט אל מקומה כשהן צבורות
  function tm_emberG(L, F, H) {
    const U = tm_emberUnit(), P = [], C = [], I = [], O = [];
    for (let i = 0; i < L.length; i++) {
      const [x, y, z, r, sd] = L[i]; let q = (Math.floor(sd * 1e6) + 17) % 2147483647; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 4; k++) rn();
      const a = rn() * 6.283, ca = Math.cos(a), sa = Math.sin(a), sx = r * (0.95 + 0.5 * rn()), sy = r * (0.52 + 0.22 * rn()), sz = r * (0.78 + 0.3 * rn()), tx = (rn() - 0.5) * 0.45, tz = (rn() - 0.5) * 0.45, id = rn(), k1 = 1.5 + 2.5 * rn(), k2 = 1.5 + 2.5 * rn(), ph = rn() * 6.283, b0 = P.length / 3, off = H ? H(i) : null;
      for (const [px, py, pz] of U.P) {   // גוש עץ שרוף: פינות קהות, פאות לא שוות
        const w = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.68), b = 0.9 + 0.13 * Math.sin(px * k1 + ph) * Math.cos(pz * k2 - ph) + 0.09 * Math.sin(py * 4 + ph * 2), X = w(px) * sx * b, Z = w(pz) * sz * b, Y = w(py) * sy * b + X * tx + Z * tz;
        P.push(x + X * ca - Z * sa, Math.max(0.001, y + Y), z + X * sa + Z * ca); C.push(Math.max(0, Math.min(1, 0.46 - 0.8 * py)), id, 0); if (off) O.push(off[0], off[1], off[2]);
      }
      for (const j of U.I) I.push(b0 + j);
    }
    for (const [x0, z0, x1, z1] of F || []) { const b0 = P.length / 3; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) { P.push(x, 0.002, z); C.push(1, 0, 1); if (H) O.push(0, 0, 0); } I.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); if (H) g.setAttribute("aHp", new Float32BufferAttribute(O, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  function tm_vkCoals(w, d, h, n, seed) {
    let q = seed || 7; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, L = [], m = Math.min(w, d);
    for (let i = 0; i < n; i++) { const r = Math.max(0.026, m * (0.07 + 0.045 * rn())), x = (rn() - 0.5) * (w - r * 2.2), z = (rn() - 0.5) * (d - r * 2.2), e = 1 - Math.pow(Math.max(Math.abs(x) / (w / 2), Math.abs(z) / (d / 2)), 2); L.push([x, r * 0.45 + rn() * h * e, z, r, rn()]); }
    return tm_emberG(L, [[-w / 2 + 0.004, -d / 2 + 0.004, w / 2 - 0.004, d / 2 - 0.004]]);
  }
  // עיגול של גחלים (מדורה, תנור): R - חצי הרוחב, n - כמה, h - גובה הערמה באמצעה, r0 - גודל הגחלת
  function tm_emberRound(R, n, h, seed, r0) {
    let q = seed || 11; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, L = [], F = [], K = 25; r0 = r0 || R * 0.09;
    for (let i = 0; i < n; i++) { const r = r0 * (0.72 + 0.6 * rn()), a = rn() * 6.283, d = Math.sqrt(rn()) * (R - r * 1.15); L.push([Math.cos(a) * d, r * 0.42 + rn() * h * (1 - (d / R) * (d / R)), Math.sin(a) * d, r, rn()]); }
    for (let i = 0; i < K; i++) { const z0 = -R + 2 * R * i / K, z1 = z0 + 2 * R / K, m = Math.max(Math.abs(z0), Math.abs(z1)) * 0.96, w = Math.sqrt(Math.max(0.0001, R * R - m * m)); F.push([-w, z0, w, z1]); }
    return tm_emberG(L, F);
  }
  function tm_ketoretG(W, hn, seed, side) {
    let q = seed || 23; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, L = [], E = W / 2 - 0.022, hi = W / 2 - hn - 0.004, s = 0.083, dz = s * 0.866, nz = Math.ceil(E / dz) + 1, nx = Math.ceil(E / s) + 1;
    for (let j = -nz; j <= nz; j++) for (let i = -nx; i <= nx; i++) {
      const r = 0.037 + 0.011 * rn(), a = rn(), b = rn(), sd = rn(), R = r * 1.12; let x = (i + (j & 1) * 0.5) * s + (a - 0.5) * 0.026, z = j * dz + (b - 0.5) * 0.026;
      if (Math.abs(x) > E + 0.012 || Math.abs(z) > E + 0.012) continue; x = Math.max(-E + R, Math.min(E - R, x)); z = Math.max(-E + R, Math.min(E - R, z));
      if (Math.abs(x) + R > hi && Math.abs(z) + R > hi) { const ex = Math.abs(x) + R - hi, ez = Math.abs(z) + R - hi; if (Math.min(ex, ez) > 0.034) continue; if (ex < ez) x -= Math.sign(x) * ex; else z -= Math.sign(z) * ez; }   // לא לתוך הקרן
      L.push([x, r * 0.4 + 0.012 * sd, z, r, sd]);
    }
    { const N0 = L.length; for (let t = 0; t < 900; t++) { const r = 0.02 + 0.008 * rn(), R = r * 1.1, x = (rn() * 2 - 1) * (E - R), z = (rn() * 2 - 1) * (E - R), sd = rn(); if (Math.abs(x) + R > hi && Math.abs(z) + R > hi) continue; let ok = true; for (let i = 0; i < L.length; i++) { const l = L[i]; if (Math.hypot(l[0] - x, l[2] - z) < (i < N0 ? l[3] * 0.98 : l[3] * 1.1) + r * 0.9) { ok = false; break; } } if (ok) L.push([x, r * 0.5, z, r, sd]); } }   // גחלים קטנות ברווחים
    const K = L.filter((l) => !side || (side < 0 ? l[2] < 0 : l[2] >= 0)), z0 = side > 0 ? 0 : -1, z1 = side < 0 ? 0 : 1;
    const F = [[-E, z0 * hi, -hi, z1 * hi], [-hi, z0 * E, hi, z1 * E], [hi, z0 * hi, E, z1 * hi]];
    const HP = (i) => { const l = K[i]; let k = (Math.floor(l[4] * 1e6) + 5) % 2147483647; const r2 = () => (k = (k * 16807) % 2147483647) / 2147483647; for (let t = 0; t < 3; t++) r2(); const rr = 0.27 * W * Math.sqrt(r2()), a = r2() * 6.283, x = rr * Math.cos(a), z = rr * Math.sin(a), y = 0.32 * (1 - rr / (0.29 * W)) * Math.sqrt(r2()) * W; return [x - l[0], y, z - l[2]]; };   // המקום בערמה (לפני הרידוד)
    return tm_emberG(K, F, HP);
  }
  // big - גחלים של מדורה ותנור, שנראות מלמעלה ובאור היום: האפר שעל גבן דק ואפור (הגוון של גחלי המזבח נבחר לאורו העמום של ההיכל, ובאור היום נראה כנמרים לבנים)
  function tm_emberMat(bed, big) {
    if (!bed && tm_emberMat[big ? "B" : "M"]) return tm_emberMat[big ? "B" : "M"];
    const m = new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, metalness: 0 }), U = { value: new Vector4(1, 1, 1, bed ? 1 : 0) };
    m.onBeforeCompile = function (sh) {
      sh.uniforms.uKet = U; sh.uniforms.uTmT = tm_waterU.uTmT;
      sh.vertexShader = "uniform vec4 uKet;\nvarying vec3 vKp;\nvarying vec3 vKn;\nvarying vec3 vKc;\n" + (bed ? "attribute vec3 aHp;\n" : "") + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n\tvKp = position; vKn = normal; vKc = color;\n" +
        (bed ? "\tif ( color.z > 0.5 ) transformed.xz *= mix( 0.4, 1.0, uKet.y ) * step( 0.02, uKet.z );\n\telse { transformed += aHp * ( 1.0 - uKet.y ); if ( color.y > uKet.z ) transformed = vec3( 0.0, -0.05, 0.0 ); }\n" : ""));
      const FN = `
uniform vec4 uKet;
uniform float uTmT;
varying vec3 vKp;
varying vec3 vKn;
varying vec3 vKc;
float kHs( vec3 p ) { p = fract( p * 0.3183099 + vec3( 0.71, 0.113, 0.419 ) ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float kNs( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( mix( kHs( i ), kHs( i + vec3( 1.0, 0.0, 0.0 ) ), f.x ), mix( kHs( i + vec3( 0.0, 1.0, 0.0 ) ), kHs( i + vec3( 1.0, 1.0, 0.0 ) ), f.x ), f.y ),
		mix( mix( kHs( i + vec3( 0.0, 0.0, 1.0 ) ), kHs( i + vec3( 1.0, 0.0, 1.0 ) ), f.x ), mix( kHs( i + vec3( 0.0, 1.0, 1.0 ) ), kHs( i + vec3( 1.0, 1.0, 1.0 ) ), f.x ), f.y ), f.z ); }
`;
      const COL = `
	vec3 kq = vKp + vec3( 3.1, 5.7, 1.3 );
	float kfw = length( fwidth( vKp ) ), kFl = step( 0.5, vKc.z ), kUp = normalize( vKn ).y;
	float k1 = kNs( kq * 46.0 + vKc.y * 19.0 ), k2 = mix( kNs( kq * 128.0 ), 0.5, smoothstep( 0.4, 1.2, kfw * 128.0 ) ), k3 = mix( kNs( kq * 300.0 ), 0.5, smoothstep( 0.7, 1.9, kfw * 300.0 ) ), k4 = kNs( kq * 15.0 ), k5 = mix( kNs( kq * 215.0 + 7.3 ), 0.5, smoothstep( 0.7, 1.9, kfw * 215.0 ) );
	float kWv = 0.66 + 0.34 * sin( uTmT * ( 0.9 + 1.5 * vKc.y ) + vKc.y * 43.0 + 6.0 * kNs( kq * 6.0 + vec3( 0.0, uTmT * 0.3, 0.0 ) ) );
	float kCr = ( 1.0 - smoothstep( 0.0, 0.05, abs( k1 - 0.5 ) ) ) * smoothstep( 0.25, 0.7, vKc.y + 0.25 );
	float kHot = clamp( vKc.x * vKc.x * ( 1.2 + 0.9 * k2 ) + kCr * ( 0.42 + 0.6 * vKc.x ), 0.0, 1.0 );
	kHot = mix( kHot, clamp( 0.95 * k4 + 0.55 * k1 - 0.28, 0.02, 0.86 ), kFl );
	float kAs = smoothstep( 0.44, 0.7, 0.62 * k1 + 0.4 * k2 + 0.16 * kUp );
	vec3 kAl = mix( vec3( 0.012, 0.010, 0.010 ), vec3( 0.40, 0.375, 0.345 ), kAs * 0.85 * ( 1.0 - kFl ) );
	float kFr = uKet.w * smoothstep( 0.0, 0.16, uKet.x * 1.22 - 0.06 - ( vKp.x + 0.5 ) );
	float kTh = smoothstep( 0.44, 0.60, k4 + 0.30 * ( k2 - 0.5 ) + 0.62 * ( k3 - 0.5 ) ) * smoothstep( 0.2, 0.62, kUp ), kDu = 0.92 * smoothstep( 0.60, 0.70, k3 ) * smoothstep( 0.1, 0.5, kUp );
	float kPw = kFr * ( 1.0 - kFl ) * max( kTh, kDu );
	vec3 kPc = mix( mix( vec3( 0.07, 0.022, 0.010 ), vec3( 0.42, 0.18, 0.05 ), smoothstep( 0.22, 0.56, k3 ) ), vec3( 0.62, 0.38, 0.14 ), smoothstep( 0.52, 0.74, k5 ) );
	float kRm = 4.0 * kTh * ( 1.0 - kTh ) * kFr;
	kAl = mix( kAl, kPc, kPw ) * ( 1.0 - 0.4 * kRm );
	kHot = kHot * ( 1.0 - 0.95 * kPw ) + 0.16 * kRm * kWv;
	diffuseColor.rgb = kAl;
`;
      const NRM = `
	{ float kHb = ( 0.55 * k1 + 0.45 * k2 ) * ( 1.0 - 0.75 * kTh * kFr ) + ( 0.35 + 0.34 * k3 ) * kPw; vec3 kdx = dFdx( - vViewPosition ), kdy = dFdy( - vViewPosition ), kr1 = cross( kdy, normal ), kr2 = cross( normal, kdx ); float kDt = dot( kdx, kr1 ); vec3 kGr = sign( kDt ) * ( dFdx( kHb ) * kr1 + dFdy( kHb ) * kr2 ); normal = normalize( abs( kDt ) * normal - 0.016 * kGr ); }
`;
      const EMI = `
	{ float kE = kHot * kWv; totalEmissiveRadiance = ( mix( vec3( 0.62, 0.045, 0.004 ), vec3( 1.0, 0.27, 0.03 ), smoothstep( 0.12, 0.62, kE ) ) + vec3( 0.3, 0.42, 0.12 ) * smoothstep( 0.55, 1.0, kE ) ) * kE * mix( 2.3, 1.7, kFl ); }
`;
      sh.fragmentShader = FN + sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + (big ? COL.replace("smoothstep( 0.44, 0.7, 0.62 * k1 + 0.4 * k2 + 0.16 * kUp )", "smoothstep( 0.42, 1.0, 0.5 * kUp + 0.22 * k1 + 0.26 * k2 + 0.2 * k3 )").replace("vec3( 0.40, 0.375, 0.345 )", "vec3( 0.2, 0.185, 0.17 )")
        // BED_BIG_702 (29.12.2026): מצע המדורה - אפר ורמץ כהה, ואש רק בסדקיו (עד כאן משטח לוהט אחד, שנראה כלבה)
        .replace("clamp( 0.95 * k4 + 0.55 * k1 - 0.28, 0.02, 0.86 )", "clamp( ( 1.0 - smoothstep( 0.0, 0.085, abs( kNs( kq * 8.5 + 2.7 ) - 0.5 ) ) ) * ( 0.22 + 0.62 * k4 ) + 0.30 * smoothstep( 0.60, 0.86, k4 ) * k1, 0.0, 0.74 )")
        .replace("kAs * 0.85 * ( 1.0 - kFl ) );", "kAs * 0.85 * ( 1.0 - kFl ) );\n\tkAl = mix( kAl, mix( vec3( 0.022, 0.018, 0.016 ), vec3( 0.19, 0.175, 0.16 ), smoothstep( 0.32, 0.78, 0.6 * kNs( kq * 24.0 ) + 0.4 * k2 ) ), kFl );") : COL)).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + NRM).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + EMI);
      const pf = Object.getPrototypeOf(this).onBeforeCompile; if (typeof pf === "function") pf.call(this, sh);   // הצל, הבליעה והאור המוחזר של המנוע (85-hq.js)
    };
    m.customProgramCacheKey = () => (bed ? "tmEmberBed" : big ? "tmEmberBig" : "tmEmber");
    if (bed) return { mat: m, U: U.value }; return (tm_emberMat[big ? "B" : "M"] = m);
  }
  // הקטורת עצמה - ביד, בבזך, בכף ובמחתה: אבקה (״דקה מן הדקה״ - כריתות ו:) בגווני הסממנים. KETORET_REAL_700, מן הבזך שבעבודת הבוקר. הגוונים - בחירת מודל
  function tm_ketoretM() {
    if (tm_ketoretM.M) return tm_ketoretM.M; let sd = 13; const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c2 = cv.getContext("2d"); c2.fillStyle = "#6a3f22"; c2.fillRect(0, 0, 256, 256);
    const TON = ["#4f2c16", "#7a4a26", "#8e5a2e", "#5b2f1e", "#9a6232", "#a87c44", "#3a2214", "#83492b"]; for (let i = 0; i < 14000; i++) { c2.fillStyle = TON[Math.floor(rr() * TON.length)]; c2.globalAlpha = 0.25 + rr() * 0.35; const z = 0.5 + rr() * 0.9; c2.fillRect(rr() * 256, rr() * 256, z, z); }
    c2.globalAlpha = 1; const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.wrapS = tx.wrapT = RepeatWrapping; tx.repeat.set(2, 2); tx.anisotropy = 8; return (tm_ketoretM.M = new MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, side: DoubleSide }));
  }
  // עמוד העשן שעולה מן הקטורת: ״מתמר ועולה כמקל״ (יומא לח.; 107:908), ״זוקף ומתמר כמקל״ (רש״י; 2157:1437). ht - גובהו, w0 - רוחבו מעל המזבח, w1 - למעלה, wb - ברגליו: הוא עולה מכל פני הגחלים
  // ונאסף לעמוד אחד. (בחירת מודל: הרוחב)
  function tm_ketoretSmokeG(ht, w0, w1, wb) {
    const Y = [0, 0.1, 0.24, 0.42, 0.66, 1.0, 1.5, 2.4, 4, 7, 11, 16, 21, 1e9].map((y) => Math.min(y, ht)), n = Y.length - 1, g = new PlaneGeometry(1, ht, 1, n), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const y = Y[n - Math.floor(i / 2)], b = tm_sm(0, 1.1, y), w = (wb + (w0 - wb) * b) * (1 - b) + (w0 + (w1 - w0) * y / ht) * b; p.setXY(i, Math.sign(p.getX(i)) * w / 2, y - ht / 2); u.setY(i, y / ht); }
    // הגוון: ברגליו אפרפר־כחול, כדי שייראה גם על רצפת השיש הלבנה; ולמעלה בהיר, על הפרוכת והזהב
    const C = []; for (let i = 0; i < p.count; i++) { const y = Y[n - Math.floor(i / 2)], b = tm_sm(0.6, 4.2, y); C.push(0.60 + 0.38 * b, 0.64 + 0.34 * b, 0.71 + 0.28 * b); } g.setAttribute("color", new Float32BufferAttribute(C, 3));
    p.needsUpdate = u.needsUpdate = true; g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
  // MOUTH_702 (29.12.2026): פתח ההסקה של תנור או של כיריים - קשת בדופן, שפה סביבה, ובפנים גחלים ואפר, כהה למעלה (עד כאן ריבוע כתום או תיבה שחורה). R - רדיוס הדופן במקום הפתח (0 - ישרה), w, h - הפתח,
  // clay - חומר השפה ← Group: ראשיתו באמצע סף הפתח, על פני הדופן, והוא פונה אל ‎+z
  function tm_ovenMouth(R, w, h, clay) {
    if (!tm_ovenMouth.M) {
      const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d"); let q = 4711; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; const gr = x.createLinearGradient(0, 128, 0, 0); for (const [t, c] of [[0, "#d9702a"], [0.16, "#a83a10"], [0.4, "#4a1808"], [0.72, "#1a0a06"], [1, "#0c0605"]]) gr.addColorStop(t, c); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 70; i++) { const u = r(), X = r() * 128, Y = 126 - u * u * 46, a = 4 + r() * 7, b = 3 + r() * 4; x.fillStyle = r() < 0.4 ? "#ffb35c" : "#ff7a26"; x.beginPath(); x.ellipse(X, Y + 1.6, a + 1, b + 1, r() * 3, 0, 6.3); x.fill(); x.fillStyle = ["#2b1a14", "#5c4a42", "#8d827a", "#3a221a"][Math.floor(r() * 4)]; x.beginPath(); x.ellipse(X, Y, a, b * 0.86, r() * 3, 0, 6.3); x.fill(); }
      const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; tm_ovenMouth.M = new MeshStandardMaterial({ color: 0x9a9a9a, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.75, roughness: 1 });
    }
    const G = new Group(), at = (x, y, d) => { if (!R) return [x, y, d]; const a = x / R; return [Math.sin(a) * (R + d), y, Math.cos(a) * (R + d) - R]; }, hw = w / 2, top = (x) => h - hw + Math.sqrt(Math.max(0, hw * hw - x * x)), P = [], U = [], I = [], N = 14;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= 8; j++) { const x = -hw * Math.cos(i / N * Math.PI), y = j / 8 * top(x); P.push(...at(x, y, Math.min(0.012, w * 0.03))); U.push(x / w + 0.5, y / h); if (i < N && j < 8) { const a = i * 9 + j, b = a + 9; I.push(a, b, a + 1, a + 1, b, b + 1); } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); G.add(new Mesh(g, tm_ovenMouth.M));
    const L = [], rr = w * 0.085; L.push([-hw - rr * 0.4, 0], [-hw - rr * 0.4, (h - hw) * 0.55]); for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8); L.push([Math.cos(a) * (hw + rr * 0.4), h - hw + Math.sin(a) * (hw + rr * 0.4)]); } L.push([hw + rr * 0.4, (h - hw) * 0.55], [hw + rr * 0.4, 0]);
    const rim = new Mesh(tm_vkTube(L.map(([x, y]) => at(x, y, rr * 0.25)), rr, { seg: 40, rad: 10 }), clay), sill = new Mesh(tm_vkTube([-1, -0.5, 0, 0.5, 1].map((u) => at(u * (hw + rr), 0, rr * 0.35)), rr * 0.8, { seg: 12, rad: 8 }), clay); if (clay.vertexColors) for (const m of [rim, sill]) m.geometry.setAttribute("color", new Float32BufferAttribute(new Float32Array(m.geometry.attributes.position.count * 3).fill(0.82), 3));
    for (const m of [rim, sill]) { m.castShadow = m.receiveShadow = true; G.add(m); } return G;
  }
  // ===== EMBER_702 END
