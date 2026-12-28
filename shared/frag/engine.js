  // ===== מנוע 7.0.2 (יוני, 27.12.2026: ״אפשר להוסיף שיפורי מנוע?״) =====
  // OCCLUDE_702: לא לצייר מה שאי אפשר לראות. נמדד: מי שהולך בעזרה מצייר 1,029 גופים, ונראים מהם 55; בהיכל - 420, ונראים 23. השאר מאחורי קירות.
  // הגופים הקטנים (עד 34 אמות) שעומדים במקומם, והתוויות, מקובצים לתאים של 26 אמות; הגדולים (כתלים, תקרות, שורות עמודים) - עם מי שתופס בערך אותו מקום.
  // אחרי שהאטומים צוירו, כרטיס המסך נשאל על התיבה של כל תא: האם נקודה כלשהי שלה נראית?
  // (שאילתת הסתרה של WebGL2; התיבה אינה נראית ואינה משנה דבר בתמונה). תא שפעמיים ברציפות לא נראה - גופיו אינם נשלחים לציור, עד שהתיבה שלו נראית שוב.
  // בטוח: קיר שנעשה שקוף, שער שנפתח או קיר שהוסר אינם מסתירים (הם אינם במפת העומק); התיבה מוגדלת לפי מהירות העין; תא שהעין בתוכו או שנכנס עכשיו לשדה הראייה
  // מצויר; גוף שזז יוצא מן התא ומצויר תמיד. נוגע רק בציור עצמו: visible של הגופים, הצל, הקרניים והלחיצות - כמו שהיו. window.__tmNoOcc = true - בלי
  var ent_occ = (() => {
    const gl = renderer.getContext(), TG = gl.ANY_SAMPLES_PASSED_CONSERVATIVE, OK = typeof gl.createQuery === "function" && !!TG;
    const S = { ok: OK, pass: false, cells: new Map(), list: [], queue: [], later: [], laterAt: 0, frame: 0, hid: 0, asked: 0, moved: 0, skipped: 0, lastEye: new Vector3(1e9, 0, 0), lastQ: new Quaternion(), lastFov: 0 };
    if (!OK) return Object.assign(S, { begin() {}, shadowStart() {}, end() {} });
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
        return f.call(this, fr2);
      };
    }
    S.begin = () => {   // לפני הציור הראשי
      S.pass = S.pass2 = false; G.visible = false; S.skipped = 0;
      if (window.__tmNoOcc === true || ent_xr.on) return;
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
      G.visible = any; S.pass = S.pass2 = true;
    };
    S.act = act; S.behind = behind;   // לבדיקות
    S.shadowStart = () => { S.pass = false; };   // מפת הצל מצוירת אחרי שנקבע מה בשדה הראייה: שם אין הסתרה
    S.end = () => { S.pass = S.pass2 = false; G.visible = false; };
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
