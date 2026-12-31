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
    const F = [1.7, 3.2, 6.5, 13, 26], FS = [0.03, 0.06, 0.12, 0.25, 0.5], A = { on: true, q: [], sw: [], made: 0, swapped: 0, saved: 0, tiny: 0, px: 0, busy: false, sh: 0, fr: null, tx: 0, movedAt: -1e9, Q: 0.95, QS: 0.8, tn: 0.42 }, R = new WeakMap(), v = new Vector3(), last = new Vector3(1e9, 0, 0); let job = null;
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
      if (job || A.q.length) { A.busy = true; setTimeout(pump, slice < 3 ? 110 : 24); } else if (typeof ctx.requestRender === "function") ctx.requestRender();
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
      if (last.distanceToSquared(A.E) > 1e-6) { last.copy(A.E); A.movedAt = performance.now(); } A.tn = 0.42;
    };
    // PIP_CULL_800: אותו חשבון לעין אחרת ולתמונה קטנה - גודל הנקודה לפי גובה התמונה ההיא (h, בנקודות המסך). גוף שכולו קטן משתי נקודות שלה אינו מצויר בה
    A.second = (cam, h) => { A.back(); A.sh = 0; A.px = A.on && window.__tmNoLod !== true ? 2 / (cam.projectionMatrix.elements[5] * Math.max(60, h)) : 0; A.E = cam.position; A.tn = 1.4; };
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
        v.copy(b.center).applyMatrix4(o.matrixWorld); const d = v.distanceTo(A.E); if (rd < d * A.px * A.tn || o.__md > 0 && d - rd > o.__md) { A.tiny++; return false; }
        if (d - rd < 6) return true; c = (d - rd) * A.px * A.Q;
      }
      let a = o.__al; if (a === null) return true; if (a === undefined) { if (A.nj) return true; a = join(o); if (!a) return true; } const r = a.r;   // (nj - PRE_OCC_800: בציור ההכנה החומר מוחלף, ואין לפיו לדעת אם הגוף מתאים לדילול)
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
    if (!OK) return Object.assign(S, { begin() {}, shadowStart() {}, shadowEnd() {}, end() {}, second() {}, secondEnd() {}, pre() {} });
    const CELL = 26, CY = 22, BIG = 34, HUGE = 620, G = new Group(), geo = new BoxGeometry(1, 1, 1), mat = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide, fog: false, toneMapped: false });
    mat.name = "tmOccBox"; G.name = "tmOccBoxes"; G.visible = false; G.matrixAutoUpdate = false; G.userData.noWarp = G.userData.noPick = true; scene.add(G);
    const b = new Box3(), v = new Vector3(), sz = new Vector3(), fr = new Frustum(), pm = new Matrix4();
    // OCC_RESTORE_800 (סריקה, E-001): הקשר גרפי שאבד וחזר - השאלות הישנות אינן שייכות לו עוד, ותשובה עליהן לא תבוא. תא שהוסתר אז היה נשאר מוסתר. עכשיו: שאלה חדשה לכל תא, והכול מצויר עד שתבוא תשובה
    renderer.domElement.addEventListener("webglcontextrestored", () => { for (const c of S.list) { try { c.qo = gl.createQuery(); } catch (_) {} c.wait = false; c.hid = false; c.miss = 0; c.inF = false; } });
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
    // המסתירים (WALL_OCC_702, WALL_FACE_800; ומדויק יותר - WALL_EXACT_800): לכל כותל, תקרה, רצפה, כבש או מדרגה - המלבנים האטומים שבהם (בלי הפתחים). מה שכולו בצל שלהם, מן העין של התמונה
    // הזאת, אינו מצויר. זה חשבון מדויק, בלי שאלה לכרטיס המסך ובלי איחור של תמונה, ולכן הוא טוב גם בהליכה ובתעופה. כותל שנעשה שקוף או הוסתר אינו נחשב.
    // WALL_EXACT_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״; נמדד: מי שהולך בהר הבית ליד הכותל הדרומי של העזרה שולח לציור 732 גופים, ונראים מהם 124): עד כאן נמדד כל כותל במשבצות של אמה, עם
    // שוליים של חצי אמה; בין שני כתלים סמוכים נשאר חריץ, ודרכו ״נראה״ כל מה שבפנים. עכשיו: המלבנים לפי הקודקודים עצמם, חופפים זה את זה; גם פאות הצד של כל גוף; וגשר על התפר שבין שני גופים שנוגעים
    const OWN = new Map(), IDX = new Map(), BR = [], WQ = [], AX = ["x", "y", "z"], clock = window.performance; S.own = OWN; S.wq = WQ; S.br = BR; Object.defineProperty(S, "walls", { get: () => { const L = []; for (const w of OWN.values()) for (const r of w.R) L.push(r); return L; } });
    // המשולשים L, במבט לאורך הציר השלישי: רשת שקוויה הם הקודקודים עצמם; משבצת - אטומה רק כשחמש נקודות שבה (פינותיה ואמצעה) אטומות. נקודה אטומה: על פאה - כשהיא בתוך משולש; בחתך של גוף סגור
    // (sum) - כשמעליה פאות יוצאות יותר מפאות נכנסות, כלומר שהיא בתוך החומר ממש
    const SX = [0.031, 0.969, 0.027, 0.973, 0.473], SY = [0.029, 0.033, 0.967, 0.971, 0.541];
    const cover = (L, U, V, sum, push) => {   // sum: null, או עומק החתך
      const Z = 3 - U - V;
      const us = new Set(), vs = new Set(), q50 = (x) => Math.round(x * 50) / 50; for (const t of L) for (let k = 0; k < 3; k++) { us.add(q50(t[k][U])); vs.add(q50(t[k][V])); }
      const X = [...us].sort((a, b) => a - b), Y = [...vs].sort((a, b) => a - b), nu = X.length - 1, nv = Y.length - 1; if (nu < 1 || nv < 1 || nu * nv > 24000) return;
      const M = new Int8Array(nu * nv * 5), at = (A, x) => { let a = 0, b = A.length - 1; while (a < b) { const m = (a + b) >> 1; if (A[m] < x - 0.011) a = m + 1; else b = m; } return a; };
      for (const t of L) {
        const A = t[0], B = t[1], D = t[2], ar = (B[U] - A[U]) * (D[V] - A[V]) - (B[V] - A[V]) * (D[U] - A[U]); if (Math.abs(ar) < 1e-6) continue; const sg = sum !== null ? t[3] : 1;
        const i0 = at(X, Math.min(A[U], B[U], D[U])), i1 = at(X, Math.max(A[U], B[U], D[U])), j0 = at(Y, Math.min(A[V], B[V], D[V])), j1 = at(Y, Math.max(A[V], B[V], D[V]));
        for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
          const k = (j * nu + i) * 5, dx = X[i + 1] - X[i], dy = Y[j + 1] - Y[j];
          for (let q = 0; q < 5; q++) { if (sum === null && M[k + q]) continue; const x = X[i] + SX[q] * dx, y = Y[j] + SY[q] * dy, w0 = ((B[U] - A[U]) * (y - A[V]) - (B[V] - A[V]) * (x - A[U])) / ar, w1 = ((D[U] - B[U]) * (y - B[V]) - (D[V] - B[V]) * (x - B[U])) / ar; if (w0 >= 0 && w1 >= 0 && w0 + w1 <= 1 && (sum === null || A[Z] * w1 + B[Z] * (1 - w0 - w1) + D[Z] * w0 > sum)) M[k + q] += sg; }
        }
      }
      const F = new Uint8Array(nu * nv), F0 = new Uint8Array(nu * nv), Hh = new Float64Array(nu), Tp = new Int32Array(nu); for (let k = 0; k < F.length; k++) { const q = k * 5; F[k] = F0[k] = M[q] > 0 && M[q + 1] > 0 && M[q + 2] > 0 && M[q + 3] > 0 && M[q + 4] > 0 ? 1 : 0; }
      const col = (i, a, b) => { for (let j = a; j < b; j++) if (!F0[j * nu + i]) return false; return true; }, row = (j, a, b) => { for (let i = a; i < b; i++) if (!F0[j * nu + i]) return false; return true; };
      for (let it = 0; it < 14; it++) {   // המלבן הגדול ביותר ברשת; ושוב על מה שנשאר, כשהוא נמתח לכל הצדדים עד סוף האטום (שהמלבנים יחפפו, ולא יישאר ביניהם חריץ)
        Hh.fill(0); let best = 0, R = null;
        for (let j = 0; j < nv; j++) {
          const dy = Y[j + 1] - Y[j]; for (let i = 0; i < nu; i++) if (F[j * nu + i]) { if (!Hh[i]) Tp[i] = j; Hh[i] += dy; } else Hh[i] = 0; const st = [];
          for (let i = 0; i <= nu; i++) { const h = i < nu ? Hh[i] : 0; let f = i; while (st.length && st[st.length - 1][1] >= h - 1e-9) { const [g, q, t] = st.pop(), a = q * (X[i] - X[g]); if (a > best) { best = a; R = [g, i, t, j + 1]; } f = g; } if (i < nu) st.push([f, h, h ? Tp[i] : j]); }
        }
        if (!R || best < 12) break; let [u0, u1, v0, v1] = R; for (let j = v0; j < v1; j++) for (let i = u0; i < u1; i++) F[j * nu + i] = 0;
        for (let go = true; go;) { go = false; if (u0 > 0 && col(u0 - 1, v0, v1)) { u0--; go = true; } if (u1 < nu && col(u1, v0, v1)) { u1++; go = true; } if (v0 > 0 && row(v0 - 1, u0, u1)) { v0--; go = true; } if (v1 < nv && row(v1, u0, u1)) { v1++; go = true; } }
        push(X[u0] + 0.01, X[u1] - 0.01, Y[v0] + 0.01, Y[v1] - 0.01);
      }
    };
    const _T = new Vector3(), _wM = new Matrix4(), _wB = new Box3();
    // גוף נכנס לתור; הוא נמדד בזמן פנוי (buildWalls, עד שתי אלפיות השנייה בתמונה). bb - תיבתו בעולם
    const addWall = (o) => {
      const m = o.material, g = o.geometry; if (o.isSprite || !m || Array.isArray(m) || !m.depthWrite || m.alphaTest > 0 || m.isShaderMaterial || m.side === BackSide || !g.attributes.position.array) return;
      for (const q in g.attributes) if (!/^(position|normal|tangent|color|uv\d*|instance\w*)$/.test(q)) return;   // (קודקודים שזזים בציור)
      const n = g.index ? g.index.count : g.attributes.position.count; if (n > 18000 || o.isInstancedMesh && (o.count > 64 || n > 1200)) return;
      if (!o.isInstancedMesh) { const d = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z].sort((x, y) => y - x); if (d[1] < 1.5 || d[0] * d[1] < 24 || d[0] > HUGE) return; }
      WQ.push(o);
    };
    const drop = (W) => { OWN.delete(W.o); for (const r of W.R) { const L = IDX.get(r.a + "|" + r.sg), i = L ? L.indexOf(r) : -1; if (i >= 0) L.splice(i, 1); } if (W.br) for (let i = BR.length - 1; i >= 0; i--) if (BR[i].W === W || BR[i].W2 === W) BR.splice(i, 1); };
    const wallOf = (W, bb, M) => {
      const o = W.o, g = o.geometry, lo = [bb.min.x, bb.min.y, bb.min.z], hi = [bb.max.x, bb.max.y, bb.max.z], d = [0, 1, 2].map((i) => hi[i] - lo[i]), a = d.indexOf(Math.min(...d)), p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, two = o.material.side === DoubleSide, flip = o.matrixWorld.determinant() < 0 ? -1 : 1;
      const L = new Map(), TH = []; let sp = 0, sm = 0, slant = false; if (d[(a + 1) % 3] * d[(a + 2) % 3] < 24) return;
      for (let i = 0; i + 2 < n; i += 3) {
        const t = [0, 0, 0, 0]; for (let k = 0; k < 3; k++) { _T.fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(M); t[k] = [_T.x, _T.y, _T.z]; }
        let x = -1; for (let k = 0; k < 3; k++) if (Math.abs(t[0][k] - t[1][k]) + Math.abs(t[0][k] - t[2][k]) < 0.02) x = k;
        { const u = (a + 1) % 3, v2 = (a + 2) % 3, ar = ((t[1][u] - t[0][u]) * (t[2][v2] - t[0][v2]) - (t[1][v2] - t[0][v2]) * (t[2][u] - t[0][u])) / 2 * flip; if (Math.abs(ar) > 1e-5) { t[3] = ar > 0 ? 1 : -1; TH.push(t); if (ar > 0) sp += ar; else sm -= ar; if (x !== a) slant = true; } }
        if (x < 0) continue;
        const u = (x + 1) % 3, v2 = (x + 2) % 3, ar = (t[1][u] - t[0][u]) * (t[2][v2] - t[0][v2]) - (t[1][v2] - t[0][v2]) * (t[2][u] - t[0][u]); if (Math.abs(ar) < 1e-4) continue;
        const s0 = ar > 0 ? flip : -flip, sg = two ? 0 : s0, key = x + "|" + sg + "|" + Math.round(t[0][x] * 20); let q = L.get(key); if (!q) L.set(key, q = { x, sg, p: t[0][x], T: [], s: 0 }); q.T.push(t); q.s += Math.abs(ar) / 2;
      }
      const put = (x, T, sum, sg, p0, h, l0, l1) => cover(T, (x + 1) % 3, (x + 2) % 3, sum, (u0, u1, v0, v1) => { W.R.push({ o, W, a: x, U: (x + 1) % 3, V: (x + 2) % 3, p: p0, h, l0, l1, sg, big: (u1 - u0) * (v1 - v0) >= 110 && Math.min(u1 - u0, v1 - v0) >= 6, u0, u1, v0, v1 }); });
      // גוף סגור ודק: החתך שלו באמצע העובי, במקום שבו יש בו הכי הרבה חומר. מה שעובר דרך החתך עובר בתוך החומר, מכל כיוון
      const thin = d[a] <= 9 && sp > 12 && Math.abs(sp - sm) < 0.02 * sp + 0.05;
      if (thin) {
        const mid = (t) => (t[0][a] + t[1][a] + t[2][a]) / 3, D = [...new Set(TH.map((t) => Math.round(mid(t) * 50) / 50))].sort((x, y) => x - y), C = []; if (D.length > 24) { const D2 = []; for (let i = 0; i <= 12; i++) D2.push(lo[a] + (d[a] * i) / 12); D.length = 0; D.push(...D2); } for (let i = 0; i + 1 < D.length; i++) { const m = (D[i] + D[i + 1]) / 2; if (D[i + 1] - D[i] < 0.03) continue; let ar = 0; for (const t of TH) if (mid(t) > m) { const u = (a + 1) % 3, v2 = (a + 2) % 3; ar += t[3] * Math.abs((t[1][u] - t[0][u]) * (t[2][v2] - t[0][v2]) - (t[1][v2] - t[0][v2]) * (t[2][u] - t[0][u])) / 2; } if (ar > 12) C.push([ar, m, D[i], D[i + 1]]); }
        C.sort((x, y) => y[0] - x[0]); for (let i = 0; i < C.length && i < 2; i++) if (!i || C[i][0] > 0.3 * C[0][0] && Math.abs(C[i][1] - C[0][1]) > 1) put(a, TH.filter((t) => Math.max(t[0][a], t[1][a], t[2][a]) > C[i][1]), C[i][1], 0, C[i][1], Math.max(hi[a] - C[i][1], C[i][1] - lo[a]), slant ? C[i][1] : C[i][2], slant ? C[i][1] : C[i][3]);
      }
      for (const q of L.values()) if (q.s >= 12 && !(thin && q.x === a)) put(q.x, q.T, null, q.sg, q.p, 0, q.p, q.p);   // ושאר הפאות: כל אחת במקומה, ורק למי שרואה את פניה
    };
    // הגשר: שני מלבנים של גופים שונים, שיש עומק שבו שניהם חומר (l0..l1), וקצה האחד נוגע בקצה השני או נכנס לתוכו - מלבן נוסף מעל התפר, שאטום כל עוד שניהם אטומים
    const span = (A, B) => {
      const lo = Math.max(A.l0, B.l0), hi = Math.min(A.l1, B.l1); if (hi - lo < -0.03) return; const add = (u0, u1, v0, v1) => { BR.push({ o: A.o, W: A.W, W2: B.W, a: A.a, U: A.U, V: A.V, p: (lo + hi) / 2, h: Math.max(A.h, B.h), sg: A.sg, big: false, u0, u1, v0, v1 }); A.W.br = B.W.br = true; };
      if (A.u1 > B.u0 - 0.06 && A.u1 < B.u1 && A.u0 < B.u0) { const v0 = Math.max(A.v0, B.v0), v1 = Math.min(A.v1, B.v1); if (v1 - v0 > 1) add(Math.max(A.u0, A.u1 - 6), Math.min(B.u1, B.u0 + 6), v0, v1); }
      if (A.v1 > B.v0 - 0.06 && A.v1 < B.v1 && A.v0 < B.v0) { const u0 = Math.max(A.u0, B.u0), u1 = Math.min(A.u1, B.u1); if (u1 - u0 > 1) add(u0, u1, Math.max(A.v0, A.v1 - 6), Math.min(B.v1, B.v0 + 6)); }
    };
    const buildWalls = () => {
      const t0 = clock.now();
      while (WQ.length) {
        const o = WQ.pop(), g = o.geometry; if (!o.parent || !g || !g.attributes.position || OWN.has(o) && OWN.get(o).k === mark(o)) continue; if (OWN.has(o)) drop(OWN.get(o)); const W = { o, g, v: g.attributes.position.version, k: mark(o), R: [], on: false, K: null, br: false }; if (!g.boundingBox) g.computeBoundingBox();
        if (!o.isInstancedMesh) wallOf(W, _wB.copy(g.boundingBox).applyMatrix4(o.matrixWorld), o.matrixWorld); else for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, _wM); _wM.premultiply(o.matrixWorld); wallOf(W, _wB.copy(g.boundingBox).applyMatrix4(_wM), _wM); }
        if (W.R.length) { OWN.set(o, W); for (const r of W.R) { const key = r.a + "|" + r.sg, L = IDX.get(key); if (L) for (let i = 0; i < L.length; i++) if (L[i].W !== W) { span(r, L[i]); span(L[i], r); } } for (const r of W.R) { const key = r.a + "|" + r.sg, L = IDX.get(key); if (L) L.push(r); else IDX.set(key, [r]); } }
        if (clock.now() - t0 > 2) break;
      }
    };
    // WALL_CUT_800: פתח שנחתך בכותל במישורים (הלול שאחורי בית הכפורת, הדלת הצפונית־מזרחית של התאים) אינו ברשת של הכותל, ולכן נחשב הכותל שלם - ומה שנראה דרך הפתח הוסתר.
    // הכותל מתחלק לארבעת המלבנים שסביב הפתח; וגוף שנחתך בצורה אחרת אינו נחשב כמסתיר
    const cutOf = (m) => {
      const P = m.clippingPlanes; if (!P || !P.length) return null; if (!m.clipIntersection) return 0; const B = [-1e9, -1e9, -1e9, 1e9, 1e9, 1e9];
      for (const q of P) { const n = q.normal, a = Math.abs(n.x) > 0.999 ? 0 : Math.abs(n.y) > 0.999 ? 1 : Math.abs(n.z) > 0.999 ? 2 : -1; if (a < 0) return 0; if ((a === 0 ? n.x : a === 1 ? n.y : n.z) < 0) B[a] = Math.max(B[a], q.constant - 0.06); else B[a + 3] = Math.min(B[a + 3], 0.06 - q.constant); }
      return B;
    };
    const split = (w, B) => {
      const L = [], add = (u0, u1, v0, v1) => { if (u1 - u0 > 0.5 && v1 - v0 > 0.5) L.push(Object.assign({}, w, { u0, u1, v0, v1, cut: null, big: (u1 - u0) * (v1 - v0) >= 110 && Math.min(u1 - u0, v1 - v0) >= 6 })); };
      const a0 = Math.max(w.u0, B[w.U]), a1 = Math.min(w.u1, B[w.U + 3]); add(w.u0, a0, w.v0, w.v1); add(a1, w.u1, w.v0, w.v1); add(a0, a1, w.v0, Math.max(w.v0, B[w.V])); add(a0, a1, Math.min(w.v1, B[w.V + 3]), w.v1); return L;
    };
    const act = [], ok = [], far = [], FAR = 1100;
    const wallsOk = () => {   // מי מהם אטום ונראה עכשיו (פעם אחת בתמונה)
      ok.length = 0; if (typeof ent_sec !== "undefined" && ent_sec && ent_sec.on) return; if (WQ.length) buildWalls();
      for (const W of OWN.values()) {
        const o = W.o, m = o.material; W.on = false; if (!o.parent || W.k !== mark(o) || o.geometry !== W.g || W.g.attributes.position.version !== W.v) { drop(W); continue; }
        if (!m || m.transparent || !m.visible || !m.depthWrite || !m.colorWrite) continue;   // (חומר שאינו שקוף מצויר אטום גם כש־opacity קצת פחות מאחת - שארית של כותל שנעשה שקוף וחזר: 0.996)
        let vis = true; for (let q = o; q; q = q.parent) if (q.visible === false) { vis = false; break; } if (!vis || !o.layers.test(camera.layers)) continue;
        const K = cutOf(m); if (K === 0) continue; W.on = true; W.K = K;
        if (!K) { for (let i = 0; i < W.R.length; i++) ok.push(W.R[i]); continue; }
        for (const w of W.R) {
          if (K[w.a] < w.p + w.h + 0.05 && K[w.a + 3] > w.p - w.h - 0.05 && K[w.U] < w.u1 && K[w.U + 3] > w.u0 && K[w.V] < w.v1 && K[w.V + 3] > w.v0) { const id = K.join(); if (w.cutK !== id) { w.cutK = id; w.cut = split(w, K); } for (const q of w.cut) ok.push(q); continue; }
          ok.push(w);
        }
      }
      for (let i = 0; i < BR.length; i++) { const w = BR[i]; if (w.W.on && w.W2.on && !w.W.K && !w.W2.K) ok.push(w); }
    };
    const wallsNow = (E) => {   // מן העין E: act - החזקים (28), far - כל השאר שתופסים משהו מן התמונה (SOFT_OCC_800)
      act.length = 0; far.length = 0;
      for (const w of ok) {
        const h0 = E[AX[w.a]] - w.p, h = Math.abs(h0); if (h < w.h + 0.08 || h0 * w.sg < 0) continue;   // (קרוב מדי: המצלמה חותכת את הכותל, ורואים דרכו; sg - פאה שרואים רק מצד אחד)
        const du = E[AX[w.U]] - (w.u0 + w.u1) / 2, dv = E[AX[w.V]] - (w.v0 + w.v1) / 2;
        w.s = ((w.u1 - w.u0) * (w.v1 - w.v0) * h) / Math.pow(h * h + du * du + dv * dv, 1.5); if (w.s > 0.02 && w.big && h >= w.h + 1.2) act.push(w); if (w.s > 0.0004) far.push(w);
      }
      act.sort((x, y) => y.s - x.s); if (act.length > 28) act.length = 28; if (far.length > FAR) { far.sort((x, y) => y.s - x.s); far.length = FAR; }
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
    // SOFT_OCC_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״; נמדד: בעזרה מי שעומד מצייר 246 גופים, ומי שהולך - 1,256, כי התשובה של כרטיס המסך מאחרת בתמונה, ובתנועה אין סומכים עליה):
    // מפת עומק קטנה, שמחושבת במעבד לכל תמונה מן העין שלה עצמה - כל הכתלים האטומים יחד. גוף שכל המקום שהוא תופס במפה מכוסה בכותל קרוב ממנו אינו מצויר. בלי שאלה ובלי איחור,
    // ולכן היא טובה גם בהליכה, בתעופה ובחלונית שבהליכה. שמרני: משבצת נחשבת מכוסה רק כשכולה בתוך הכותל, ובעומק הרחוק שלה; והגוף - לפי התיבה שלו, ובעומק הקרוב. __tmNoSoft - בלי
    const SO = (() => {
      const W = 320, H = 180, D = new Float32Array(W * H), e = new Float32Array(16), PX = new Float32Array(8), PY = new Float32Array(8), PQ = new Float32Array(8), C = new Float32Array(12), X = { on: false, W, H, D, hid: 0, ms: 0 }, pt = [0, 0, 0]; let nr = 0.5;
      const wall = (w) => {
        const cut = nr + w.h + 0.3; let n = 0;
        for (let k = 0; k < 4; k++) { pt[w.a] = w.p; pt[w.U] = k === 0 || k === 3 ? w.u0 : w.u1; pt[w.V] = k < 2 ? w.v0 : w.v1; const x = pt[0], y = pt[1], z = pt[2]; C[k * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; C[k * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; C[k * 3 + 2] = e[3] * x + e[7] * y + e[11] * z + e[15]; }
        const put = (x, y, q) => { PX[n] = (x / q * 0.5 + 0.5) * W; PY[n] = (y / q * 0.5 + 0.5) * H; PQ[n++] = 1 / q; };
        for (let k = 0; k < 4; k++) { const i = k * 3, j = ((k + 1) & 3) * 3, a = C[i + 2], b = C[j + 2]; if (a >= cut) put(C[i], C[i + 1], a); if ((a >= cut) !== (b >= cut)) { const t = (cut - a) / (b - a); put(C[i] + (C[j] - C[i]) * t, C[i + 1] + (C[j + 1] - C[i + 1]) * t, cut); } }
        if (n < 3) return; let y0 = 1e9, y1 = -1e9, bj = 0, bk = 0, ba = 0;
        for (let k = 0; k < n; k++) { if (PY[k] < y0) y0 = PY[k]; if (PY[k] > y1) y1 = PY[k]; for (let j = 1; j < k; j++) { const ar = (PX[j] - PX[0]) * (PY[k] - PY[0]) - (PY[j] - PY[0]) * (PX[k] - PX[0]); if (Math.abs(ar) > Math.abs(ba)) { ba = ar; bj = j; bk = k; } } }
        if (Math.abs(ba) < 2) return; const r0 = Math.max(0, Math.ceil(y0)), r1 = Math.min(H, Math.floor(y1)); if (r1 <= r0) return;
        const dx1 = PX[bj] - PX[0], dy1 = PY[bj] - PY[0], dq1 = PQ[bj] - PQ[0], dx2 = PX[bk] - PX[0], dy2 = PY[bk] - PY[0], dq2 = PQ[bk] - PQ[0], A = (dq1 * dy2 - dq2 * dy1) / ba, B = (dq2 * dx1 - dq1 * dx2) / ba, K = PQ[0] - A * PX[0] - B * PY[0] + Math.min(0, A) + Math.min(0, B);
        let l = 0, r = 0; const line = (y) => { l = 1e9; r = -1e9; for (let k = 0, j = n - 1; k < n; j = k++) { const a = PY[j], b = PY[k]; if (a === b || (y < a && y < b) || (y > a && y > b)) continue; const x = PX[j] + (y - a) * (PX[k] - PX[j]) / (b - a); if (x < l) l = x; if (x > r) r = x; } };
        line(r0); for (let y = r0; y < r1; y++) { const l0 = l, q0 = r; line(y + 1); const i0 = Math.max(0, Math.ceil(Math.max(l0, l))), i1 = Math.min(W, Math.floor(Math.min(q0, r))); let q = A * i0 + B * y + K; for (let i = y * W + i0, t = y * W + i1; i < t; i++, q += A) if (q > D[i]) D[i] = q; }
      };
      X.begin = (cam, L) => {
        X.hid = 0; X.on = window.__tmNoSoft !== true && cam.isPerspectiveCamera && L.length > 0; if (!X.on) return; const t = performance.now();
        pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); e.set(pm.elements); nr = cam.near; D.fill(0); for (let i = 0; i < L.length; i++) wall(L[i]); X.ms = performance.now() - t;
      };
      // האם כל מה שהתיבה תופסת בתמונה מכוסה בכתלים שלפניה
      X.hidden = (x0, y0, z0, x1, y1, z1) => {
        let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9, m = 1e9;
        for (let k = 0; k < 8; k++) { const x = k & 1 ? x1 : x0, y = k & 2 ? y1 : y0, z = k & 4 ? z1 : z0, q = e[3] * x + e[7] * y + e[11] * z + e[15]; if (q <= nr) return false; const sx = ((e[0] * x + e[4] * y + e[8] * z + e[12]) / q * 0.5 + 0.5) * W, sy = ((e[1] * x + e[5] * y + e[9] * z + e[13]) / q * 0.5 + 0.5) * H; if (sx < a0) a0 = sx; if (sx > a1) a1 = sx; if (sy < b0) b0 = sy; if (sy > b1) b1 = sy; if (q < m) m = q; }
        const i0 = Math.max(0, Math.floor(a0)), i1 = Math.min(W - 1, Math.floor(a1)), j0 = Math.max(0, Math.floor(b0)), j1 = Math.min(H - 1, Math.floor(b1)); if (i1 < i0 || j1 < j0) return false;
        const q = 1.001 / m; if (D[((j0 + j1) >> 1) * W + ((i0 + i1) >> 1)] < q) return false;
        for (let j = j0; j <= j1; j++) for (let i = j * W + i0, t = j * W + i1; i <= t; i++) if (D[i] < q) return false;
        return true;
      };
      // LABEL_SEEN_801: כמה אמות (לעומק התמונה) עומדת הנקודה מאחורי הכותל שלפניה; 0 - אין כותל לפניה, או שהיא מחוץ לתמונה
      X.gap = (x, y, z) => {
        const q = e[3] * x + e[7] * y + e[11] * z + e[15]; if (q <= nr) return 0; const i = Math.floor(((e[0] * x + e[4] * y + e[8] * z + e[12]) / q * 0.5 + 0.5) * W), j = Math.floor(((e[1] * x + e[5] * y + e[9] * z + e[13]) / q * 0.5 + 0.5) * H);
        if (i < 0 || j < 0 || i >= W || j >= H) return 0; const d = D[j * W + i]; return d > 0 ? Math.max(0, q - 1 / d) : 0;
      };
      return X;
    })();
    const lblMap = () => { const f = SO.on && typeof ctx !== "undefined" && ctx && ctx.shared && ctx.shared.labelMap; if (f) try { f(SO.gap); } catch (_) {} };   // LABEL_SEEN_801 (70-ui.js): התוויות, מול המפה של התמונה הזאת עצמה
    const covered = (c, E) => behind(c.box, E) || SO.on && SO.hidden(c.box.min.x, c.box.min.y, c.box.min.z, c.box.max.x, c.box.max.y, c.box.max.z);
    const _sv = new Vector3(), _sB = new Box3(), _sC = new Box3(), _sM = new Matrix4(); let T0 = 0;
    // גוף אחד (שאינו בתא, או שהתא שלו גדול ממנו), מול אותה מפה: לפי תיבתו בעולם (WALL_EXACT_800; היא נשמרת כל עוד לא זז), ובעותקים רבים שזזים - לפי הכדור שסביבם
    const ball = (o, g) => { const q = o.isInstancedMesh ? o.boundingSphere : g.boundingSphere; if (!q) return false; const M = o.matrixWorld.elements, r = q.radius * Math.sqrt(Math.max(M[0] * M[0] + M[1] * M[1] + M[2] * M[2], M[4] * M[4] + M[5] * M[5] + M[6] * M[6], M[8] * M[8] + M[9] * M[9] + M[10] * M[10])); if (!(r < 60)) return false; _sv.copy(q.center).applyMatrix4(o.matrixWorld); return SO.hidden(_sv.x - r, _sv.y - r, _sv.z - r, _sv.x + r, _sv.y + r, _sv.z + r); };
    const softBody = (o) => {
      const m = o.material, g = o.geometry; if (!g || !m || (Array.isArray(m) ? m.some((x) => !x || x.depthTest === false) : m.depthTest === false)) return false;
      // רשת שהציור מזיז את קודקודיה (איברים, גחלים), או שהקוד משנה אותה - התיבה שלה אינה אומרת את מקומה: הכדור
      if (g.__bx === undefined) g.__bx = !!g.attributes.position && !Object.keys(g.attributes).some((q) => !/^(position|normal|tangent|color|uv\d*|instance\w*)$/.test(q)) && !(g.morphAttributes && g.morphAttributes.position); if (!g.__bx || o.isSkinnedMesh || o.isBatchedMesh || o.userData.kdP) return ball(o, g);
      const ver = g.attributes.position.version; if (g.__bv !== ver) { g.__bt = g.__bv === undefined ? -1e9 : T0; g.__bv = ver; } if (Math.abs(T0 - g.__bt) < 2000) return ball(o, g);   // (בד שמתנופף: משתנה עכשיו)
      const k = mark(o), id = g.id + (ver % 997) / 1000; let B = o.__bb;
      if (!B || B[6] !== k || B[7] !== id || B[9]) {
        if (B && o.isInstancedMesh && o.count > 3) { if (B[6] !== k) { B[6] = k; B[8] = T0; B[9] = 1; } if (B[9] && Math.abs(T0 - B[8]) < 1000) return ball(o, g); }   // (קהל שהולך: לא מודדים אותו שוב בכל תמונה)
        let gb = ver ? g.__bg : g.boundingBox; if (!gb || ver && g.__bgv !== ver) { if (ver) { gb = g.__bg = (g.__bg || new Box3()).setFromBufferAttribute(g.attributes.position); g.__bgv = ver; } else { g.computeBoundingBox(); gb = g.boundingBox; } } if (!gb || gb.isEmpty()) return false;
        if (o.isInstancedMesh) { if (!(o.count > 0)) return false; _sB.makeEmpty(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, _sM); _sB.union(_sC.copy(gb).applyMatrix4(_sM)); } _sB.applyMatrix4(o.matrixWorld); } else _sB.copy(gb).applyMatrix4(o.matrixWorld);
        if (!B) B = o.__bb = new Float64Array(10); B[0] = _sB.min.x; B[1] = _sB.min.y; B[2] = _sB.min.z; B[3] = _sB.max.x; B[4] = _sB.max.y; B[5] = _sB.max.z; B[6] = k; B[7] = id; B[8] = T0; B[9] = 0;
      }
      return SO.hidden(B[0], B[1], B[2], B[3], B[4], B[5]);
    };
    const softSprite = (o) => {
      const m = o.material; if (!m || m.depthTest === false || m.sizeAttenuation === false) return false; const M = o.matrixWorld.elements, r = 0.75 * Math.max(Math.hypot(M[0], M[1], M[2]), Math.hypot(M[4], M[5], M[6])) + 0.1; if (!(r < 30)) return false;
      return SO.hidden(M[12] - r, M[13] - r, M[14] - r, M[12] + r, M[13] + r, M[14] + r);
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
          if (ent_alod.nj && this.material && this.material.visible === false) return false;   // PRE_OCC_800: מה שאינו מצויר בין כה וכה
          const c = this.__oc;
          if (c) { if ((S.two ? c.an2 : c.hid || c.ana) && this.__ocv === mark(this)) { S.skipped++; return false; } }
          else if (c === undefined) { this.__oc = null; S.queue.push(this); }
        }
        const r = f.call(this, fr2); if (r && this.isSprite && S.pass && SO.on && softSprite(this)) { SO.hid++; S.skipped++; return false; }   // (עננים ותוויות שמאחורי כותל)
        if (!r || this.isSprite || !(S.pass || ent_alod.sh)) return r;   // AUTO_LOD_702, TINY_702
        if (S.pass && SO.on && softBody(this)) { SO.hid++; S.skipped++; return false; }   // SOFT_OCC_800
        if (S.pass && !S.two) this.__df = S.frame;   // LABEL_SEEN_801: מה שצויר - רק הוא יכול להסתיר תווית (90-entry.js, labelSeen)
        return ent_alod.pick(this, S.pass ? null : fr2);
      };
    }
    S.begin = () => {   // לפני הציור הראשי
      S.pass = S.pass2 = false; G.visible = false; S.skipped = 0; S.mk = -1;   // mk - התמונה האחרונה שבה סומן מה צויר (LABEL_SEEN_801)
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
      T0 = T; const did = S.did === S.frame; S.hid = S.ana = 0; S.asked = 0; let any = false; if (!did) { wallsOk(); wallsNow(E); SO.begin(camera, far); lblMap(); }   // (did - PRE_OCC_800: ציור ההכנה של התמונה הזאת כבר חישב אותם, מאותה עין)
      for (const c of S.list) {
        c.q.visible = false;
        if (c.wait && gl.getQueryParameter(c.qo, gl.QUERY_RESULT_AVAILABLE)) { c.wait = false; if (gl.getQueryParameter(c.qo, gl.QUERY_RESULT)) { c.miss = 0; c.hid = false; } else if (++c.miss >= 2) c.hid = true; }
        if (!did) c.ana = covered(c, E); if (c.ana) { S.ana += c.L.length; c.hid = false; c.miss = 0; c.inF = false; continue; }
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
      G.visible = any; S.pass = S.pass2 = true; S.mk = S.frame; ent_alod.begin();
    };
    S.act = act; S.behind = behind; S.soft = SO; S.far = far;   // לבדיקות
    // PIP_CULL_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״; נמדד: בהליכה בהר הבית התמונה הראשית - 402 ציורים, והחלונית הקטנה שבפינה - 2,773): ציור נוסף מעין אחרת. מה שמאחורי
    // הכתלים מן העין ההיא אינו נשלח (החשבון המדויק, בלי שאלות לכרטיס המסך), וכל השאר - ברשת דלילה לפי גודל התמונה הקטנה. מה שרואים בה - אותו דבר
    S.second = (cam, h) => { if (window.__tmNoOcc === true || ent_xr.on || camera.userData.planCut) return; const E = cam.position; wallsNow(E); SO.begin(cam, far); for (const c of S.list) c.an2 = covered(c, E); G.visible = false; S.pass2 = false; S.pass = S.two = true; ent_alod.second(cam, h); };
    S.secondEnd = () => { S.pass = S.two = ent_alod.nj = false; ent_alod.back(); };
    // PRE_OCC_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״; נמדד: בשער הקרבן התמונה עצמה - 293 גופים, וציור ההכנה של הצללת הפינות - 1,331, כי הוא צייר גם את כל מה שמאחורי הכתלים): ציור ההכנה הוא
    // מאותה עין ממש, ולכן מה שמוסתר בתמונה מוסתר גם בו, ואין לו משקל בהצללה (היא מחושבת רק ממה שנראה). החשבון נעשה פעם אחת, ומשמש גם את התמונה שאחריו. __tmNoPreOcc - בלי
    S.pre = () => {
      if (window.__tmNoPreOcc === true || window.__tmNoOcc === true || ent_xr.on || camera.userData.planCut) return; camera.updateMatrixWorld();
      const E = camera.position, still = E.distanceTo(S.lastEye) < 0.002 && Math.abs(1 - Math.abs(S.lastQ.dot(camera.quaternion))) < 1e-9 && S.lastFov === camera.fov; wallsOk(); wallsNow(E); SO.begin(camera, far); lblMap();
      for (const c of S.list) { c.ana = covered(c, E); c.an2 = c.ana || still && c.hid; } S.did = S.frame + 1; G.visible = false; S.pass2 = false; S.pass = S.two = true;
      ent_alod.second(camera, renderer.domElement.height || 900); ent_alod.tn = 1.7; ent_alod.nj = true;
    };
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
