  // HOUSES: rishon
  // ===== THRONE_702 (shared/frag/throne-kit.js) - גוף כיסא שלמה, המעלות, המושב והמשענת. יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״ (אלמנטים שעוד אינם טבעיים).
  // עד כאן - תיבות חלקות. המידות, החומר והצורה (שש מעלות, ראש עגול, ידות) - כמו שהיו; הכרכובים, המסגרות, שפת המעלות והחרוזים - בחירת מודל
  // כרכוב לאורך מסלול: P - נקודות [x, z] (החוץ - הנורמל (-dz, dx) של כל קטע), prof - החתך [החוצה, למעלה] מלמטה למעלה; פינות במיטר
  function tm_moldPath(P, closed, prof, y, uvS) {
    const n = P.length, seg = closed ? n : n - 1, dir = [], pos = [], nor = [], uv = [], ix = [], U = uvS || 1;
    for (let i = 0; i < seg; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; dir.push([(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]); }
    const mit = (i) => { const a = dir[closed ? (i - 1 + seg) % seg : Math.max(0, i - 1)], b = dir[closed ? i % seg : Math.min(seg - 1, i)], mx = -a[1] - b[1], mz = a[0] + b[0], q = 2 / Math.max(0.15, mx * mx + mz * mz); return [mx * q, mz * q]; };
    const m = prof.length, sn = []; for (let j = 0; j < m - 1; j++) { const o = prof[j + 1][0] - prof[j][0], u = prof[j + 1][1] - prof[j][1], l = Math.hypot(o, u) || 1; sn.push([u / l, -o / l]); }
    const vn = (j, at) => { const a = sn[j], b = sn[j + at]; if (!b || a[0] * b[0] + a[1] * b[1] < 0.62) return a; const x = a[0] + b[0], q = a[1] + b[1], l = Math.hypot(x, q); return [x / l, q / l]; };
    const pl = [0]; for (let j = 1; j < m; j++) pl.push(pl[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
    for (let i = 0; i < seg; i++) {
      const A = P[i], B = P[(i + 1) % n], ma = mit(i), mb = mit(closed ? (i + 1) % n : i + 1), N = [-dir[i][1], dir[i][0]], L = dir[i][2];
      for (let j = 0; j < m - 1; j++) {
        const k = pos.length / 3, n0 = vn(j, -1), n1 = vn(j, 1);
        for (const [Q, mm, jj, nn, u] of [[A, ma, j, n0, 0], [B, mb, j, n0, L], [B, mb, j + 1, n1, L], [A, ma, j + 1, n1, 0]]) { pos.push(Q[0] + mm[0] * prof[jj][0], y + prof[jj][1], Q[1] + mm[1] * prof[jj][0]); nor.push(N[0] * nn[0], nn[1], N[1] * nn[0]); uv.push(u * U, pl[jj] * U); }
        ix.push(k, k + 1, k + 2, k, k + 2, k + 3);
      }
    }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  }
  // מסגרת על פנים: מלבן a×b סביב (0,0) במישור שהנורמל שלו N ו״ימינה״ שלו R; center - מקום המרכז. prof - [לתוך המישור החוצה, גובה מעל המישור]
  function tm_frameOn(a, b, prof, center, R, N) {
    const g = tm_moldPath([[-a / 2, -b / 2], [-a / 2, b / 2], [a / 2, b / 2], [a / 2, -b / 2]], true, prof, 0), r = new Vector3(...R), nn = new Vector3(...N), z = new Vector3().crossVectors(r, nn);
    return g.applyMatrix4(new Matrix4().makeBasis(r, nn, z).setPosition(...center));
  }
  function tm_throneTrim(o) {
    const { X, YT, top, bZ0, bZ1, BW, SW, ST, SR, zF, RW, RL, zD, DR, DH, sTop, BR, BYC, zDisc } = o, G = [], h = BW / 2, s = SW / 2, H = top - YT;
    const FR = [[0, 0], [0, 0.03], [-0.025, 0.055], [-0.06, 0.06], [-0.085, 0.04], [-0.1, 0.012], [-0.13, 0.012], [-0.14, 0.03], [-0.16, 0.03], [-0.17, 0]], fine = FR.map(([a, b]) => [a * 0.62, b * 0.62]);
    // בסיס וראש לגוף; ליד המעלות - בסיס צר
    G.push(tm_moldPath([[X + s, bZ1], [X + h, bZ1], [X + h, bZ0], [X - h, bZ0], [X - h, bZ1], [X - s, bZ1]], false, [[0.13, 0], [0.13, 0.19], [0.105, 0.225], [0.06, 0.25], [0.045, 0.3], [0, 0.33]], YT));
    G.push(tm_moldPath([[X + s, bZ1], [X + h, bZ1], [X + h, bZ0], [X - h, bZ0], [X - h, bZ1], [X - s, bZ1]], false, [[0, -0.31], [0.03, -0.28], [0.045, -0.23], [0.09, -0.18], [0.115, -0.125], [0.125, -0.1], [0.125, -0.02], [0.105, 0], [0, 0]], top));
    for (const q of [-1, 1]) { const A = [X + q * s, zF], B = [X + q * s, bZ1]; G.push(tm_moldPath(q > 0 ? [A, B] : [B, A], false, [[0.07, 0], [0.07, 0.13], [0.05, 0.16], [0.03, 0.2], [0, 0.22]], YT)); }
    // לוחות המסגרת: בצדי הגוף, מאחוריו, ובצדי המעלות (מן השנייה)
    for (const q of [-1, 1]) {
      G.push(tm_frameOn(3.86, 2.2, FR, [X + q * h, YT + 1.52, (bZ0 + bZ1) / 2], [0, 0, -q], [q, 0, 0]));
      for (let k = 2; k <= 6; k++) { const hh = k * SR - 0.52; if (hh > 0.3) G.push(tm_frameOn(ST - 0.3, hh, fine, [X + q * s, YT + 0.27 + hh / 2, zF - (k - 0.5) * ST], [0, 0, -q], [q, 0, 0])); }
    }
    for (const x of [-3.9, 0, 3.9]) G.push(tm_frameOn(3.4, 2.2, FR, [X + x, YT + 1.52, bZ0], [-1, 0, 0], [0, 0, -1]));
    // שפת כל מעלה (מן השנייה; הראשונה - ראש הכבש), וחזרתה בצדדים
    const NS = [[0, -0.16], [0.02, -0.145], [0.026, -0.11], [0.05, -0.095], [0.064, -0.055], [0.055, -0.018], [0.03, 0], [0, 0]];
    for (let k = 1; k <= 6; k++) { const z = zF - (k - 1) * ST, y = YT + k * SR; G.push(k === 1 ? tm_moldPath([[X - s, z - ST], [X - s, z]], false, NS, y) : tm_moldPath([[X - s, z - ST], [X - s, z], [X + s, z], [X + s, z - ST]], false, NS, y)); if (k === 1) G.push(tm_moldPath([[X + s, z], [X + s, z - ST]], false, NS, y)); }
    // פסי הטסים שעל הכבש
    { const L = Math.hypot(RL, SR), a = Math.atan2(SR, RL); for (let i = 1; i < 5; i++) { const t = i / 5; G.push(new BoxGeometry(RW - 0.2, 0.03, 0.05).rotateX(a).translate(X, YT + SR * (1 - t) + 0.006, zF + RL * t)); } for (const q of [-1, 1]) G.push(new BoxGeometry(0.1, 0.07, L).rotateX(a).translate(X + q * (RW / 2 - 0.05), YT + SR / 2 + 0.02, zF + RL / 2)); }
    // מקום המושב העגול: בסיס וראש; והמושב: מסגרת בפניו ובצדיו
    G.push(new LatheGeometry([[DR + 0.12, 0], [DR + 0.12, 0.1], [DR + 0.09, 0.135], [DR + 0.045, 0.15], [DR + 0.035, 0.19], [DR, 0.21]].map((q) => new Vector2(q[0], q[1])), 56).translate(X, top, zD), new LatheGeometry([[DR, DH - 0.2], [DR + 0.03, DH - 0.18], [DR + 0.045, DH - 0.13], [DR + 0.08, DH - 0.1], [DR + 0.09, DH - 0.02], [DR + 0.07, DH], [DR - 0.01, DH]].map((q) => new Vector2(q[0], q[1])), 56).translate(X, top, zD));
    const sy = top + DH, sz = zD + 0.1; G.push(tm_frameOn(1.7, 0.66, fine, [X, sy + 0.425, sz + 0.65], [1, 0, 0], [0, 0, 1])); for (const q of [-1, 1]) G.push(tm_frameOn(1.1, 0.66, fine, [X + q * 0.95, sy + 0.425, sz], [0, 0, -q], [q, 0, 0]));
    G.push(tm_moldPath([[X - 0.95, sz - 0.65], [X - 0.95, sz + 0.65], [X + 0.95, sz + 0.65], [X + 0.95, sz - 0.65]], true, [[0, -0.09], [0.03, -0.075], [0.045, -0.04], [0.03, -0.008], [0, 0]], sTop));
    // הדום הרגליים: כרכוב ורגליים
    { const z = zD + 1.3, y = sy; G.push(tm_moldPath([[X - 0.65, z - 0.3], [X - 0.65, z + 0.3], [X + 0.65, z + 0.3], [X + 0.65, z - 0.3]], true, [[0, -0.1], [0.03, -0.085], [0.05, -0.045], [0.035, -0.006], [0, 0]], y + 0.3), tm_moldPath([[X - 0.65, z - 0.3], [X - 0.65, z + 0.3], [X + 0.65, z + 0.3], [X + 0.65, z - 0.3]], true, [[0.05, 0], [0.05, 0.05], [0.025, 0.08], [0, 0.09]], y)); }
    // המשענת העגולה: שתי טבעות דקות וביניהן שורת חרוזים, וטבעת פנימית
    G.push(new TorusGeometry(BR - 0.19, 0.016, 6, 80).translate(X, BYC, zDisc), new TorusGeometry(BR - 0.42, 0.012, 6, 72).translate(X, BYC, zDisc)); const nb = 60; for (let i = 0; i < nb; i++) { const a = 2 * Math.PI * i / nb; G.push(new SphereGeometry(0.036, 7, 4, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(X + (BR - 0.105) * Math.cos(a), BYC + (BR - 0.105) * Math.sin(a), zDisc)); }
    // הידות: עמוד חרוט לכל יד, וטבעות על מוט היד
    for (const q of [-1, 1]) { const x = X + q * 1.05; G.push(new LatheGeometry([[0.13, 0], [0.13, 0.05], [0.085, 0.09], [0.07, 0.14], [0.1, 0.22], [0.115, 0.32], [0.085, 0.44], [0.066, 0.5], [0.09, 0.54], [0.066, 0.58], [0.062, 1.18], [0.09, 1.23], [0.066, 1.28], [0.1, 1.38], [0.08, 1.45]].map((p) => new Vector2(p[0], p[1])), 16).translate(x, sTop - 0.85, zD + 0.7)); for (const z of [-0.5, 0.5, 0.76]) G.push(new TorusGeometry(0.078, 0.02, 6, 16).translate(x, sTop + 0.6, zD + z)); }
    for (let i = 0; i < G.length; i++) { const g = G[i]; if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); }
    return tm_mgI(G);
  }
  // שן מלוטשת (״כסא שן גדול״): לוחות צמודים, בכל אחד סיבים דקים מצטלבים, ובין הלוחות תפר דק
  function tm_ivoryTex() {
    if (tm_ivoryTex.T) return tm_ivoryTex.T;
    const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d"); x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 6; k++) {
      const x0 = Math.round(k * S / 6), w = Math.round(S / 6), t = hash(k * 7.3); x.save(); x.beginPath(); x.rect(x0, 0, w, S); x.clip(); x.fillStyle = "rgba(" + (236 + t * 14 | 0) + "," + (230 + t * 14 | 0) + "," + (212 + t * 16 | 0) + ",0.5)"; x.fillRect(x0, 0, w, S);
      x.lineWidth = 1; for (let i = -S; i < 2 * S; i += 7) { const a = 0.05 + 0.05 * hash(i * 1.7 + k); x.strokeStyle = "rgba(170,150,112," + a.toFixed(3) + ")"; x.beginPath(); x.moveTo(x0, i); x.quadraticCurveTo(x0 + w / 2, i + 34 + 16 * t, x0 + w, i + 8); x.stroke(); x.beginPath(); x.moveTo(x0, i); x.quadraticCurveTo(x0 + w / 2, i - 30 - 12 * t, x0 + w, i + 4); x.stroke(); }
      x.restore(); x.fillStyle = "rgba(120,98,62,0.55)"; x.fillRect(x0, 0, 1.6, S); x.fillStyle = "rgba(255,255,255,0.7)"; x.fillRect(x0 + 2, 0, 1.4, S);
    }
    const T = new CanvasTexture(c); T.colorSpace = SRGBColorSpace; T.wrapS = T.wrapT = RepeatWrapping; T.anisotropy = 8; return (tm_ivoryTex.T = T);
  }
  // ===== THRONE_702 END
