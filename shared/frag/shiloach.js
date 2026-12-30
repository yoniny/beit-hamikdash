  // SHILOACH_KIT_B2 (fix-b2, 22.11.2026 - the coordinator, after the pictures of the spring beside Chalamish p. 13: "צוק כתום־חום חלק יותר
  // ועליו הרבה ירוק (שרכים, עלים); מפל לבן נראה מהפתח הקטן אל הבריכה, עם קצף ומערבולת כחולה־לבנה; אור לפידים חזק ואור ירח כחלחל; מדרון,
  // סלעים ושיחים מסביב"; "לבנות כפונקציה משותפת, כי סוכן ג יעתיק את המעין לבית ראשון"; "להוציא את כל בניית המעין... לקטע משותף, shared/frag/shiloach.js... אל תכניס תלות ב־SH או בקואורדינטות של בית שני"). THE SPRING OF THE SHILOACH, one build for both
  // houses: a smooth orange-brown cliff of rounded spires with vertical grooves (Chalamish p. 13), and at its foot a small opening out of
  // which the water comes - the user's decision 101: "המים נובעים בקול גדול... ויוצאים כאיסר" (the Yerushalmi: "שילוח היה מוציא מים
  // כאיסר") - as a narrow white fall into a small round basin among grey boulders, foaming and turning (a blue-white whirlpool); ferns and
  // leafy bushes on the cliff's ledges and round its foot; the torches' light and a bluish moonlight (off until setLit). The cliff, the
  // plants, the fall's width, the basin and the lights - model choices.
  // tm_shiloach(ctx, o) - no tie to either house: its place, its ground, its lights and its sound come in o.
  //   o = { x, z: the opening's ground point; mouthY (absolute) or mouthH (over the ground, 1.6): the opening's height;
  //   yaw: 0 = the water comes out toward -z (the cliff behind it, toward +z); ground(x, z) -> y; parent (ctx.root); seed; scale (1); name;
  //   basinR (1.0), basinDz (0.55, the basin's centre before the face), basinY (its water's level; default the ground + 0.36),
  //   fallZ (0.5, where the fall comes down, before the face);
  //   pool: { dx, dz, w, d } - the great pool: its centre in the kit's own frame (as the world's x and z when yaw is 0; dz < 0 is before
  //     the face), w x d, its walls of stone 1 thick, its water at its lowest ground + 0.95 - or null for none;
  //   lights: { torch: 85, moon: 34, torchColor, moonColor, torchPos: [x, y over the opening, z], moonPos } (the frame's; off until setLit);
  //   sfx(name, opts) - the house's player of sounds (optional); roar: { name: "water", dur: 4.5, gain: 3.2 } }
  //   lake: { dx, dz, rx, rz } - the natural pool the fall drops into (default { 2.0, -1.9, 3.2, 2.3 }); false - the small basin instead;
  // -> { G, mouth: {x, y, z}, basinY, pool: { y0, rim, wl, water } | null, lake: { cx, cz, rx, rz, y, center } | null, standFor(off), setBottom(y), setLit(k), roar(), tick(t), swirlMat(),
  //      clump(x, y, z, s), boulder(x, y, z, s), bush(x, y, z, s) (world coordinates), lights }
  // SLICED_800: מחולל (tm_shiloachG), כדי שאפשר יהיה לבנות את המעיין במנות (frag/sliced.js); tm_shiloach - בבת אחת, כמו תמיד
  function tm_shiloach(ctx, o) { const it = tm_shiloachG(ctx, o); let r = it.next(); while (!r.done) r = it.next(); return r.value; }
  var tm_shiloachG = /*@slices*/ function* (ctx, o) {
    const tmW_ = typeof tm_water === "function" ? tm_water : (m) => m;   // WATER_420 (shared/frag/water.js; a test that loads this piece alone has none)
    const G = new Group(); G.name = o.name || "shiloachKit"; (o.parent || ctx.root).add(G);
    const yaw = o.yaw || 0, cs = Math.cos(yaw), sn = Math.sin(yaw), S = o.scale || 1;
    G.position.set(o.x, 0, o.z); G.rotation.y = yaw;
    const W = (lx, lz) => [o.x + lx * cs + lz * sn, o.z - lx * sn + lz * cs];   // local -> world (the group's own rotation)
    const L = (wx, wz) => { const dx = wx - o.x, dz = wz - o.z; return [dx * cs - dz * sn, dx * sn + dz * cs]; };   // world -> local
    const gL = (lx, lz) => { const [wx, wz] = W(lx, lz), y = o.ground(wx, wz); return isFinite(y) ? y : o.mouthY - 1.3; };
    let q = (o.seed || 9091) >>> 0;
    const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    const GY = gL(0, -0.5), MY = o.mouthY != null ? o.mouthY : GY + (o.mouthH || 1.6) * S;
    const noPick = (m) => { m.userData.noPick = true; return m; };
    // PLANT_FLOOR_701 (הסריקה הכללית, 23.12.2026): עלי השרך והשיחים מסומנים כצמח - קרן הרצפה של הדמויות (fig-kit.js floorAt) עוברת דרכם. בהדגמת
    // הפרה ילד שעבר ליד המעיין טיפס על עלי השרך עד שתי אמות וחצי מעל הקרקע, ואחר כך צנח
    const plant = (m) => { m.userData.plant = true; return noPick(m); };
    // ---- the cliff: rounded spires, tapering, with vertical grooves and streaks of light and dark (vertex colours, smooth shading)
    // ROCK_702 (יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״; 11:13: ״גם בצורה - רק לבדוק הדגמות - אני מאשר לשנות את הצבע״): סלע גיר מדורג, כבהרי ירושלים (rock-kit.js tm_crag).
    // עד כאן כיפות חלקות וכתומות, כעמודים. הגושים רחבים ונמוכים משהיו, ויחד הם צוק אחד במדרון; מקום הפתח, הבריכה והדרך - כשהיו
    const rockM = tm_rockMat(0xffffff, { vertexColors: true, bumpScale: 2.6 });
    const recess = (x, y, z) => (Math.abs(x) < 1.25 * S && y < MY + 1.1 * S && z < 0.32 * S);   // the face round the opening stays back
    // WALK_CITY_483 (the user, 3.12.2026: in walk mode the walker goes through large things): the cliff is noPick - no click, no wall for
    // the eye - and so the walker walked through it. Each spire now has a plain copy of its own outline (14 x 6 faces - the drawn one is
    // 56 x 30, too many triangles for his rays), not drawn, for the walker alone (userData.walkFloor, shared/90-entry.js ent_solids):
    // a very large thing - a wall. One face only, so that a walker put inside it walks out. In both houses.
    const walkM = new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const spire = (cx, cz, rx, rz, h, sd, fine, one) => {   // one - הסלע של הפתח: גוש אחד, רטוב תחת הפתח
      const base = Math.min(gL(cx - rx, cz), gL(cx + rx, cz), gL(cx, cz - rz), gL(cx, cz + rz), gL(cx, cz)) - 1.6, top = gL(cx, cz) + h, H = top - base;
      const cut = (x, y, z) => (recess(x, y, z) ? (0.32 + 0.1 * Math.sin(x * 4) + 0.05 * Math.sin(y * 7 + x * 3)) * S : z), K = tm_crag({ cx, cz, rx, rz, base, H, seed: sd, na: fine ? 104 : 72, nt: fine ? 50 : 36, one, wet: one ? [0, MY - 0.1 * S, 0.3 * S] : null, cut, hole: [0, MY, 0.62 * S, 1.2 * S] });
      const wm = new Mesh(K.walk(), walkM); wm.name = "shiloachCliffWalk"; wm.userData.noPick = true; wm.userData.walkFloor = true; wm.userData.walkBarrier = true;   // (a wall, never a floor; a walk does not begin in it - 90-entry.js WALK_BARRIER_483, WALK_START_483)
      wm.castShadow = wm.receiveShadow = false; G.add(wm);
      const m = new Mesh(K.geo, rockM); m.castShadow = m.receiveShadow = true; G.add(noPick(m));
      return { cx, cz, rx, rz, base, top, at: K.at };
    };
    const SPIRES = []; for (const q9 of [
      [0.1 * S, 2.7 * S, 2.6 * S, 2.75 * S, MY - gL(0.1 * S, 2.7 * S) + 1.7 * S, 3.3, 1, 1],   // הסלע שבו הפתח
      [0.6 * S, 4.3 * S, 4.6 * S, 4.0 * S, 8.2 * S, 1.1, 1], [-5.2 * S, 5.0 * S, 4.2 * S, 3.7 * S, 6.4 * S, 2.7, 1], [6.6 * S, 5.6 * S, 4.4 * S, 3.9 * S, 7.0 * S, 4.2, 1],
      [1.8 * S, 9.4 * S, 7.0 * S, 5.0 * S, 10.6 * S, 5.6, 1], [-10.6 * S, 7.6 * S, 4.8 * S, 4.0 * S, 4.6 * S, 6.9], [12.2 * S, 8.6 * S, 4.9 * S, 4.2 * S, 5.0 * S, 8.3],
      [-15.6 * S, 11 * S, 4.6 * S, 4.2 * S, 3.1 * S, 9.1], [17.2 * S, 12 * S, 4.6 * S, 4.2 * S, 3.4 * S, 10.4]
    ]) SPIRES.push(spire(...q9));   // (SLICED_800: סלע סלע)
    // ---- the small opening: a dark hollow with a lip of rock
    // ROCK_702: פתח של ממש בתוך הסלע - צינור קצר וכהה שנכנס פנימה, וסביבו שפה של סלע (עד כאן - עיגול שחור לפני הכותל)
    { const tubeG = new LatheGeometry([[0.001, 1.7], [0.16, 1.62], [0.24, 1.3], [0.28, 0.9], [0.36, 0.5]].map(([a, b]) => new Vector2(a * S, b * S)), 22).rotateX(Math.PI / 2), tp = tubeG.attributes.position, tc = []; for (let i = 0; i < tp.count; i++) { const k = 0.055 * Math.pow(Math.max(0, 1 - (tp.getZ(i) / S - 0.3) / 0.9), 1.6) + 0.004; tc.push(k, k * 0.84, k * 0.66); } tubeG.setAttribute("color", new Float32BufferAttribute(tc, 3));
      const tube = new Mesh(tubeG, new MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: DoubleSide })); tube.position.y = MY; G.add(noPick(tube));
      const lip = new TorusGeometry(0.55 * S, 0.24 * S, 14, 44), lq = lip.attributes.position, lc = []; for (let i = 0; i < lq.count; i++) { const x = lq.getX(i), y = lq.getY(i), z = lq.getZ(i), a = Math.atan2(y, x), R = Math.hypot(x, y), k = 1 + 0.16 * tm_rockN(x * 3 / S, y * 3 / S, 2.1) + 0.07 * tm_rockN(x * 8 / S, y * 8 / S, z * 8 / S), R2 = R < 0.5 * S ? Math.max(0.29 * S, R) : R * k * (1 + 0.12 * Math.sin(a * 3 + 1)); lq.setXYZ(i, x / R * R2, y / R * R2, z * (0.8 + 0.4 * k)); const d = 0.5 + 0.5 * Math.min(1, Math.max(0, (R2 / S - 0.3) / 0.35)); const wt = y < 0 && Math.abs(x) < 0.34 * S ? 0.6 : 1; lc.push(0.42 * d * wt, 0.36 * d * wt, 0.26 * d * wt); } lip.setAttribute("color", new Float32BufferAttribute(lc, 3)); lip.computeVertexNormals();
      const lm = new Mesh(lip, rockM); lm.position.set(0, MY, 0.56 * S); lm.castShadow = lm.receiveShadow = true; G.add(noPick(lm)); }
    // ---- canvas textures: the fall's streaks, the whirlpool, the fern's frond
    const cvs = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t; };
    const fallTex = cvs(128, 512, (x, w, h) => { x.fillStyle = "rgba(214,232,240,0.38)"; x.fillRect(0, 0, w, h); for (let i = 0; i < 230; i++) { const px = rr() * w, py = rr() * h, l = 50 + rr() * 210, al = 0.14 + 0.5 * rr() * rr(), lw = 0.8 + 4.5 * rr() * rr(), c = rr() < 0.74 ? "255,255,255" : "120,164,184", b1 = (rr() - 0.5) * 9, b2 = (rr() - 0.5) * 7; for (const ox of [-w, 0, w]) for (const oy of [0, -h]) { const g = x.createLinearGradient(0, py + oy, 0, py + oy + l); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.45, `rgba(${c},${al.toFixed(3)})`); g.addColorStop(1, `rgba(${c},0)`); x.strokeStyle = g; x.lineWidth = lw; x.beginPath(); x.moveTo(px + ox, py + oy); x.quadraticCurveTo(px + ox + b1, py + oy + l / 2, px + ox + b2, py + oy + l); x.stroke(); } } });
    fallTex.wrapS = fallTex.wrapT = RepeatWrapping; fallTex.repeat.set(1, 2);
    // המערבולת: קצף שנמשך בלולאות רכות ושבורות, לבן ליד המפל ונמוג אל השוליים (עד כאן - קווים לבנים חדים, כציור)
    const swirlTex = cvs(256, 256, (x, w, h) => {
      const gr = x.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); gr.addColorStop(0, "#a9cbd8"); gr.addColorStop(0.3, "#5f97b0"); gr.addColorStop(0.7, "#3d7793"); gr.addColorStop(1, "#33687f"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 420; k++) { const a = rr() * 6.283, u = Math.pow(rr(), 0.8), R = 8 + u * (w / 2 - 14), l = 0.12 + 0.4 * rr(), al = (0.05 + 0.24 * Math.pow(1 - u, 1.4)) * (0.5 + 0.5 * Math.sin(a * 3 + R * 0.09)); if (al < 0.02) continue; x.strokeStyle = `rgba(${rr() < 0.75 ? "240,248,250" : "30,78,100"},${al.toFixed(3)})`; x.lineWidth = 1.2 + 4.5 * rr() * (1 - 0.5 * u); x.lineCap = "round"; x.beginPath(); for (let t = 0; t <= 6; t++) { const b = a + l * t / 6, q = R + 7 * t / 6; const px = w / 2 + Math.cos(b) * q, py = h / 2 + Math.sin(b) * q; if (t) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); }
    });
    swirlTex.center.set(0.5, 0.5);
    // PLANT_702 (rock-kit.js; יוני, 28.12.2026, 11:27: ״לא מספיק - לא השיח ולא האבנים״): שרך, שיחים, עשב וסוף, בגוני ירוק טבעיים. עד כאן: כף אחת בירוק זוהר, אלף פעמים
    const fernM = [[1, 1, 1], [0.84, 0.9, 0.78], [1.1, 1.06, 0.86]].map((c) => { const m = new MeshLambertMaterial({ map: tm_fernTex(), alphaTest: 0.34 }); m.color.setRGB(c[0], c[1], c[2]); return m; }), bladeM = new MeshLambertMaterial({ vertexColors: true });
    const boulM = tm_rockMat(0xb9b0a0, { bumpScale: 2.4 }), bushM = [[0.92, 1.06, 0.66], [0.78, 0.94, 0.56], [1.05, 1.12, 0.74]].map((c) => tm_bushMat(c)), BUSH = [1, 2, 3, 4].map((n) => tm_bushGeo(n + 4, 66)), GRASS = [1, 2, 3].map((n) => tm_bladeGeo(n, { n: 26 })), REED = [1, 2].map((n) => tm_bladeGeo(n + 10, { n: 20, bend: 0.32, w: 0.016, r: 0.17, heads: 3 }));   // ROCK_702
    const frond = tm_frondGeo();
    const BLOBS = [0, 1, 2, 3, 4, 5].map((n) => tm_rockGeo(n + 2));
    // local helpers (lx, ly, lz) and their world forms for the house's own use
    const put = (g, m, lx, ly, lz, sx, sy, ry, sh) => { const b = new Mesh(g, m); b.position.set(lx, ly, lz); b.scale.set(sx, sy, sx); b.rotation.y = ry; b.castShadow = !!sh; b.receiveShadow = true; b.userData.batch = true; G.add(plant(b)); return b; };
    const clumpL = (lx, ly, lz, s, n) => { const m = fernM[Math.floor(rr() * 3)], c = n || 8; for (let k = 0; k < c; k++) { const f = put(frond, m, lx, ly, lz, s * (0.75 + rr() * 0.45), 1, 0); f.scale.y = f.scale.x; f.rotation.set(-0.12 - rr() * 0.55, k * (6.28 / c) + rr() * 0.5, 0, "YXZ"); } };
    const grassL = (lx, ly, lz, s) => put(GRASS[Math.floor(rr() * 3)], bladeM, lx, ly, lz, s, s * (0.85 + 0.3 * rr()), rr() * 6.3);
    // הדרך שבין מצלמת ההדגמה (3.4, ‎-5.6 - בשני הבתים) אל הפתח נשארת פנויה: שם עשב נמוך במקום סוף
    const inView = (x, z) => { const ax = 3.4 * S, az = -5.6 * S, dx = -ax, dz = -0.4 * S - az, t = Math.max(-0.25, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * t, z - az - dz * t) < 1.9 * S; };
    const reedL = (lx, ly, lz, s) => inView(lx, lz) ? grassL(lx, ly + 0.02, lz, s * 0.3) : put(REED[Math.floor(rr() * 2)], bladeM, lx, ly, lz, s * 0.8, s, rr() * 6.3, 1);
    const boulderL = (lx, ly, lz, s) => { const b = new Mesh(BLOBS[Math.floor(rr() * BLOBS.length)], boulM); b.position.set(lx, ly, lz); b.scale.set(s * (1 + rr() * 0.4), s * (0.55 + rr() * 0.25), s * (0.9 + rr() * 0.3)); b.rotation.y = rr() * 6.3; b.castShadow = b.receiveShadow = true; G.add(noPick(b)); return b; };
    const bushL = (lx, ly, lz, s, one) => { for (let k = 0; k < (one ? 1 : 2); k++) { const w = s * (k ? 0.62 : 1), x = lx + (k ? (rr() - 0.5) * s * 1.5 : 0), z = lz + (k ? (rr() - 0.5) * s * 1.5 : 0); put(BUSH[Math.floor(rr() * 4)], bushM[Math.floor(rr() * 3)], x, ly - 0.05, z, w, w * (0.85 + rr() * 0.35), rr() * 6.3, 1); } if (!one) { grassL(lx + s * (rr() - 0.5) * 2, ly, lz - s * 0.8, 0.55 * s); grassL(lx - s * (rr() - 0.5) * 2, ly, lz - s * 0.7, 0.5 * s); } };
    // Finalize after the house has cleared individual plants out of its channel. Ferns use alphaTest, not blended
    // transparency: their identical geometry/material can share draws while retaining every leaf and its depth test.
    // The first house's existing opaque merge makes every merged material receive shadows; retain that policy there.
    const batchPlants = (mergedShadows = false) => {
      const batches = new Map(), materialCounts = new Map();
      for (const m of G.children) if (m.isMesh && !m.isInstancedMesh && m.material && !m.material.transparent) materialCounts.set(m.material, (materialCounts.get(m.material) || 0) + 1);
      for (const m of G.children) {
        if (!m.isMesh || m.isInstancedMesh || !m.visible || m.material.transparent || !m.userData.batch) continue;
        const key = m.geometry.uuid + ":" + m.material.uuid + ":" + m.castShadow + ":" + m.receiveShadow + ":" + m.renderOrder + ":" + m.layers.mask;
        if (!batches.has(key)) batches.set(key, []);
        batches.get(key).push(m);
      }
      for (const list of batches.values()) {
        if (list.length < 2) {
          if (mergedShadows && materialCounts.get(list[0].material) >= 3) list[0].receiveShadow = true;
          continue;
        }
        const first = list[0], im = new InstancedMesh(first.geometry, first.material, list.length);
        list.forEach((m, i) => { m.updateMatrix(); im.setMatrixAt(i, m.matrix); });
        im.instanceMatrix.needsUpdate = true;
        im.castShadow = first.castShadow;
        im.receiveShadow = mergedShadows && materialCounts.get(first.material) >= 3 ? true : first.receiveShadow;
        im.renderOrder = first.renderOrder; im.layers.mask = first.layers.mask;
        im.computeBoundingSphere(); plant(im);
        for (const m of list) G.remove(m);
        G.add(im);
      }
    };
    // (BROW_OFF_B2, the user's decision 176 a: the orange stone over the opening, "like a hat" - removed; the opening stays in the rock)
    const toL = (fn) => (wx, wy, wz, s) => { const [lx, lz] = L(wx, wz); return fn(lx, wy, lz, s); };
    // ---- the basin under the fall: a round bed of stone, its water turning (the whirlpool), grey boulders round it, open toward the front
    const BR = (o.basinR || 1.0) * S, BZ = -(o.basinDz != null ? o.basinDz : 0.55) * S, BY = o.basinY != null ? o.basinY : GY + 0.36;
    // NATURAL_POOL_B2 (the user's decision 122 b: "בריכה טבעית שהמפל נופל לתוכה, כבחלמיש; מקום המילוי בהתאם" - in both houses): by default
    // the fall drops straight into a natural pool before the face (o.lake: { dx, dz, rx, rz } in the kit's frame; o.lake === false - the
    // small basin of before). Its size and outline - model choices
    const LK = o.lake === false ? null : Object.assign({ dx: 2.0, dz: -1.9, rx: 3.2, rz: 2.3 }, o.lake || {});
    const inLake = (x, z, k) => !!LK && Math.pow((x - LK.dx * S) / (LK.rx * S * (k || 1)), 2) + Math.pow((z - LK.dz * S) / (LK.rz * S * (k || 1)), 2) < 1;
    if (!LK) { const bed = new Mesh(new CylinderGeometry(BR, BR * 0.8, BY - GY + 0.8, 24, 1, true), new MeshStandardMaterial({ color: 0x5f5a52, roughness: 1, side: DoubleSide })); bed.position.set(0, (BY + GY - 0.8) / 2, BZ); G.add(noPick(bed));
      const swirlM = tmW_(new MeshStandardMaterial({ map: swirlTex, roughness: 0.1, metalness: 0.05, emissive: 0x1d4456, emissiveIntensity: 0.35 }), { scale: 0.45 });   // WATER_420
      const wtr = new Mesh(new CircleGeometry(BR + 0.05, 32).rotateX(-Math.PI / 2), swirlM); wtr.position.set(0, BY, BZ); G.add(noPick(wtr));
      for (let i = 0; i < 11; i++) { const a = -Math.PI * 0.2 + (i / 10) * Math.PI * 1.4 + (rr() - 0.5) * 0.15, r = BR + 0.16 * S; boulderL(Math.cos(a) * r, BY - 0.05, BZ + Math.sin(a) * r * 0.9 + 0.1, (0.32 + rr() * 0.22) * S); } }
    // ---- STREAM_702 (יוני, 28.12.2026, 12:01: ״הזרם של המים מהחור עד הברכה לא אמיתי - חוץ מזה מעולה״): המים זורמים על קרקעית הפתח, גולשים מעל שפת הסלע ונופלים בקשת (פרבולה).
    // הזרם - צינור של מים שחתכו משתנה כל הזמן: רחב ודק על השפה, מתכנס, ואחר כך מתפצל ונעשה גבשושי ולבן. הגבשושיות והפסים יורדים עם המים ומאיצים כמותם (לפי זמן הנפילה). עד כאן - פס שטוח
    // meetY: הגובה שבו הזרם עובר בדיוק ב־FZ - פי הכלי שממלאים בו; setBottom(y) קוטע את הזרם בפי הכלי
    const FZ = -(o.fallZ != null ? o.fallZ : 0.5) * S, LY = MY - 0.12 * S, LZ0 = 0.3 * S, JET = (LZ0 - FZ) / Math.sqrt(Math.max(0.1 * S, LY - (o.meetY != null ? o.meetY : MY - 0.6 * S))), LZ = LZ0 - JET * Math.sqrt(LY - BY), NSEG = 34, NX = 12, IN = 6;
    const fallG = new BufferGeometry(), fidx = []; for (let i = 0; i < NSEG; i++) for (let k = 0; k < NX; k++) { const a = i * (NX + 1) + k, b = a + NX + 1; fidx.push(a, a + 1, b, a + 1, b + 1, b); }
    { const n = (NSEG + 1) * (NX + 1); for (const [nm, w] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 4]]) fallG.setAttribute(nm, new Float32BufferAttribute(new Float32Array(n * w), w)); fallG.setIndex(fidx); }
    const fallM = new MeshStandardMaterial({ map: fallTex, vertexColors: true, transparent: true, side: DoubleSide, roughness: 0.14, emissive: 0xc4d9e4, emissiveIntensity: 0.16, depthWrite: false });
    const fall = new Mesh(fallG, fallM); fall.renderOrder = 3; fall.frustumCulled = false; G.add(noPick(fall));
    let yBot = BY, TT = 0;
    const flow = (tt) => {
      const P = fallG.attributes.position, N = fallG.attributes.normal, U = fallG.attributes.uv, C = fallG.attributes.color, D = Math.max(0.03, LY - yBot), X = [], F = [];
      for (let i = 0; i <= NSEG; i++) {
        const inn = i < IN, q = inn ? 1 - i / IN : 0, u = inn ? 0 : (i - IN) / (NSEG - IN), d = D * u * u, tau = inn ? -0.28 * q : Math.sqrt(d / S / 10), w = tau - tt;   // tau - הזמן מן השפה, בשניות: הגבשושית נעה עם המים
        const e = d / S, a = (inn ? 0.2 : e < 0.45 ? 0.2 - 0.085 * Math.sqrt(e / 0.45) : 0.115 + 0.035 * (e - 0.45)) * S, b = (inn ? 0.055 : e < 0.45 ? 0.055 + 0.035 * Math.sqrt(e / 0.45) : 0.09 + 0.03 * (e - 0.45)) * S, rg = 0.06 + 0.52 * Math.min(1, e / 1.5);
        const cx = 0.05 * S * Math.min(1, e) * Math.sin(w * 5.1) * Math.sin(w * 3.3 + 1), cy = LY - d + (inn ? 0.05 * q * S : 0), cz = inn ? LZ0 + 0.85 * q * S : LZ0 - JET * Math.sqrt(d), sl = inn ? 0 : Math.atan2(2 * Math.sqrt(d) * D, JET * D);   // sl - שיפוע הזרם
        const ty = -Math.sin(sl), tz = -Math.cos(sl);
        for (let k = 0; k <= NX; k++) {
          const g = (k % NX) / NX * 6.28318, cg = Math.cos(g), sg2 = Math.sin(g), m = 1 + rg * (0.62 * Math.sin(w * 27 + g * 2 + 1.7 * Math.sin(w * 9)) * Math.cos(g * 3 - w * 13) + 0.4 * Math.sin(w * 47 + g * 5) + 0.35 * Math.sin(w * 16 - g)), n = i * (NX + 1) + k, x = cx + a * m * cg, h = b * m * sg2;   // (h - לרוחב הזרם, בניצב לכיוון הנפילה)
          P.setXYZ(n, x, cy + h * -tz, cz + h * ty); const nx = cg / a, nh = sg2 / b, nl = Math.hypot(nx, nh) || 1; N.setXYZ(n, nx / nl, nh / nl * -tz, nh / nl * ty); U.setXY(n, k / NX * 2, -tau * 1.9);
          const wh = Math.min(1, 0.25 + e * 0.75), al = inn ? 0.5 - 0.4 * q : Math.min(1, 0.5 + 0.5 * Math.min(1, e / 1.2) + 0.14 * Math.sin(w * 31 + g * 3)); C.setXYZW(n, 0.62 + 0.38 * wh, 0.76 + 0.24 * wh, 0.84 + 0.16 * wh, al);
        }
      }
      P.needsUpdate = N.needsUpdate = U.needsUpdate = C.needsUpdate = true; fallTex.offset.y = tt * 1.9;
    };
    const setBottom = (y) => { yBot = Math.min(LY - 0.04 * S, y); flow(TT); };
    fallTex.repeat.set(1, 1); setBottom(BY);
    // ---- the foam and the spray where it falls: טיפות עגולות ורכות (עד כאן ריבועים) - מהן נופלות עם הזרם, ומהן ניתזות מן המים; כתם קצף, וגלים שמתפשטים ממקום הנפילה
    const NP = 330, NF = 110, spos = new Float32Array(NP * 3), SPp = [];
    for (let k = 0; k < NP; k++) SPp.push({ a: rr() * 6.283, v: 0.4 + rr() * 1.1, h: 0.05 + 0.42 * rr() * rr(), ph: rr(), sp: 1.1 + rr() * 1.3, o: (rr() - 0.5) * 2, q: (rr() - 0.5) * 2 });
    const dropTex = cvs(32, 32, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(248,252,255,0.75)"); g.addColorStop(1, "rgba(240,248,255,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
    const sg = new BufferGeometry(); sg.setAttribute("position", new BufferAttribute(spos, 3));   // DROPS_801: המערך עצמו (Float32BufferAttribute מעתיק אותו, והטיפות נשארו עומדות במקום אחד)
    const spray = new Points(sg, new PointsMaterial({ map: dropTex, color: 0xf6fbff, size: 0.075 * S, transparent: true, opacity: 0.85, depthWrite: false })); spray.frustumCulled = false; G.add(noPick(spray));
    const foamTex = cvs(128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 520; i++) { const a = rr() * 6.283, u = Math.pow(rr(), 0.7), R = u * w * 0.46, d = (1.2 + 5.5 * rr() * (1 - u * 0.7)), al = (0.75 * Math.pow(1 - u, 0.8) + 0.08) * (0.4 + 0.6 * rr()); x.fillStyle = `rgba(${rr() < 0.8 ? "250,253,255" : "196,220,230"},${al.toFixed(3)})`; x.beginPath(); x.arc(w / 2 + Math.cos(a) * R, h / 2 + Math.sin(a) * R, d, 0, 6.3); x.fill(); } });
    const foams = [0, 1].map((k) => { const f = new Mesh(new CircleGeometry(0.92 * S, 28).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map: foamTex, roughness: 0.6, transparent: true, opacity: 0.8, emissive: 0x7894aa, emissiveIntensity: 0.14, depthWrite: false })); f.position.set(0, BY + 0.02 + 0.006 * k, LZ); f.renderOrder = 3; G.add(noPick(f)); return f; });
    const rings = [0, 1, 2, 3].map((k) => { const f = new Mesh(new RingGeometry(0.86, 1, 56, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0xeaf6fb, transparent: true, opacity: 0.2, depthWrite: false })); f.position.set(0, BY + 0.016, LZ); f.renderOrder = 3; G.add(noPick(f)); return f; });
    // ---- green: ferns on the cliff's ledges and round its foot, leafy bushes, grey boulders on the slope
    for (const sp of SPIRES) {
      // על המדרגות ובסדקים: מחפשים מקום שהסלע בו אופקי או שקוע, וצמח קטן יוצא ממנו (עד כאן הם יצאו מן הכותל החלק)
      const n = 5 + Math.floor(rr() * 4); for (let i = 0; i < n; i++) { let bst = null; for (let t = 0; t < 7; t++) { const a = -Math.PI / 2 + (rr() - 0.5) * 2.6, e = 0.14 + rr() * 0.5, p = sp.at(a, e), p2 = sp.at(a, e + 0.02), fl = Math.hypot(p2[0] - p[0], p2[2] - p[2]) - Math.abs(p2[1] - p[1]) + 0.3 * p[3]; if ((Math.abs(p[0]) < 1.6 * S && p[1] < MY + 2) || p[1] < gL(p[0], p[2]) + 0.6) continue; if (!bst || fl > bst[0]) bst = [fl, p]; } if (!bst) continue; const p = bst[1]; const u = rr(); if (u < 0.42) bushL(p[0], p[1] - 0.14, p[2], (0.5 + rr() * 0.4) * S, 1); else if (u < 0.75) grassL(p[0], p[1] - 0.06, p[2], (0.5 + rr() * 0.5) * S); else clumpL(p[0], p[1] - 0.05, p[2], (0.3 + rr() * 0.2) * S, 7); }
    }
    for (let i = 0; i < 52; i++) { const x = (rr() - 0.5) * 24 * S, z = -0.2 * S + rr() * 3.4 * S - Math.abs(x) * 0.02; if ((x > -4.8 * S && x < 2.8 * S && z < 1.7 * S) || inLake(x, z, 1.15)) continue;   // the way to the opening and the view of it from the side left clear
      const u = rr(), w = inLake(x, z, 1.55); if (w && u < 0.45) reedL(x, gL(x, z) - 0.05, z, (1.5 + rr() * 0.9) * S); else if (u < 0.3 && !inView(x, z)) clumpL(x, gL(x, z) - 0.05, z, (0.36 + rr() * 0.26) * S, 9); else grassL(x, gL(x, z) - 0.03, z, (0.55 + rr() * 0.6) * S); }
    // ליד הפתח (חלמיש, עמ׳ 13): שרכים שיוצאים מן הסלע עצמו, לפי צורתו
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const x = sx * (0.95 + rr() * 1.5) * S, y = MY + (-0.3 + i * 0.75 + rr() * 0.4) * S; let bst = null; for (let a = -2.4; a < -0.7; a += 0.05) for (let e = 0.03; e < 0.8; e += 0.03) { const p = SPIRES[0].at(a, e), d = Math.hypot(p[0] - x, p[1] - y); if (!bst || d < bst[0]) bst = [d, p]; } if (bst[0] < 0.5 * S) clumpL(bst[1][0], bst[1][1] - 0.05, bst[1][2], (0.2 + rr() * 0.16) * S, 7); }
    // לרגלי הצוק: אבנים קטנות שנשרו, ועשב - הקו שבין הסלע לקרקע אינו חתך חד
    for (const sp of SPIRES) for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (rr() - 0.5) * 3.6; let p = null; for (let e = 0.02; e < 0.5; e += 0.02) { const t = sp.at(a, e); if (t[1] > gL(t[0], t[2])) { p = t; break; } } if (!p || (Math.abs(p[0]) < 1.5 * S && p[2] < 1.2 * S) || inLake(p[0], p[2], 1.2)) continue; const x = p[0] + Math.cos(a) * 0.25 * rr(), z = p[2] + Math.sin(a) * 0.35 * rr(), gy = gL(x, z); if (rr() < 0.55) { const s = (0.12 + 0.3 * rr() * rr()) * S, b = put(BLOBS[Math.floor(rr() * 6)], boulM, x, gy + 0.1 * s, z, s * 1.2, s * 0.8, rr() * 6.3, 1); b.userData.plant = false; } else grassL(x, gy - 0.03, z, (0.4 + rr() * 0.45) * S); }
    for (let i = 0; i < 16; i++) { const x = (rr() - 0.5) * 22 * S, z = -0.8 * S + rr() * 2.4 * S; if (Math.abs(x) < 2.6 * S || inLake(x, z, 1.25)) continue; bushL(x, gL(x, z) - 0.1, z, (0.9 + rr() * 0.6) * S); }
    for (let i = 0; i < 14; i++) { const x = (rr() - 0.5) * 24 * S, z = -2.5 * S + rr() * 3 * S; if (Math.abs(x) < 3 * S || inLake(x, z, 1.2)) continue; boulderL(x, gL(x, z) + 0.1, z, (0.5 + rr() * 0.7) * S); }
    // ---- the great pool (optional): four walls of stone and a floor, its water turning, grey boulders on its rim (the way to the basin left
    //      open), ferns along its sides and bushes behind it; a rill from the basin to it
    const EXTRA = [];
    const swirlMat = () => { const t = swirlTex.clone(); t.needsUpdate = true; t.center.set(0.5, 0.5); const m = tmW_(new MeshStandardMaterial({ map: t, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.92, emissive: 0x1d4456, emissiveIntensity: 0.35 }), { scale: 1.2 }); EXTRA.push(t); return m; };   // WATER_420
    let POOL = null;
    let LAKE = null;
    if (LK) {   // NATURAL_POOL_B2: the pool - an irregular round of water, turning, a bank of wet earth round it, grey boulders on its edge
      const cx = LK.dx * S, cz = LK.dz * S, rx = LK.rx * S, rz = LK.rz * S, N = 48;
      const rad = (a) => 1 + 0.09 * Math.sin(a * 3 + 1.3) + 0.06 * Math.sin(a * 5 + 0.4);
      const edge = (a, k) => [cx + Math.cos(a) * rx * rad(a) * k, cz + Math.sin(a) * rz * rad(a) * k];
      const pos = [0, 0, 0], nor = [0, 1, 0], uv = [0.5, 0.5], idx = [];
      for (let i = 0; i <= N; i++) { const a = i / N * 6.283, [x, z] = edge(a, 1); pos.push(x - cx, 0, z - cz); nor.push(0, 1, 0); uv.push(0.5 + 0.5 * Math.cos(a) * rad(a), 0.5 + 0.5 * Math.sin(a) * rad(a)); if (i) idx.push(0, i + 1, i); }
      const wg = new BufferGeometry(); wg.setAttribute("position", new Float32BufferAttribute(pos, 3)); wg.setAttribute("normal", new Float32BufferAttribute(nor, 3)); wg.setAttribute("uv", new Float32BufferAttribute(uv, 2)); wg.setIndex(idx);
      const wm = swirlMat(); wm.side = DoubleSide; wm.transparent = false; wm.opacity = 1;
      const water = new Mesh(wg, wm); water.position.set(cx, BY, cz); water.renderOrder = 2; G.add(noPick(water));
      const sp = [], si = [];
      for (let i = 0; i <= N; i++) { const a = i / N * 6.283, [x1, z1] = edge(a, 0.97), [x2, z2] = edge(a, 1.28); sp.push(x1, BY + 0.01, z1, x2, Math.min(BY + 0.5, gL(x2, z2) + 0.03), z2); if (i) { const k = i * 2; si.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
      const sg2 = new BufferGeometry(); sg2.setAttribute("position", new Float32BufferAttribute(sp, 3)); sg2.setIndex(si); sg2.computeVertexNormals();
      const bank = new Mesh(sg2, new MeshStandardMaterial({ color: 0x6a5e4c, roughness: 1, side: DoubleSide })); bank.receiveShadow = true; G.add(noPick(bank));
      const BANK = [-1.0 * S, FZ];   // the dry bank beside the fall, on its left as one faces the cliff - where one stands to fill
      for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + (rr() - 0.5) * 0.12, [x, z] = edge(a, 1.06); if (Math.hypot(x - BANK[0], z - BANK[1]) < 1.5 * S || Math.hypot(x, z - LZ) < 0.9 * S || Math.hypot(x, z - FZ) < 0.8 * S) continue; boulderL(x, BY - 0.05, z, (0.42 + rr() * 0.45) * S); }
      for (let i = 0; i < 4; i++) { const a = rr() * 6.283, k = 0.35 + rr() * 0.4, [x, z] = edge(a, k); if (Math.hypot(x, z - LZ) < 1.3 * S || Math.hypot(x, z - FZ) < 1.2 * S) continue; boulderL(x, BY - 0.12, z, (0.3 + rr() * 0.25) * S); }   // a few stones in the water
      for (let i = 0; i < 10; i++) { const a = rr() * 6.283, [x, z] = edge(a, 1.4 + rr() * 0.3); if (Math.hypot(x - BANK[0], z - BANK[1]) < 1.8 * S || z > 0.2 * S) continue; if (i % 3 === 0) reedL(x, gL(x, z) - 0.05, z, (1.4 + rr() * 0.8) * S); else if (i % 3 === 1 && !inView(x, z)) clumpL(x, gL(x, z) - 0.05, z, (0.36 + rr() * 0.22) * S, 9); else grassL(x, gL(x, z) - 0.03, z, (0.6 + rr() * 0.4) * S); }   // ferns round it (Chalamish p. 13)
      LAKE = { cx, cz, rx, rz, y: BY, center: W(cx, cz) };
    }
    if (o.pool) {
      const P = o.pool, pw = P.w * S, pd = P.d * S, cx = P.dx * S, cz = P.dz * S, W2 = pw / 2, D2 = pd / 2;
      let lo = Infinity; for (const ax of [-W2, 0, W2]) for (const az of [-D2, 0, D2]) lo = Math.min(lo, gL(cx + ax, cz + az));
      const y0 = isFinite(lo) ? lo : GY, rim = y0 + 1.3, wlv = y0 + 0.95;
      const mSt = new MeshStandardMaterial({ color: 0xbfae8c, roughness: 0.95 }), mSt2 = new MeshStandardMaterial({ color: 0xa8987a, roughness: 0.95 });
      const box = (w, h, d, m, x, y, z) => { const b = new Mesh(new BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; G.add(noPick(b)); return b; };
      box(pw + 2, rim - y0 + 1.5, 1, mSt, cx, y0 - 1.5, cz - D2 - 0.5); box(pw + 2, rim - y0 + 1.5, 1, mSt, cx, y0 - 1.5, cz + D2 + 0.5);
      box(1, rim - y0 + 1.5, pd, mSt, cx - W2 - 0.5, y0 - 1.5, cz); box(1, rim - y0 + 1.5, pd, mSt, cx + W2 + 0.5, y0 - 1.5, cz); box(pw, 0.2, pd, mSt2, cx, y0 - 1.6, cz);
      const water = new Mesh(new PlaneGeometry(pw, pd).rotateX(-Math.PI / 2), swirlMat()); water.position.set(cx, wlv, cz); water.renderOrder = 2; G.add(noPick(water));
      const W2b = W2 + 0.5, D2b = D2 + 0.5;
      for (let i = 0; i < 46; i++) { const side = i % 4, u = rr() * 2 - 1;
        const x = side < 2 ? cx + u * W2b : cx + (side === 2 ? -W2b : W2b), z = side < 2 ? cz + (side === 0 ? -D2b : D2b) : cz + u * D2b;
        if (Math.hypot(x, z - FZ) < 2.4 * S) continue; boulderL(x, rim + 0.2, z, (0.7 + rr() * 0.9) * S); }
      for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, x = cx + sd * (W2b + 0.9), z = cz + (rr() - 0.5) * pd; if (i % 4 < 2) reedL(x, gL(x, z) - 0.05, z, (1.4 + rr() * 0.8) * S); else grassL(x, gL(x, z) - 0.03, z, (0.6 + rr() * 0.5) * S); }
      for (let i = 0; i < 8; i++) { const x = cx + (rr() - 0.5) * pw, z = cz + (cz < 0 ? D2b + 1.2 + rr() * 1.5 : -(D2b + 1.2 + rr() * 1.5)); bushL(x, gL(x, z), z, (0.9 + rr() * 0.5) * S); }
      { const ax = (cx > 0 ? 0.9 : -0.9) * S, az = -0.9 * S, ex = cx + (cx > 0 ? -W2 : W2), ez = Math.min(cz + D2 - 1, az - 1.5), Lr = Math.hypot(ex - ax, ez - az);
        const rill = new Mesh(new PlaneGeometry(0.45 * S, Lr).rotateX(-Math.PI / 2), tmW_(new MeshStandardMaterial({ color: 0x8fc3ec, roughness: 0.1, transparent: true, opacity: 0.85 }), { mode: "flow", flow: [0, 1.4], scale: 0.35 })); if (rill.material.userData.tmWater) rill.material.userData.tmWater.obj = rill;   // WATER_420: running from the fall to the pool (the mesh's +z)
        rill.position.set((ax + ex) / 2, Math.max(gL((ax + ex) / 2, (az + ez) / 2), rim - 0.4) + 0.07, (az + ez) / 2); rill.rotation.y = Math.atan2(ex - ax, ez - az); G.add(noPick(rill)); }
      POOL = { y0, rim, wl: wlv, water };
    }
    // ---- the lights: the torches (warm, from the front, the procession's side) and the moon (bluish, high)
    const LO = Object.assign({ torch: 85, moon: 34, torchColor: 0xffa04a, moonColor: 0x8fb2ff, torchPos: [2.6, 3.6, -5.2], moonPos: [-9, 18, -12] }, o.lights || {});
    const torch = new PointLight(LO.torchColor, 0, 40 * S, 1.3); torch.position.set(LO.torchPos[0] * S, MY + LO.torchPos[1] * S, LO.torchPos[2] * S); G.add(torch);
    const moon = new PointLight(LO.moonColor, 0, 90 * S, 0.6); moon.position.set(LO.moonPos[0] * S, MY + LO.moonPos[1] * S, LO.moonPos[2] * S); G.add(moon);
    const setLit = (k) => { torch.intensity = LO.torch * k; moon.intensity = LO.moon * k; };   // (two lights, always in the scene: no new shaders when lit)
    const RO = Object.assign({ name: "water", dur: 4.5, gain: 3.2 }, o.roar || {});
    const roar = () => { if (typeof o.sfx === "function") try { o.sfx(RO.name, { dur: RO.dur, gain: RO.gain }); } catch (_) {} };
    const tick = (tt) => {
      TT = tt; flow(tt);
      swirlTex.rotation = -tt * 0.9; for (let i = 0; i < EXTRA.length; i++) EXTRA[i].rotation = -tt * 0.25 * (i % 2 ? -1 : 1);
      const D = Math.max(0.03, LY - yBot), T1 = Math.sqrt(D / S / 10), land = yBot <= BY + 0.05;
      for (let k = 0; k < NP; k++) { const p = SPp[k];
        if (k < NF) { const u = (p.ph + tt / T1 * 0.999) % 1, d = D * u * u, w = 0.17 * S * Math.min(1, d / S / 1.2); spos[k * 3] = p.o * w; spos[k * 3 + 1] = LY - d; spos[k * 3 + 2] = LZ0 - JET * Math.sqrt(d) + p.q * w; }
        else { const u = (p.ph + tt * p.sp) % 1, q = p.v * u * 0.55 * S; spos[k * 3] = Math.cos(p.a) * q; spos[k * 3 + 1] = land ? BY + 0.02 + p.h * 4 * u * (1 - u) * S : -1e4; spos[k * 3 + 2] = LZ + Math.sin(p.a) * q; } }
      sg.attributes.position.needsUpdate = true;
      foams.forEach((f, k) => { f.visible = land; f.rotation.y = (k ? -0.9 : 1.3) * tt; f.scale.setScalar((k ? 0.72 : 1) * (1 + 0.07 * Math.sin(tt * (7 + 3 * k) + k))); });
      rings.forEach((f, k) => { const u = (tt * 0.55 + k / 4) % 1; f.visible = land; f.scale.set((0.35 + 1.1 * u) * S, 1, (0.35 + 1.1 * u) * S); f.material.opacity = 0.26 * Math.pow(1 - u, 1.5) * Math.min(1, u * 8); });
    };
    tick(0);
    const [mx, mz] = W(0, 0.3 * S);
    // where one stands to fill a vessel under the fall (NATURAL_POOL_B2): on the bank on the fall's left, facing across it; off = the vessel's
    // mouth from the figure in the figure's own frame (facing +z) - { x, z } -> { x, z, yaw } in the world
    const standFor = (off) => { const ox = (off && off.x) || 0, oz = (off && off.z) || 0.9; if (!LK) { const [x, z] = W(-ox, FZ - oz); return { x, z, yaw }; } const [x, z] = W(-oz, FZ + ox); return { x, z, yaw: yaw + Math.PI / 2 }; };
    return { G, mouth: { x: mx, y: MY, z: mz }, basinY: BY, pool: POOL, lake: LAKE, standFor, setBottom, setLit, roar, tick, swirlMat, batchPlants, clump: toL(clumpL), boulder: toL(boulderL), bush: toL(bushL), lights: { torch, moon } };
  };
