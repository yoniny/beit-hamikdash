// HOUSES: rishon, sheni
  // ===== JET_801 (יוני, 30.12.2026: ״הכהן פותח את הברז, אז איפה הזרם?... לא רואים זרם רציף״): ערכת זרם מים מפי ברז - לקידוש, להדחה ולכיור, בשני הבתים.
  // איך משתמשים:
  //   const J = tm_jet({ r: 0.045 });  parent.add(J.g);            // פעם אחת. r - חצי רוחב הזרם בפי הברז; drops: false - בלי טיפות והתזה (לזרם משנה דק); segs - מספר הטבעות
  //   J.set({ from, to, open, closing, t, arc });                  // בכל תמונה שבה המים זורמים. from - פי הברז, to - מקום הפגיעה (Vector3, במערכת של parent);
  //                                                                // open 0..1 - כמה מן הדרך כבר מלא מים; closing: true - המים נפסקים מפי הברז, והזנב ממשיך ליפול;
  //                                                                // t - השעון בשניות; arc 0..1 - 0: המים יוצאים אופקית ונופלים בפרבולה, 1: קו ישר (ברירת המחדל 0)
  //   J.g.visible = false;                                         // כשאין מים. אין הקצאות ב־set.
  //   const P = tm_jetPuddle({ r: 0.6 });  parent.add(P.g);  P.set({ x, y, z, grow, t });   // שלולית רדודה, לא עגולה, שמתפשטת (grow 0..1) ואדוות בה
  // הזרם - צינור אחד חלק לאורך פרבולה, שחתכו משתנה: בפי הברז עגול וברוחב הפייה, מתכנס מעט, ואחר כך נעשה גבשושי ומתפצל קצת; הגבשושיות והפסים יורדים עם המים. בתוכו ליבה בהירה,
  // ומסביבו טיפות עגולות שנופלות איתו, והתזה במקום הפגיעה. הצבעים, הרוחב והקצב - בחירת מודל
  let tmJetTex_ = null, tmJetDrop_ = null;
  function tm_jetTex_() {
    if (tmJetTex_) return tmJetTex_;
    const c = document.createElement("canvas"); c.width = 64; c.height = 256; const x = c.getContext("2d"); let q = 977; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    x.fillStyle = "rgb(120,178,228)"; x.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 60; i++) { const px = r() * 64, y0 = r() * 256, L = 30 + r() * 120, w = 1 + r() * 3.2, a = 0.45 + r() * 0.55; const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255," + a.toFixed(2) + ")"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; for (const dy of [0, -256]) for (const dx of [0, -64, 64]) x.fillRect(px + dx, y0 + dy, w, L); }
    for (let i = 0; i < 22; i++) { const px = r() * 64, y0 = r() * 256, L = 40 + r() * 90; const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, "rgba(52,118,186,0)"); g.addColorStop(0.5, "rgba(40,104,176,0.75)"); g.addColorStop(1, "rgba(52,118,186,0)"); x.fillStyle = g; for (const dy of [0, -256]) x.fillRect(px, y0 + dy, 2 + r() * 4, L); }
    for (let i = 0; i < 34; i++) { x.fillStyle = "rgba(255,255,255," + (0.7 + r() * 0.3).toFixed(2) + ")"; x.beginPath(); x.ellipse(r() * 64, r() * 256, 0.8 + r() * 1.2, 1.5 + r() * 4, 0, 0, 6.3); x.fill(); }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return (tmJetTex_ = t);
  }
  function tm_jetDrop_() {
    if (tmJetDrop_) return tmJetDrop_;
    const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d"), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(206,232,252,0.95)"); g.addColorStop(0.7, "rgba(96,160,222,0.8)"); g.addColorStop(1, "rgba(70,130,200,0)"); x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    return (tmJetDrop_ = new CanvasTexture(c));
  }
  function tm_jet(o) {
    o = o || {};
    const R0 = o.r == null ? 0.045 : o.r, NS = o.segs || 30, NX = 10, DROPS = o.drops !== false, g = new Group(); g.name = "tm-jet";
    const mk = (nx) => { const G = new BufferGeometry(), n = (NS + 1) * (nx + 1), idx = []; for (const [nm, w] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 4]]) G.setAttribute(nm, new Float32BufferAttribute(new Float32Array(n * w), w)); for (let i = 0; i < NS; i++) for (let k = 0; k < nx; k++) { const a = i * (nx + 1) + k, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } G.setIndex(idx); return G; };
    const tex = tm_jetTex_().clone(); tex.needsUpdate = true; tex.repeat.set(2, 1);
    const outG = mk(NX), outM = new MeshStandardMaterial({ map: tex, vertexColors: true, transparent: true, side: DoubleSide, roughness: 0.1, metalness: 0, emissive: 0x4f8fc8, emissiveIntensity: 0.3, emissiveMap: tex, depthWrite: false });
    const out = new Mesh(outG, outM); out.renderOrder = 5; out.frustumCulled = false; g.add(out);
    // הליבה: צינור צר ובהיר בתוך הזרם - נותנת לו גוף גם על רצפה בהירה
    const inG = mk(6), inM = new MeshBasicMaterial({ color: 0xf2f9ff, vertexColors: true, transparent: true, depthWrite: false });
    const core = new Mesh(inG, inM); core.renderOrder = 4; core.frustumCulled = false; g.add(core);
    const ND = DROPS ? (o.nDrops || 70) : 0, NFALL = Math.round(ND * 0.35), DP = []; let dpos = null; let q = 311; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let k = 0; k < ND; k++) DP.push({ a: rr() * 6.283, v: 0.35 + rr() * 0.9, h: 0.25 + rr() * 0.75, ph: rr(), sp: 1.5 + rr() * 1.5, o: rr() - 0.5, q: rr() - 0.5 });
    let pts = null;
    if (DROPS) { const dg = new BufferGeometry(); dg.setAttribute("position", new Float32BufferAttribute(new Float32Array(ND * 3), 3)); dpos = dg.attributes.position.array; pts = new Points(dg, new PointsMaterial({ map: tm_jetDrop_(), color: 0xffffff, size: R0 * (o.dropSize || 1.5), transparent: true, opacity: 0.95, depthWrite: false })); pts.renderOrder = 6; pts.frustumCulled = false; g.add(pts); }
    const SPL = (o.splash == null ? 1 : o.splash) * R0 * 7;   // כמה רחוק ניתזות הטיפות במקום הפגיעה
    const ring = (G, nx, i, cx, cy, cz, ax, ay, az, bx, by, bz, ra, rb, w, lump, split, v, wh, al, rad) => {
      const P = G.attributes.position.array, N = G.attributes.normal.array, U = G.attributes.uv.array, C = G.attributes.color.array;
      for (let k = 0; k <= nx; k++) {
        const gm = (k % nx) / nx * 6.28318, cg = Math.cos(gm), sg = Math.sin(gm);
        const m = rad * (1 + lump * (0.6 * Math.sin(w * 23 + gm * 2 + 1.7 * Math.sin(w * 8)) * Math.cos(gm * 3 - w * 11) + 0.4 * Math.sin(w * 41 + gm * 5) + 0.3 * Math.sin(w * 15 - gm)) + split * Math.cos(gm * 2 + w * 2.2));
        const n = i * (nx + 1) + k, ua = ra * m * cg, ub = rb * m * sg;
        P[n * 3] = cx + ax * ua + bx * ub; P[n * 3 + 1] = cy + ay * ua + by * ub; P[n * 3 + 2] = cz + az * ua + bz * ub;
        N[n * 3] = ax * cg + bx * sg; N[n * 3 + 1] = ay * cg + by * sg; N[n * 3 + 2] = az * cg + bz * sg;
        U[n * 2] = k / nx; U[n * 2 + 1] = v;
        C[n * 4] = 0.72 + 0.28 * wh; C[n * 4 + 1] = 0.86 + 0.14 * wh; C[n * 4 + 2] = 1; C[n * 4 + 3] = al;
      }
    };
    const set = (s) => {
      const A = s.from, B = s.to, t = s.t || 0, op = s.open == null ? 1 : Math.max(0, Math.min(1, s.open)), arc = s.arc || 0;
      if (op <= 0.002) { g.visible = false; return; }
      g.visible = true;
      const lo = s.closing ? 1 - op : 0, hi = s.closing ? 1 : op, dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, hl = Math.hypot(dx, dz), L = Math.hypot(hl, dy) || 1e-3;
      const Tf = Math.max(0.12, Math.sqrt(Math.abs(dy) / 5) * 0.55 + hl * 0.12);   // זמן הדרך מן הפייה, בקירוב - קובע את קצב הגבשושיות
      for (let i = 0; i <= NS; i++) {
        const u = i / NS, e = lo + (hi - lo) * u, fy = arc * e + (1 - arc) * e * e, cx = A.x + dx * e, cy = A.y + dy * fy, cz = A.z + dz * e;
        // המשיק, ושני צירים בניצב לו (בלי הקצאות)
        let tx = dx, ty = dy * (arc + 2 * (1 - arc) * e), tz = dz; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
        let ax = tz, ay = 0, az = -tx; let al2 = Math.hypot(ax, az); if (al2 < 1e-4) { ax = 1; az = 0; al2 = 1; } ax /= al2; az /= al2;
        const bx = ay * tz - az * ty, by = az * tx - ax * tz, bz = ax * ty - ay * tx;
        const w = e * Tf - t, far = e * L;   // far - המרחק מן הפייה
        const k1 = Math.min(1, far / (R0 * 7)), neck = 1 - 0.36 * k1 * k1 * (3 - 2 * k1) + 0.3 * Math.min(1, Math.max(0, far - R0 * 9) / (R0 * 22)), lump = 0.03 + 0.5 * Math.min(1, far / (R0 * 20)), split = 0.3 * Math.min(1, Math.max(0, far - R0 * 6) / (R0 * 14));
        // הקצוות: ראש המים שעוד לא הגיע - מעוגל; בסוף, על הידיים - מתרחב מעט; בסגירה - הזנב מתחדד
        let rad = 1; if (hi < 0.999) { const d = (1 - u) * NS; rad *= Math.min(1, Math.sqrt(d / 3)); } else rad *= 1 + 0.55 * Math.pow(u, 14);
        if (lo > 0.001) rad *= Math.min(1, Math.sqrt(u * NS / 4) + 0.02);
        const ra = R0 * neck * (1 + 0.25 * split), rb = R0 * neck * (1 - 0.3 * split), wh = Math.min(1, 0.15 + 0.75 * Math.min(1, far / (R0 * 20))), alp = Math.min(1, 0.74 + 0.2 * wh + 0.08 * Math.sin(w * 29));
        ring(outG, NX, i, cx, cy, cz, ax, ay, az, bx, by, bz, ra, rb, w, lump, split, -w * 1.6, wh, alp, rad);
        ring(inG, 6, i, cx, cy, cz, ax, ay, az, bx, by, bz, ra * 0.4, rb * 0.4, w + 0.4, lump * 0.8, 0, 0, 1, 0.22 + 0.4 * wh, rad);
      }
      for (const G of [outG, inG]) { G.attributes.position.needsUpdate = G.attributes.normal.needsUpdate = G.attributes.uv.needsUpdate = G.attributes.color.needsUpdate = true; }
      if (pts) {
        const hit = hi > 0.985;
        for (let k = 0; k < ND; k++) { const p = DP[k];
          if (k < NFALL) { const e = lo + (hi - lo) * ((p.ph + t / Tf * 0.8) % 1), fy = arc * e + (1 - arc) * e * e, sw = R0 * (1.2 + 3.2 * e * e); dpos[k * 3] = A.x + dx * e + p.o * sw; dpos[k * 3 + 1] = A.y + dy * fy + p.q * sw * 0.6; dpos[k * 3 + 2] = A.z + dz * e + p.q * sw; }
          else if (hit) { const u = (p.ph + t * p.sp) % 1, r = p.v * u * SPL; dpos[k * 3] = B.x + Math.cos(p.a) * r; dpos[k * 3 + 1] = B.y + p.h * 4 * u * (1 - u) * SPL * 0.55 - u * u * SPL * 0.5; dpos[k * 3 + 2] = B.z + Math.sin(p.a) * r; }
          else dpos[k * 3 + 1] = -1e4; }
        pts.geometry.attributes.position.needsUpdate = true;
      }
    };
    return { g, set, core, tube: out, drops: pts };
  }
  // שלולית רדודה על הרצפה: צורה לא סדירה שמתפשטת לאט, שקופה למחצה, עם שפה דקה ואדוות. o.r - הרדיוס כשהיא מלאה
  function tm_jetPuddle(o) {
    o = o || {};
    const R = o.r == null ? 0.6 : o.r, N = 44, g = new Group(); g.name = "tm-jet-puddle";
    const sd = o.seed || 0, rad = (a) => 1 + 0.17 * Math.sin(a * 2 + 0.7 + sd) + 0.11 * Math.sin(a * 3 + 2.1 + sd * 2) + 0.07 * Math.sin(a * 5 + 0.3) + 0.04 * Math.sin(a * 9 + 1.1);
    const pos = [0, 0, 0], col = [1, 1, 1, 0.62], idx = [];
    for (let j = 1; j <= 3; j++) for (let i = 0; i < N; i++) { const a = i / N * 6.28318, k = [0, 0.62, 0.9, 1][j], r = R * rad(a) * k; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); col.push(1, 1, 1, [0, 0.6, 0.5, 0][j]); }
    for (let i = 0; i < N; i++) { const i2 = (i + 1) % N; idx.push(0, 1 + i2, 1 + i); for (let j = 0; j < 2; j++) { const a = 1 + j * N + i, b = 1 + j * N + i2, c = a + N, d = b + N; idx.push(a, b, c, b, d, c); } }
    const G = new BufferGeometry(); G.setAttribute("position", new Float32BufferAttribute(pos, 3)); G.setAttribute("color", new Float32BufferAttribute(col, 4)); G.setIndex(idx); G.computeVertexNormals();
    const M = new MeshStandardMaterial({ color: 0x8fc0e6, vertexColors: true, transparent: true, roughness: 0.04, metalness: 0.25, emissive: 0x2b5f8c, emissiveIntensity: 0.22, depthWrite: false });
    const m = new Mesh(G, M); m.renderOrder = 3; g.add(m);
    const rings = [0, 1, 2].map(() => { const f = new Mesh(new RingGeometry(0.9, 1, 40, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0xf2f9ff, transparent: true, opacity: 0.3, depthWrite: false })); f.position.y = 0.003; f.renderOrder = 4; g.add(f); return f; });
    const set = (s) => {
      const k = Math.max(0, Math.min(1, s.grow == null ? 1 : s.grow)), t = s.t || 0;
      if (k <= 0.01) { g.visible = false; return; }
      g.visible = true; g.position.set(s.x, s.y, s.z); if (s.yaw != null) g.rotation.y = s.yaw;
      const e = 0.25 + 0.75 * Math.sqrt(k); m.scale.set(e, 1, e); M.opacity = Math.min(1, k * 4);
      for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1, f = rings[i], r = R * e * (0.08 + 0.5 * u); f.visible = s.rain !== false; f.scale.set(r, 1, r); f.material.opacity = 0.34 * Math.pow(1 - u, 1.4) * Math.min(1, u * 8) * Math.min(1, k * 4); if (s.rx != null) f.position.set(s.rx - s.x, 0.003, s.rz - s.z); }
    };
    return { g, set };
  }
