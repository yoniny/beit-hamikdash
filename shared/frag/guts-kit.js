// HOUSES: rishon
  // ===== GUTS_702 (M-030, הסריקה הכללית): קרבי העולה שביד הכהן המדיח (המכונה, 45-vessels.js). עד כאן - שלושה כדורים. עכשיו הכרס, בשתי אונות וקרום של תאים קטנים (כמו בלשכת המדיחין
  // של בית שני, RUMEN_REAL_603), ובני המעיים - צינור אחד ארוך ומפותל, סביבה ותחתיה (כמו ב־carcass.js, gutG). הצורה והגוונים - בחירת מודל
  function tm_guts() {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); let q = 4021; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    x.fillStyle = "#d8cbb4"; x.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 22; j++) for (let i = 0; i < 22; i++) { const cx = i * 12 + (j % 2) * 6 + (r() - 0.5) * 2, cy = j * 12 + (r() - 0.5) * 2, rr = 5.2 + r() * 1.2; x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.5; x[k ? "lineTo" : "moveTo"](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = "rgba(150,128,104," + (0.35 + r() * 0.25).toFixed(2) + ")"; x.fill(); x.strokeStyle = "rgba(244,236,222,0.8)"; x.lineWidth = 1.6; x.stroke(); }
    for (let i = 0; i < 40; i++) { x.fillStyle = "rgba(196,150,140," + (0.1 + r() * 0.15).toFixed(2) + ")"; x.beginPath(); x.ellipse(r() * 256, r() * 256, 10 + r() * 30, 6 + r() * 14, r() * 3, 0, 6.28); x.fill(); }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(2, 2);
    const G = new Group(), mat = new MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.0, roughness: 0.42, metalness: 0 });
    const lobe = (sx, sy, sz, px, py, pz) => { const g = new SphereGeometry(1, 28, 18), A = g.attributes.position; for (let i = 0; i < A.count; i++) { const a = A.getX(i), b = A.getY(i), d = A.getZ(i), k = 1 + 0.18 * Math.cos(a * 3.1) + 0.07 * Math.sin(a * 7 + d * 5) + 0.05 * Math.sin(b * 9 + a * 4); A.setXYZ(i, a * k, b * k * (b < 0 ? 0.8 : 1), d * k); } g.computeVertexNormals(); const m = new Mesh(g, mat); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = true; G.add(m); };
    lobe(0.29, 0.19, 0.22, 0, 0, 0); lobe(0.16, 0.13, 0.15, 0.13, -0.05, 0.2);
    const N = 260, P = Array.from({ length: 140 }, (_, i) => { const u = i / 139, a = u * 46, R = 0.1 + 0.13 * (0.5 + 0.5 * Math.sin(u * 19)); return new Vector3(Math.cos(a) * R * 1.15, -0.13 - 0.3 * u + 0.03 * Math.sin(u * 63), Math.sin(a) * R); });
    const g = new TubeGeometry(new CatmullRomCurve3(P), N, 0.027, 8, false), A = g.attributes.position, C = new Float32Array(A.count * 3), c0 = new Color(0xd6a092), c1 = new Color(0xb9685e), cc = new Color();
    for (let i = 0; i <= N; i++) { cc.copy(c0).lerp(c1, 0.5 + 0.5 * Math.sin(i * 0.55)); for (let j = 0; j <= 8; j++) { const k = (i * 9 + j) * 3; C[k] = cc.r; C[k + 1] = cc.g; C[k + 2] = cc.b; } }
    g.setAttribute("color", new BufferAttribute(C, 3)); const gut = new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0 })); gut.castShadow = true; G.add(gut);
    return G;
  }
