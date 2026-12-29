  // ===== מנוע 7.0.2 (יוני, 27.12.2026: ״אפשר להוסיף שיפורי מנוע?״) =====
  // OCCLUDE_702: לא לצייר מה שאי אפשר לראות. נמדד: מי שהולך בעזרה מצייר 1,029 גופים, ונראים מהם 55; בהיכל - 420, ונראים 23. השאר מאחורי קירות.
  // הגופים הקטנים (עד 34 אמות) שעומדים במקומם, והתוויות, מקובצים לתאים של 26 אמות; הגדולים (כתלים, תקרות, שורות עמודים) - עם מי שתופס בערך אותו מקום.
  // אחרי שהאטומים צוירו, כרטיס המסך נשאל על התיבה של כל תא: האם נקודה כלשהי שלה נראית?
  // (שאילתת הסתרה של WebGL2; התיבה אינה נראית ואינה משנה דבר בתמונה). תא שפעמיים ברציפות לא נראה - גופיו אינם נשלחים לציור, עד שהתיבה שלו נראית שוב.
  // בטוח: קיר שנעשה שקוף, שער שנפתח או קיר שהוסר אינם מסתירים (הם אינם במפת העומק); התיבה מוגדלת לפי מהירות העין; תא שהעין בתוכו או שנכנס עכשיו לשדה הראייה
  // מצויר; גוף שזז יוצא מן התא ומצויר תמיד. נוגע רק בציור עצמו: visible של הגופים, הצל, הקרניים והלחיצות - כמו שהיו. window.__tmNoOcc = true - בלי
  // AUTO_LOD_702 (יוני, 27.12.2026: ״רק שלא יפגע במהירות ובאיכות הצפיה״): גוף מפורט שרחוק מן העין מצויר ברשת דלילה יותר, ורק כשההבדל קטן מנקודה אחת של המסך; ובמפת הצל - כשהוא קטן מנקודה
  // של המפה. הרשת הדלילה נעשית לבדה מן המפורטת, בזמן פנוי ובמנות קטנות: קודקודים שקרובים זה לזה פחות מנקודה מתאחדים אל החיצון שבהם (שהמתאר לא יתכווץ, ושלא ייפתח סדק בין פאות). לא נוגע
  // בלחיצות, בהליכה ובגוף עצמו - רק בציור. גוף שהשטח שלו משתנה כשמדללים אותו (עלים, דשא, סבכה), גוף שקוף וגוף שהרשת שלו משתנה - אינם מדוללים. window.__tmNoLod = true - בלי
  var ent_alod = (() => {
    const F = [1.7, 3.2, 6.5, 13, 26], FS = [0.03, 0.06, 0.12, 0.25, 0.5], A = { on: true, q: [], sw: [], made: 0, swapped: 0, saved: 0, tiny: 0, px: 0, busy: false, sh: 0, fr: null, tx: 0, movedAt: -1e9, Q: 0.95, QS: 0.8 }, R = new WeakMap(), v = new Vector3(), last = new Vector3(1e9, 0, 0); let job = null;
    const recOf = (g, sh) => {   // הרשומה של הרשת: מידת הפירוט, ודרגות הדילול. C - גודל התא בכל דרגה: ברשת רגילה לפי הפירוט שלה; בגוש של מפת הצל (כתלים וכלים יחד) - מידות קבועות
      let r = R.get(g); if (r !== undefined) return r;
      const p = g.attributes.position, ix = g.index, n = (ix ? ix.count : p ? p.count : 0) / 3; r = null;
      const plain = p && !p.isInterleavedBufferAttribute && p.itemSize === 3 && !g.isInstancedBufferGeometry && !(g.morphAttributes && g.morphAttributes.position) && g.drawRange.start === 0 && !(isFinite(g.drawRange.count) && g.drawRange.count < n * 3) && g.groups.length < 2;
      if (plain && n >= 40 && p.count <= (sh ? 900000 : 400000)) {
        let e = 0, a = 0; const s = Math.max(1, Math.floor(n / 1500)); let m = 0; const P = p.array, I = ix && ix.array;
        for (let t = 0; t < n; t += s) { const i = (I ? I[t * 3] : t * 3) * 3, j = (I ? I[t * 3 + 1] : t * 3 + 1) * 3, k = (I ? I[t * 3 + 2] : t * 3 + 2) * 3, x1 = P[j] - P[i], y1 = P[j + 1] - P[i + 1], z1 = P[j + 2] - P[i + 2], x2 = P[k] - P[i], y2 = P[k + 1] - P[i + 1], z2 = P[k + 2] - P[i + 2]; const q = Math.hypot(y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2); a += q; e += Math.sqrt(q); m++; }
        if (m && e > 0 && a > 0) r = { n, e: e / m, C: sh ? FS : F.map((f) => (f * e) / m), sh, ver: p.version, L: F.map(() => undefined) };   // e - שורש כפל השטח של משולש ממוצע
      }
      if (r) { const rr = r; g.addEventListener("dispose", () => { for (const G of rr.L) if (G) G.dispose(); R.delete(g); }); }
      R.set(g, r); return r;
    };
    const make = function* (g, r, k) {   // דרגה k: תאים של C[k]. נעצרת כל כמה אלפי קודקודים, שהציור לא יתעכב
      const p = g.attributes.position, nA = g.attributes.normal, ix = g.index, P = p.array, N = nA && !nA.isInterleavedBufferAttribute && nA.itemSize === 3 ? nA.array : null, I = ix && ix.array, c = r.C[k], V = p.count, T = r.n * 3, NEXT = 6000;
      let x0 = 1e30, y0 = 1e30, z0 = 1e30, x1 = -1e30, y1 = -1e30, z1 = -1e30; for (let i = 0; i < V * 3; i += 3) { const a = P[i], b = P[i + 1], d = P[i + 2]; if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b; if (d < z0) z0 = d; if (d > z1) z1 = d; }
      const ny = Math.floor((y1 - y0) / c) + 2, nz = Math.floor((z1 - z0) / c) + 2; if (!((Math.floor((x1 - x0) / c) + 2) * ny * nz < 8e15)) return null; x0 -= c * 0.31; y0 -= c * 0.43; z0 -= c * 0.37;   // (הרשת מוסטת: שפאות עגולות במספר לא ייפלו על גבול התא)
      const cell = new Int32Array(V), M = new Map(), cN = []; yield;
      // נתונים נוספים שהציור עצמו משתמש בהם (איזה איבר זז, שלב התנועה): קודקודים מתאחדים רק כשהם שווים בהם, שיד לא תידבק לבגד בזמן תנועה
      const X = Object.keys(g.attributes).filter((q) => !/^(position|normal|tangent|color|uv\d*)$/.test(q)).map((q) => g.attributes[q]).filter((q) => !q.isInstancedBufferAttribute && !q.isInterleavedBufferAttribute), SG = new Map(); if (X.length && !((Math.floor((x1 - x0) / c) + 2) * (ny + 1) * (nz + 1) < 2e12)) return null;
      for (let i = 0; i < V; i++) { const j = i * 3; let key = (Math.floor((P[j] - x0) / c) * (ny + 1) + Math.floor((P[j + 1] - y0) / c)) * (nz + 1) + Math.floor((P[j + 2] - z0) / c);
        if (X.length) { let h = 7; for (const q of X) for (let u = 0; u < q.itemSize; u++) h = (h * 31 + Math.round(q.array[i * q.itemSize + u] * 16)) % 9007199254; let w = SG.get(h); if (w === undefined) { w = SG.size; if (w > 4000) return null; SG.set(h, w); } key = key * 4096 + w; }
        let q = M.get(key); if (q === undefined) { q = cN.length / 3; M.set(key, q); cN.push(0, 0, 0); } cell[i] = q; if (N) { cN[q * 3] += N[j]; cN[q * 3 + 1] += N[j + 1]; cN[q * 3 + 2] += N[j + 2]; } if (i % NEXT === NEXT - 1) yield; }
      M.clear(); const C = cN.length / 3; if (!r.sh && C * 2 > r.n * 0.62 && C > V * 0.7) return null;
      const top = new Float32Array(C).fill(-1e30), at = new Int32Array(C); for (let i = 0; i < V; i++) { const j = i * 3, q = cell[i], s = cN[q * 3] * P[j] + cN[q * 3 + 1] * P[j + 1] + cN[q * 3 + 2] * P[j + 2]; if (s > top[q]) { top[q] = s; at[q] = i; } } yield;   // הקודקוד החיצון שבתא
      const id = new Int32Array(C * 6).fill(-1), vid = new Int32Array(V), rep = [], S = [];   // בכל תא - קודקוד אחד לכל צד שהפאות פונות אליו (שהפינות יישארו חדות)
      for (let i = 0; i < V; i++) { const j = i * 3; let o = 0; if (N) { const a = Math.abs(N[j]), b = Math.abs(N[j + 1]), d = Math.abs(N[j + 2]); o = a >= b && a >= d ? (N[j] > 0 ? 0 : 1) : b >= d ? (N[j + 1] > 0 ? 2 : 3) : N[j + 2] > 0 ? 4 : 5; } const w = cell[i] * 6 + o; let q = id[w]; if (q < 0) { q = id[w] = rep.length; rep.push(i); S.push(0, 0, 0); } if (N) { S[q * 3] += N[j]; S[q * 3 + 1] += N[j + 1]; S[q * 3 + 2] += N[j + 2]; } vid[i] = q; if (i % NEXT === NEXT - 1) yield; }
      const out = [], seen = new Set(), big = rep.length + 1; let a0 = 0, a1 = 0;
      for (let t = 0; t < T; t += 3) {
        const i = I ? I[t] : t, j = I ? I[t + 1] : t + 1, l = I ? I[t + 2] : t + 2, x = P[j * 3] - P[i * 3], y = P[j * 3 + 1] - P[i * 3 + 1], z = P[j * 3 + 2] - P[i * 3 + 2], X = P[l * 3] - P[i * 3], Y = P[l * 3 + 1] - P[i * 3 + 1], Z = P[l * 3 + 2] - P[i * 3 + 2]; a0 += Math.hypot(y * Z - z * Y, z * X - x * Z, x * Y - y * X);
        if (t % (NEXT * 3) === 0 && t) yield; const u = cell[i], w = cell[j], h = cell[l]; if (u === w || w === h || u === h) continue;
        let a = vid[i], b = vid[j], d = vid[l]; while (a > b || a > d) { const s = a; a = b; b = d; d = s; } const key = (a * big + b) * big + d; if (seen.has(key)) continue; seen.add(key); out.push(a, b, d);
        const A1 = at[u] * 3, B1 = at[w] * 3, D1 = at[h] * 3, x2 = P[B1] - P[A1], y2 = P[B1 + 1] - P[A1 + 1], z2 = P[B1 + 2] - P[A1 + 2], X2 = P[D1] - P[A1], Y2 = P[D1 + 1] - P[A1 + 1], Z2 = P[D1 + 2] - P[A1 + 2]; a1 += Math.hypot(y2 * Z2 - z2 * Y2, z2 * X2 - x2 * Z2, x2 * Y2 - y2 * X2);
      }
      if (!out.length || out.length > T * (r.sh ? 0.85 : 0.62) || a1 < a0 * 0.9 || a1 > a0 * 1.25) return null; yield;   // (השטח השתנה: עלווה, דשא, חוטים)
      const n = rep.length, np = new Float32Array(n * 3), nn = N ? new Float32Array(n * 3) : null;
      for (let q = 0; q < n; q++) { const w = at[cell[rep[q]]] * 3; np[q * 3] = P[w]; np[q * 3 + 1] = P[w + 1]; np[q * 3 + 2] = P[w + 2]; if (nn) { const h = Math.hypot(S[q * 3], S[q * 3 + 1], S[q * 3 + 2]); if (h > 1e-6) { nn[q * 3] = S[q * 3] / h; nn[q * 3 + 1] = S[q * 3 + 1] / h; nn[q * 3 + 2] = S[q * 3 + 2] / h; } else { const j = rep[q] * 3; nn[q * 3] = N[j]; nn[q * 3 + 1] = N[j + 1]; nn[q * 3 + 2] = N[j + 2]; } } }
      const G = new BufferGeometry(); G.setAttribute("position", new Float32BufferAttribute(np, 3)); if (nn) G.setAttribute("normal", new Float32BufferAttribute(nn, 3));
      for (const nm of Object.keys(g.attributes)) { if (nm === "position" || nm === "normal" && nn) continue; const q = g.attributes[nm]; if (q.isInstancedBufferAttribute) { G.setAttribute(nm, q); continue; } if (q.isInterleavedBufferAttribute) return null; const s = q.itemSize, B = new q.array.constructor(n * s); for (let i = 0; i < n; i++) for (let u = 0; u < s; u++) B[i * s + u] = q.array[rep[i] * s + u]; G.setAttribute(nm, new BufferAttribute(B, s, q.normalized)); }
      G.setIndex(n > 65535 ? new Uint32BufferAttribute(out, 1) : new Uint16BufferAttribute(out, 1)); if (g.boundingSphere) G.boundingSphere = g.boundingSphere.clone(); if (g.boundingBox) G.boundingBox = g.boundingBox.clone(); G.name = g.name; G.__tris = out.length / 3; A.made++; return G;
    };
    const pump = () => {
      A.busy = false; const t0 = performance.now(), slice = t0 - A.movedAt < 250 ? 2.5 : 9;   // (בזמן תנועה - מעט מאוד)
      for (;;) {
        if (!job) { const q = A.q.shift(); if (!q) break; const [g, r, k] = q; if (r.L[k] !== null || g.attributes.position.version !== r.ver) continue; job = { it: make(g, r, k), r, k }; }
        let s; try { s = job.it.next(); } catch (_) { s = { done: true, value: null }; }
        if (s.done) { job.r.L[job.k] = s.value || false; job = null; }
        if (performance.now() - t0 > slice) break;
      }
      if (job || A.q.length) { A.busy = true; setTimeout(pump, 24); } else if (typeof ctx.requestRender === "function") ctx.requestRender();
    };
    const want = (g, r, k) => { r.L[k] = null; A.q.push([g, r, k]); if (!A.busy) { A.busy = true; setTimeout(pump, 60); } };
    // רשומת הגוף: הרשת, קנה המידה הגדול ביותר, והאם הוא מתאים
    const join = (o) => {
      const m = o.material, g = o.geometry; o.__al = null; if (!o.isMesh || o.isSkinnedMesh || o.isBatchedMesh || !g || !g.attributes || !g.attributes.position || !m || Array.isArray(m) || m.transparent || m.alphaTest > 0 || m.wireframe || o.userData.noLod || o.morphTargetInfluences && o.morphTargetInfluences.length) return null;
      const n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); if (n < 1200) return null; const r = recOf(g, !!o.userData.tmShadowProxy); if (!r) return null; let s = 1;
      if (o.isInstancedMesh) { const M = o.instanceMatrix.array, c = Math.min(o.count, 400), st = Math.max(1, Math.floor(o.count / c)); s = 0; for (let i = 0; i < o.count; i += st) { const j = i * 16; s = Math.max(s, M[j] * M[j] + M[j + 1] * M[j + 1] + M[j + 2] * M[j + 2], M[j + 4] * M[j + 4] + M[j + 5] * M[j + 5] + M[j + 6] * M[j + 6], M[j + 8] * M[j + 8] + M[j + 9] * M[j + 9] + M[j + 10] * M[j + 10]); } s = Math.sqrt(s) || 1; }
      return (o.__al = { g, r, s });
    };
    A.begin = () => {
      A.swapped = A.saved = A.tiny = 0; A.sh = 0; const h = renderer.domElement.height || 900; A.px = A.on && window.__tmNoLod !== true && camera.isPerspectiveCamera ? 2 / (camera.projectionMatrix.elements[5] * h) : 0; A.E = camera.position;
      if (last.distanceToSquared(A.E) > 1e-6) { last.copy(A.E); A.movedAt = performance.now(); }
    };
    // במפת הצל: גודל נקודה של המפה, לפי האור שמצייר עכשיו (השמש, או המפה הקרובה)
    A.shadow = () => { A.back(); A.sh = A.px > 0 ? 1 : 0; A.fr = null; };
    const texel = (fr2) => { A.fr = fr2; A.tx = 0; for (const L of [sun, ent_near.light]) if (L && L.shadow && L.shadow._frustum === fr2 && L.shadow.camera.isOrthographicCamera) A.tx = Math.abs(L.shadow.camera.right - L.shadow.camera.left) / L.shadow.mapSize.x; };
    // הגוף נמצא בשדה הראייה (של העין, או של האור). ← האם לצייר אותו, ובאיזו רשת:
    // TINY_702: גוף שכולו קטן מנקודה אחת של המסך (או מפחות מנקודה של מפת הצל) אינו מצויר: כלי קטן בתוך לשכה, במבט על כל הר הבית. __md - פרט דק שמצויר רק עד מרחק זה מן העין;
    // __sg - צורה פשוטה שמטילה את הצל במקום הגוף
    A.pick = (o, fr2) => {
      let g = o.geometry; const b = o.isInstancedMesh ? o.boundingSphere : g.boundingSphere; if (!b || !A.px) return true;
      const e = o.matrixWorld.elements, sc = Math.sqrt(Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10])), rd = b.radius * sc; let c;
      if (fr2) {
        if (fr2 !== A.fr) texel(fr2); if (!A.tx) return true; if (rd < A.tx * 0.3) { A.tiny++; return false; } c = A.tx * A.QS;
        if (o.__sg) { if (g !== o.__sg) { A.sw.push(o, g); o.geometry = o.__sg; } return true; }
      } else {
        v.copy(b.center).applyMatrix4(o.matrixWorld); const d = v.distanceTo(A.E); if (rd < d * A.px * 0.42 || o.__md > 0 && d - rd > o.__md) { A.tiny++; return false; }
        if (d - rd < 6) return true; c = (d - rd) * A.px * A.Q;
      }
      let a = o.__al; if (a === null) return true; if (a === undefined) { a = join(o); if (!a) return true; } const r = a.r;
      if (fr2 && a.at !== undefined && L2(o, a)) g = a.g;
      if (a.g !== g) { o.__al = undefined; return true; } if (g.attributes.position.version !== r.ver) { o.__al = null; R.set(g, null); return true; }
      c /= sc * a.s; if (c < r.C[0]) return true; let k = r.C.length - 1; while (r.C[k] > c) k--;   // הדרגה הדלילה ביותר שהתא שלה קטן מנקודה אחת
      for (; k >= 0; k--) { const G = r.L[k]; if (G) { o.geometry = G; a.at = A.sw.length; A.sw.push(o, g); if (!fr2) { A.swapped++; A.saved += (r.n - G.__tris) * (o.isInstancedMesh ? o.count : 1); } return true; } if (G === undefined) want(g, r, k); }
      return true;
    };
    // (שתי מפות צל זו אחר זו: הגוף חוזר לרשת שלו לפני שבוחרים לו רשת למפה השנייה)
    const L2 = (o, a) => { const i = a.at; if (A.sw[i] !== o || !A.sw[i + 1]) return false; o.geometry = A.sw[i + 1]; A.sw[i] = A.sw[i + 1] = null; return true; };
    A.back = () => { const L = A.sw; for (let i = 0; i < L.length; i += 2) if (L[i]) L[i].geometry = L[i + 1]; L.length = 0; };
    window.__alod = A; return A;
  })();
  var ent_occ = (() => {
    const gl = renderer.getContext(), TG = gl.ANY_SAMPLES_PASSED_CONSERVATIVE, OK = typeof gl.createQuery === "function" && !!TG;
    const S = { ok: OK, pass: false, cells: new Map(), list: [], queue: [], later: [], laterAt: 0, frame: 0, hid: 0, asked: 0, moved: 0, skipped: 0, lastEye: new Vector3(1e9, 0, 0), lastQ: new Quaternion(), lastFov: 0 };
    if (!OK) return Object.assign(S, { begin() {}, shadowStart() {}, shadowEnd() {}, end() {} });
    const CELL = 26, CY = 22, BIG = 34, HUGE = 620, G = new Group(), geo = new BoxGeometry(1, 1, 1), mat = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide, fog: false, toneMapped: false });
    mat.name = "tmOccBox"; G.name = "tmOccBoxes"; G.visible = false; G.matrixAutoUpdate = false; G.userData.noWarp = G.userData.noPick = true; scene.add(G);
    const b = new Box3(), v = new Vector3(), sz = new Vector3(), fr = new Frustum(), pm = new Matrix4();
    const classify = (o) => {   // ← תא, או null: מצויר תמיד
      const m = o.material, g = o.geometry; let k;
      if (!m || !(o.isMesh || o.isSprite) || !o.frustumCulled || o.matrixWorldAutoUpdate === false || o.isSkinnedMesh || o.isBatchedMesh || o.isMesh && (!g || !g.attributes || !g.attributes.position)) return null;
      if (!o.isSprite && o.onBeforeRender !== Object3D.prototype.onBeforeRender || o.onAfterRender !== Object3D.prototype.onAfterRender || o.userData.tmShadowProxy || o.parent === G) return null;
      for (const q of Array.isArray(m) ? m : [m]) if (!q || q.depthTest === false) return null;
      if (o.isSprite) { const e = o.matrixWorld.elements, h = 0.75 * Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6])) + 0.5; if (!(h < 16)) return null; b.min.set(e[12] - h, e[13] - h, e[14] - h); b.max.set(e[12] + h, e[13] + h, e[14] + h); }
      else if (o.isInstancedMesh) { if (o.count < 1) return null; o.computeBoundingBox(); b.copy(o.boundingBox); } else { if (!g.boundingBox) g.computeBoundingBox(); b.copy(g.boundingBox); }
      if (b.isEmpty() || !Number.isFinite(b.min.x + b.max.x + b.min.y + b.max.y + b.min.z + b.max.z)) return null;
      if (!o.isSprite) { b.applyMatrix4(o.matrixWorld); try { addWall(o); } catch (_) {} } b.getSize(sz); const mx = Math.max(sz.x, sz.y, sz.z); if (mx > HUGE) return null;
      if (mx > BIG) { const q = mx > 150 ? 50 : 30; k = "B" + [b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z].map((n) => Math.round(n / q)).join("|"); }
      else { b.getCenter(v); k = (o.isSprite ? "S" : "") + Math.floor(v.x / CELL) + "|" + Math.floor(v.y / CY) + "|" + Math.floor(v.z / CELL); }
      let c = S.cells.get(k);
      if (!c) {
        const q = new Mesh(geo, mat); q.matrixAutoUpdate = false; q.visible = false; q.frustumCulled = false; q.renderOrder = 1e6; q.castShadow = q.receiveShadow = false; q.raycast = () => {}; q.userData.noWarp = q.userData.noPick = true; q.name = "tmOccBox";
        c = { box: b.clone(), L: [], q, hid: false, miss: 0, qo: gl.createQuery(), wait: false, at: 0, id: S.list.length, inF: false, w: 0 };
        q.onBeforeRender = () => { if (S.pass2) gl.beginQuery(TG, c.qo); }; q.onAfterRender = () => { if (S.pass2) { gl.endQuery(TG); c.wait = true; c.at = S.frame; } };
        S.cells.set(k, c); S.list.push(c); G.add(q);
      } else { c.box.union(b); c.hid = false; c.miss = 0; }
      c.L.push(o); c.w += o.isSprite ? 1 : 1 + (g.index ? g.index.count : g.attributes.position.count) * (o.isInstancedMesh ? o.count : 1) / 9000; return c;
    };
    // המסתירים הגדולים (WALL_OCC_702): לכל כותל, תקרה או רצפה גדולים - המלבנים האטומים שבהם (בלי הפתחים). תא שכולו בצל של מלבן כזה, מן העין של התמונה הזאת, אינו
    // מצויר. זה חשבון מדויק, בלי שאלה לכרטיס המסך ובלי איחור של תמונה, ולכן הוא טוב גם בהליכה ובתעופה. כותל שנעשה שקוף או הוסתר אינו נחשב
    const OC = S.walls = [], AX = ["x", "y", "z"];
    const addWall = (o) => {
      const m = o.material, g = o.geometry; if (o.isSprite || o.isInstancedMesh || !m || Array.isArray(m) || !m.depthWrite || m.alphaTest > 0 || !g.attributes.position.array || g.attributes.position.count > 60000) return;
      const lo = [b.min.x, b.min.y, b.min.z], hi = [b.max.x, b.max.y, b.max.z], d = [0, 1, 2].map((i) => hi[i] - lo[i]), a = d.indexOf(Math.min(...d)), U = (a + 1) % 3, V = (a + 2) % 3; if (d[a] > 9 || d[U] < 9 || d[V] < 9 || d[U] * d[V] < 150 || Math.max(d[U], d[V]) > 520) return;
      const st = Math.max(d[U], d[V]) > 200 ? 2 : 1, nu = Math.floor(d[U] / st), nv = Math.floor(d[V] / st), F = new Uint8Array(nu * nv), p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, T = [new Vector3(), new Vector3(), new Vector3()];
      for (let i = 0; i + 2 < n; i += 3) {   // המשולשים שעל פני הכותל, אל רשת
        for (let k = 0; k < 3; k++) T[k].fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(o.matrixWorld);
        const P = T.map((t) => t.toArray()), e = Math.abs(P[0][a] - P[1][a]) + Math.abs(P[0][a] - P[2][a]); if (e > 0.02) continue;
        const [A, B, C] = P.map((t) => [(t[U] - lo[U]) / st, (t[V] - lo[V]) / st]), ar = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(ar) < 1e-6) continue;
        const u0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]))), u1 = Math.min(nu - 1, Math.ceil(Math.max(A[0], B[0], C[0]))), v0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]))), v1 = Math.min(nv - 1, Math.ceil(Math.max(A[1], B[1], C[1])));
        for (let u = u0; u <= u1; u++) for (let v2 = v0; v2 <= v1; v2++) { const x = u + 0.5, y = v2 + 0.5, w0 = ((B[0] - A[0]) * (y - A[1]) - (B[1] - A[1]) * (x - A[0])) / ar, w1 = ((C[0] - B[0]) * (y - B[1]) - (C[1] - B[1]) * (x - B[0])) / ar, w2 = 1 - w0 - w1; if (w0 >= -1e-6 && w1 >= -1e-6 && w2 >= -1e-6) F[v2 * nu + u] = 1; }
      }
      for (let k = 0; k < 6; k++) {   // המלבן האטום הגדול ביותר, ושוב על מה שנשאר
        const H = new Int32Array(nu); let best = 0, R = null;
        for (let v2 = 0; v2 < nv; v2++) { for (let u = 0; u < nu; u++) H[u] = F[v2 * nu + u] ? H[u] + 1 : 0; const stk = []; for (let u = 0; u <= nu; u++) { const h = u < nu ? H[u] : 0; let from = u; while (stk.length && stk[stk.length - 1][1] >= h) { const [f, q] = stk.pop(), ar = q * (u - f); if (ar > best) { best = ar; R = [f, u, v2 - q + 1, v2 + 1]; } from = f; } stk.push([from, h]); } }
        if (!R || best * st * st < 110 || Math.min(R[1] - R[0], R[3] - R[2]) * st < 6) break;
        for (let u = R[0]; u < R[1]; u++) for (let v2 = R[2]; v2 < R[3]; v2++) F[v2 * nu + u] = 0;
        const e = 0.55 * st; OC.push({ o, k: mark(o), a, U, V, p: (lo[a] + hi[a]) / 2, h: d[a] / 2, u0: lo[U] + R[0] * st + e, u1: lo[U] + R[1] * st - e, v0: lo[V] + R[2] * st + e, v1: lo[V] + R[3] * st - e, on: false });
      }
    };
    const act = [];
    const wallsNow = (E) => {   // מי מהם אטום ונראה עכשיו, החזקים תחילה
      act.length = 0; if (typeof ent_sec !== "undefined" && ent_sec && ent_sec.on) return;
      for (let i = OC.length - 1; i >= 0; i--) {
        const w = OC[i], m = w.o.material; if (!w.o.parent || w.k !== mark(w.o)) { OC.splice(i, 1); continue; }
        if (!m || m.transparent || !(m.opacity >= 1) || !m.visible || !m.depthWrite || !m.colorWrite) continue;
        let vis = true; for (let q = w.o; q; q = q.parent) if (q.visible === false) { vis = false; break; } if (!vis || !w.o.layers.test(camera.layers)) continue;
        const h = Math.abs(E[AX[w.a]] - w.p); if (h < w.h + 1.2) continue;   // (קרוב מדי: המצלמה חותכת את הכותל, ורואים דרכו)
        const du = E[AX[w.U]] - (w.u0 + w.u1) / 2, dv = E[AX[w.V]] - (w.v0 + w.v1) / 2;
        w.s = ((w.u1 - w.u0) * (w.v1 - w.v0) * h) / Math.pow(h * h + du * du + dv * dv, 1.5); if (w.s > 0.02) act.push(w);
      }
      act.sort((x, y) => y.s - x.s); if (act.length > 28) act.length = 28;
    };
    const behind = (B, E) => {
      for (let i = 0; i < act.length; i++) {
        const w = act[i], a = AX[w.a], U = AX[w.U], V = AX[w.V], e = E[a] - w.p; let d1, d2;
        if (e > 0) { d1 = w.p - B.max[a]; d2 = w.p - B.min[a]; } else { d1 = B.min[a] - w.p; d2 = B.max[a] - w.p; } if (d1 < 0) continue;
        const h = Math.abs(e), k1 = 1 + d1 / h, k2 = 1 + d2 / h, eu = E[U], ev = E[V], a0 = w.u0 - eu, a1 = w.u1 - eu, b0 = w.v0 - ev, b1 = w.v1 - ev;
        if (B.min[U] < eu + a0 * (a0 > 0 ? k2 : k1) || B.max[U] > eu + a1 * (a1 > 0 ? k1 : k2) || B.min[V] < ev + b0 * (b0 > 0 ? k2 : k1) || B.max[V] > ev + b1 * (b1 > 0 ? k1 : k2)) continue;
        return true;
      }
      return false;
    };
    // הסימן שלפיו יודעים שגוף זז: מספר אחד מן המטריצה שלו בעולם; בעותקים - גם גרסת העותקים ומספרם; בתווית ובלהבה - המקום, בסטייה של עד חצי אמה (הגודל שלהן משתנה תמיד)
    const mark = (o) => {
      if (o.isSprite) { const e = o.matrixWorld.elements, p = o.__ocp; if (p && Math.abs(p[0] - e[12]) < 0.5 && Math.abs(p[1] - e[13]) < 0.5 && Math.abs(p[2] - e[14]) < 0.5) return p[3]; o.__ocp = [e[12], e[13], e[14], p ? p[3] + 1 : 1]; return o.__ocp[3]; }
      const e = o.matrixWorld.elements, n = e[12] * 7.13 + e[13] * 131.7 + e[14] * 1733.3 + e[0] * 17.9 + e[5] * 3.7 + e[8] * 91.3 + e[1] * 41.1;
      return o.isInstancedMesh ? n + (o.instanceMatrix ? o.instanceMatrix.version : 0) * 1e5 + o.count * 11.7 : n;
    };
    // נקרא מן הציור עצמו (projectObject של three.js): האם הגוף בשדה הראייה
    for (const C of [Mesh, InstancedMesh, Sprite]) {
      const own = Object.prototype.hasOwnProperty.call(C.prototype, "intersectsFrustum"), f = C.prototype.intersectsFrustum; if (!own && C !== Mesh) continue;
      C.prototype.intersectsFrustum = function (fr2) {
        if (S.pass) {
          const c = this.__oc;
          if (c) { if ((c.hid || c.ana) && this.__ocv === mark(this)) { S.skipped++; return false; } }
          else if (c === undefined) { this.__oc = null; S.queue.push(this); }
        }
        const r = f.call(this, fr2); return r && !this.isSprite && (S.pass || ent_alod.sh) ? ent_alod.pick(this, S.pass ? null : fr2) : r;   // AUTO_LOD_702, TINY_702
      };
    }
    S.begin = () => {   // לפני הציור הראשי
      S.pass = S.pass2 = false; G.visible = false; S.skipped = 0;
      if (window.__tmNoOcc === true || ent_xr.on || camera.userData.planCut) return;   // (planCut - מבט־על חתוך: מה שמעליו אינו מצויר, ואינו מסתיר; GATE_PLAN_702)
      // mv - כמה זזה העין מאז התמונה הקודמת; rot - כמה הסתובבה. התשובה על תא מגיעה תמונה אחת אחרי השאלה, ולכן: בתנועה מהירה (יותר משליש אמה לתמונה) נשאר רק
      // החשבון המדויק של הכתלים; בהליכה
      // התיבה גדלה לפי המהירות והמרחק (מה שמאחורי פינה קרובה מתגלה מהר ככל שהוא רחוק); ובסיבוב - תא שרק חלקו היה בשדה הראייה כשנשאל מצויר מיד
      S.frame++; const E = camera.position, mv = E.distanceTo(S.lastEye), rot = Math.abs(1 - Math.abs(S.lastQ.dot(camera.quaternion))) > 1e-9 || S.lastFov !== camera.fov; S.lastEye.copy(E); S.lastQ.copy(camera.quaternion); S.lastFov = camera.fov;
      const fast = mv > 0.35, still = mv < 0.002 && !rot;
      // גופים שנראו לראשונה ממתינים: כל שנייה בודקים מי מהם לא זז מאז (עד 400 בתמונה), והוא נכנס לתא. מי שזז - ממשיך להמתין, ובינתיים מצויר תמיד
      const T = performance.now();
      if (!S.queue.length && S.later.length && (T - S.laterAt > 1000 || T < S.laterAt)) { const q = S.queue; S.queue = S.later; S.later = q; S.laterAt = T; }
      for (let n = 0; n < 400 && S.queue.length; n++) { const o = S.queue.pop(), k = mark(o); if (o.__ocT === undefined || o.__ocT !== k) { o.__ocT = k; if (o.parent) S.later.push(o); continue; } const c = classify(o); o.__oc = c; if (c) o.__ocv = k; }
      camera.updateMatrixWorld(); fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      S.hid = S.ana = 0; S.asked = 0; let any = false; wallsNow(E);
      for (const c of S.list) {
        c.q.visible = false;
        if (c.wait && gl.getQueryParameter(c.qo, gl.QUERY_RESULT_AVAILABLE)) { c.wait = false; if (gl.getQueryParameter(c.qo, gl.QUERY_RESULT)) { c.miss = 0; c.hid = false; } else if (++c.miss >= 2) c.hid = true; }
        c.ana = behind(c.box, E); if (c.ana) { S.ana += c.L.length; c.hid = false; c.miss = 0; c.inF = false; continue; }
        if (c.w < 2) continue;
        const D = c.box.distanceToPoint(E); b.copy(c.box).expandByScalar(1 + Math.min(18, mv * (4 + D / 5)));
        if (fast || D < 2.5 || !fr.intersectsBox(b)) { c.hid = false; c.miss = 0; c.inF = false; continue; }
        if (c.part && !still && (c.hid || c.miss)) { c.hid = false; c.miss = 0; }
        if (c.hid) {   // גוף שזז מאז שנכנס לתא - יוצא ממנו, ומצויר תמיד עד שיעמוד
          for (let i = c.L.length - 1; i >= 0; i--) { const o = c.L[i]; if (o.__ocv !== mark(o) || !o.parent) { c.L.splice(i, 1); o.__oc = null; o.__ocT = undefined; S.moved++; S.later.push(o); } }
          S.hid += c.L.length;
        }
        if (!c.wait && (!c.inF || c.miss === 1 || (S.frame + c.id) % (c.hid ? (mv < 0.002 ? 4 : 2) : 8) === 0)) {
          c.part = false; for (const q of fr.planes) { v.set(q.normal.x > 0 ? b.min.x : b.max.x, q.normal.y > 0 ? b.min.y : b.max.y, q.normal.z > 0 ? b.min.z : b.max.z); if (q.distanceToPoint(v) < 0) { c.part = true; break; } }
          b.getSize(sz); b.getCenter(v); c.q.matrix.makeScale(sz.x, sz.y, sz.z).setPosition(v); c.q.matrixWorld.copy(c.q.matrix); c.q.visible = true; S.asked++; any = true; }
        c.inF = true;
      }
      G.visible = any; S.pass = S.pass2 = true; ent_alod.begin();
    };
    S.act = act; S.behind = behind;   // לבדיקות
    S.shadowStart = () => { S.pass = false; ent_alod.shadow(); }; S.shadowEnd = () => { ent_alod.back(); ent_alod.sh = 0; };   // מפת הצל מצוירת אחרי שנקבע מה בשדה הראייה: שם אין הסתרה
    S.end = () => { S.pass = S.pass2 = false; G.visible = false; ent_alod.back(); ent_alod.sh = 0; };
    S.off = () => { for (const c of S.list) { c.hid = false; c.miss = 0; } };
    return S;
  })();
  // GPU_702 (יוני, 27.12.2026: ״אפשר שהוא יזהה איזה GPU יש לי?״): איזה רכיב מצייר את התמונה, כפי שהדפדפן מדווח. ← { raw, name, maker, kind }
  // kind: strong - כרטיס נפרד; built - רכיב שבתוך המעבד; soft - אין כרטיס, והמעבד מצייר לבדו (איטי מאוד); unknown
  var ent_gpu = (() => {
    const gl = renderer.getContext(); let raw = "";
    try { const e = gl.getExtension("WEBGL_debug_renderer_info"); raw = String((e && gl.getParameter(e.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ""); } catch (_) {}
    const parse = (r) => {
      let n = r; const a = /^ANGLE \(([^,]*),\s*(.*?)(?:,\s*[^,]*)?\)$/.exec(r); if (a) n = a[2];
      n = n.replace(/\(0x[0-9a-f]+\)/gi, "").replace(/Direct3D\S*.*$/i, "").replace(/\b(vs|ps)_\d+_\d+\b/g, "").replace(/OpenGL ES.*$/i, "").replace(/ANGLE Metal Renderer:\s*/i, "").replace(/\((R|TM|C)\)/gi, "").replace(/\/PCIe\/SSE2/i, "").replace(/Vulkan [\d.]+\s*/i, "").replace(/\s+/g, " ").trim();
      const soft = /swiftshader|llvmpipe|softpipe|basic render|software/i.test(r);
      const maker = soft ? "" : /nvidia|geforce|quadro|\brtx\b|\bgtx\b/i.test(r) ? "NVIDIA (אנווידיה)" : /intel/i.test(r) ? "Intel (אינטל)" : /amd|radeon|\bati\b/i.test(r) ? "AMD (איי־אם־די)" : /apple/i.test(r) ? "Apple (אפל)" : /adreno|qualcomm/i.test(r) ? "Qualcomm (קוואלקום)" : /mali|\barm\b/i.test(r) ? "ARM" : "";
      const kind = soft ? "soft" : /nvidia|geforce|quadro|\brtx\b|\bgtx\b/i.test(r) || /radeon\s*(\(tm\)\s*)?(rx|pro|r[579] )/i.test(r) || /\barc\b[^,]*\b[ab]\d{3}/i.test(r) || /apple m\d/i.test(r) ? "strong" : maker ? "built" : "unknown";
      return { raw: r, name: soft ? "" : n, maker, kind };
    };
    return Object.assign(parse(raw), { parse });
  })();
  // ADAPT_702 (״חדות שמתאימה את עצמה״): רק כשהמצלמה זזה, ורק כשהמחשב אינו עומד בקצב (פחות מ־24 תמונות בשנייה): החדות יורדת מדרגה, עד 55 אחוז; חמישית שנייה אחרי
  // שהמצלמה נעצרה - חדות מלאה. אם הורדת החדות לא זירזה (המעבד הוא שמתקשה, ולא כרטיס המסך) - היא חוזרת, ואינה מנוסה שוב שתי דקות. on - מן ההגדרות
  var ent_res = (() => {
    const LV = [1, 0.8, 0.66, 0.55], S = { on: true, i: 0, base: 0, drops: 0, useless: 0, fps: 0, all: [] }, p = new Vector3(1e9, 0, 0), q = new Quaternion(), clock = window.performance;
    let t0 = 0, n = 0, sum = 0, movedAt = -1e9, before = 0, block = 0;
    const set = (i) => { if (i === S.i) return; if (!S.i) S.base = renderer.getPixelRatio(); S.i = i; renderer.setPixelRatio(S.base * LV[i]); n = sum = 0; };
    S.step = () => {
      const T = clock.now(), dt = T - t0; t0 = T;
      // SCAN_702 (B-010): בזמן ״מכין את ההדגמה…״ (ctx.shared.renderHoldUntil, 55-tamid.js warmDemo) אין ציור, והתמונה האחרונה נשארת על המסך. שינוי החדות מוחק את משטח הציור,
      // ולכן מי שסובב את המבט במחשב איטי ומיד הפעיל הדגמה ראה מסך ריק עד סוף ההכנה. עכשיו החדות חוזרת רק עם הציור הראשון שאחריה
      const hold = ctx.shared.renderHoldUntil; if (hold && performance.now() < hold) return;
      const moved = p.distanceToSquared(camera.position) > 1e-8 || Math.abs(q.dot(camera.quaternion)) < 1 - 1e-10; if (moved) { p.copy(camera.position); q.copy(camera.quaternion); movedAt = T; }
      if (dt > 4 && dt < 1500 && T - movedAt < 400) { S.all.push(dt); if (S.all.length > 90) S.all.shift(); }
      if (!S.on || window.__tmNoAdapt === true || ent_xr.on || T - movedAt > 200) { if (S.i) set(0); n = sum = 0; before = 0; return; }
      if (dt > 600 || document.hidden) { n = sum = 0; return; }
      n++; sum += dt; if (n < 9) return; const av = sum / n; n = sum = 0;
      if (before) { const was = before; before = 0; if (av > was * 0.9) { S.useless++; block = T + 120000; set(0); return; } }
      if (av > 42 && S.i < LV.length - 1 && T > block) { before = av; S.drops++; set(S.i + 1); }
    };
    S.rate = () => { const L = S.all; if (L.length < 12) return 0; const s = L.slice().sort((a, b) => a - b), m = s[s.length >> 1]; return Math.round(1000 / m); };   // תמונות בשנייה בתנועה (חציון)
    return S;
  })();
