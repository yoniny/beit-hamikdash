  // plugin/js/warp.js
  // ===== Beit Sheni 4.8.7 (WARP_487): THE COURTS MEASURED BETWEEN THE WALLS =====
  // The user, 7.12.2026 23:35 ("309 ודאי ש ב'") and 23:54 ("327. כמו ישראל"): the court 187 x 135 and the women's court 135 x 135 from wall
  // to wall, as the Rambam (Beit HaBechirah 5:12). The numbers, the decisions and the sources: WARP in 10-core.js. The model is built as
  // before; this module moves what it SHOWS, once all the house's modules have built (it runs before the interface, ui.js), and from then
  // on whatever is added to the house as it is (the demonstrations build on their first use, the labels come with the interface):
  //  - a thing that moves as one (a group no larger than 45 x 45 amot - a room, a figure, a gate; a sprite or a light; a mesh of 4 amot
  //    at most; or anything wholly where the move is the same) is drawn moved as a whole: its own updateMatrix adds the move at its
  //    "anchor" - the side of it nearer the wall that carries it (or its middle, inside a room of WARP.ROOMS) - every time it is set, so a
  //    figure walking from the court through a gate is drawn moved where he is (a moving one with the soft rooms: no jump at a door);
  //  - a large mesh across a strip (a floor, a wall, the Mount's ground) has its points moved (its geometry, a copy of it if shared);
  //  - an instanced mesh across a strip has each copy moved (its setMatrixAt / getMatrixAt keep the copies' own numbers);
  //  - the eye's flights to the house's numbers (90-entry.js flyTo) and the walk's start of a view go through ctx.shared.warpP.
  // A thing marked userData.noWarp is left as it is. WARP.on = false before the build: the model as until 4.8.6.
  async function buildWarp(ctx2) {
    if (!WARP.on || !ctx2 || !ctx2.root) return;
    const root = ctx2.root;
    const tv = new Vector3(), tw = new Vector3(), m3 = new Matrix3(), m4 = new Matrix4(), dd = [0, 0], d2 = [0, 0];
    const UNITS = new WeakSet(), DONE = new WeakSet(), ST = new WeakMap(), BAKEDG = new WeakSet(), BAKED = [], FIGS = new Set();
    const ident3 = (e) => Math.abs(e[0] - 1) < 1e-9 && Math.abs(e[5] - 1) < 1e-9 && Math.abs(e[10] - 1) < 1e-9 && Math.abs(e[1]) < 1e-9 && Math.abs(e[2]) < 1e-9
      && Math.abs(e[4]) < 1e-9 && Math.abs(e[6]) < 1e-9 && Math.abs(e[8]) < 1e-9 && Math.abs(e[9]) < 1e-9;
    const toLocal = (v, P) => { if (P && !ident3(P.matrixWorld.elements)) v.applyMatrix3(m3.setFromMatrix4(P.matrixWorld).invert()); return v; };
    const inRoom = (x, z) => WARP.ROOMS.find((R) => x >= R.x0 && x <= R.x1 && z >= R.z0 && z <= R.z1) || null;
    // WARP_RAY_701 (הסריקה הכללית, 23.12.2026): עותקים מרובים (InstancedMesh) שחוצים רצועה מצוירים מוזזים: המקום המוצג כתוב ב־instanceMatrix,
    // ו־getMatrixAt שלהם נשאר במספרי הבית (inst, למטה). אבל הקרן של three, והתיבה והכדור שהוא מחשב לעותקים, קוראים את getMatrixAt - ולכן
    // כל קרן (מצב ההליכה, הרצפה שתחת הדמויות, לחיצת העכבר) פגשה אותם במקומם שלפני ההזזה. נמדד: הסורג הצפוני מצויר ב־z ‎-82.5, וההולך
    // שבא מן החיל נעצר ב־‎-79.35, שלוש אמות לפניו; ואיש הר הבית, בעבודת הבוקר, עלה לרגע על עמוד סורג שאינו שם. עכשיו שלושתם קוראים את
    // המקום המוצג (getMatrixAt של three עצמו, שקורא את instanceMatrix); raycast-bounds.js ותיבות הדלתות שב־90-entry.js - כמותם
    {
      const P = InstancedMesh.prototype, shown = P.getMatrixAt;
      if (!P.__warpRay) {
        P.__warpRay = true;
        for (const k of ["raycast", "computeBoundingSphere", "computeBoundingBox"]) {
          const f = P[k];
          P[k] = function (a, b) {
            if (!Object.prototype.hasOwnProperty.call(this, "getMatrixAt")) return f.call(this, a, b);
            const own = this.getMatrixAt;
            this.getMatrixAt = shown;
            try { return f.call(this, a, b); } finally { this.getMatrixAt = own; }
          };
        }
      }
    }
    // ---- the eye
    ctx2.shared.warpP = (a) => (Array.isArray(a) ? WARP.p(a) : a && a.isVector3 ? WARP.v(a.clone()) : a);
    ctx2.shared.warpV = (v) => WARP.v(v);
    // BENCH_FEET_487 (the user, 8.12.2026 01:52: "תעלה את רגלי הכהנים מעל האצטבא"): a figure (a group 2 to 5 amot high, no wider than
    // 2.6), and whatever small thing moves (the lamb, the limbs, the bowls), that stands over a row of the court's benches is drawn on its
    // top - the rows' height where its foot stands (57-add208.js SH.benches.liftAt, the rows as drawn); between the rows, on the floor
    // BIK_GAP_702: userData.noRow - מי שהולך לאורך המעבר שבין שתי שורות: על רצפת העזרה (הריכוך של liftAt, שנועד למי שחוצה אותן, הרים אותו לגובהן)
    const BEN = () => ctx2.shared.benches || null;
    const tf = new Vector3();
    // ---- what moves as one: its matrix with the move at its anchor (live)
    function U() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      const s = ST.get(this);
      if (s && WARP.on) {
        const p = this.position, P = this.parent, pe = P ? P.matrixWorld.elements : null, c = s.ck;
        if (!s.moved && (p.x !== s.p0[0] || p.y !== s.p0[1] || p.z !== s.p0[2])) s.moved = true;
        const B = s.small && !this.userData.noRow && (s.fig || s.moved || this.userData.liftNow) ? BEN() : null, bv = B ? B.ver : 0;
        if (c[0] !== p.x || c[1] !== p.y || c[2] !== p.z || c[9] !== bv || (pe && (c[3] !== pe[12] || c[4] !== pe[13] || c[5] !== pe[14] || c[6] !== pe[0] || c[7] !== pe[2] || c[8] !== pe[8]))) {
          c[0] = p.x; c[1] = p.y; c[2] = p.z; c[9] = bv;
          if (pe) { c[3] = pe[12]; c[4] = pe[13]; c[5] = pe[14]; c[6] = pe[0]; c[7] = pe[2]; c[8] = pe[8]; }
          tv.set(p.x + s.e[0], p.y + s.e[1], p.z + s.e[2]);
          if (P) tv.applyMatrix4(P.matrixWorld);
          WARP.d(tv.x, tv.z, dd, s.moved, s.nr);
          let lift = 0;
          if (B && B.on && typeof B.liftAt === "function") {   // BENCH_FEET_487: where its own origin (the feet) is drawn
            tf.set(p.x, p.y, p.z);
            if (P) tf.applyMatrix4(P.matrixWorld);
            lift = B.liftAt(tf.x + dd[0], tf.z + dd[1], tf.y) || 0;
          }
          toLocal(tv.set(dd[0], 0, dd[1]), P);
          s.dl[0] = tv.x; s.dl[1] = tv.y; s.dl[2] = tv.z;
          toLocal(tv.set(0, 1, 0), P); s.uv[0] = tv.x; s.uv[1] = tv.y; s.uv[2] = tv.z; s.lift = lift;
        }
        // BENCH_EASE_603 (בדיקת סעיף 51, 16.12.2026: מביא הביכורים עלה על שורת האצטבאות בבת אחת - אמה שלמה בעשירית שנייה, והסל עמו): העלייה
        // אל האצטבא והירידה ממנה בהדרגה (קבוע זמן של 0.15 שנייה), ולא בקפיצה; כשהזמן קופץ (התחלה מחדש, דילוג) - מיד
        const now = performance.now(), dtL = now - s.lt;
        s.lc = !(dtL >= 0 && dtL < 500) || !Number.isFinite(s.lc) ? s.lift : s.lc + (s.lift - s.lc) * (1 - Math.exp(-dtL / 150));
        // BOWL_HAND_701: מי שאוחז בכלי, והכלי שבידו, מוגבהים מיד ויחד (הכלי שעדיין לא זז ממקומו הראשון לא הוגבה כלל - נמדד: אמה שלמה מתחת ליד; וכשהיה בין השורות התעכב מאחוריה)
        if (this.userData.liftNow || Math.abs(s.lc - s.lift) < 1e-3) s.lc = s.lift;
        s.lt = now;
        const m = this.matrix.elements;
        m[12] += s.dl[0] + s.uv[0] * s.lc; m[13] += s.dl[1] + s.uv[1] * s.lc; m[14] += s.dl[2] + s.uv[2] * s.lc;
      }
      this.matrixWorldNeedsUpdate = true;
    }
    function unit(o, b) {
      UNITS.add(o);
      const P = o.parent;
      o.updateWorldMatrix(true, false);
      tw.setFromMatrixPosition(o.matrixWorld);
      const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
      let ax = cx, az = cz;
      const wa = o.userData && o.userData.warpAt;   // STAIRS_WALK_503: a flight goes with the landing it comes up to (its top end, as built)
      if (wa) { ax = wa[0]; az = wa[1]; }
      else if (!inRoom(cx, cz)) {   // the side nearer the wall that carries it (both sides opposite ways: its middle)
        const a0 = WARP.d(b.min.x, cz, d2)[0], a1 = WARP.d(b.max.x, cz, d2)[0];
        ax = a0 * a1 < 0 ? cx : Math.abs(a1) > Math.abs(a0) ? b.max.x : Math.abs(a0) > Math.abs(a1) ? b.min.x : cx;
        const c0 = WARP.d(cx, b.min.z, d2)[1], c1 = WARP.d(cx, b.max.z, d2)[1];
        az = c0 * c1 < 0 ? cz : Math.abs(c1) > Math.abs(c0) ? b.max.z : Math.abs(c0) > Math.abs(c1) ? b.min.z : cz;
      }
      toLocal(tv.set(ax - tw.x, 0, az - tw.z), P);
      const dx = b.max.x - b.min.x, dz = b.max.z - b.min.z, dy = b.max.y - b.min.y, isG = !(o.isMesh || o.isLine || o.isPoints || o.isSprite || o.isLight);
      const small = !(o.isSprite || o.isLight) && Math.max(dx, dz) <= 3, fig = isG && small && dy >= 2 && dy <= 5 && Math.max(dx, dz) <= 2.6;   // BENCH_FEET_487
      ST.set(o, { e: [tv.x, tv.y, tv.z], p0: [o.position.x, o.position.y, o.position.z], moved: false, small, fig, ck: [NaN, NaN, NaN, NaN, NaN, NaN, NaN, NaN, NaN, NaN], dl: [0, 0, 0], uv: [0, 1, 0], lift: 0, lc: NaN, lt: -1e9, nr: !!(o.userData && o.userData.warpNoRooms) });   // CHAMBERS_3_503: nr - כרצפה שסביבו, בלי הזזת החדרים
      if (fig) FIGS.add(o);   // WALL_PASS_487: the checks' list of the figures (ctx2.shared.warp.figs)
      o.updateMatrix = U; o.__mT = undefined;   // MATRIX_KEEP_800 (00-lib.js): החישוב הוא שלו
      o.updateMatrix();
    }
    // ---- a large mesh across a strip: its points moved - by the strips alone, or, when it stands wholly in a room, as that room. A
    // geometry used by another thing too is copied first (the first copy keeps the numbers as built, ORIG, for those that come after)
    const ORIG = new WeakMap();
    function bake(o, b) {
      const g0 = o.geometry;
      if (!g0 || !g0.attributes || !g0.attributes.position || o.__wGeo === g0) return;
      let g = g0;
      if (BAKEDG.has(g0)) {
        g = g0.clone();
        const src = ORIG.get(g0);
        if (src) g.attributes.position.array.set(src);
      } else if (o.__wShared || USE.get(g0) > 1) g = g0.clone();
      if (g !== g0) o.geometry = g;
      const inR = !(o.userData && o.userData.warpNoRooms) && WARP.ROOMS.some((R) => b.min.x >= R.x0 && b.max.x <= R.x1 && b.min.z >= R.z0 && b.max.z <= R.z1);   // CHAMBERS_3_503
      const pos = g.attributes.position, M = o.matrixWorld, inv = m4.copy(M).invert();
      if (!ORIG.has(g)) ORIG.set(g, new Float32Array(pos.array));
      let n = 0;
      for (let i = 0; i < pos.count; i++) {
        tv.fromBufferAttribute(pos, i).applyMatrix4(M);
        WARP.d(tv.x, tv.z, dd, false, !inR);
        if (!dd[0] && !dd[1]) continue;
        tv.x += dd[0]; tv.z += dd[1];
        tv.applyMatrix4(inv);
        pos.setXYZ(i, tv.x, tv.y, tv.z);
        n++;
      }
      if (n) { pos.needsUpdate = true; g.computeBoundingBox(); g.computeBoundingSphere(); }
      BAKEDG.add(g);
      if (!o.__wGeo) BAKED.push(o);
      o.__wGeo = g;
    }
    // ---- an instanced mesh across a strip: each copy moved; its own numbers kept for setMatrixAt / getMatrixAt
    function inst(o) {
      DONE.add(o);
      const L = new Float32Array(o.instanceMatrix.array), im = new Matrix4();
      const write = (i) => {
        im.fromArray(L, i * 16);
        tv.setFromMatrixPosition(im).applyMatrix4(o.matrixWorld);
        WARP.d(tv.x, tv.z, dd, false, !!(o.userData && o.userData.warpNoRooms));   // TEVILA_LAMPS_702 (M-023)
        if (dd[0] || dd[1]) {
          toLocal(tv.set(dd[0], 0, dd[1]), o);
          im.elements[12] += tv.x; im.elements[13] += tv.y; im.elements[14] += tv.z;
        }
        im.toArray(o.instanceMatrix.array, i * 16);
      };
      o.updateWorldMatrix(true, false);
      for (let i = 0; i < L.length / 16; i++) write(i);
      o.instanceMatrix.needsUpdate = true;
      o.setMatrixAt = function (i, m) { m.toArray(L, i * 16); write(i); };
      o.getMatrixAt = function (i, m) { return m.fromArray(L, i * 16); };
      if (o.boundingSphere !== undefined) o.boundingSphere = null;
      if (o.boundingBox !== undefined) o.boundingBox = null;
    }
    // ---- the sorting
    const BB = new Box3(), B2 = new Box3();
    const boxOf = (o) => {   // the world box of what it draws (each thing's own geometry - not its children twice)
      BB.makeEmpty();
      o.traverse((q) => {
        if (q.isLight || q.isSprite) { q.getWorldPosition(tv); BB.expandByPoint(tv); return; }
        const g = q.geometry;
        if (!g || !g.attributes || !g.attributes.position) return;
        let lb;
        if (q.isInstancedMesh) { if (!q.boundingBox) q.computeBoundingBox(); lb = q.boundingBox; }
        else { if (!g.boundingBox) g.computeBoundingBox(); lb = g.boundingBox; }
        if (!lb || lb.isEmpty()) return;
        B2.copy(lb).applyMatrix4(q.matrixWorld);
        BB.union(B2);
      });
      return BB.isEmpty() ? null : BB.clone();
    };
    const crosses = (K, a, z) => K.some((k) => k[0] > a + 1e-6 && k[0] < z - 1e-6);
    const lin = (K, v) => (K === WARP.KX ? WARP.d(v, 0, d2, false, true)[0] : WARP.d(0, v, d2, false, true)[1]);
    function constant(b) {
      if (crosses(WARP.KX, b.min.x, b.max.x) || crosses(WARP.KZ, b.min.z, b.max.z)) return false;
      if (Math.abs(lin(WARP.KX, b.min.x) - lin(WARP.KX, b.max.x)) > 1e-6 || Math.abs(lin(WARP.KZ, b.min.z) - lin(WARP.KZ, b.max.z)) > 1e-6) return false;
      for (const R of WARP.ROOMS) {
        const ov = b.max.x > R.x0 && b.min.x < R.x1 && b.max.z > R.z0 && b.min.z < R.z1;
        if (ov && !(b.min.x >= R.x0 && b.max.x <= R.x1 && b.min.z >= R.z0 && b.max.z <= R.z1)) return false;
      }
      return true;
    }
    function classify(o) {
      if (!o || !o.isObject3D || DONE.has(o) || UNITS.has(o) || o.isCamera) return;
      if (o.userData && o.userData.noWarp) { DONE.add(o); return; }
      const b = boxOf(o);   // (the world matrices are current: the caller updated them)
      const isG = !(o.isMesh || o.isLine || o.isPoints || o.isSprite || o.isLight);
      if (!b) {   // nothing drawn yet - a group filled later: what is added to it is sorted when it comes
        DONE.add(o);
        for (const c of o.children.slice()) classify(c);
        return;
      }
      if (o.isSprite || o.isLight || constant(b)) { unit(o, b); return; }
      const dx = b.max.x - b.min.x, dz = b.max.z - b.min.z;
      if (isG) {
        if (dx <= 45 && dz <= 45) { unit(o, b); return; }
        DONE.add(o);
        for (const c of o.children.slice()) classify(c);
        return;
      }
      if (o.isInstancedMesh) { if (dx <= 4 && dz <= 4) unit(o, b); else inst(o); return; }
      if (Math.max(dx, dz) <= 4) { unit(o, b); return; }
      DONE.add(o);
      bake(o, b);
      for (const c of o.children.slice()) classify(c);
    }
    // ---- the house as built so far
    const USE = new Map();
    root.traverse((o) => { if (o.geometry) USE.set(o.geometry, (USE.get(o.geometry) || 0) + 1); });
    root.updateMatrixWorld(true);
    DONE.add(root);
    for (const c of root.children.slice()) classify(c);
    root.updateMatrixWorld(true);
    // PAVE_ALIGN_700 (דיווח משתמש באוצריא שהעביר יוני, 19.12.2026: ״בריצפה ליד המזבח הריבועים לא מסודרים טוב״ - ״בדוק את זה״): ריצוף
    // העזרה בנוי מחתיכות רבות (boxHoles: הרצפה חתוכה סביב הטבעות, הלשכות, הבורות והשערים), ולכל חתיכה המרקם התחיל מפינתה שלה - ולכן
    // קווי המרצפות לא המשיכו מחתיכה לחתיכה, וליד המזבח ובית המטבחים נראו ריבועים בגדלים ובמקומות שונים. עכשיו פני כל חתיכת ריצוף
    // (החומרים pave ו־paveFine) ממופים לפי מקומם בעולם, אחרי ההזזה של המידות - רשת מרצפות אחת רצופה בכל העזרה. רק הפנים העליונים; חתיכה
    // מסובבת נשארת כמו שהיא
    const PV = (ctx2.M || M), isPave = (x) => !!x && (x === PV.pave || x === PV.paveFine);
    const paveUV = (o) => {
      if (!o || !o.isMesh || o.isInstancedMesh || !o.geometry || !o.geometry.attributes) return;
      if (!(isPave(o.material) || (o.userData && isPave(o.userData.herodBase)))) return;
      let g = o.geometry; if (g.__paveUV) return;
      if (!g.attributes.uv || !g.attributes.normal || !g.attributes.position) return;
      o.updateWorldMatrix(true, false);
      const e = o.matrixWorld.elements; if (!ident3(e)) return;
      if ((USE.get(g) || 0) > 1 || o.__wShared) { g = g.clone(); o.geometry = g; if (o.__wGeo) { o.__wGeo = g; BAKEDG.add(g); } }
      const uv = g.attributes.uv, ps = g.attributes.position, nr = g.attributes.normal;
      for (let i = 0; i < uv.count; i++) if (nr.getY(i) > 0.5) uv.setXY(i, ps.getX(i) + e[12], ps.getZ(i) + e[14]);
      uv.needsUpdate = true; g.__paveUV = true;
    };
    try { root.traverse(paveUV); } catch (e) { console.warn("[warp] pave: " + (e && e.message)); }
    // ---- what comes later: sorted before the frame that would draw it
    const Q = new Set();
    const inScope = (p) => { for (let q = p; q; q = q.parent) { if (UNITS.has(q) || (q.userData && q.userData.noWarp)) return false; if (q === root) return true; } return false; };   // SHUK_WARP_503: noWarp על קבוצה חל גם על מה שנוסף אליה אחר כך (שווקי ירושלים, מחוץ להר הבית: הזזת העזרות אינה שלהם)
    const add0 = Object3D.prototype.add;
    Object3D.prototype.add = function (...a) {
      const r = add0.apply(this, a);
      for (const o of a) if (o && o.isObject3D && o !== this && !UNITS.has(o) && !DONE.has(o) && inScope(this)) Q.add(o);
      return r;
    };
    const flush = () => {
      if (!Q.size) return;
      const list = [...Q];
      Q.clear();
      for (const o of list) {
        if (!o.parent || UNITS.has(o) || DONE.has(o) || !inScope(o.parent)) continue;
        try {
          o.parent.updateWorldMatrix(true, false);
          o.updateMatrixWorld(true);
          o.traverse((q) => { if (!q.geometry) return; if (USE.has(q.geometry)) q.__wShared = true; else USE.set(q.geometry, 1); });
          classify(o);
          o.updateMatrixWorld(true);
          o.traverse(paveUV);   // PAVE_ALIGN_700: גם ריצוף שנוסף אחר כך
        } catch (e) { console.warn("[warp] " + (o.name || o.type) + ": " + (e && e.message)); }
      }
    };
    const scene = ctx2.scene;
    if (scene) {
      const ob0 = scene.onBeforeRender;
      scene.onBeforeRender = function (...a) { try { flush(); } catch (_) {} return ob0 ? ob0.apply(this, a) : undefined; };
    }
    // a large mesh whose geometry a switch replaced: the new one moved too
    let tick = 0;
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
      try { flush(); } catch (_) {}
      if (++tick % 60) return;
      for (const o of BAKED) {
        if (o.geometry && o.geometry !== o.__wGeo && !BAKEDG.has(o.geometry)) { try { o.__wShared = true; o.updateWorldMatrix(true, false); const b = boxOf(o); if (b) bake(o, b); } catch (_) {} }
      }
    });
    WARP.shown = true;   // WARP_FLOOR_487: from now on a floor asked at the house's numbers is asked where they are shown (WARP.h)
    // the floor under a point of the house's numbers, as shown (the demonstrations' figures stand at their own numbers and are drawn moved)
    ctx2.shared.floorYH = (x, y, z) => { const q = WARP.h(x, z); return typeof ctx2.shared.floorY === "function" ? ctx2.shared.floorY(q[0], y, q[1]) : -Infinity; };
    ctx2.shared.warp = { on: () => WARP.on, units: () => UNITS, flush, classify, figs: () => [...FIGS].filter((o) => o.parent) };
  }
