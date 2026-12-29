  // ===== RAY_TREE_800 (shared/frag/ray-tree.js) - קרן אל רשת גדולה: רק המשולשים שבדרכה. יוני, 29.12.2026, 19:35: ״במעבר למצב הליכה... בהליכה עצמה איטית״ =====
  // ההליכה, חיפוש הרצפה והמצלמה שולחים קרניים אל הגופים, ו־three.js בודק בכל קרן את כל המשולשים של כל גוף שהקרן נכנסת אל תיבתו. מאז שנוספו הבתים, הסלעים והאנשים יש רשתות של עשרות אלפי משולשים.
  // כאן: לכל רשת גדולה עץ של תיבות, שנבנה פעם אחת (בקרן השנייה אליה, ושוב אם הרשת השתנתה), והבדיקה עצמה - אותה בדיקה של three.js, על המשולשים שהתיבות שלהם בדרך הקרן ולפי סדרם. לכן אותן פגיעות
  // בדיוק, באותו סדר. window.__tmNoRayTree = true - בלי
  {
    const MIN = 360, LEAF = 6, TREES = new WeakMap(), own = Mesh.prototype._computeIntersections, st = new Int32Array(256), S = { on: true, built: 0, ms: 0, casts: 0, tris: 0 }; let out = new Int32Array(1024);
    const build = (P, I, n) => {
      const t0 = performance.now(), tb = new Float32Array(n * 6), ids = new Int32Array(n), c = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
      let ex = 0; for (let i = 0; i < n; i++) { const a = (I ? I[i * 3] : i * 3) * 3, b = (I ? I[i * 3 + 1] : i * 3 + 1) * 3, d = (I ? I[i * 3 + 2] : i * 3 + 2) * 3; ids[i] = i; for (let k = 0; k < 3; k++) { const x = P[a + k], y = P[b + k], z = P[d + k], lo = x < y ? (x < z ? x : z) : y < z ? y : z, hi = x > y ? (x > z ? x : z) : y > z ? y : z; tb[i * 6 + k] = lo; tb[i * 6 + 3 + k] = hi; c[k][i] = (lo + hi) / 2; const m = Math.max(Math.abs(lo), Math.abs(hi)); if (!(m < 1e9)) return null; if (m > ex) ex = m; } }
      const pad = ex * 2e-6 + 1e-6, B = [], C = [], stack = [0, 0, n]; B.push(0, 0, 0, 0, 0, 0); C.push(0, 0);
      while (stack.length) {
        const e = stack.pop(), s = stack.pop(), q = stack.pop(); let a0 = 1e30, a1 = 1e30, a2 = 1e30, b0 = -1e30, b1 = -1e30, b2 = -1e30; const lo = [1e30, 1e30, 1e30], hi = [-1e30, -1e30, -1e30];
        for (let i = s; i < e; i++) { const t = ids[i], j = t * 6; if (tb[j] < a0) a0 = tb[j]; if (tb[j + 1] < a1) a1 = tb[j + 1]; if (tb[j + 2] < a2) a2 = tb[j + 2]; if (tb[j + 3] > b0) b0 = tb[j + 3]; if (tb[j + 4] > b1) b1 = tb[j + 4]; if (tb[j + 5] > b2) b2 = tb[j + 5]; for (let k = 0; k < 3; k++) { const v = c[k][t]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; } }
        const w = q * 6; B[w] = a0 - pad; B[w + 1] = a1 - pad; B[w + 2] = a2 - pad; B[w + 3] = b0 + pad; B[w + 4] = b1 + pad; B[w + 5] = b2 + pad;
        const d0 = hi[0] - lo[0], d1 = hi[1] - lo[1], d2 = hi[2] - lo[2], ax = d0 >= d1 && d0 >= d2 ? 0 : d1 >= d2 ? 1 : 2, big = Math.max(d0, d1, d2);
        if (e - s <= LEAF || !(big > 0)) { C[q * 2] = ~s; C[q * 2 + 1] = e - s; continue; }
        const mid = (lo[ax] + hi[ax]) / 2, K = c[ax]; let i = s, j = e - 1; while (i <= j) { if (K[ids[i]] < mid) i++; else { const t = ids[i]; ids[i] = ids[j]; ids[j] = t; j--; } } if (i === s || i === e) i = (s + e) >> 1;
        const l = B.length / 6; B.push(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0); C.push(0, 0, 0, 0); C[q * 2] = l; C[q * 2 + 1] = 0; stack.push(l, s, i, l + 1, i, e);
      }
      S.built++; S.ms += performance.now() - t0; return { B: new Float32Array(B), C: new Int32Array(C), ids };
    };
    const treeOf = (g, p, ix, n) => {
      let r = TREES.get(g); if (!r) TREES.set(g, (r = { p: null, pv: -1, ix: null, iv: -1, n: 0, T: null, asks: 0, bad: 0 }));
      if (r.p !== p || r.pv !== p.version || r.ix !== ix || ix && r.iv !== ix.version || r.n !== n) { if (r.T) r.bad++; r.p = p; r.pv = p.version; r.ix = ix; r.iv = ix ? ix.version : -1; r.n = n; r.T = null; r.asks = 0; }
      if (r.T) return r.T; if (r.bad > 3 || ++r.asks < 2) return null;   // (רשת שמשתנה תמיד - כרגיל)
      return (r.T = build(p.array, ix && ix.array, n) || (r.bad = 9, null));
    };
    // המשולשים שתיבותיהם בדרך הקרן, לפי סדרם ברשת
    const along = (T, r) => {
      const B = T.B, C = T.C, o = r.origin, d = r.direction, ox = o.x, oy = o.y, oz = o.z, fx = Math.abs(d.x) < 1e-12, fy = Math.abs(d.y) < 1e-12, fz = Math.abs(d.z) < 1e-12, ix = 1 / d.x, iy = 1 / d.y, iz = 1 / d.z; let sp = 1, m = 0; st[0] = 0;
      while (sp) {
        const q = st[--sp], w = q * 6; let t0 = 0, t1 = Infinity;
        if (fx) { if (ox < B[w] || ox > B[w + 3]) continue; } else { let a = (B[w] - ox) * ix, b = (B[w + 3] - ox) * ix; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
        if (fy) { if (oy < B[w + 1] || oy > B[w + 4]) continue; } else { let a = (B[w + 1] - oy) * iy, b = (B[w + 4] - oy) * iy; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
        if (fz) { if (oz < B[w + 2] || oz > B[w + 5]) continue; } else { let a = (B[w + 2] - oz) * iz, b = (B[w + 5] - oz) * iz; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
        const l = C[q * 2]; if (l >= 0) { if (sp > 250) return -1; st[sp++] = l; st[sp++] = l + 1; continue; }
        const s = ~l, n = C[q * 2 + 1]; if (m + n > out.length) { const O = new Int32Array(out.length * 2 + n); O.set(out); out = O; } for (let i = 0; i < n; i++) out[m++] = T.ids[s + i];
      }
      if (m > 1) out.subarray(0, m).sort(); return m;
    };
    Mesh.prototype._computeIntersections = function (rc, hits, ray) {
      const g = this.geometry, p = g && g.attributes && g.attributes.position, ix = g && g.index, dr = g && g.drawRange, m = this.material;
      if (!S.on || window.__tmNoRayTree === true || !p || !m || Array.isArray(m) || this.isSkinnedMesh || this.isBatchedMesh || p.isInterleavedBufferAttribute || p.itemSize !== 3 || p.normalized || !p.array || dr.start !== 0 || g.morphAttributes.position && g.morphAttributes.position.length || this.getVertexPosition !== Mesh.prototype.getVertexPosition) return own.call(this, rc, hits, ray);
      const cnt = ix ? ix.count : p.count, n = Math.floor(cnt / 3); if (n < MIN || dr.count < cnt) return own.call(this, rc, hits, ray);
      const T = treeOf(g, p, ix, n), k = T ? along(T, ray) : -1; if (k < 0) return own.call(this, rc, hits, ray);
      S.casts++; S.tris += k; const c0 = dr.count; try { for (let i = 0; i < k; i++) { dr.start = out[i] * 3; dr.count = 3; own.call(this, rc, hits, ray); } } finally { dr.start = 0; dr.count = c0; }
    };
    S.own = own; window.__rayTree = S;
  }
