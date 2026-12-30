// HOUSES: rishon
  // ===== GUTS_801 (30.12.2026, היוצר: "תסתכל על הקרבי העולה, הם לא אמיתיים בכלל"): קרבי העולה שביד הכהן המדיח (המכונה, 45-vessels.js), מחדש. עד כאן - שני גושים בדוגמה של סריג, ותחתיהם
  // טבעות עבות כקפיץ (GUTS_702). עכשיו, כבאיור של אנטומיה: הכרס - שק רפוי בשני שקים וחריץ אלכסוני ביניהם, חלב לאורך החריץ ורשת דקה של כלי דם; בית הכוסות, המסס והקיבה לפניה; ומן הקיבה
  // יוצא מעי אחד רצוף: הדקין, בלולאות קטנות וצפופות בשולי קרום דק ושקוף למחצה, ואחריהם המעי העבה, רחב ואפרפר, בסליל שטוח על הקרום. שטופים ונקיים. הצורה והגוונים - בחירת מודל
  function tm_guts() {
    const G = new Group(), PI = Math.PI, mix = (a, b, t) => a + (b - a) * t, sst = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    let q = 8011; const rnd = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    // רעש רציף בשלושה ממדים (בלי תפר ובלי דוגמה חוזרת)
    const hs = (i, j, k) => { let n = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
    const n3 = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
      const L = (a, b, t) => a + (b - a) * t; return L(L(L(hs(i, j, k), hs(i + 1, j, k), u), L(hs(i, j + 1, k), hs(i + 1, j + 1, k), u), v), L(L(hs(i, j, k + 1), hs(i + 1, j, k + 1), u), L(hs(i, j + 1, k + 1), hs(i + 1, j + 1, k + 1), u), v), w); };
    const tex = (cv, srgb) => { const t = new CanvasTexture(cv); if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
    const twig = (x, px, py, ang, w, len, rgb, grow) => { while (len-- > 0 && w > 0.3) { const nx = px + Math.cos(ang) * 4, ny = py + Math.sin(ang) * 4; x.strokeStyle = "rgba(" + rgb + "," + Math.min(0.75, 0.2 + 0.28 * w).toFixed(2) + ")"; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
      px = nx; py = ny; ang += (rnd() - 0.5) * 0.55; w *= grow; if (rnd() < 0.11) twig(x, px, py, ang + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.5), w * 0.68, len * 0.6 | 0, rgb, grow); } };

    // ---- הכרס: כדור שנמתח לשק. הקטבים בקצות הציר הארוך (x); החריץ - מישור אלכסוני דרך המרכז, שמחלק אותה לשק הגבי ולשק הגחוני (הגחוני גדול ושמוט)
    const grv = (x, y, z) => 0.42 * x + 0.86 * y + 0.28 * z - 0.03 + 0.06 * Math.sin(x * 4.2 + 0.6) + 0.04 * Math.sin(z * 5 + 1), TW = 512, TH = 256, SW = 56, SH = 36;
    const dirOf = (u, v) => { const ph = u * 2 * PI, th = v * PI, a = -Math.cos(ph) * Math.sin(th), b = Math.cos(th), d = Math.sin(ph) * Math.sin(th); return [b, -a, d]; };
    const cc = document.createElement("canvas"), cb = document.createElement("canvas"); cc.width = cb.width = TW; cc.height = cb.height = TH;
    const xc = cc.getContext("2d"), xb = cb.getContext("2d"), ic = xc.createImageData(TW, TH), ib = xb.createImageData(TW, TH);
    for (let py = 0; py < TH; py++) for (let px = 0; px < TW; px++) {
      const [x, y, z] = dirOf(px / TW, py / TH), d = grv(x, y, z), lump = n3(x * 9 + 3, y * 9, z * 9) - 0.5 + 0.6 * (n3(x * 21, y * 21 + 5, z * 21) - 0.5);
      const fat = sst(0.3, 0.62, Math.exp(-d * d / 0.011) + 0.55 * lump) * 0.95 + 0.5 * sst(0.72, 0.9, n3(x * 3.1 + 9, y * 3.1, z * 3.1) + 0.25 * lump);   // חלב: רצועה גושית לאורך החריץ, וכתמים מעטים
      const a = n3(x * 2.3, y * 2.3 + 4, z * 2.3), b = n3(x * 4.5 + 8, y * 4.5, z * 4.5), m = n3(x * 30, y * 30, z * 30) - 0.5, f = Math.min(1, fat), k = (py * TW + px) * 4;
      let r = mix(mix(184, 160, a), 196, b * 0.65), g = mix(mix(163, 158, a), 146, b * 0.65), bl = mix(mix(134, 106, a), 132, b * 0.65);   // בז' אפרפר, נוטה לירקרק־צהבהב ולוורדרד
      r += m * 14; g += m * 13; bl += m * 12; r = mix(r, 244 + lump * 10, f); g = mix(g, 234 + lump * 12, f); bl = mix(bl, 200 + lump * 22, f);
      ic.data[k] = r; ic.data[k + 1] = g; ic.data[k + 2] = bl; ic.data[k + 3] = 255;
      const hgt = 110 + f * 95 + (n3(x * 13, y * 13, z * 13) - 0.5) * 60 + m * 26 + lump * f * 50; ib.data[k] = ib.data[k + 1] = ib.data[k + 2] = hgt; ib.data[k + 3] = 255;
    }
    xc.putImageData(ic, 0, 0); xb.putImageData(ib, 0, 0); xc.lineCap = "round";
    for (let i = 0; i < 26; i++) { const px = (i + rnd()) / 26 * TW; let by = 0, bd = 9; for (let py = 8; py < TH - 8; py += 2) { const [x, y, z] = dirOf(px / TW, py / TH), d = Math.abs(grv(x, y, z)); if (d < bd) { bd = d; by = py; } }   // כלי הדם יוצאים מן החריץ ומסתעפים על שני השקים
      for (const s of [-1, 1]) twig(xc, px, by, s * (PI / 2 + (rnd() - 0.5) * 0.9), 1.0 + rnd() * 0.7, 16 + rnd() * 14 | 0, rnd() < 0.6 ? "126,62,98" : "150,70,78", 0.955); }
    const ct = new Color(), rumT = tex(cc, true), rumB = tex(cb, false), wet = (o) => new MeshPhysicalMaterial(Object.assign({ roughness: 0.34, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.22 }, o));
    const rumM = wet({ map: rumT, bumpMap: rumB, bumpScale: 1.6 });
    const sac = (W, H, shape, mat) => { const g = new SphereGeometry(1, W, H), A = g.attributes.position, v = [0, 0, 0]; for (let i = 0; i < A.count; i++) { shape(A.getX(i), A.getY(i), A.getZ(i), v); A.setXYZ(i, v[0], v[1], v[2]); }
      g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j <= H; j++) { const a = j * (W + 1), b = a + W, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
      const m = new Mesh(g, mat); m.castShadow = true; G.add(m); return m; };
    sac(SW, SH, (a, b, d, v) => { const x = b, y = -a, z = d, dg = grv(x, y, z), dn = sst(0, 0.9, -y);
      let k = 1 - (0.1 + 0.08 * n3(x * 3 + 1, y * 3, z * 3)) * Math.exp(-dg * dg / 0.013) + 0.07 * (n3(x * 2.1 + 5, y * 2.1, z * 2.1) - 0.5) + 0.03 * (n3(x * 5, y * 5 + 2, z * 5) - 0.5);
      const e = x - 0.52 + 0.3 * z; k -= 0.05 * Math.exp(-e * e / 0.012) * dn;   // קפל קצר בשק הגחוני
      v[0] = x * k * 0.138 * (1 + 0.06 * dn); v[1] = y * k * (y > 0 ? 0.083 : 0.104) - 0.012 * (1 - x * x) * dn; v[2] = z * k * 0.106 * (1 + 0.07 * dn); }, rumM);
    // ---- בית הכוסות (קטן ועגול, בקצה הקדמי), המסס (כדור קטן ומוצק) - ומשם הקיבה, המוארכת כאגס, שהיא ראש המעי
    const ball = (p, R, sq, tint, seed) => { const mt = wet({ vertexColors: true, bumpMap: rumB, bumpScale: 0.8 }), me = sac(22, 14, (a, b, d, v) => { const k = R * (1 + 0.1 * (n3(a * 2 + seed, b * 2, d * 2) - 0.5)); v[0] = p[0] + a * k; v[1] = p[1] + b * k * sq; v[2] = p[2] + d * k; }, mt), A = me.geometry.attributes.position, C = []; for (let i = 0; i < A.count; i++) { const x = A.getX(i), y = A.getY(i), z = A.getZ(i); ct.set(tint).multiplyScalar(0.9 + 0.16 * n3(x * 30 + seed, y * 30, z * 30) + 0.06 * n3(x * 90, y * 90, z * 90)); C.push(ct.r, ct.g, ct.b); } me.geometry.setAttribute("color", new Float32BufferAttribute(C, 3)); };
    ball([0.118, -0.03, 0.06], 0.047, 0.9, 0xbfae8c, 3); ball([0.078, -0.078, 0.092], 0.033, 0.92, 0xbd9882, 11);

    // ---- הקרום (המסנטריום): מניפה שתלויה מתחת לכרס; שפתה גלית, ועליה הדקין
    const SP = 4.3, root = (s) => [(s - 0.5) * 0.07, -0.088, 0], edge = (s) => { const a = (s - 0.5) * SP, c = Math.pow(0.5 + 0.5 * Math.cos(a), 0.6); const w = 1 + 0.04 * Math.sin(s * 21 + 2.6) * Math.sin(s * PI); return [Math.sin(a) * 0.106 * w, -0.088 - 0.14 * c * w, 0.03 * Math.sin(a * 1.3) + 0.026 * Math.sin(s * 23.5) * Math.sin(s * PI)]; };
    const LOOPS = 9, phi = (s) => LOOPS * 2 * PI * s + 3.2 * n3(s * 8, 1.5, 0), amp = (s) => 0.019 * (0.6 + 0.8 * n3(s * 13, 7.5, 2)), zof = (s) => 0.014 * Math.sin(phi(s) / 2 + 0.7) + 0.012 * (n3(s * 23, 3, 3) - 0.5);
    const frame = (s) => { const E = edge(s), R = root(s), E2 = edge(s + 0.002), E1 = edge(s - 0.002); let tx = E2[0] - E1[0], ty = E2[1] - E1[1], l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; let rx = E[0] - R[0], ry = E[1] - R[1]; l = Math.hypot(rx, ry) || 1; const sg = ty * rx - tx * ry < 0 ? -1 : 1; return { E, R, tx, ty, rx: ty * sg, ry: -tx * sg }; };   // הלולאות יוצאות בניצב לשפה (כלפי חוץ), שלא יתקפלו על עצמן בצדדים
    { const NS = LOOPS * 8, NR = 8, P = [], U = [], I = [];
      for (let j = 0; j <= NR; j++) for (let i = 0; i <= NS; i++) { const s = i / NS, r = j / NR, F = frame(s), w = Math.pow(r, 2.5), o = amp(s) * Math.sin(phi(s)) * 0.5 * w, z = zof(s) * 0.75 * w;
        P.push(mix(F.R[0], F.E[0], r) + F.rx * o, mix(F.R[1], F.E[1], r) + F.ry * o, F.E[2] * r + z); U.push(s, r); }
      for (let j = 0; j < NR; j++) for (let i = 0; i < NS; i++) { const a = j * (NS + 1) + i, b = a + 1, c = a + NS + 1, d = c + 1; I.push(a, c, b, b, c, d); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
      const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256; const x = cv.getContext("2d"); x.lineCap = "round";   // u - לאורך השפה; v - מן השורש (תחתית הבד) אל השפה (ראשו)
      x.fillStyle = "rgba(222,166,156,0.46)"; x.fillRect(0, 0, 512, 256);
      for (let i = 0; i < 60; i++) { x.fillStyle = "rgba(" + (rnd() < 0.5 ? "236,200,186" : "214,150,146") + "," + (0.1 + rnd() * 0.16).toFixed(2) + ")"; x.beginPath(); x.ellipse(rnd() * 512, rnd() * 256, 8 + rnd() * 22, 14 + rnd() * 40, (rnd() - 0.5) * 0.5, 0, 6.3); x.fill(); }
      const gr = x.createLinearGradient(0, 256, 0, 150); gr.addColorStop(0, "rgba(240,228,190,0.92)"); gr.addColorStop(1, "rgba(240,228,190,0)"); x.fillStyle = gr; x.fillRect(0, 150, 512, 106);   // חלב סביב השורש
      for (let i = 0; i < 15; i++) { let px = (i + 0.2 + rnd() * 0.6) / 15 * 512, py = 250; const pts = [[px, py]]; while (py > 26) { py -= 9; px += (rnd() - 0.5) * 7; pts.push([px, py]); }
        pts.forEach((p, n) => { if (!n) return; const t = n / pts.length, o = pts[n - 1]; x.strokeStyle = "rgba(242,230,194," + (0.62 * (1 - 0.55 * t)).toFixed(2) + ")"; x.lineWidth = (13 - 8 * t) * (0.6 + 0.8 * rnd()); x.beginPath(); x.moveTo(o[0], o[1]); x.lineTo(p[0], p[1]); x.stroke(); });   // פס חלב לאורך כל כלי
        pts.forEach((p, n) => { if (!n) return; const t = n / pts.length, o = pts[n - 1]; x.strokeStyle = "rgba(150,56,74,0.8)"; x.lineWidth = 2 - 1.1 * t; x.beginPath(); x.moveTo(o[0], o[1]); x.lineTo(p[0], p[1]); x.stroke(); if (n > 5 && rnd() < 0.3) twig(x, p[0], p[1], -PI / 2 + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.6), 1.2 - 0.5 * t, 9, "156,64,82", 0.93); });
        const e = pts[pts.length - 1]; for (const s of [-1, 1]) twig(x, e[0], e[1], -PI / 2 + s * (0.7 + rnd() * 0.5), 0.95, 7, "156,64,82", 0.94); }   // קשתות ליד המעי
      const mm = new MeshStandardMaterial({ map: tex(cv, true), transparent: true, side: DoubleSide, depthWrite: false, roughness: 0.3, metalness: 0 }); const m = new Mesh(g, mm); m.renderOrder = 1; G.add(m); }

    // ---- המעי: צינור אחד מן המסס ועד סופו. נקודות הבקרה: [מקום, רדיוס, גוון]
    const K = [], cAb = new Color(0xcf9f90), cS0 = new Color(0xd9a898), cS1 = new Color(0xc68a80), cS2 = new Color(0xe2c2ae), cC0 = new Color(0xb0a593), cC1 = new Color(0x9a9882);
    const add = (p, r, c) => K.push({ p: new Vector3(p[0], p[1], p[2]), r, c: c.clone() });
    add([0.08, -0.074, 0.092], 0.018, cAb); add([0.052, -0.086, 0.104], 0.034, cAb); add([0.014, -0.094, 0.108], 0.033, cAb); add([-0.028, -0.098, 0.098], 0.024, cAb); add([-0.062, -0.104, 0.072], 0.0145, cAb);   // הקיבה
    add([-0.085, -0.114, 0.04], 0.0105, cS0); add([-0.096, -0.13, 0.014], 0.008, cS0);   // ראש הדקין
    const lap = (sc, zo, ph, rev) => { const n = Math.round(LOOPS * 12 * (0.3 + 0.7 * sc)); for (let i = 0; i <= n; i++) { const s = rev ? 1 - i / n : i / n, F = frame(s), f = phi(s) * (0.25 + 0.75 * sc) + ph, o = amp(s) * Math.sin(f) + 0.006, t = -0.003 * Math.sin(2 * f), sg = Math.pow(0.5 + 0.5 * Math.cos((s - 0.5) * SP), 2);
        ct.copy(cS0).lerp(cS1, sst(0.35, 0.75, n3(s * 16, 0.5 + ph, 9))).lerp(cS2, 0.8 * sst(0.5, 0.85, n3(s * 27, 4.5 + ph, 1)));
        add([mix(F.R[0], F.E[0], sc) + F.rx * o + F.tx * t, mix(F.R[1], F.E[1], sc) + F.ry * o + F.ty * t - 0.005 * sg * (1 + Math.sin(f)), F.E[2] * sc + zo + (ph ? 0.012 * Math.sin(f / 2 + 2) : zof(s))], 0.008 * (0.9 + 0.22 * n3(s * 60, 2 + ph, 5)), ct); } };
    lap(1, 0, 0, false); lap(0.68, 0.03, 2.4, true);   // הדקין: לולאות אומגה צפופות לאורך שפת הקרום, לסירוגין לפנים ולאחור; ובחזרה, בשורה שנייה לפניו
    { const C = [0.006, -0.168, 0.032], a0 = 2.45, TURNS = 1.9, n = 42; ct.copy(cS1).lerp(cC0, 0.5); add([-0.058, -0.128, 0.03], 0.0098, ct); add([-0.044, -0.132, 0.032], 0.013, cC0);   // המעבר אל המעי העבה
      for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + u * TURNS * 2 * PI, R = mix(0.05, 0.016, Math.pow(u, 0.9)) * (1 + 0.07 * Math.sin(a * 2 + 1)); ct.copy(cC0).lerp(cC1, sst(0.3, 0.8, n3(u * 9, 6.5, 4)));
        add([C[0] + Math.cos(a) * R * 0.92, C[1] + Math.sin(a) * R, C[2] + 0.004 * Math.sin(a * 3) - (u > 0.93 ? (u - 0.93) * 0.22 : 0)], (u > 0.93 ? mix(0.0112, 0.004, (u - 0.93) / 0.07) : 0.0112) * (1 + 0.09 * Math.sin(i * 1.9)), ct); } }   // סליל שטוח; סופו שוקע אל הקרום
    { const n = K.length, N = (n - 1) * 3, RS = 9, cur = new CatmullRomCurve3(K.map((k) => k.p), false, "centripetal"), pts = cur.getPoints(N), P = [], Cc = [], I = [], T = new Vector3(), Nn = new Vector3(0, 0, 1), B = new Vector3();
      for (let i = 0; i <= N; i++) { const f = i / N * (n - 1), i0 = Math.min(n - 2, Math.floor(f)), t = f - i0, A = K[i0], Z = K[i0 + 1], r = mix(A.r, Z.r, t * t * (3 - 2 * t)); ct.copy(A.c).lerp(Z.c, t);
        T.copy(pts[Math.min(N, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize(); Nn.addScaledVector(T, -Nn.dot(T)); if (Nn.lengthSq() < 1e-6) Nn.set(T.y, -T.x, 0.3); Nn.normalize(); B.crossVectors(T, Nn);
        for (let j = 0; j < RS; j++) { const a = j / RS * 2 * PI, c = Math.cos(a) * r, s = Math.sin(a) * r, X = pts[i].x + Nn.x * c + B.x * s, Y = pts[i].y + Nn.y * c + B.y * s, Zz = pts[i].z + Nn.z * c + B.z * s, sh = 0.9 + 0.14 * n3(X * 26, Y * 26, Zz * 26) + 0.07 * n3(X * 70, Y * 70, Zz * 70); P.push(X, Y, Zz); Cc.push(ct.r * sh, ct.g * sh, ct.b * sh); }
        if (i < N) for (let j = 0; j < RS; j++) { const a = i * RS + j, b = i * RS + (j + 1) % RS; I.push(a, b, a + RS, b, b + RS, a + RS); } }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(Cc, 3)); g.setIndex(I); g.computeVertexNormals();
      const m = new Mesh(g, wet({ vertexColors: true, roughness: 0.3 })); m.castShadow = true; G.add(m); }
    const O = new Group(); G.scale.setScalar(1.95); O.add(G); O.name = "guts801"; return O;   // המידות שלמעלה - בחצי הגודל; כאן המעטפת של ההדגמה (הכרס כחצי אמה, בין שתי הידיים)
  }
