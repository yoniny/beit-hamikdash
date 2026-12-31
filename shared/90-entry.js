  //@@slot top-note
  function applyTheme(theme) {
    if (!theme || !theme.colorScheme) return;
    const cs = theme.colorScheme;
    const r = document.documentElement;
    r.style.setProperty("--bg", cs.surface);
    r.style.setProperty("--fg", cs.onSurface);
    r.style.setProperty("--muted", cs.outline);
    r.style.setProperty("--primary", cs.primary);
    r.style.setProperty("--primary-dim", cs.primary);
    r.style.setProperty("--card", cs.surfaceContainerHighest || cs.surface);
    r.style.setProperty("--border", cs.outline);
    if (theme.typography && theme.typography.fontFamily) {
      r.style.setProperty("--font", "'" + theme.typography.fontFamily + "','David',serif");
    }
    document.body.classList.toggle("dark-mode", theme.mode === "dark");
  }
  function showToast(msg, dur = 3e3) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), dur);
  }
  //@@slot makeLabelSprite2
    // 1.0.1-L (L.89): the bracket of a source in a clearly smaller font, 28 of 48 px (ui_labelText, 70-ui.js), so that a long label takes less of the view
    const font = '600 48px "Segoe UI",Arial', fontSmall = '600 28px "Segoe UI",Arial';
    const pad = 26;
    // LABEL_NO_SRC_501 (the user, 30.11.2026: the small source brackets in the floating titles - "אפשר לראות את זה בכרטיסיה"): the title
    // carries no source; the card keeps all of them. ui_stripSrc takes only a source's bracket (a measure in brackets stays), and a title
    // that is nothing but a bracket stays whole.
    // LAZY_LABELS_486 (70-ui.js, lbl_lazy): measured now on a shared canvas; its own canvas is painted when the label is first drawn
    const lt = ui_labelText(lbl_S().mctx, tm_en(ui_stripSrc(tm_en(text))), font, fontSmall);   // ENGLISH_702
   
    const tw = Math.max(8, Math.ceil(lt.w));
    const W = tw + pad * 2, H = 48 + pad * 2;
    const paint = (c) => {
      if (l && l.box) {   // a rounded dark plate with a gold rim, so that the number reads on the stone of the altar
        const r = 22, x0 = 6, y0 = 10, x1 = W - 6, y1 = H - 10;
        c.beginPath();
        c.moveTo(x0 + r, y0); c.lineTo(x1 - r, y0); c.quadraticCurveTo(x1, y0, x1, y0 + r); c.lineTo(x1, y1 - r); c.quadraticCurveTo(x1, y1, x1 - r, y1);
        c.lineTo(x0 + r, y1); c.quadraticCurveTo(x0, y1, x0, y1 - r); c.lineTo(x0, y0 + r); c.quadraticCurveTo(x0, y0, x0 + r, y0); c.closePath();
        c.fillStyle = typeof l.box === "string" ? l.box : "rgba(24,16,6,.86)";
        c.fill();
        // MEASURES_211: a plate may carry its own rim colour (l.rim) - the colour of the line it names (the altar's measures)
        c.lineWidth = typeof l.rim === "string" ? 9 : 4;
        c.strokeStyle = typeof l.rim === "string" ? l.rim : "rgba(243,220,154,.9)";
        c.stroke();
      }
      lt.draw(c, W - pad, H / 2);
    };
    const spr = new Sprite(new SpriteMaterial({ map: null, transparent: true, depthTest: !(l && l.onTop), depthWrite: false }));
    lbl_lazy(spr, W, H, paint);
    //@@slot makeLabelSprite2-2
    const hAmot = (size || 4) * H / 48;
    spr.scale.set(hAmot * W / H, hAmot, 1);
    return spr;
  }
  // ===== 1.0.1-K: the load measurements. ent_load.loading is true until the overlay goes: the animation loop renders nothing meanwhile =====
  var ent_envRestored = 0;   // PMREM_RESTORE_R11: how many times the environment was baked again (the tests read it)
  var ent_load = { loading: true, rows: [], tEntry: performance.now(), printed: false, firstVisibleMs: null };
  // LOAD_SLICE_R10 (issue #2 R10): the long tasks while loading (over 50 ms each, the browser's own count) - their number, the longest and
  // their sum go into the "[load]" table, so the slicing can be measured on a weak computer
  var ent_long = { n: 0, max: 0, sum: 0 };
  try { new PerformanceObserver((l) => { if (!ent_load.loading) return; for (const e of l.getEntries()) { (window.__longTasks || (window.__longTasks = [])).push([Math.round(e.startTime), Math.round(e.duration)]); ent_long.n++; ent_long.max = Math.max(ent_long.max, e.duration); ent_long.sum += e.duration; } }).observe({ type: "longtask", buffered: true }); } catch (_) {}
  function ent_mark(step, ms, note) {
    ent_load.rows.push({ step, ms: Math.round(ms * 10) / 10, at: Math.round(performance.now()), note: note || "" });
  }
  // 1.0.1-H (the user: "ב-360 מעלות הוא נתקע ולא מסתובב נכון"): the renderer asks for the discrete GPU, the pixel ratio is capped at 1.5 (a
  // 4K/HiDPI screen rendered at 2x was the heaviest single cost) and the shadow map is 2048 (4096 at 1.0.0); see also the orbit limits below
  // and the lighter cloud ray test in ui.js
  var renderer = new WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  // LOAD_211 (the user, 14.11.2026: "זמן הטעינה הוכפל לפחות, יש דרך לקצר?"): the shaders' logs are not read - three.js then never waits
  // for a program to finish linking before its first use (on Windows/ANGLE the wait is the heaviest single cost of the first frame)
  renderer.debug.checkShaderErrors = false;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  // 1.0.1-H (robustness, the user: "נתקע ולא מסתובב נכון"): a webview may create the page while its tab is hidden - window.innerWidth /
  // innerHeight are then 0, the camera aspect becomes NaN and OrbitControls divides a drag by the canvas height (0): every value turns
  // NaN and the camera is stuck for good. The view is therefore never sized below 2 x 2, and fitToWindow() below re-fits it when the
  // window gets its real size (on "resize", and from a watchdog for webviews that show the tab without firing "resize").
  function viewSize() { return [Math.max(2, window.innerWidth || 0), Math.max(2, window.innerHeight || 0)]; }
  var viewWH = viewSize();
  renderer.setSize(viewWH[0], viewWH[1]);
  renderer.shadowMap.enabled = true;
  //@@slot after-viewWH
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  var mainEl = document.getElementById("main");
  if (mainEl) mainEl.appendChild(renderer.domElement);
  else document.body.appendChild(renderer.domElement);
  var scene = new Scene();
  scene.fog = new Fog(0xebe8de, 1400, 4600);   // NATURE_702: גוון האובך קרוב לשמים שבאופק (עד כאן 0xe8d6b4)
  ent_mark("renderer + scene", performance.now() - ent_load.tEntry);
  var ent_t = performance.now();
  var pmrem = new PMREMGenerator(renderer);
  //@@slot ent_room
  ent_room.position.y = 0;
  ent_room.traverse((o) => { if (o.isPointLight) o.intensity = 5; });
  var ent_envRT = pmrem.fromScene(ent_room, 0.04);   // PMREM_RESTORE_R11: kept - baked again into this same target after a lost context
  scene.environment = ent_envRT.texture;
  // Only the generated PMREM is used after this one-shot bake. Release its source
  // cubemap, convolution shaders and room buffers; the returned texture is owned
  // by the scene and PMREMGenerator.dispose() deliberately leaves it intact.
  // RoomEnvironment.dispose() owns geometry/materials, but not instance buffers.
  ent_room.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
  ent_room.dispose();
  pmrem.dispose();
  ent_room = pmrem = null;
  //@@include sky187
  var sky = new tm_Sky();   // SKY_187_800
  // TWILIGHT_702 (סריקת ״מה עוד גס״, 28.12.2026: בשקיעה ובזריחה - פס צר בצד השמש, ומולו שמים כמעט שחורים, והארץ מוארת): כשהשמש נמוכה המעבד הזה מחשב כמעט חושך רחוק ממנה. נוספה לו כיפת דמדומים - כחול עמוק למעלה,
  // ורוד־סגול ליד האופק וכתום לצד השמש; היא נכנסת רק במקום שהשמים כהים, ורק כשהשמש בין שבע עשרה מעלות מעל האופק ובין אחת עשרה מתחתיו. ביום ובלילה - בלי שינוי
  sky.material.fragmentShader = sky.material.fragmentShader.replace("// Clouds", `{ float sy = vSunDirection.y, tw = smoothstep( -0.2, -0.05, sy ) * ( 1.0 - smoothstep( 0.05, 0.3, sy ) );
				if ( tw > 0.001 ) { float yy = max( direction.y, 0.0 ), tow = 0.5 + 0.5 * dot( normalize( direction.xz + 1e-5 ), normalize( vSunDirection.xz + 1e-5 ) ); tow *= tow;
					vec3 low = mix( vec3( 0.20, 0.15, 0.25 ), vec3( 0.60, 0.29, 0.13 ), tow ), mid = mix( vec3( 0.11, 0.14, 0.27 ), vec3( 0.32, 0.24, 0.26 ), tow ), dome = mix( mix( low, mid, smoothstep( 0.0, 0.22, yy ) ), vec3( 0.045, 0.09, 0.20 ), smoothstep( 0.12, 0.85, yy ) );
					texColor = mix( texColor, texColor / ( 1.0 + 0.55 * texColor ), tw ); texColor += dome * ( 0.3 + 0.7 * smoothstep( -0.2, 0.1, sy ) ) * tw * exp( -2.2 * texColor ); } }
			// Clouds`);
  //@@slot after-sky
  sky.scale.setScalar(6e3);
  scene.add(sky);
  ent_mark("PMREM environment + sky", performance.now() - ent_t);
  var sunDir = new Vector3();
  var phi = MathUtils.degToRad(90 - 36);
  var theta = MathUtils.degToRad(38);
  sunDir.setFromSphericalCoords(1, phi, theta);
  sky.material.uniforms.sunPosition.value.copy(sunDir);
  sky.material.uniforms.turbidity.value = 4.5;   // NATURE_702: 8 ו־2.1 נתנו שמים לבנים
  sky.material.uniforms.rayleigh.value = 1.45;
  sky.material.uniforms.mieCoefficient.value = 6e-3;
  sky.material.uniforms.mieDirectionalG.value = 0.85;
  var sun = new DirectionalLight(16769976, 3.3);
  sun.position.copy(sunDir).multiplyScalar(700);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);   // 1.0.1-H: 4096 -> 2048 (performance; the shadows are still sharp enough at the courts' scale)
  var sc = 480;
  Object.assign(sun.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc, near: 50, far: 2e3 });
  sun.shadow.bias = -35e-5;
  sun.shadow.normalBias = 0.35;
  scene.add(sun);
  //@@slot after-sc
  var shc = { scene: scene, force: true, again: 0, skip: false, n: -1, h: 0, sec: "", frames: 0, draws: 0, pendList: [], pend0: 0, pendAt: 0, farAt: 0, eps: 0, soft: 0, nowT: 0,
    objectValues: new Float64Array(7), lightValues: new Float64Array(9), state: { n: 0, h: 0, dirty: false, soft: false, move: 0, near: false } };
  // SHADOW_MOVE_701 (דיווחים על איטיות, 21.12.2026): מחזיר 0 - לא השתנה; 2 - השתנה (צורה, חומר, שכבה, עותקים, או מטיל חדש); 1 - רק זז
  // או הסתובב, ואז st.move הוא חסם עליון לדרך שעברה נקודה כלשהי שלו מאז שמפת הצל צוירה. c[0..15] - המטריצה בתמונה הקודמת;
  // c[16..22] - שאר הערכים; c[23..34] - המטריצה (בלי השורה האחרונה) כשהמפה צוירה; c[35] - 1 כשהוא ממתין לציור
  var SHC_M = [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14];
  function shc_obj(o, st) {
    let c = o.__shc, ch = 0;
    const e = o.matrixWorld.elements;
    if (!c) { c = o.__shc = new Float64Array(38); ch = 2; for (let i = 0; i < 16; i++) c[i] = e[i]; }   // c[36] - מתי השתנה לאחרונה; c[37] - מתי זז לאחרונה (SHADOW_PROXY_701)
    else if (o.__mv === undefined || o.__shv !== o.__mv) {   // MATRIX_KEEP_800: לא חושב מחדש (00-lib.js) - לא זז
      o.__shv = o.__mv; let m = false;
      for (let i = 0; i < 16; i++) if (c[i] !== e[i]) { m = true; break; }
      if (m) {
        if (!c[35]) for (let k = 0; k < 12; k++) c[23 + k] = c[SHC_M[k]];   // לא המתין: כך עמד כשהמפה צוירה
        for (let i = 0; i < 16; i++) c[i] = e[i];
        ch = 1;
      }
    }
    const g = o.geometry, pa = g && g.attributes ? g.attributes.position : null, m = o.material, im = o.instanceMatrix;
    // One scratch buffer for the pass, not a new array for every caster in every frame.
    const v = shc.objectValues;
    v[0] = g ? g.id : -1; v[1] = pa ? pa.version : -1;
    v[2] = Array.isArray(m) ? -m.length : (m ? m.id : -1); v[3] = Array.isArray(m) ? 1 : (m && m.visible ? 1 : 0);
    v[4] = o.layers.mask; v[5] = im ? im.version : -1; v[6] = o.isInstancedMesh ? o.count : -1;
    for (let i = 0; i < 7; i++) if (c[16 + i] !== v[i]) { c[16 + i] = v[i]; ch = 2; }
    if (ch === 1) {
      const dx = e[12] - c[32], dy = e[13] - c[33], dz = e[14] - c[34];
      let f = 0;
      for (let k = 0; k < 9; k++) { const q = e[SHC_M[k]] - c[23 + k]; f += q * q; }
      let R = 1;
      if (f > 0 && g) { if (!g.boundingSphere) { try { g.computeBoundingSphere(); } catch (_) {} } const bs = g.boundingSphere; if (bs && bs.radius >= 0) R = bs.radius + bs.center.length(); else R = 1e3; }
      const mv = Math.sqrt(dx * dx + dy * dy + dz * dz) + R * Math.sqrt(f);
      let deep = false;   // FAR_ONLY_800: כולו בתוך האזור של המפה הקרובה - הצל שלו נקרא ממנה, ואין צורך לצייר בשבילו את הגדולה (עד כאן ההולך עצמו גרם לציור שלה כמעט בכל תמונה)
      // NEAR_ONLY_800 (יוני, 29.12.2026: ״עדכנתי את מה ששמרת לי והוא תקע כל הזמן״): המפה הקרובה מצוירת שוב רק כשמה שזז מטיל אל תוך האזור שלה. עד כאן גם אדם שהלך בצד השני
      // של הר הבית גרם לציור שלה בכל תמונה שנייה
      if (ent_near.on) {
        const N = ent_near, bs = g && g.boundingSphere, rr = N.r + 2 + (bs && bs.radius >= 0 ? (bs.radius + bs.center.length()) * Math.max(1, Math.abs(e[0]) + Math.abs(e[1]) + Math.abs(e[2])) : 8), x = e[12] - N.c.x, y = e[13] - N.c.y, z = e[14] - N.c.z;
        const au = Math.abs(x * N.U.x + y * N.U.y + z * N.U.z), av = Math.abs(x * N.V.x + y * N.V.y + z * N.V.z); if (au < rr && av < rr) st.near = true;
        const in7 = N.r * 0.9 - (rr - N.r - 2); deep = N.k > 0.99 && au < in7 && av < in7;
      }
      if (!deep && mv > st.move) st.move = mv;
      if (!c[35]) { c[35] = 1; shc.pendList.push(o); }
    }
    if (ch) { c[36] = shc.nowT; if (ch === 1) c[37] = shc.nowT; o.__spk = undefined; if (o.__sp) shp_drop(o.__sp, "changed", o); }   // SHADOW_PROXY_701
    return ch;
  }
  // SHADOW_PROXY_701 (דיווחים על איטיות, 21.12.2026): בכל ציור של מפת הצל צוירו כל המטילים שבבית אחד אחד - כ־2,400 ציורים בבית שני,
  // כ־650 בבית ראשון - ובכל הדגמה ובכל מבט שיש בו הולכים המפה מצוירת שוב ושוב. מפת הצל צריכה רק את הצורות, בלי חומרים: לכן המטילים
  // שעומדים במקומם מאוחדים לגושים (לפי הקבוצה העליונה, הצד שמצויר לצל, ומשבצת של 96 אמות) - אותם משולשים בדיוק, במקומם בעולם -
  // והגושים מצוירים רק אל מפת הצל, במקום החלקים. במבט עצמו דבר לא השתנה: החלקים מצוירים כמו תמיד, והגושים אינם נראים בו.
  // גוש בטל ברגע שאחד מחלקיו זז, השתנה, הוסתר או הפסיק להטיל (החלקים חוזרים להצטייר אל המפה בעצמם), ונבנה מחדש כשהם שוב עומדים.
  // מי שזז בשתים עשרה השניות האחרונות (הולכים, דמויות ההדגמות, דלתות) אינו נכנס לגוש. בזמן חתך - בלי גושים. window.__tmNoShadowProxy = true - בלי גושים
  var shp = { chunks: new Map(), loose: new Map(), at: new Map(), mats: {}, built: 0, dropped: 0, tris: 0, ms: 0, why: { changed: 0, unseen: 0, rebuilt: 0, off: 0 }, last: [] };   // why, last - לבדיקות: למה גושים בטלו
  var SHP_CELL = 96;
  function shp_key(o) {   // 0 - אינו מתאים לגוש; אחרת - מפתח הגוש שלו
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || o.customDepthMaterial || o.customDistanceMaterial || (o.userData && o.userData.tmShadowProxy)) return 0;
    const m = o.material, g = o.geometry;
    if (!m || Array.isArray(m) || !g || !g.attributes || !g.attributes.position) return 0;
    if (m.alphaTest > 0 || m.alphaToCoverage === true || m.wireframe || m.clipShadows === true || (m.displacementMap && m.displacementScale !== 0)) return 0;
    if (!m.visible || !o.layers.test(camera.layers)) return 0;   // (שניהם במעקב של shc_obj: כשמשתנים, המפתח מחושב מחדש)
    const pa = g.attributes.position;
    if (pa.isInterleavedBufferAttribute || pa.itemSize !== 3 || !pa.array || pa.normalized) return 0;
    if (g.morphAttributes && g.morphAttributes.position && g.morphAttributes.position.length) return 0;
    const n = g.index ? g.index.count : pa.count, dr = g.drawRange;
    if (n < 3 || n > 900000 || (dr && (dr.start !== 0 || (dr.count !== Infinity && dr.count < n)))) return 0;
    let top = o;
    while (top.parent && top.parent !== scene && top.parent.parent && top.parent.parent !== scene) top = top.parent;
    const side = m.shadowSide !== null && m.shadowSide !== undefined ? m.shadowSide : (m.side === FrontSide ? BackSide : m.side === BackSide ? FrontSide : DoubleSide);
    const e = o.matrixWorld.elements;
    let cx = e[12], cz = e[14];
    if (g.boundingSphere) { const q = g.boundingSphere.center; cx += e[0] * q.x + e[4] * q.y + e[8] * q.z; cz += e[2] * q.x + e[6] * q.y + e[10] * q.z; }
    return top.id + "|" + side + "|" + Math.floor(cx / SHP_CELL) + "|" + Math.floor(cz / SHP_CELL);
  }
  function shp_drop(ck, why, who) {
    if (!ck || ck.gone) return;
    ck.gone = true;
    shp.why[why || "changed"]++;
    if (who && shp.last.length < 40) { let n = ""; for (let q = who, k = 0; q && k < 4; q = q.parent, k++) n += (q.name || q.type) + "<"; shp.last.push(n + " " + ck.key); }
    try { scene.remove(ck.mesh); ck.mesh.geometry.dispose(); } catch (_) {}
    for (const o of ck.L) if (o.__sp === ck) o.__sp = null;
    shp.chunks.delete(ck.key);
    shp.dropped++;
  }
  function shp_ok(o, T) { const c = o.__shc; return !!c && T - c[36] > 2000 && (!c[37] || T - c[37] > 12000); }   // עומד: שתי שניות בלי שינוי, ושתים עשרה שניות בלי תזוזה (הולך עומד עד כשמונה שניות בין הליכה להליכה)
  function shp_build(key, T) {
    const t0 = window.performance.now(), L = [];
    let nv = 0, ni = 0;
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.castShadow) return;
      const cur = o.__sp;
      if (cur && cur.key !== key) return;
      let k = o.__spk;
      if (k === undefined) k = o.__spk = shp_key(o);
      if (k !== key || (!cur && !shp_ok(o, T))) return;
      const g = o.geometry, n = g.attributes.position.count;
      L.push(o); nv += n; ni += g.index ? g.index.count : n;
    });
    shp.at.set(key, T);
    const old = shp.chunks.get(key);
    if (old) shp_drop(old, "rebuilt");
    if (L.length < 2 || nv < 3) return;
    const P = new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let vo = 0, io = 0;
    for (const o of L) {
      const g = o.geometry, a = g.attributes.position.array, n = g.attributes.position.count, e = o.matrixWorld.elements;
      for (let i = 0, j = vo * 3, q = 0; i < n; i++, j += 3, q += 3) {
        const x = a[q], y = a[q + 1], z = a[q + 2];
        P[j] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      }
      // (חלק שבנוי כתמונת ראי: סדר הקדקודים בכל משולש מתהפך, כדי שהצד שלו יישאר אותו צד)
      const flip = e[0] * (e[5] * e[10] - e[6] * e[9]) - e[4] * (e[1] * e[10] - e[2] * e[9]) + e[8] * (e[1] * e[6] - e[2] * e[5]) < 0, b = flip ? 2 : 1, c2 = flip ? 1 : 2;
      if (g.index) { const ia = g.index.array, m = g.index.count; for (let i = 0; i + 2 < m; i += 3) { I[io] = ia[i] + vo; I[io + 1] = ia[i + b] + vo; I[io + 2] = ia[i + c2] + vo; io += 3; } }
      else for (let i = 0; i + 2 < n; i += 3) { I[io] = i + vo; I[io + 1] = i + b + vo; I[io + 2] = i + c2 + vo; io += 3; }
      vo += n;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(P, 3));
    geo.setIndex(new BufferAttribute(io < ni ? I.subarray(0, io) : I, 1));
    geo.computeBoundingSphere();
    const side = +key.split("|")[1];
    let mat = shp.mats[side];
    if (!mat) { mat = shp.mats[side] = new MeshBasicMaterial({ colorWrite: false, depthWrite: false }); mat.shadowSide = side; mat.name = "tmShadowProxy"; }
    const mesh = new Mesh(geo, mat);
    mesh.name = "tmShadowProxy"; mesh.visible = false; mesh.castShadow = true; mesh.receiveShadow = false; mesh.matrixAutoUpdate = false;
    mesh.raycast = () => {};
    mesh.userData.tmShadowProxy = true; mesh.userData.noPick = true; mesh.userData.noWarp = true; mesh.userData.noFade = true; mesh.userData.noCap = true;
    scene.add(mesh);
    const ck = { key, mesh, L, n: L.length, seen: 0, gone: false };   // (seen נספר במעבר של התמונה הבאה)
    for (const o of L) o.__sp = ck;
    shp.chunks.set(key, ck);
    shp.built++; shp.tris += io / 3; shp.ms += window.performance.now() - t0;
  }
  // אחרי המעבר על המטילים בכל תמונה: גוש שחלק ממנו לא נראה - בטל; ואם יש מטילים עומדים שאינם בגוש - נבנה גוש אחד (לכל היותר אחד בתמונה,
  // לא בזמן תעופה, ולא יותר מפעם בשנייה וחצי לאותו גוש)
  function shp_step(T, secOn) {
    const off = window.__tmNoShadowProxy === true || secOn;
    for (const ck of shp.chunks.values()) { if (off) shp_drop(ck, "off"); else if (ck.seen !== ck.n) shp_drop(ck, "unseen", ck.L.find((q) => { for (let p = q; p; p = p.parent) if (p.visible === false) return true; return !q.castShadow; })); else ck.seen = 0; }
    if (off) { shp.loose.clear(); return; }
    let best = null, bn = 0;
    for (const [k, n] of shp.loose) { if (n > bn && (n >= 4 || shp.chunks.has(k)) && !(T - (shp.at.get(k) || -1e9) < 1500 && T >= (shp.at.get(k) || 0))) { best = k; bn = n; } }
    shp.loose.clear();
    if (best && !(typeof flyAnim !== "undefined" && flyAnim)) { try { shp_build(best, T); } catch (e) { console.warn("[shadow proxy]", e && e.message); window.__tmNoShadowProxy = true; } }
  }
  function shc_walk(o, st) {
    if (o.visible === false) return;
    if ((o.isMesh || o.isLine || o.isPoints) && o.castShadow) {
      st.n++;
      st.h = (Math.imul(st.h, 31) + o.id) | 0;
      const r = shc_obj(o, st);
      if (r === 2) st.dirty = true; else if (r === 1) st.soft = true;
      const ck = o.__sp;   // SHADOW_PROXY_701
      if (ck) ck.seen++;
      else { let k = o.__spk; if (k === undefined) k = o.__spk = shp_key(o); if (k && shp_ok(o, shc.nowT)) shp.loose.set(k, (shp.loose.get(k) || 0) + 1); }
    }
    const k = o.children;
    for (let i = 0; i < k.length; i++) shc_walk(k[i], st);
  }
  function shc_light(L) {
    const s = L.shadow, sc2 = s && s.camera;
    let c = L.__shcL, ch = !s || !s.map;
    if (!c) { c = L.__shcL = new Float64Array(41); ch = true; }
    const a = L.matrixWorld.elements, b = L.target ? L.target.matrixWorld.elements : a;
    for (let i = 0; i < 16; i++) { if (c[i] !== a[i]) { c[i] = a[i]; ch = true; } if (c[16 + i] !== b[i]) { c[16 + i] = b[i]; ch = true; } }
    const v = shc.lightValues;
    if (sc2) {
      v[0] = sc2.left; v[1] = sc2.right; v[2] = sc2.top; v[3] = sc2.bottom; v[4] = sc2.near; v[5] = sc2.far;
      v[6] = s.mapSize.x; v[7] = s.mapSize.y; v[8] = sc2.fov || 0;
    } else v.fill(0);
    for (let i = 0; i < 9; i++) if (c[32 + i] !== v[i]) { c[32 + i] = v[i]; ch = true; }
    return ch;
  }
  var shc_render = renderer.shadowMap.render;
  // NEAR_SHADOW_702 (יוני, 27.12.2026: ״אפשר להוסיף שיפורי מנוע?״): מפת צל שנייה, 1536 נקודות על 50 עד 260 אמה סביב המקום שמסתכלים עליו (או סביב ההולך): נקודה
  // בה היא 3 עד 17 מאיות אמה, במקום כחצי אמה - וצל של אדם נראה כצל של אדם. ההצללה - 85-hq.js (tmSunShadow). היא מצוירת רק כשהאזור התחלף, או כשדבר זז
  // בתוכו (לכל היותר בכל תמונה שנייה); ובזמן הזה המפה הגדולה מצוירת פחות, כי הצללים הקרובים אינם נקראים ממנה. window.__tmNoNearShadow = true - בלי
  var ent_near = (() => {
    const N = { on: false, k: 0, r: 0, c: new Vector3(), light: null, want: false, at: 0, last: 0, draws: 0, size: 1536, U: new Vector3(1, 0, 0), V: new Vector3(0, 1, 0) }, STEPS = [25, 36, 52, 74, 104, 130];
    const d = new Vector3(), t = new Vector3(), f = new Vector3(), u = new Vector3(), v = new Vector3();
    // לאיזה אזור: בהליכה - לפני ההולך; אחרת - סביב נקודת המבט, קצת אל הצד של העין. רחוק מדי - אין (0)
    const region = () => {
      const C = camera.position;
      if (typeof ent_wm !== "undefined" && ent_wm && ent_wm.on) { camera.getWorldDirection(f); const l = Math.hypot(f.x, f.z) || 1; t.set(C.x + (f.x / l) * 24, C.y - 2, C.z + (f.z / l) * 24); return 36; }
      if (typeof controls === "undefined" || !controls) return 0;
      const D = C.distanceTo(controls.target); if (!(D < 210)) return 0;
      t.copy(controls.target).lerp(C, 0.12); t.y = controls.target.y; return Math.max(25, Math.min(130, D * 0.72));
    };
    N.step = (changed, soft) => {   // ← האם לצייר עכשיו את המפה הקרובה
      const P = ent_hq.U.tmNearP.value, fly = typeof flyAnim !== "undefined" && flyAnim, T = performance.now(), dt = Math.max(0, Math.min(100, T - N.last)); N.last = T;
      let R = window.__tmNoNearShadow === true || !sun.castShadow || !(sun.intensity > 0.02) || !renderer.shadowMap.enabled || (typeof ent_xr !== "undefined" && ent_xr.on) ? 0 : fly ? (N.on ? N.r : 0) : region();
      if (!R) { N.k = Math.max(0, N.k - dt / 250); if (N.k <= 0) N.on = false; P.x = N.k; return false; }
      let draw = changed || !N.on || !N.light || !N.light.shadow.map;
      if (!fly) {
        let r = N.r; if (!N.on || R > N.r * 1.12 || R < N.r * 0.62) { r = STEPS[STEPS.length - 1]; for (const s of STEPS) if (s >= R * 0.94) { r = s; break; } }
        // ההיסט נמדד במישור שהשמש רואה; האזור זז רק כשהמרכז התרחק, והוא נצמד לרשת של נקודות המפה (שהצל לא ירצד)
        d.copy(sun.position).sub(sun.target.position).normalize(); u.set(-d.z, 0, d.x).normalize(); v.crossVectors(d, u);
        const off = N.on ? Math.max(Math.abs((t.x - N.c.x) * u.x + (t.z - N.c.z) * u.z), Math.abs((t.x - N.c.x) * v.x + (t.y - N.c.y) * v.y + (t.z - N.c.z) * v.z)) : 1e9;
        if (r !== N.r || off > r * 0.26) {
          N.r = r; const g = (2 * r / N.size) * 32; N.c.set(Math.round(t.x / g) * g, Math.round(t.y / g) * g, Math.round(t.z / g) * g); draw = true; if (!N.on) N.k = 0;
        }
      }
      N.on = true; N.k = Math.min(1, N.k + dt / 300);
      // NEAR_ONLY_800: לכל היותר עשרים פעם בשנייה, ובמחשב איטי - פעם בשתיים־שלוש תמונות (עד רבע שנייה, כמו ב־7.0.1)
      if (!draw && (soft || N.want)) { if (T - N.at >= Math.max(48, Math.min(250, 2.4 * dt)) || T < N.at) draw = true; else N.want = true; }
      const L = N.light || (N.light = (() => { const q = new DirectionalLight(0xffffff, 1); q.castShadow = true; q.shadow.mapSize.set(N.size, N.size); q.shadow.bias = 0; q.shadow.normalBias = 0; q.name = "tmNearSun"; return q; })());
      if (draw) {
        N.want = false; N.at = T; N.U.copy(u); N.V.copy(v); N.draws++; d.copy(sun.position).sub(sun.target.position).normalize();
        L.position.copy(N.c).addScaledVector(d, 420); L.target.position.copy(N.c); L.updateMatrixWorld(); L.target.updateMatrixWorld();
        const cm = L.shadow.camera; if (cm.right !== N.r) { cm.left = cm.bottom = -N.r; cm.right = cm.top = N.r; cm.near = 1; cm.far = 900; cm.updateProjectionMatrix(); }
      }
      P.set(N.k, 0.02 + (2.2 * N.r) / N.size, N.size, 1.15);
      return draw;
    };
    N.done = () => { const s = N.light.shadow; if (s.map) { ent_hq.U.tmNearMap.value = s.map.depthTexture || s.map.texture; ent_hq.U.tmNearMat.value = s.matrix; } };
    N.off = () => { N.on = false; N.k = 0; ent_hq.U.tmNearP.value.x = 0; };
    return N;
  })();
  //@@include engine
  renderer.shadowMap.render = function (lights, scn, cam) {
    if (typeof ent_occ !== "undefined") ent_occ.shadowStart();   // OCCLUDE_702
    if (scn !== shc.scene || !lights || !lights.length || !this.enabled) return shc_render.call(this, lights, scn, cam);
    if (shc.skip) return;   // HQ_302: the light toggles' prepass draws the scene again - the map stays as it is
    shc.frames++;
    const st = shc.state;
    st.n = 0; st.h = 0; st.dirty = false; st.soft = false; st.move = 0; st.near = false;
    shc.nowT = performance.now();
    shc_walk(scn, st);
    let dirty = st.dirty || st.n !== shc.n || st.h !== shc.h;
    shc.n = st.n;
    shc.h = st.h;
    let eps = Infinity;
    for (const L of lights) {
      if (shc_light(L)) dirty = true;
      // (רבע נקודה של מפת הצל של אור כיוון; לאור אחר - בלי דחייה)
      const sh = L.shadow, cm = sh && sh.camera;
      eps = Math.min(eps, L.isDirectionalLight && cm && sh.mapSize.x > 0 ? Math.abs(cm.right - cm.left) / sh.mapSize.x / 4 : 0);
    }
    shc.eps = Number.isFinite(eps) ? eps : 0;
    const es = typeof ent_sec !== "undefined" && ent_sec ? ent_sec : null;
    const sec = (es && es.on ? es.axis + ":" + es.v : "-") + (renderer.localClippingEnabled ? "+" : "");
    if (sec !== shc.sec) { shc.sec = sec; dirty = true; }
    shp_step(shc.nowT, !!(es && es.on));   // SHADOW_PROXY_701
    // a change is drawn twice, on its own frame and the next: state that settles a frame late (a material's program, its clipping set from
    // the section) is in the map too
    if (dirty) shc.again = 1;
    else if (shc.again > 0) { shc.again--; dirty = true; }
    // SHADOW_MOVE_701 (דיווחים על איטיות, 21.12.2026): מאז 7.0.0 אנשים הולכים כמעט בכל מבט, וכל צעד של אחד מהם גרם לציור מחדש של מפת
    // הצל כולה - כל המטילים שבבית - בכל תמונה: כמעט פי שניים עבודה. נקודה אחת במפה היא קרוב לחצי אמה, והמפה אינה יכולה להראות תזוזה
    // דקה ממנה. לכן, כשדברים רק זזו (ולא נוסף, נעלם או השתנה דבר), המפה מצוירת מחדש כשאחד מהם עבר רבע נקודה מאז שצוירה; ובכל מקרה
    // רבע שנייה אחרי התזוזה הראשונה שלא צוירה, או שמינית שנייה אחרי שהכול נעצר - שהצל לא יישאר מאחור. כל שינוי אחר - מיד, כמו עד כאן
    const now = performance.now();
    if (st.soft) { if (!shc.pend0) shc.pend0 = now; shc.pendAt = now; }
    if (!dirty && shc.pendList.length) {
      const e0 = now - shc.pend0, e1 = now - shc.pendAt;
      const q = ent_near.on ? 5 : 1;   // NEAR_SHADOW_702: הצללים הקרובים נקראים מן המפה הקרובה, ולכן הגדולה יכולה להמתין יותר
      // FAR_PACE_800 (מדידה, 30.12.2026: בחצר הכהנים צוירה המפה הגדולה ב־229 מ־300 תמונות, בגלל הידיים והרגליים של ההולכים): כשרק הולכים זזים - לכל היותר תשע פעמים בשנייה,
      // וכשהמפה הקרובה דולקת (הצללים הקרובים נקראים ממנה) - חמש. אדם עובר בזמן הזה פחות מחצי נקודה של המפה. דבר שעבר ארבע נקודות (דלת, עגלה, מנוף) - מיד. window.__tmNoFarPace = true - בלי
      const gap = now - shc.farAt, slow = window.__tmNoFarPace !== true && gap >= 0 && gap < (ent_near.on ? 200 : 110) && st.move < shc.eps * 16;
      if ((st.move > shc.eps * q && !slow) || e0 > 250 * q || e0 < 0 || (!st.soft && (e1 > 125 || e1 < 0))) { dirty = true; shc.soft++; }
    }
    const near = ent_near.step(dirty || shc.force, st.near);
    if (!dirty && !shc.force) { if (near) { shp_draw(this, [ent_near.light], scn, cam); ent_near.done(); } return; }
    shc.force = false;
    for (const q of shc.pendList) { const c = q.__shc; if (c) c[35] = 0; }
    shc.pendList.length = 0; shc.pend0 = 0;
    shc.draws++; shc.farAt = now;
    shp_draw(this, near ? lights.concat(ent_near.light) : lights, scn, cam);
    if (near) ent_near.done();
  };
  // SHADOW_PROXY_701: רק בזמן ציור המפה - הגושים נראים, וחלקיהם אינם מטילים
  function shp_draw(sm, lights, scn, cam) {
    if (!shp.chunks.size) { shc_render.call(sm, lights, scn, cam); ent_occ.shadowEnd(); return; }
    for (const ck of shp.chunks.values()) { const L = ck.L; for (let i = 0; i < L.length; i++) L[i].castShadow = false; ck.mesh.visible = true; }
    try { return shc_render.call(sm, lights, scn, cam); }
    finally { ent_occ.shadowEnd(); for (const ck of shp.chunks.values()) { const L = ck.L; for (let i = 0; i < L.length; i++) L[i].castShadow = true; ck.mesh.visible = false; } }
  }
  renderer.domElement.addEventListener("webglcontextrestored", () => { shc.force = true; });
  // WEBGL_LOST_441 (the user 25.11.2026: black screens in the water-drawing celebration, the lighting of the lamps and the morning service,
  // gone after a refresh): when the graphics context is lost (the system took it back - memory, a sleeping display), three.js waits for it
  // to come back. Then the shadows are drawn again (above) and the frame redrawn. If it has not come back in 4 seconds, a notice over the
  // model says so plainly, with a button that reloads the plugin - instead of a black screen with nothing to say why
  {
    let lostT = 0, note = null;
    const hideNote = () => { if (note) { note.remove(); note = null; } };
    renderer.domElement.addEventListener("webglcontextlost", (ev) => {
      try { ev.preventDefault(); } catch (_) {}
      const my = ++lostT;
      setTimeout(() => {
        if (my !== lostT || note) return;
        try {
          note = document.createElement("div");
          note.id = "tm-gl-lost";
          note.setAttribute("role", "alert");
          note.style.cssText = "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:99999;background:rgba(10,8,6,.82);color:#f3e9d2;font:1.05rem/1.6 inherit;direction:rtl;text-align:center";
          note.innerHTML = '<div style="max-width:28rem;padding:1.4rem;border:1px solid #c9a24a;border-radius:.6rem;background:#1c1712">התצוגה נעצרה, כי המחשב לקח בחזרה את משאבי הגרפיקה (למשל, אחרי שינה או כשהזיכרון מלא).<br>אפשר לטעון את התוסף מחדש, והכול יחזור לעבוד.<br><button type="button" style="margin-top:.9rem;padding:.4rem 1.2rem;font:inherit;cursor:pointer">טען מחדש</button></div>';
          note.querySelector("button").addEventListener("click", () => { try { location.reload(); } catch (_) {} });
          document.body.appendChild(note);
        } catch (_) {}
      }, 4000);
    });
    // PMREM_RESTORE_R11 (issue #2 R11): the environment's light is drawn on the graphics card, and a lost context loses it - after the
    // return the model was lit without it (dull, the gold flat). It is baked again, the same room, into the SAME target and texture (the
    // night demonstrations keep that texture and give it back at their end), then the frame is redrawn
    const rebakeEnv = () => {
      let room = null, pm = null;
      try {
        room = new RoomEnvironment();
        room.position.y = 0;
        room.traverse((o) => { if (o.isPointLight) o.intensity = 5; });
        pm = new PMREMGenerator(renderer);
        pm._allocateTarget = () => ent_envRT;
        pm.fromScene(room, 0.04);
        ent_envRestored++;
      } catch (e) { console.warn("[gl] environment:", e && e.message); }
      try { if (room) { room.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); room.dispose(); } if (pm) pm.dispose(); } catch (_) {}
    };
    renderer.domElement.addEventListener("webglcontextrestored", () => { lostT++; hideNote(); rebakeEnv(); try { if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); } catch (_) {} });
  }
  var camera = new PerspectiveCamera(48, viewWH[0] / viewWH[1], 0.5, 6e3);
  camera.position.set(430, 190, 240);
  //@@slot after-camera-note
  // ===== PERF_800: מאגר האורות (יוני, 29.12.2026: ״הוא תקע כל הזמן״) =====
  // נמצא: מספר האורות הנקודתיים שנראים הוא חלק ממפתח התוכנית של כל חומר מואר, והוא השתנה בין מצבים (6, 8, 9, 11: אורות הלילה, הלפיד והירח של השילוח,
  // אורות ההדגמות). כל שינוי הידר מחדש את כל החומרים שבתמונה - זו הקפיאה במעבר בין מבטים, בכניסה להליכה ובתחילת הדגמה.
  // התיקון: לפני כל ציור נבחרים רק האורות שמשפיעים באמת - עוצמה גדולה מאפס, וכדור הטווח של האור (distance) נוגע בשדה הראייה. אור אחר אינו משנה אף
  // נקודה בתמונה, ולכן המראה זהה. המספר מושלם באורות ריקים (עוצמה 0) למדרגה קבועה, והמפתח משתנה רק במעבר בין מדרגות; כל מדרגה מהודרת פעם אחת
  // (three.js שומר לכל חומר את תוכניותיו). אור מושמט ב־layers שלו ולא ב־visible, שהקוד של המודל אינו רואה שינוי. window.__tmNoLightPool = true - בלי
  var ent_lp = (() => {
    const L = { on: true, lights: [], pads: [], K: 0, n: 0, force: 0, TIERS: [16], holdAt: 0, switches: 0 };
    const fr = new Frustum(), pm = new Matrix4(), sp = new Sphere();
    const upd = PointLight.prototype.updateMatrixWorld;
    // כל אור נקודתי נרשם בעדכון המטריצה הראשון שלו (three.js מעדכן את כל העץ לפני כל ציור, גם את מה שמוסתר)
    PointLight.prototype.updateMatrixWorld = function (f) { if (this.__lp === undefined) { if (this.userData.tmPad) this.__lp = 0; else { this.__lp = 1; this.__lpM = this.layers.mask || 1; L.lights.push(this); } } return upd.call(this, f); };
    L.select = (cam) => {
      if (!L.on || window.__tmNoLightPool === true) { if (L.K) { for (const o of L.lights) o.layers.mask = o.__lpM; for (const d of L.pads) d.visible = false; L.K = 0; } return; }
      pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm);
      let n = 0;
      for (let i = L.lights.length - 1; i >= 0; i--) {
        const o = L.lights[i]; let vis = true, top = o; for (let q = o; q; q = q.parent) { if (q.visible === false) vis = false; top = q; }
        if (top !== scene) { o.layers.mask = o.__lpM; o.__lp = undefined; L.lights.splice(i, 1); continue; }   // (יצא מן הסצנה: יירשם שוב כשיחזור)
        let act = vis && o.intensity > 0 && L.none !== true;
        if (act && o.distance > 0) { const e = o.matrixWorld.elements; sp.center.set(e[12], e[13], e[14]); sp.radius = o.distance * 1.02 + 0.5; act = fr.intersectsSphere(sp); }
        o.layers.mask = act ? o.__lpM : 0; if (act) n++;
      }
      // המדרגה: הקטנה שמספיקה. מדרגה גבוהה נשארת עשר שניות אחרי שנדרשה לאחרונה (שתי מצלמות בתמונה אחת, או אור שמהבהב על הסף, לא יחליפו מדרגה בכל תמונה)
      let K = 0; for (const t of L.TIERS) if (n <= t) { K = t; break; } if (!K) K = Math.ceil(n / 6) * 6;
      if (L.force) { if (L.force > K) K = L.force; }   // (הידור מראש של מדרגה: אינו משנה את המדרגה של הציור)
      else { const T = performance.now(); if (K >= L.K) { if (K > L.TIERS[0]) L.holdAt = T; } else if (T - L.holdAt < 10000 && T >= L.holdAt) K = L.K; if (K !== L.K) { L.K = K; L.switches++; } }
      const need = K - n; L.n = n;
      while (L.pads.length < need) { const d = new PointLight(0, 0, 1, -1); d.userData.tmPad = d.userData.noPick = d.userData.noWarp = true; d.name = "tmPadLight"; d.castShadow = false; d.matrixAutoUpdate = false; d.visible = false; scene.add(d); L.pads.push(d); }
      for (let i = 0; i < L.pads.length; i++) L.pads[i].visible = i < need;
      // LIGHTS_LOOP_800: הלולאה שבתוכניות נעצרת באור הריק הראשון, ולכן הריקים תמיד אחרונים בסצנה (מודול שהוסיף דבר אחריהם - הם חוזרים לסוף)
      const ch = scene.children, N = L.pads.length; if (N && ch[ch.length - 1] !== L.pads[N - 1]) { for (const d of L.pads) { const i = ch.indexOf(d); if (i >= 0) ch.splice(i, 1); } for (const d of L.pads) ch.push(d); }
    };
    const lastE = new Vector3(1e9, 0, 0), lastQ = new Quaternion();
    scene.onBeforeRender = function (r, s, cam) { L.select(cam); if (cam === camera && (lastE.distanceToSquared(cam.position) > 1e-8 || Math.abs(1 - Math.abs(lastQ.dot(cam.quaternion))) > 1e-10)) { lastE.copy(cam.position); lastQ.copy(cam.quaternion); L.movedAt = performance.now(); if (typeof ent_warm !== "undefined") ent_warm.movedAt = L.movedAt; } };
    const c0 = renderer.compile;
    renderer.compile = function (sc, cam, target) { if (sc === scene || target === scene) { scene.updateMatrixWorld(); L.select(cam); } return c0.call(this, sc, cam, target === undefined ? null : target); };
    // הידור מראש של מדרגה (אורות הלילה, אורות ההדגמות): f נקראת כשהמדרגה K כפויה
    L.withTier = (K, f) => { const p = L.force; L.force = K; try { return f(); } finally { L.force = p; } };
    window.__lp = L; return L;
  })();
  // PERF_800 - שער התוכניות (הטלאי ב־three.js: setProgram, renderBufferDirect). יוני, 29.12.2026: ״פתאום ייתקע, חלקים לא יופיעו״ - לכן אין קפיאה ואין חור:
  // בציור של הלולאה הראשית, גוף שתוכניתו עוד מתהדרת מצויר מיד בחומר תחליפי פשוט שתוכניתו מוכנה מן הטעינה (אותה צורה, אותו צבע - צבע החומר כפול הצבע
  // הממוצע של המרקם שלו), וכשהתוכנית מוכנה - ציור נוסף בחומר שלו. חומר שאין לו תחליף נאמן (שקוף עם מרקם, גזור לפי מרקם, חומר ששינו את השיידר שלו,
  // חומר שאינו מואר) מצויר בחומר שלו, בהמתנה, כמו עד כאן. בכל ציור אחר (צילום, הדפסה, התמונה הקטנה) השער כבוי. בלי הידור מקבילי - כבוי.
  // window.__tmNoGate = true - בלי
  var ent_gate = (() => {
    const G = renderer.programGate = { on: false, ok: false, frame: 0, pending: new Set(), subbed: 0, polling: false, subs: 0 };
    try { G.ok = !!renderer.getContext().getExtension("KHR_parallel_shader_compile"); } catch (_) {}
    const poll = () => {
      G.polling = false; let any = false;
      for (const p of G.pending) { let r = true; try { r = p.isReady(); } catch (_) {} if (r) { p.__tmReady = true; G.pending.delete(p); any = true; } }
      if (any) { try { shc.force = true; } catch (_) {} if (typeof ctx !== "undefined" && ctx && typeof ctx.requestRender === "function") ctx.requestRender(); }
      if (G.pending.size && !G.polling) { G.polling = true; setTimeout(poll, 40); }
    };
    G.begin = () => { G.frame++; G.on = (G.ok || window.__tmForceGate === true) && window.__tmNoGate !== true; };   // (__tmForceGate - לבדיקות, בדפדפן בלי הידור מקבילי)
    G.end = () => { G.on = false; if (G.pending.size && !G.polling) { G.polling = true; setTimeout(poll, 40); } };
    // הצבע הממוצע של מרקם, פעם אחת (ציור התמונה אל נקודה אחת)
    let cv = null, c2 = null;
    const avg = (t) => {
      if (t.__tmAvg !== undefined) return t.__tmAvg; let c = null;
      try { const im = t.image; if (im && (im.width || im.videoWidth) && !im.data) { if (!cv) { cv = document.createElement("canvas"); cv.width = cv.height = 1; c2 = cv.getContext("2d", { willReadFrequently: true }); } c2.clearRect(0, 0, 1, 1); c2.drawImage(im, 0, 0, 1, 1); const d = c2.getImageData(0, 0, 1, 1).data; if (d[3] > 250) c = new Color().setRGB(d[0] / 255, d[1] / 255, d[2] / 255, t.colorSpace === SRGBColorSpace ? SRGBColorSpace : LinearSRGBColorSpace); } } catch (_) {}
      return (t.__tmAvg = c);
    };
    const own = Object.prototype.hasOwnProperty;   // (שינוי שיידר של חומר יחיד - אין לו תחליף; השינוי הכללי של האור והטבע, 85-hq.js, חל גם על התחליף)
    // החומר התחליפי של חומר מואר (לכל צד שבו הוא מצויר); null - אין תחליף נאמן
    G.sub = (m, o) => {
      if (!(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial) || own.call(m, "onBeforeCompile") || m.alphaTest > 0 || m.alphaMap || m.displacementMap || (m.transparent && m.map) || (o && (o.isSkinnedMesh || o.isBatchedMesh || o.morphTargetInfluences && o.morphTargetInfluences.length))) return null;
      let mc = null; if (m.map) { mc = avg(m.map); if (!mc) return null; }
      const cache = m.__tmSub || (m.__tmSub = {}); let q = cache[m.side];
      if (!q) { q = cache[m.side] = new MeshLambertMaterial(); q.name = "tmSub"; q.userData.tmSub = true; G.subs++; }
      q.color.copy(m.color); if (mc) q.color.multiply(mc);
      if (m.emissive) { q.emissive.copy(m.emissive); q.emissiveIntensity = m.emissiveMap ? 0 : m.emissiveIntensity; }
      if (q.vertexColors !== m.vertexColors || q.flatShading !== m.flatShading || q.transparent !== m.transparent || q.fog !== m.fog || q.wireframe !== m.wireframe || q.toneMapped !== m.toneMapped || q.clippingPlanes !== m.clippingPlanes || q.clipIntersection !== m.clipIntersection) {
        q.vertexColors = m.vertexColors; q.flatShading = m.flatShading; q.transparent = m.transparent; q.fog = m.fog; q.wireframe = m.wireframe; q.toneMapped = m.toneMapped; q.clippingPlanes = m.clippingPlanes; q.clipIntersection = m.clipIntersection; q.needsUpdate = true; }
      q.side = m.side; q.opacity = m.opacity; q.depthWrite = m.depthWrite; q.depthTest = m.depthTest; q.depthFunc = m.depthFunc; q.colorWrite = m.colorWrite; q.blending = m.blending; q.premultipliedAlpha = m.premultipliedAlpha;
      q.polygonOffset = m.polygonOffset; q.polygonOffsetFactor = m.polygonOffsetFactor; q.polygonOffsetUnits = m.polygonOffsetUnits; q.clipShadows = m.clipShadows; q.forceSinglePass = true;
      return q;
    };
    // התוכניות של החומרים התחליפיים, לכל גוף שבסצנה: גוף אחד מכל סוג (עותקים, צבע לעותק, צבע לקודקוד, צד, שקיפות, חיתוך). מהודרות ראשונות בטעינה, ולהן ממתינים תמיד (הן קצרות). ← החומרים
    G.sigs = new Set();
    G.warmSubs = (root, cam) => {
      const L = [], mats = new Set();
      root.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!m) continue; const sides = m.transparent && m.side === DoubleSide && !m.forceSinglePass ? [BackSide, FrontSide] : [m.side], s0 = m.side;
          for (const sd of sides) {
            const col = o.geometry.attributes && o.geometry.attributes.color;
            const sig = [o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0, m.vertexColors ? (col ? col.itemSize : 0) : -1, sd, m.transparent ? 1 : 0, m.flatShading ? 1 : 0, m.fog ? 1 : 0, m.wireframe ? 1 : 0, m.toneMapped ? 1 : 0, m.clippingPlanes ? m.clippingPlanes.length + (m.clipIntersection ? "i" : "") : 0, o.receiveShadow ? 1 : 0, o.geometry.attributes && o.geometry.attributes.normal ? 1 : 0, o.geometry.attributes && o.geometry.attributes.uv ? 1 : 0].join("|");
            if (G.sigs.has(sig)) continue; m.side = sd; const q = G.sub(m, o); m.side = s0; if (!q) continue; G.sigs.add(sig);
            const px = Object.create(o); px.material = q; L.push(px); mats.add(q);
          }
        }
      });
      if (!L.length) return mats;
      const fake = { traverse: (f) => { for (const o of L) f(o); }, traverseVisible: () => {} }, lc = renderer.localClippingEnabled;
      // (רק במדרגת האורות הרגילה; ועם החיתוך המקומי - רק לחומר שיש לו מישורי חיתוך. במקרה הנדיר האחר התחליף מהודר בהמתנה, והוא קצר)
      const Lc = L.filter((o) => o.material.clippingPlanes && o.material.clippingPlanes.length), fakeC = { traverse: (f) => { for (const o of Lc) f(o); }, traverseVisible: () => {} };
      try { renderer.localClippingEnabled = false; renderer.compile(fake, cam, scene); if (Lc.length) { renderer.localClippingEnabled = true; renderer.compile(fakeC, cam, scene); } } finally { renderer.localClippingEnabled = lc; }
      return mats;
    };
    G.matsReady = (mats) => { for (const m of mats) { const pr = renderer.properties.get(m).programs; if (pr) for (const p of pr.values()) if (p && typeof p.isReady === "function" && !p.isReady()) return false; } return true; };
    window.__gate = G; return G;
  })();
  // PERF_800 - הידור מוקדם ותור רקע. (א) בטעינה: החומרים של כל מודול נשלחים להידור מיד כשהמודול נבנה, וההידור (בתהליכונים של כרטיס המסך) נעשה בזמן
  // שהמעבד בונה את המודולים הבאים, ולא אחרי כולם. (ב) אחרי הטעינה: המדרגה הגבוהה של האורות וגרסאות החיתוך המקומי מהודרות בתור - עד שתי תוכניות בכל
  // רגע, ורק כשהמצלמה נחה - ולא מאתיים בבת אחת (אצל יוני, 29.12.2026: כרטיס המסך נחסם לשניות ארוכות גם כשהדף פנוי).
  // ההידור נעשה מול סצנה תאומה שיש בה אותם אורות (השמש ואור השמים, ועוד K אורות נקודתיים), אותו ערפל ואותה סביבה - ולכן אותו מפתח תוכנית
  var ent_warm = (() => {
    const W = { seen: new WeakSet(), q: [], after: [], flight: new Set(), timer: 0, made: 0, early: 0, passes: 0, movedAt: 0 };
    const twin = new Scene(), pads = []; let list = [];
    twin.traverseVisible = (f) => { for (const l of list) f(l); };
    const own = Object.prototype.hasOwnProperty;
    const batch = (objs, K, clip) => {
      list = []; scene.children.forEach((o) => { if (o.isLight && !o.isPointLight && o.visible) list.push(o); });
      while (pads.length < K) { const d = new PointLight(0, 0, 1, 2); d.castShadow = false; pads.push(d); } for (let i = 0; i < K; i++) list.push(pads[i]);
      twin.fog = scene.fog; twin.environment = scene.environment;
      const fake = { traverse: (f) => { for (const o of objs) f(o); }, traverseVisible: () => {} }, lc = renderer.localClippingEnabled, n0 = renderer.info.programs.length;
      renderer.localClippingEnabled = clip; try { renderer.compile(fake, camera, twin); } finally { renderer.localClippingEnabled = lc; }
      const d = renderer.info.programs.length - n0; W.made += d; return d;
    };
    const drawn = (o) => (o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.material;
    // בטעינה, אחרי כל מודול: הגופים החדשים. חומר ששינו את השיידר שלו עצמו נשאר להידור שבסוף הטעינה (הפונקציה שלו קוראת ערכים שאולי עוד לא נקבעו)
    W.early = () => {
      if (window.__tmNoEarly === true || !scene.environment) return 0; const L = [];
      scene.traverse((o) => { if (!drawn(o) || W.seen.has(o)) return; W.seen.add(o); for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (!m || own.call(m, "onBeforeCompile")) return; L.push(o); });
      return L.length ? batch(L, ent_lp.TIERS[0], false) : 0;
    };
    // NATURE_702 שומר את החוזק של החומר (userData.tmNat) בזמן ההידור. חומר שהודר מוקדם ורק אחר כך קיבל חוזק - כאן הוא מתעדכן (אותו חשבון כמו ב־85-hq.js)
    W.syncNat = () => { let n = 0; scene.traverse((o) => { if (!drawn(o)) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { if (!m) continue; const u = renderer.properties.get(m).uniforms, v = u && u.tmNat && u.tmNat.value; if (!v) continue; const nat = (m.userData && m.userData.tmNat) || [0, 0, 0], w = nat[3] != null ? nat[3] : nat[1] > 0 ? 1 : 0; if (v.x !== (nat[0] || 0) || v.y !== (nat[1] || 0) || v.z !== (nat[2] || 0) || v.w !== w) { v.set(nat[0] || 0, nat[1] || 0, nat[2] || 0, w); n++; } } }); return n; };
    const tick = () => {
      W.timer = 0;
      for (const p of W.flight) { let r = true; try { r = p.isReady(); } catch (_) {} if (r) W.flight.delete(p); }
      if (!W.flight.size && W.after.length) { const A = W.after.splice(0); for (const f of A) { try { f(); } catch (_) {} } }
      if (!W.q.length && !W.flight.size) return;
      const T = performance.now(), busy = document.hidden || ent_load.loading || T - W.movedAt < 500 || (ctx && ctx.shared.isFlying && ctx.shared.isFlying()) || (ctx && ctx.shared.renderHoldUntil && T < ctx.shared.renderHoldUntil);
      if (busy || W.flight.size >= 2 || !W.q.length) { W.timer = setTimeout(tick, busy ? 300 : 40); return; }
      const job = W.q[0], P = renderer.info.programs;
      if (!job.objs) { const seen = new Set(); job.objs = []; job.i = 0; scene.traverse((o) => { if (!drawn(o)) return; const m = Array.isArray(o.material) ? o.material[0] : o.material, g = o.geometry, c = g && g.attributes && g.attributes.color, k = (Array.isArray(o.material) ? o.material.map((q) => q && q.id).join(",") : m.id) + "|" + (o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0) + "|" + (c ? c.itemSize : 0) + "|" + (g && g.attributes && g.attributes.tangent ? 1 : 0) + "|" + (o.type); if (!seen.has(k)) { seen.add(k); job.objs.push(o); } }); }
      while (job.i < job.objs.length && performance.now() - T < 5) {
        const n0 = P.length; try { batch([job.objs[job.i++]], job.K, job.clip); } catch (_) {}
        if (P.length > n0) { for (let k = n0; k < P.length; k++) W.flight.add(P[k]); if (W.flight.size >= 2) break; }
      }
      if (job.i >= job.objs.length) { W.q.shift(); W.passes++; if (job.done) W.after.push(job.done); }
      W.timer = setTimeout(tick, W.flight.size ? 40 : 0);
    };
    // הגופים שנוספו לסצנה מאז הפעם הקודמת (הדגמה שנבנתה), והידור החומרים שלהם במצב של הסצנה עכשיו (K - במדרגת אורות כפויה). ← החומרים
    W.fresh = () => { const L = []; scene.traverse((o) => { if (!drawn(o) || W.seen.has(o)) return; W.seen.add(o); L.push(o); }); return L; };
    W.compile = (L, K) => { if (!L.length) return new Set(); const fake = { traverse: (f) => { for (const o of L) f(o); }, traverseVisible: () => {} }; return K ? ent_lp.withTier(K, () => renderer.compile(fake, camera, scene)) : renderer.compile(fake, camera, scene); };
    // כל החומרים שבסצנה (גם של מה שמוסתר), במדרגת האורות K ועם או בלי החיתוך המקומי; done - כשכל התוכניות מוכנות
    W.all = (K, clip, done) => { W.q.push({ K, clip, done, objs: null, i: 0 }); if (!W.timer) W.timer = setTimeout(tick, 200); };
    window.__warm = W; return W;
  })();
  var ent_hq = HQ_make(renderer, scene, camera, { pre: (on, gi) => { shc.skip = on; if (on) { if (!gi) ent_occ.pre(); } else ent_occ.secondEnd(); }, ground: ent_natGround });   // PRE_OCC_800
  // 1.0.1-H: the controls are built by a function so that they can be rebuilt (OrbitControls keeps its drag deltas in a closure: once a
  // NaN gets in - a drag while the canvas had no height - update() re-applies it forever; see the guard in the animation loop)
  var controls = null;
  var ENT_MIN_POLAR = 0.2;   // 1.9.2 / 1.3.4: the steepest view from above (see makeControls)
  function makeControls(target) {
    const c = new OrbitControls(camera, renderer.domElement);
    c.target.copy(target || new Vector3(0, 30, 0));
    c.enableDamping = true;
    c.dampingFactor = 0.06;
    // 1.0.2 (M): free below the target's level too (was PI * 0.495: the eye never went below the target - the user could not look up under a base or down
    // between the bread stacks); the floor under the eye is the limit now, set every frame by ent_floorStep. PI - 0.06: never at the nadir, as minPolarAngle
    c.maxPolarAngle = Math.PI - 0.03;   // 1.2.0: free (the floor under the target is the limit, guardCamera)
    // 1.0.1-H: the camera never reaches the zenith (OrbitControls "sticks" at the pole: a horizontal drag there only spins the view)
    // 1.9.2 / 1.3.4 (the user, with two recordings: "בעיית גלילה מטורפת... לא מצליח לגלול 360 נורמלי, עף לכל הכיוונים"): never straight down.
    // Near the zenith a sideways drag only spins the picture round the target, and a drag on a slant tilts and spins at once; 11.5
    // degrees from the vertical still reads as a view from above, and a drag then circles round the thing like a drone (flyTo tilts
    // a flight's end to it, so the first frame does not jump)
    c.minPolarAngle = ENT_MIN_POLAR;
    // 1.0.1-K: never closer than 2 amot to the target (the same floor as the UI's zoom buttons); with the DPR fix in 00-lib.js a wheel
    // notch can no longer put the camera ON the target (r160's default minDistance 0 allowed it)
    c.minDistance = 0.3;   // 1.2.0: as close as one likes
    // 1.0.1-L (L.87): 2200 -> 1400: the whole site still fills the view from there; further out it is a speck, and a right-button drag there jumped 2.4 amot a pixel
    c.maxDistance = 1400;
    // 1.0.1-L (FIXES L.49, the user: "מהירות הסיבוב במודל 360 הוא מהיר מדי כברירת מחדל - האט אותו"): 0.9 -> 0.5, a drag across the whole
    // canvas now turns the view about half as far (the nav buttons and the arrow keys are slowed in 70-ui.js; "סיבוב איטי" is unchanged)
    c.rotateSpeed = 0.5;
    c.zoomToCursor = false;
    // 1.0.1-K: no c.listenToKeyEvents(window) any more - its plain arrows PANNED and it preventDefault-ed every arrow key in the window
    // (the side panel could not be scrolled with the keys). The arrow keys are handled by 70-ui.js (they turn the view like the nav
    // buttons, and never while the focus is in the panel, the presentation box or a form field).
    if (controls) {
      // keep the user's toggles (auto-rotate) and the fade state of the old instance
      c.autoRotate = controls.autoRotate;
      c.autoRotateSpeed = controls.autoRotateSpeed;
      try { controls.dispose(); } catch (_) {}
    }
    c.addEventListener("end", () => { if (!cam_drag) cam_decide(); });   // 1.2.0: the mode after every drag / pinch
    controls = c;
    if (ctx) ctx.controls = c;
    return c;
  }
  var ctx = null;
  makeControls(new Vector3(0, 30, 0));
  // 1.0.1-L (Part 7, U1, the user: "יש קטע שא\"א לראות 360 מעלות במקום קטן כגון קה\"ק"): the orbit turned the camera round a target inside a small room, so a drag pushed
  // it through the walls and it could never look up. Indoors, or very near the target, a drag now turns the view round the camera's own place: while the button is down the
  // target stands 0.05 amah before the camera (the same OrbitControls, so the same feel), the polar limit opens to look up and down, and on release the target goes back to
  // its distance along the new direction, so the wheel and the pills go on as before. Outdoors nothing changes.
  // 1.0.2 (the user: "שפר את ה-360 בכל התוסף"; the proposal he accepted): "indoors" is now EVERY roofed space - the heichal, the devir, the ulam, the side chambers, the
  // palace's halls (the forest house, the throne hall, the halls of judgement): there a drag turns the view round the place where one stands, a full 360 (1.0.1-L did it only
  // in a room with walls on all sides near, and orbited the target in the larger halls - ent_slide, gone now); the nav buttons and the keys follow (70-ui.js asks
  // ctx.camIndoors), and so does "סיבוב איטי" (ent_controlsUpdate). Outside a drag orbits the target as before. Roofed = a ceiling within 60 amot straight above the camera and
  // walls on 3 of the 4 sides within 60, or on all 4 within 30 (model choice, as 1.0.1-L); the parts that the on-model buttons remove (the house's south wall and roof, the
  // chambers' walls, the ulam's front and roof, the forest house's boards) still count, so that opening the house does not turn the inside of the heichal into "outside".
  // And the camera never goes into a wall, anywhere (ent_wallStep, below).
  // 1.0.2 (M): the open polar limit (was PI * 0.495, the old orbit's; ent_floorStep closes it to the floor under the eye, outside a drag in place)
  // ===== 1.2.0: the camera - ONE controller in two modes. Replaces the 1.0.2-1.0.5 patches (ent_look, ent_wall*, ent_floor*, ent_pass*,
  // ent_controlsUpdate), which fought each other every frame (the user: "טלאי על טלאי"). The user's rule: every exhibit from every
  // height and every distance - so there are NO wall or floor stops any more; what is between the eye and the target goes see-through
  // (the fade loop of 70-ui.js: ctx.camPass / ctx.camPassHit below).
  //   "orbit": OrbitControls round the target - outside, and inside round a thing one flew to or walked up to (closer than CAM_NEAR).
  //   "look":  in a roofed space with a far target (a hall seen from inside) a drag turns the eye in place (cam_lookDrag: OrbitControls
  //            is paused for the drag, then resumed with the target set along the new view direction, on the thing it meets); the wheel,
  //            unchanged, dollies toward the target = walks forward and back.
  // The mode is decided by cam_decide - when a flight ends, a drag ends (OrbitControls "end", the look drag's end), ~0.4 s after the last
  // wheel or lift - never every frame. The only limits left: the view's radius (ent_clampView), the floor under the TARGET (the eye stays
  // 0.35 over it: under it there is nothing to see), the ground (never under the world), minDistance 0.3.
  var ENT_POLAR = Math.PI - 0.03;
  var CAM_NEAR = 18;   // a target closer than this is "a thing" one orbits, even under a roof (1.0.5's ENT_ORBIT_NEAR)
  var CAM_DOWN = new Vector3(0, -1, 0);
  // CAM_219 (2.0.19; the user, 18.11.2026: "יש בעיה במצלמה עדיין קיימת... זה בעיה באנימציות, זה בעיה בכפתורים, בעיה בהרבה דברים";
  // found by a code audit of both houses and a browser sweep):
  // (1) the polar limit follows the mode (cam_polarFit): in "look" and in walk mode the view may go down to 0.03 from the nadir - as the
  //     look drag and the walk mode's mouse always let it - and OrbitControls' 0.2 (ENT_MIN_POLAR) is the limit of "orbit" only. Until
  //     2.0.18 a look drag steeply down was undone on release by update()'s clamp (the eye jumped up to 3.7 amot, the view turned ~10
  //     degrees), and in walk mode the eye slid back and sank every frame. A pose past the limit of a new mode is fitted by turning the
  //     VIEW (the target moves, the eye stays).
  // (2) a flight is the flight's alone: no controls.update() on its in-between poses (update()'s clamp spun the picture where a flight
  //     passed over its target - 314 pairs of this house's views), OrbitControls' leftover glide is cleared when it starts and when it
  //     lands (cam_killInertia), and a press, a wheel turn or a key on the model ENDS it where it is (cam_flyStop): until now a drag in a
  //     flight was eaten, and its rest went on after the landing.
  // (3) the near plane follows the distance to the target (cam_nearStep): a vessel seen from 0.3 (the + button, a pinch) is not cut.
  // (4) walk mode climbs and descends with the floors (cam_walkFloor); (5) the mode of a wheel / walk / lift that just ended is decided
  //     at the press, not 0.4 s later; (6) a pinch under a roof pinches (PINCH_219).
  var CAM_LOOK_MIN = 0.03;
  var cam = { mode: "orbit", inside: true, lookLock: false, roofed: false, floorY: -Infinity, decideAt: 0, ray: null, n: new Vector3(), tmp: new Vector3(), s: new Spherical(), dirs: [new Vector3(1, 0, 0), new Vector3(-1, 0, 0), new Vector3(0, 0, 1), new Vector3(0, 0, -1)], up: new Vector3(0, 1, 0) };
  var ent_look = cam;   // (the name the roofed test below uses for its ray and directions)
  var ent_sol = { t: -1e9, all: [], roof: [], floor: [], door: [], walkOnly: [], doorBox: null };
  //@@include sliced
  //@@include ray-tree
  //@@include raycast-bounds
  // NEAR_LIST_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״): בכל צעד של ההולך יוצאות כעשרים קרניים, וכל אחת שאלה שוב את כל הגופים שבבית (כאלף). בזמן הצעד (ent_solN) הרשימה היא רק של מי שתיבתו במרחק 48
  // אמות מן ההולך, לכל הגובה: אין בצעד קרן ארוכה מזה. מי שמחפש רחוק (ent_walkProbe) שואל את הרשימה השלמה - ent_solidsAll
  var ent_solN = null;
  function ent_solids(k) {
    const L = ent_solidsAll(k), N = ent_solN; if (!N) return L;
    // (הרשימה נשמרת עד 400 אלפיות השנייה, או עד שההולך התרחק שמונה אמות: היא נלקחה בשוליים של שמונה אמות, ולכן אין בה חסר)
    const T = performance.now(); let r = N.m.get(k); if (!r || r[0] !== L || Math.abs(r[2] - ent_wm.x) > 8 || Math.abs(r[3] - ent_wm.z) > 8 || !(T >= r[4] && T - r[4] < 400)) N.m.set(k, (r = [L, ent_intersect.near(L, N.box), ent_wm.x, ent_wm.z, T])); return r[1];
  }
  var ent_solBox = null;
  function ent_solHold(on) {
    if (!on) { ent_solN = null; return; }
    const B = ent_solBox || (ent_solBox = { m: new Map(), box: new Box3() }); B.box.min.set(ent_wm.x - 56, -1e5, ent_wm.z - 56); B.box.max.set(ent_wm.x + 56, 1e5, ent_wm.z + 56);
    ent_solN = Number.isFinite(ent_wm.x + ent_wm.z) ? B : null;
  }
  var WALK_VESSEL = /^(?:yam$|mechon|kiyor(?:BaseBlock|Crane|Ken|Laver)|slaughter(?:Layout|Tables|Pillars)|rampTables|ulamTable|ulam-table|sanhedrinSeat|woodPiles|sack$|salt(?:Heap|Sack)|kohenBed|(?:king|pharaoh)(?:Bed|Couch|Chest|Chair|Furniture)|throne(?:Seats$|Back|Fittings|Dragon|Sceptre|Menorah|Ark|Pillar))/;   // THRONE_WALK_800: על הכסא עצמו - המעלות והמושב - עולים; על כסאות הזקנים, הגב והכלים - לא
  function ent_solidsAll(withCut) {
    const now = performance.now();
    if (now - ent_sol.t > 1000 || now < ent_sol.t) {   // CLOCK_BACK_800
      ent_sol.t = now;
      const all = [], roof = [], floor = [], door = [], walkOnly = [], cut = new Set();
      for (const k of ["cutaway", "yatziaCut", "ulamCut", "forestBoardsCut"]) {
        const list = ctx && ctx[k];
        if (Array.isArray(list)) for (const m of list) if (m) cut.add(m);
      }
      const walk = (o, off, dr, vs) => {
        // WALK_VESSEL_800 (יוני, 30.12.2026, 02:12: ״במצב הליכה הוא מטפס מעל הים - צריך לחסום אותו לגמרי״): על כלי המקדש ועל רהיטים אין עולים ואין מדלגים מעליהם - הים, המכונות והכיורות, הכיור
        // ומכונתו, שולחנות בית המטבחיים והננסין, השולחנות שבמערב הכבש ובאולם, כיסאות הסנהדרין, ערמות העצים, השקים, והמיטות. לפי שם הקבוצה או הגוף: כל מה שתחתיו - מחסום (walkBarrier)
        if (!vs && o.name && WALK_VESSEL.test(o.name)) vs = true;
        if (vs && o.isMesh && !o.userData.walkBarrier) o.userData.walkBarrier = true;
        if (o.name === "tm-kk-cloud" || o.name === "tm-measure") return;
        if (o.userData && o.userData.noPickTree) return;   // NOPICK_TREE_470: a demonstration's figures and props, all of them (Second Temple: the morning order's world)
        if (o.visible === false) {
          if (!cut.has(o)) return;
          off = true;   // removed by its button: a roof / a wall all the same, for the roofed test only
        }
        // WALK_DOOR_480 (the user, 1.12.2026 23:28, with a picture of the walker face to a shut door of a chamber: "נתקע מול הפתח, מצב הליכה
        // ... תפעיל משהו שהוא יוכל לצאת מכל לשכה, מכל דלת. לא מקיר, מכל דלת"): a door's leaf and its hardware - userData.walkDoor on the
        // leaf, on its hinge or on the doors' group, set where each house builds them (the gates, the chambers, the heichal, the ulam, the
        // wickets, the doorways' parochot) - is no wall and no floor for the walker, open or shut: it stays out of the walker's list
        // (ent_solids("floor"): ent_walkWall, ent_walkerFloor, ent_walkerClimb) and goes to ent_sol.door. The camera's lists, the pick and
        // the demonstrations keep it as before. The walls round the doorway, its lintel and its threshold are not doors - they stay
        if (o.userData && o.userData.walkDoor) dr = true;
        // WALK_CITY_N7 (fix-n7, 24.11.2026; the user: walk mode in the City of David does not work, and the eye does not rise on the stairs
        // from the Shiloah): the ground, the steps and the stairs of the City of David are noPick (no click, no hover, no camera wall), and so
        // were left out of the walk's floor too - the eye found no floor there and walked level over the slope. A mesh that says
        // userData.walkFloor stays out of every list but the walk's floor (ent_solids("floor")).
        if (o.isMesh && o.userData.noPick && o.userData.walkFloor && !off) {
          const m = Array.isArray(o.material) ? o.material[0] : o.material;
          if (m && m.visible !== false) { floor.push(o); if (!o.userData.walkHull) walkOnly.push(o); }   // WALK_EYE_484: walkOnly - these alone; WALK_HULL_800: גוף חוסם סביב כלי אינו עוצר את המצלמה
        }
        if (o.isMesh && !o.userData.noPick && !(o.geometry && o.geometry.type === "BoxGeometry" && o.scale.x > 1000)) {
          const m = Array.isArray(o.material) ? o.material[0] : o.material;
          const thin = !!(m && m.transparent && m.opacity < 0.5);
          if (thin && o.userData.walkThin && !off && m.visible !== false) floor.push(o);   // MESIBAH_WALK_488: a half-clear floor that is walked on (the Parvah's roof) - the walk's floor only
          if (m && m.visible !== false && (!thin || o.userData.fade)) {
            roof.push(o);
            // 1.0.2 (fix): a wall that the fade loop shows see-through is no wall for the camera's move (as in 1.0.1: one zooms through a faded
            // court wall to see inside); it still counts for the roofed test. The house's own walls never fade (1.0.1), so they always stop it.
            // 1.0.4: a building's wall or ceiling (userData.tmPass, 70-ui.js) stays in the list when faded: the floors in its merged mesh still hold the eye, and
            // its walls and ceilings are let through hit by hit (ent_wallHit, ent_passSurf)
            if (!off && (!thin || o.userData.tmPass)) all.push(o);
            // WALK_FLOOR_A2 (fix-a2, 22.11.2026; the user: in walk mode "הוא נכנס לתוך המדרגה במקום לטפס עליה"): a wall or a floor that
            // the fade loop shows see-through is still there to stand on - walk mode's floor (ent_solids("floor")) keeps it. Until now
            // a faded mesh left the list, and the eye fell through what it stood on: the altar's top from its ramp (the eye sank into the
            // altar), the threshold of a gate in the wall of the Mount (the eye dropped into the Mount's fill), a court's floor.
            if (!off && !o.userData.walkNot && (!thin || o.userData.tmPass || o.userData.fade)) (dr ? door : floor).push(o);   // WALK_DOOR_480; TREE_WALK_801: walkNot - עלווה וכדומה: לא רצפה ולא קיר
          }
        }
        for (const c of o.children) walk(c, off, dr, vs);
      };
      walk(scene, false, false, false);
      ent_sol.all = all;
      ent_sol.roof = roof;
      ent_sol.floor = floor;
      ent_sol.door = door;
      ent_sol.walkOnly = walkOnly;
      ent_sol.doorBox = null;   // (their boxes, made when first asked for - ent_walkDuck)
    }
    return withCut === "floor" ? ent_sol.floor : withCut === "walkOnly" ? ent_sol.walkOnly : withCut ? ent_sol.roof : ent_sol.all;
  }
  // WALKERS_WALL_701 (דיווח, 21.12.2026: ״חבל שההולך עובר בין קירות גם כשאינו במצב שקוף״): האם יש קיר בין שתי נקודות על הרצפה - לאנשים
  // שהולכים מעצמם. רשת ההליכה שלהם נמדדת מלמעלה, במשבצות, וכותל דק (מחיצה, עמוד, כנף של דלת) שבין שתי משבצות לא נראה בה. ארבע קרניים
  // לאורך הדרך: בקו האמצע בשני גבהים, ובשני צדי הגוף; כותל שמוצג שקוף, ודלת, נחשבים כקיר
  var ent_wbt = { ray: null, o: new Vector3(), e: new Vector3(), u: new Vector3() };
  function ent_wallBetween(x0, y0, z0, x1, y1, z1, lo) {
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz);
    if (!(L > 0.01)) return false;
    const T = ent_wbt, ray = T.ray || (T.ray = new Raycaster()), nx = -dz / L * 0.45, nz = dx / L * 0.45, h0 = lo || 1.3;
    ray.camera = camera;
    try {
      const list = ent_solids("floor"), doors = ent_sol.door;
      for (const [h, s] of [[h0, 0], [2.8, 0], [h0, 1], [h0, -1]]) {
        T.o.set(x0 + nx * s, y0 + h, z0 + nz * s); T.e.set(x1 + nx * s, y1 + h, z1 + nz * s);
        const far = T.e.distanceTo(T.o) + 0.45;
        ray.set(T.o, T.u.subVectors(T.e, T.o).normalize()); ray.near = 0; ray.far = far;
        if (ent_intersect.first(ray, list) || (doors.length && ent_intersect.first(ray, doors))) return true;
      }
    } catch (_) {}
    return false;
  }
  // WALK_DOOR_480: a doorway lower than the walker (a wicket): the ray at his eyes meets its lintel while the one at 1.3 passes under it -
  // where a door stands (the hit within an amah of a door's box, up to two amot over its top), he stoops and goes through. The doors'
  // boxes - one for each of their meshes (each copy of an instanced one) - are made once for each list of the solids (ent_solids)
  function ent_walkDuck(pt) {
    const S = ent_sol;
    if (!S.door.length) return false;
    if (!S.doorBox) {
      const B = [], tmp = new Box3(), m4 = new Matrix4();
      for (const o of S.door) {
        try {
          const g = o.geometry;
          if (!g) continue;
          if (!g.boundingBox) g.computeBoundingBox();
          if (o.isInstancedMesh) {
            for (let i = 0; i < o.count; i++) { InstancedMesh.prototype.getMatrixAt.call(o, i, m4); /* WARP_RAY_701: כפי שהוא מצויר */ B.push(tmp.copy(g.boundingBox).applyMatrix4(m4.premultiply(o.matrixWorld)).clone()); }
          } else B.push(tmp.copy(g.boundingBox).applyMatrix4(o.matrixWorld).clone());
        } catch (_) {}
      }
      S.doorBox = B;
    }
    for (const b of S.doorBox) {
      if (pt.x > b.min.x - 1 && pt.x < b.max.x + 1 && pt.z > b.min.z - 1 && pt.z < b.max.z + 1 && pt.y > b.min.y && pt.y < b.max.y + 2) return true;
    }
    return false;
  }
  function ent_roofed(p) {   // is p under a roof (the test above; 1.0.4: for the camera and for the target)
    let res = false;
    try {
      const ray = ent_look.ray || (ent_look.ray = new Raycaster());
      ray.camera = camera;
      const list = ent_solids(true), hit = (d, far) => { ray.set(p, d); ray.near = 0; ray.far = far; const h = ent_intersect.first(ray, list); return h ? h.distance : Infinity; };
      const walls = ent_look.dirs.map((d) => hit(d, 60));
      const near = walls.filter((w) => w < 60).length, tight = walls.filter((w) => w < 30).length;
      res = (near >= 3 && hit(ent_look.up, 60) < 60) || tight === 4;
    } catch (_) {
    }
    return res;
  }
  function cam_floorY(p, list) {   // the floor under p (a downward ray on the solids), or -Infinity over the void (list: ent_solids("floor") for walk mode)
    try {
      const ray = cam.ray || (cam.ray = new Raycaster());
      ray.camera = camera;
      ray.set(cam.tmp.set(p.x, p.y + 0.3, p.z), CAM_DOWN);
      ray.near = 0;
      ray.far = 500;
      const h = ent_intersect.first(ray, list || ent_solids(false));
      return h ? h.point.y : -Infinity;
    } catch (_) {
      return -Infinity;
    }
  }
  // FLOOR_FRESH_701 (בעקבות התמונה של שער הניצוץ - יוני, 23.12.2026: ״מה רואים פה?״): הרצפה שמתחת למטרה, והנקודה שבה נמדדה. מצלמה שזזה לבדה (הדגמה, מבט זז)
  // מזיזה את המטרה בלי למדוד שוב, והגבול התחתון נשאר של המקום הקודם; כשהיא נגמרת, או כשהמשתמש נוגע, העין קפצה אל הגובה הישן (במקום אחד - מגובה 28 אל 67).
  // לפני שמרימים את העין: אם המטרה זזה מאז המדידה - מודדים שוב, ולא מרימים לפי המקום הקודם
  function cam_floorTake(q) {
    cam.floorY = cam_floorY(q);
    (cam.floorQ || (cam.floorQ = new Vector3())).copy(q);
    return cam.floorY;
  }
  function cam_floorOld(q) {
    if (cam.floorQ && cam.floorQ.distanceToSquared(q) < 0.25) return false;
    cam_floorTake(q);
    return true;
  }
  function cam_decide() {   // the mode, the roof and the floor - at the rare moments listed above
    cam.decideAt = 0;
    if (!controls || ent_load.loading) return;
    const p = camera.position, q = controls.target;
    cam.roofed = ent_roofed(p);
    cam_floorTake(q);
    // a look drag locks the mode "look" until the next flight (a drag that turned in place keeps turning in place, whatever the target's
    // distance now); a flight to a near thing (a vessel) gives "orbit"
    //@@slot cam_decide
    if (cam.mode === "look") cam.lookLock = true;
    cam_polarFit();   // CAM_219 (1)
  }
  var cam_pf = { s: new Spherical(), v: new Vector3(), p: new Vector3(), q: new Vector3() };
  function cam_polarFit() {   // CAM_219 (1): the polar limits of the mode; a pose past them is fitted by turning the view - the eye stays
    const c = controls;
    if (!c) return;
    c.minPolarAngle = cam.mode === "look" ? CAM_LOOK_MIN : ENT_MIN_POLAR;
    const v = cam_pf.v.copy(camera.position).sub(c.target);
    if (!(v.lengthSq() > 1e-12)) return;
    const s = cam_pf.s.setFromVector3(v);
    if (s.phi >= c.minPolarAngle - 1e-6 && s.phi <= c.maxPolarAngle + 1e-6) return;
    s.phi = Math.max(c.minPolarAngle, Math.min(c.maxPolarAngle, s.phi));
    c.target.copy(camera.position).sub(v.setFromSpherical(s));
    camera.lookAt(c.target);
  }
  function cam_killInertia() {   // CAM_219 (2): OrbitControls' leftover glide (its deltas are private): one update() with the full factor
    const c = controls;           // spends them, and the pose is put back as it was
    if (!c) return;
    const p = cam_pf.p.copy(camera.position), q = cam_pf.q.copy(c.target), df = c.dampingFactor, ar = c.autoRotate;
    c.dampingFactor = 1;
    c.autoRotate = false;
    try { c.update(); } catch (_) {}
    c.dampingFactor = df;
    c.autoRotate = ar;
    camera.position.copy(p);
    c.target.copy(q);
    camera.lookAt(q);
  }
  function cam_flyStop() {   // CAM_219 (2): the user takes the view in a flight - it ends where it is (ctx.camFlyStop)
    if (!flyAnim) return false;
    flyAnim = null;
    ent_wm.resume = false;   // WALK_PLACE_471
    cam_killInertia();
    cam_decide();
    return true;
  }
  var cam_in = { dir: new Vector3(), walls: [] };
  // KEEP_SAME_441 (issue #2, R2 - "מניעת קרני אילוץ חוזרות בחדר שלא השתנה"): the same eye, the same target, the same list of the solids
  // (ent_solids, made anew every second - a door that turned is in the next one) and the same section as at the last test - the answer is
  // the same, and the ray is not cast again; any move of either, a new list or a new section - tested at once
  function cam_keepInside(p, q) {
    const K = cam_in.k || (cam_in.k = { p: new Vector3(1e9, 0, 0), q: new Vector3(), t: -1, sec: "" });
    ent_solids(false);
    const sec = ent_sec.on ? ent_sec.axis + ":" + ent_sec.v : "-";
    if (K.t === ent_sol.t && K.sec === sec && K.p.equals(p) && K.q.equals(q)) return;
    cam_keepInside1(p, q);
    K.p.copy(p); K.q.copy(q); K.t = ent_sol.t; K.sec = sec;
  }
  function cam_keepInside1(p, q) {
    try {
      const v = cam_in.dir.copy(p).sub(q), L = v.length();
      if (!(L > 0.6)) return;
      v.multiplyScalar(1 / L);
      const ray = cam.ray || (cam.ray = new Raycaster());
      ray.camera = camera;
      ray.set(q, v);
      ray.near = 0.3;
      ray.far = L;
      // Only the surfaces marked by the wall-fade system can constrain this orbit.
      // Filtering after raycasting made every indoor frame intersect the terrain and
      // all props too, although their hits were immediately ignored below.
      const walls = cam_in.walls;
      walls.length = 0;
      for (const o of ent_solids(false)) if (o.userData.tmPass) walls.push(o);
      for (const h of ent_intersect(ray, walls)) {
        if (!h.object.userData.tmPass || h.distance >= L - 0.05) continue;
        // KEEP_CUT_211 (the place of the vessels' chamber, 15.11.2026: the eye looks down into a cell whose ceiling the section has cut
        // away - and the ceiling, which no one sees, still drew the eye down to a span from the shelves): a surface that stands in the
        // half that the section removed (ent_sec: the side of the larger coordinate) is not there - it holds no eye
        if (ent_sec.on) { const hp = h.point, c = ent_sec.axis === "x" ? hp.x : ent_sec.axis === "y" ? hp.y : hp.z; if (c > ent_sec.v + 0.02) continue; }
        // KEEP_STRIP_700 (20.12.2026, המקום ״תקרת ההיכל״ בבית שני: העין נמשכה מ־17 אמות אל 7 אמות מן המטרה, אל תוך עובי הכותל שהפס הפתוח
        // חותך - כי הכותל החתוך, שאיש אינו רואה, עדיין ״החזיק״ אותה): משטח שהבית עצמו אומר שהוא חתוך עכשיו (ctx.shared.keepSkip) אינו מחזיק עין
        try { const ks = ctx && ctx.shared && ctx.shared.keepSkip; if (typeof ks === "function" && ks(h)) continue; } catch (_) {}
        // KEEP_NEAR_211 (the user, 15.11.2026, the lambs' chamber: the eye landed a third of an amah from the floor and all one saw was
        // a blank surface - the straw, a flat sheet 0.4 over the target, was taken for a ceiling): a surface that stands this close to
        // the target is the thing one looks at or what it lies on, not a wall of its room - and an eye drawn to less than 1.5 from the
        // target sees nothing; and a low flat thing whose top is within 2 over the target (a floor's covering, a table's top) is no ceiling
        if (h.distance < 1.8) continue;
        try {
          const o = h.object, bb = cam_in.bb || (cam_in.bb = new Box3());
          if (o.isInstancedMesh) { if (!o.boundingBox && typeof o.computeBoundingBox === "function") o.computeBoundingBox(); if (o.boundingBox) bb.copy(o.boundingBox); else bb.makeEmpty(); }
          else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox); }
          if (!bb.isEmpty()) { bb.applyMatrix4(o.matrixWorld); if (bb.max.y - bb.min.y < 0.6 && bb.max.y < q.y + 2) continue; }
        } catch (_) {}
        p.copy(q).addScaledVector(v, Math.max(0.3, h.distance - 0.3));
        return;
      }
    } catch (_) {
    }
  }
  function cam_decideSoon(ms) { cam.decideAt = performance.now() + (ms || 400); }
  function cam_indoors() { return cam.mode === "look"; }   // ctx.camIndoors: 70-ui.js's nav buttons and keys turn in place
  // MERGE_WALLS_480 (the user, 2.12.2026 07:12: "למה אני צריך 2 מתגים?" - the panel's "מעבר דרך קירות (שקופים)" and the bar's "קירות
  // שקופים"): one control. Indoors the eye stays in the room while it orbits a vessel unless the walls tool is on "גם קירות הבניין"
  // (fadeState on and hide) - then it may pass the room's walls, which go see-through (until now the panel's own row, cam.inside)
  function cam_inRoom() { const fs = ctx && ctx.shared && ctx.shared.fadeState; return !(fs && fs.on && fs.hide); }
  function cam_pass() {   // ctx.camPass: with "גם קירות הבניין" (MERGE_WALLS_480), indoors the fade loop lets the eye see through the building surfaces between it and
    // the target; in the default (the eye stays in the room) nothing is faded - the curtain stays a curtain and the cloud stays in the devir (1.2.1, the user)
    if (cam_inRoom() || !cam.roofed || flyAnim || ent_load.loading || !controls) return false;
    const fs = ctx && ctx.shared && ctx.shared.fadeState;
    return !(fs && fs.on === false);
  }
  function cam_passHit(x, dir) {   // ctx.camPassHit: a building's wall or ceiling (userData.tmPass) - not a floor at or under the target
    const o = x && x.object;
    if (!o || !o.userData.tmPass) return false;
    const n = cam.n;
    if (x.face) n.copy(x.face.normal).transformDirection(o.matrixWorld);
    else n.copy(dir).negate();
    if (n.dot(dir) > 0) n.negate();
    return !(n.y > 0.7 && x.point.y <= controls.target.y + 0.3);
  }
  // the look drag (mode "look"): OrbitControls is disabled for its duration (its own pointerdown returns at once), the eye turns in place
  var cam_drag = null;
  function cam_lookEnd() {
    if (!cam_drag) return;
    const d0 = cam_drag.d;
    cam_drag = null;
    if (!controls) return;
    controls.enabled = true;
    // the target: along the view, on the first thing the view meets (a wall, a vessel), else at the old distance
    const v = cam.tmp.copy(controls.target).sub(camera.position);
    let d = Math.max(1, d0);
    if (v.lengthSq() > 0) {
      v.normalize();
      try {
        const ray = cam.ray || (cam.ray = new Raycaster());
        ray.camera = camera;
        ray.set(camera.position, v);
        ray.near = 0.5;
        ray.far = d;
        const h = ent_intersect.first(ray, ent_solids(false));
        if (h) d = Math.max(1, h.distance - 0.5);
      } catch (_) {
      }
      controls.target.copy(camera.position).addScaledVector(v, d);
    }
    controls.update();
    cam_decide();
  }
  {
    const el = renderer.domElement;
    el.addEventListener("pointerdown", (e) => {
      if (e.__tmSynthetic) return;   // PINCH_219: the first finger, handed to OrbitControls below
      if (cam_drag) {
        if (e.pointerId !== cam_drag.id) {
          // a second finger: a pinch. PINCH_219 (the audit: under a roof a pinch shook the view instead of zooming): the first finger
          // was the look drag's and OrbitControls never saw it, so with the second alone it TURNED the view. The first is handed over
          // now (a synthetic press at its last place), and OrbitControls holds both fingers: a pinch.
          const first = cam_drag;
          cam_lookEnd();
          if (e.pointerType === "touch" && controls && controls.enabled !== false) {
            try {
              const ev = new PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: first.id, pointerType: "touch", isPrimary: true,
                clientX: first.x, clientY: first.y, button: 0, buttons: 1 });
              ev.__tmSynthetic = true;
              el.dispatchEvent(ev);
            } catch (_) {}
          }
        }
        return;
      }
      if (flyAnim) cam_flyStop();             // CAM_219 (2): a press in a flight ends it - what follows is the user's
      else if (cam.decideAt) cam_decide();    // CAM_219 (5): the mode of a wheel / walk / lift that just ended, now
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || !controls || controls.enabled === false || flyAnim || ent_load.loading) return;
      if (cam.mode !== "look") return;
      cam_drag = { id: e.pointerId, x: e.clientX, y: e.clientY, d: camera.position.distanceTo(controls.target) };
      cam.s.setFromVector3(cam.tmp.copy(controls.target).sub(camera.position));
      if (!(cam.s.radius > 0)) cam.s.radius = 10;
      controls.enabled = false;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    }, true);
    el.addEventListener("pointermove", (e) => {
      const D = cam_drag;
      if (!D || e.pointerId !== D.id) return;
      const dx = e.clientX - D.x, dy = e.clientY - D.y;
      D.x = e.clientX;
      D.y = e.clientY;
      const k = 2 * Math.PI / Math.max(200, viewWH[1] || el.clientHeight || 800) * 0.5;   // OrbitControls' rotateSpeed 0.5, the same feel
      cam.s.theta -= dx * k;
      cam.s.phi = Math.max(0.03, Math.min(ENT_POLAR, cam.s.phi + dy * k));
      controls.target.copy(camera.position).add(cam.tmp.setFromSpherical(cam.s));
      camera.lookAt(controls.target);
    }, true);
    const end = (e) => { if (cam_drag && (!e || e.pointerId === cam_drag.id)) cam_lookEnd(); };
    el.addEventListener("pointerup", end, true);
    el.addEventListener("pointercancel", end, true);
    window.addEventListener("pointerup", end, true);
    window.addEventListener("pointercancel", end, true);
    window.addEventListener("blur", () => cam_lookEnd());
    el.addEventListener("wheel", () => {
      if (flyAnim && !ent_load.loading) cam_flyStop();   // CAM_219 (2): the wheel in a flight ends it (registered before wheelZoom's listener: the zoom then applies)
      if (!cam_drag) cam_decideSoon(400);
    }, { capture: true, passive: true });
  }
  var ent_turn = { v: new Vector3(), s: new Spherical() };
  function cam_update() {   // controls.update(), and "סיבוב איטי" in place in mode "look"
    const c = controls;
    if (cam_drag) return;   // the look drag moves the camera itself
    if (flyAnim) {   // CAM_219 (2): a flight's pose is the flight's - no limits, no glide on its way (only aimed, as update() would)
      camera.lookAt(c.target);
      return;
    }
    const inPlace = c.autoRotate && !flyAnim && cam.mode === "look";
    if (inPlace) c.autoRotate = false;
    try {
      c.update();
    } finally {
      if (inPlace) c.autoRotate = true;
    }
    if (inPlace) {
      const v = ent_turn.v.copy(c.target).sub(camera.position), s = ent_turn.s;
      if (v.lengthSq() > 0) {
        s.setFromVector3(v);
        s.theta -= 2 * Math.PI / 60 / 60 * c.autoRotateSpeed;
        v.setFromSpherical(s);
        c.target.copy(camera.position).add(v);
        camera.lookAt(c.target);
      }
    }
  }
  // the eye's height (1.0.2 M): ArrowUp / ArrowDown, PageUp / PageDown (liftKeys below) and Shift + wheel (ent_liftWheel) raise and lower
  // the eye and the target together; the floor under the target is the only lower limit (cam.floorY), the view's yMax the upper
  var ENT_LIFT_EASE = 120, ENT_LIFT_TAP = 160, ENT_LIFT_NOTCH = 0.3, ENT_LIFT_TOP = 400;
  var ent_lift = { up: false, down: false, upTo: 0, downTo: 0, v: 0, pending: 0 };
  function ent_liftSpeed() { return Math.max(2.5, Math.min(40, camera.position.distanceTo(controls.target) * 0.3)); }
  function ent_liftWheel(px) {   // px > 0: down (the wheel turned toward the user, as a page scrolls down)
    const sp = ent_liftSpeed();
    ent_lift.pending = Math.max(-2 * sp, Math.min(2 * sp, ent_lift.pending - px / 100 * ENT_LIFT_NOTCH * sp));
  }
  function ent_liftStep() {
    const L = ent_lift, p = camera.position, q = controls.target, now = performance.now(), dt = Math.min(200, ent_view.dt);   // WALK_SLOW_800 (50 עד כאן)
    if (flyAnim || ent_load.loading || cam_drag) {
      L.v = 0;
      L.pending = 0;
      return;
    }
    const dir = (L.up || now < L.upTo ? 1 : 0) - (L.down || now < L.downTo ? 1 : 0);
    L.v += (dir * ent_liftSpeed() - L.v) * (1 - Math.exp(-dt / ENT_LIFT_EASE));
    if (!dir && Math.abs(L.v) < 0.02) L.v = 0;
    let dy = L.v * dt / 1000;
    if (L.pending) {
      const s = Math.abs(L.pending) < 0.005 ? L.pending : L.pending * Math.max(0.35, 1 - Math.exp(-dt / 40));
      dy += s;
      L.pending -= s;
    }
    if (!dy) return;
    const lo = Math.max(isFinite(cam.floorY) ? cam.floorY + 0.35 : -Infinity, p.y + ent_view.yMin - q.y);
    const hi = Math.min(ENT_LIFT_TOP, p.y + ent_view.yMax - q.y);
    const y1 = Math.min(Math.max(p.y + dy, Math.min(lo, p.y)), Math.max(hi, p.y));   // never pushed: a limit only stops the move toward it
    const d = y1 - p.y;
    if (Math.abs(d) < Math.abs(dy) - 1e-9) {   // at a limit: the rest is dropped, and the held key's speed with it
      L.pending = 0;
      L.v = 0;
    }
    p.y += d;
    q.y += d;
    cam_decideSoon(500);
  }
  // 1.2.2 (the user: "טיול כעין הליכה עם חיצים"): ArrowUp / ArrowDown WALK - the eye and the target move together along the view's horizontal
  // direction (PageUp / PageDown keep the eye's height; Shift + arrows the tilt, 70-ui.js; the left and right arrows turn). The pace grows
  // with the distance of the view (a hall: ~10 amot a second; the mount from afar: faster).
  var ent_walk = { fwd: false, back: false, left: false, right: false, fwdTo: 0, backTo: 0, v: 0, vs: 0, dir: new Vector3(), side: new Vector3() };
  function ent_walkSpeed() { return Math.max(9, Math.min(80, camera.position.distanceTo(controls.target) * 0.35)); }
  // WALK_WALL_441: the wall test of walk mode (see ent_walkStep); d, the level step, is cut to what the walls let through
  function ent_walkWall(p, d) {
    const W = ent_walk, len = d.length();
    if (len < 1e-6) return;
    const u = W.u || (W.u = new Vector3()), o = W.o || (W.o = new Vector3()), n = W.n || (W.n = new Vector3()), ray = W.ray || (W.ray = new Raycaster());
    const list = ent_solids("floor"), fy = Number.isFinite(cam_wf.fy) ? cam_wf.fy : p.y - ent_wm.eye;
    const wall = (dx, dz, l) => {   // the first wall along (dx, dz) within l and a body's width, or null
      u.set(dx, 0, dz).divideScalar(l);
      for (const h of [1.3, Math.max(1.3, p.y - fy - 0.2)]) {
        ray.near = 0;
        ray.far = l + 0.33;
        ray.set(o.set(p.x, fy + h, p.z), u);
        let hit = null;
        try { hit = ent_intersect.first(ray, list); } catch (_) { hit = null; }
        if (!hit) continue;
        // the floor before the face: a ray down from the hit's height, a hair before the face; within 1.2 under the hit it is a step
        const y = hit.point.y, hx = hit.point.x - u.x * 0.05, hz = hit.point.z - u.z * 0.05;
        ray.far = 400;
        ray.set(o.set(hx, y + 0.01, hz), CAM_DOWN);
        let f = null;
        try { f = ent_intersect.first(ray, list); } catch (_) { f = null; }
        if (f && y - f.point.y <= 1.2) continue;
        if (h > 1.3 && ent_walkDuck(hit.point)) continue;   // WALK_DOOR_480: under the lintel of a low doorway (the ray at 1.3 passed)
        return hit;
      }
      return null;
    };
    const hit = wall(d.x, d.z, len);
    if (!hit) return;
    // along the wall: the step less its part into the wall's face
    if (hit.face) n.copy(hit.face.normal).transformDirection(hit.object.matrixWorld); else n.set(-u.x, 0, -u.z);
    n.y = 0;
    const nl = n.length();
    d.set(0, 0, 0);
    if (nl < 0.3) return;
    n.divideScalar(nl);
    const sx = (u.x - n.x * (u.x * n.x + u.z * n.z)) * len, sz = (u.z - n.z * (u.x * n.x + u.z * n.z)) * len, sl = Math.hypot(sx, sz);
    if (sl < len * 0.15 || wall(sx, sz, sl)) return;
    d.set(sx, 0, sz);
  }
  // MESIBAH_WALK_488 (the user, 8.12.2026: "431. תקן מסיבה" - walk mode could not go up the winding stair to the Parvah's roof: the
  // walker stuck at its foot, or walked off it): on a winding stair (ctx.shared.walkSpirals - its centre, its floors, the steps' middle
  // radius) the walker's step is laid along the stair - up or down - at a stair's pace, drawn to the steps' middle, and he turns with
  // the stair. Which way: as he walks along it; when he walks across it (onto its first step from the side, or onto its last from the
  // landing) - up from below, down from above. Off its first and last steps he walks freely (onto the landing, off the foot).
  // (x, z, fy) - the walker's feet; d (his step, changed in place); dtMs. Returns his heading along the stair (yaw), or NaN
  function ent_walkSpiral(x, z, fy, d, dtMs) {
    const L = ctx.shared.walkSpirals;
    if (!L || !L.length) return NaN;
    let out = NaN;
    for (const S of L) {
      if (S.off) { S.dir = 0; S.top = false; continue; }   // CHAMBERS_3_503: מסיבה של שיטה שאינה מוצגת
      if (!S.cS) {   // (the house moved its walls after it was built)
        const w = ctx.shared.warpP, wp = (p) => (typeof w === "function" ? w(p) : p), c = wp([S.x, S.y0, S.z]);
        S.cS = [c[0], c[2]];
        if (S.out) { const o = wp([S.out[0], S.y1, S.out[1]]); S.oS = [o[0], o[2]]; }
      }
      const rx = x - S.cS[0], rz = z - S.cS[1], r = Math.hypot(rx, rz);
      // MESIBAH_WALK_488 (its check: up at the top he walked on along the stair's turn, off the landing's edge, and fell): come up onto its
      // top, he is turned to its landing and walked along it (S.out) - until he is there, steps off it, or turns back
      if (S.oS && (S.top || (S.dir === 1 && fy > S.y1 - 0.1 && r <= S.r1))) {
        const ex = S.oS[0] - x, ez = S.oS[1] - z, el = Math.hypot(ex, ez), dl = Math.hypot(d.x, d.z);
        S.dir = 0;
        if (el > 0.35 && dl > 1e-9 && fy > S.y1 - 0.5 && (d.x * ex + d.z * ez) / (dl * el) > -0.7) {
          S.top = true;
          d.set((ex / el) * dl, 0, (ez / el) * dl);
          out = Math.atan2(ex, ez);
          break;
        }
        S.top = false;
        continue;
      }
      if (r > S.r1 || !(fy >= S.y0 + 0.2) || fy > S.y1 - 0.1) { S.dir = 0; continue; }
      { const dl0 = Math.hypot(d.x, d.z);   // WALK_DRIVE_503: למטה, ליד המעלות הראשונות, ההולך החוצה (מן העמוד והלאה) יורד מהן - לא נגרר שוב למעלה
        if (dl0 > 1e-9 && fy < S.y0 + 1.0 && (d.x * rx + d.z * rz) / (dl0 * Math.max(r, 1e-3)) > 0.6) { S.dir = 0; continue; } }
      if (!S.dir) S.dir = fy < (S.y0 + S.y1) / 2 ? 1 : -1;
      const a = Math.atan2(-rz, rx), tx = -Math.sin(a), tz = -Math.cos(a);   // a step at angle a points (cos a, -sin a); up the stair is (tx, tz)
      const dl = Math.hypot(d.x, d.z);
      if (!(dl > 1e-9)) return NaN;
      const s0 = (d.x * tx + d.z * tz) / dl;
      if (Math.abs(s0) >= 0.3) S.dir = s0 > 0 ? 1 : -1;
      const s = S.dir * Math.min(dl, S.v * dtMs / 1000);
      const pull = (S.rm - r) * Math.min(1, dtMs / 120) / Math.max(r, 1e-3);
      d.set(tx * s + rx * pull, 0, tz * s + rz * pull);
      out = Math.atan2(S.dir * tx, S.dir * tz);
      break;
    }
    return out;
  }
  function ent_walkStep() {
    const W = ent_walk, now = performance.now(), dt = Math.min(200, ent_view.dt);   // WALK_SLOW_800 (50 עד כאן)
    if (flyAnim || ent_load.loading || cam_drag) { W.v = 0; return; }
    const dir = (W.fwd || now < W.fwdTo ? 1 : 0) - (W.back || now < W.backTo ? 1 : 0);
    //@@slot ent_walkStep.sd
    const ease = 1 - Math.exp(-dt / ENT_LIFT_EASE);
    W.v += (dir * ent_walkSpeed() - W.v) * ease;
    W.vs += (sd * ent_walkSpeed() * 0.8 - W.vs) * ease;
    if (!dir && Math.abs(W.v) < 0.02) W.v = 0;
    if (!sd && Math.abs(W.vs) < 0.02) W.vs = 0;
    if (!W.v && !W.vs) {
      // WALK_SETTLE_A2 (fix-a2): standing, the eye finishes the climb or the descent it began - a tap of a key or a notch of the wheel on
      // a stair stopped it short of its height, and the next walk took that lower height afresh (CAM_219 (4)), so tap after tap up a
      // stair the eye sank into the steps. Its height over the floor is now taken afresh only when something else moved the eye (a lift,
      // a flight, a place - cam_walkFloor).
      if (ent_wm.on) cam_walkFloor(dt, true);
      return;
    }
    const p = camera.position, q = controls.target, d = W.dir.copy(q).sub(p);
    d.y = 0;
    if (d.lengthSq() < 1e-6) return;
    d.normalize();
    W.side.set(-d.z, 0, d.x).multiplyScalar(W.vs * dt / 1000);   // the right-hand side of the view
    d.multiplyScalar(W.v * dt / 1000).add(W.side);
    // WALK_WALL_441 (the user 25.11.2026: "מצב הליכה נכנס בתוך המדרגות במקום לעלות עליהם", at the stairs of the court's gates on the
    // north - walking from the chel toward a gate, the eye went into the landing before it, 13.5 amot high, and on under the court's
    // floor; walk mode had no walls): in walk mode a face across the way is a wall if it stands more than 1.2 over the floor before it (the
    // rule cam_walkFloor climbs by) - two level rays along the step, at 1.3 over the floor and at the eye's height, a body's width (a third
    // of an amah) beyond the step. A wall turns the step along it (one walks along a wall), and stops it if the way along is barred too.
    // A step of a stair (half an amah) and a ramp are climbed as before; the figures are not in the list (noPick).
    if (ent_wm.on) ent_walkWall(p, d);
    p.add(d);
    q.add(d);
    if (ent_wm.on) cam_walkFloor(dt);   // CAM_219 (4)
    cam_decideSoon(400);
  }
  // CAM_219 (4) (the audit: walk mode set the eye 3 amot over the floor once, when it began, and then walked level - from the court into
  // the house the eye went into the higher floor, or popped up later with the view tilted down): while one walks, the eye keeps its height
  // over the floor under it - the height it had when the walk began (3 amot, unless PageUp / PageDown changed it) - eased, a step or a
  // stair climbed and a drop descended in about a third of a second. The floor is found by a ray down from a knee's height over the feet
  // (a ledge higher than 1.2 is a wall, not a step); a new ray every 90 ms or half an amah, the easing every frame.
  // WALK_STAIRS_306 (a report sent on to the user, 20.11.2026: walking in the women's court up to the steps of Nikanor's gate, the view
  // went into the steps instead of climbing them): the ray went down from a knee over the eye's eased feet, which on a stair at a walking
  // pace lag the floor by about an amah - the knee fell under the next step's face, the ray began inside the stairs and found the floor
  // under them. Now the floor is followed along the way walked since the last ray, a third of an amah at a time, each ray from a knee over
  // the floor found before it: a stair under a knee is climbed at any pace, a ledge higher than 1.2 is still a wall. Up eases in 60 ms,
  // down in 110.
  // WALK_FLOOR_A2 (fix-a2, 22.11.2026; the user, of walk mode: "הוא נכנס לתוך המדרגה במקום לטפס עליה"; a sweep of every rise in both
  // houses, walking with the model's own loop): (1) the floor is looked for in ent_solids("floor") - the faded walls and floors too (see
  // ent_solids); (2) climbing, the eye is never more than WALK_LAG below its height over the floor - with a far target the walk is fast
  // (ent_walkSpeed: up to 28 amot a second at 80), and the 60 ms easing left the eye an amah and a half under its height on the fifteen
  // steps; (3) standing, the eye settles (WALK_SETTLE_A2, ent_walkStep); the height over the floor is taken afresh only when something
  // else moved the eye since the last step (F.y: its height after the last step); (4) the wheel and the + / − buttons and keys walk too
  // (ent_walkNudge) - until now they flew the eye straight to the point under the cursor, down into the steps.
  var WALK_LAG = 0.4;
  var cam_wf = { h: NaN, rayAt: -1e9, x: NaN, z: NaN, fy: NaN, y: NaN, o: new Vector3() };
  function cam_walkFloor(dt, standing) {
    const p = camera.position, q = controls.target, F = cam_wf, now = performance.now();
    if (Number.isFinite(F.h) && (!Number.isFinite(F.y) || Math.abs(p.y - F.y) > 0.02 || (standing && Number.isFinite(F.x) && Math.hypot(p.x - F.x, p.z - F.z) > 0.6))) F.h = NaN;   // moved by something else
    if (!Number.isFinite(F.h)) {   // a new walk: its height over the floor is taken afresh
      if (standing) return;
      F.rayAt = -1e9;
      F.x = NaN;
    }
    const moved = Number.isFinite(F.x) ? Math.hypot(p.x - F.x, p.z - F.z) : 0;
    if (standing ? moved > 0.01 : (now - F.rayAt >= 90 || now < F.rayAt || moved > 0.3)) {
      F.rayAt = now;
      const ray = cam.ray || (cam.ray = new Raycaster());
      ray.camera = camera;
      ray.near = 0;
      ray.far = 400;
      let solids = ent_solids("floor");   // WALK_FLOOR_A2 (1)
      // WALK_SHARE_441 (issue #2, R6): the up to 24 samples of one step, and the rays a foot before and behind them, all lie within the
      // box from the last sample to the eye (half an amah round it, from the highest start down) - the solids are sorted out for it
      // once, not once a ray
      if (typeof ent_intersect.near === "function") {
        const B = F.box || (F.box = new Box3()), x0 = Number.isFinite(F.x) ? Math.min(F.x, p.x) : p.x, x1 = Number.isFinite(F.x) ? Math.max(F.x, p.x) : p.x;
        const z0 = Number.isFinite(F.z) ? Math.min(F.z, p.z) : p.z, z1 = Number.isFinite(F.z) ? Math.max(F.z, p.z) : p.z;
        const top = Math.max(p.y, Number.isFinite(F.fy) ? F.fy : -Infinity) + 30;
        B.min.set(x0 - 0.5, -1e5, z0 - 0.5); B.max.set(x1 + 0.5, top, z1 + 0.5);
        solids = ent_intersect.near(solids, B);
      }
      const down = (x, z, from) => {
        try {
          ray.set(F.o.set(x, from, z), CAM_DOWN);
          const h = ent_intersect.first(ray, solids);
          return h ? h.point.y : NaN;
        } catch (_) { return NaN; }
      };
      let fy = NaN;
      if (!Number.isFinite(F.x) || !Number.isFinite(F.fy)) {
        fy = down(p.x, p.z, (Number.isFinite(F.h) ? p.y - F.h : p.y - ent_wm.eye) + 1.2);
      } else {
        const n = Math.min(24, Math.max(1, Math.ceil(moved / 0.33)));
        let base = F.fy;
        fy = base;
        const ux = moved > 1e-6 ? (p.x - F.x) / moved : 0, uz = moved > 1e-6 ? (p.z - F.z) / moved : 0;
        for (let i = 1; i <= n; i++) {
          const u = i / n, sx = F.x + (p.x - F.x) * u, sz = F.z + (p.z - F.z) * u;
          let y = down(sx, sz, base + 1.2);
          // WALK_FLOOR_A2 (5): a drop is a drop only if it is wider than a foot - a ray that fell through a hair's gap (the air between
          // the altar and the head of its ramp, "ואויר מעט היה מפסיק") found a floor far below, and every ray after it began under the
          // altar's top, so the eye sank into the altar. Two more rays, a sixth of an amah before and behind, and the highest wins.
          if (Number.isFinite(y) && y < base - 0.6) {
            for (const o of [-0.17, 0.17]) {
              const y2 = down(sx + ux * o, sz + uz * o, base + 1.2);
              if (Number.isFinite(y2) && y2 > y) y = y2;
            }
          }
          if (Number.isFinite(y)) base = fy = y;
        }
      }
      F.x = p.x;
      F.z = p.z;
      F.fy = fy;
      if (!Number.isFinite(F.h) && Number.isFinite(fy)) F.h = Math.max(0.5, p.y - fy);
    }
    if (!Number.isFinite(F.fy) || !Number.isFinite(F.h)) { F.y = p.y; return; }
    const want = F.fy + F.h, dy = want - p.y;
    if (Math.abs(dy) < 0.003) { F.y = p.y; return; }
    let s = dy * (1 - Math.exp(-Math.max(1, dt) / (dy > 0 ? 60 : 110)));
    if (dy > 0 && p.y + s < want - WALK_LAG) s = want - WALK_LAG - p.y;   // WALK_FLOOR_A2 (2)
    p.y += s;
    q.y += s;
    F.y = p.y;
  }
  // WALK_FLOOR_A2 (4): a short walk forward (k > 0) or back - a wheel notch (amt by its size) or a press of + / − (70-ui.js zoomBy)
  // (ZOOM_EASE_NZR: the + / − buttons and keys walk by ent_zbPress now - four amot a press, on while held; this is the wheel's)
  function ent_walkNudge(k, amt) {
    const W = ent_walk, now = performance.now(), a = k > 0 ? "fwdTo" : "backTo", b = k > 0 ? "backTo" : "fwdTo";
    W[b] = 0;
    W[a] = Math.min(now + 900, Math.max(W[a], now) + ENT_LIFT_TAP * (amt > 0 ? amt : 1));
    if (flyAnim) cam_flyStop();
  }
  var ent_keyFree = () => true;   // האם המקש שייך למודל (ולא לכפתור, לשדה כתיבה או לרשימה שבמיקוד)
  (function liftKeys() {
    const KEYS = { ArrowUp: 1, PageUp: 1, ArrowDown: -1, PageDown: -1 };
    //@@slot free
    window.addEventListener("keydown", (e) => {
      const f = WK[e.key];
      if (!f || !ent_wm.on || e.ctrlKey || e.altKey || e.metaKey || ent_load.loading || !free(e.target)) return;
      e.preventDefault();
      if (flyAnim) cam_flyStop();   // CAM_219 (2): a key in a flight ends it - the walk is the user's at once
      ent_walk[f] = true;
    }, true);
    window.addEventListener("keyup", (e) => { const f = WK[e.key]; if (f) ent_walk[f] = false; }, true);
    //@@slot free-2
    ent_keyFree = free;   // WALK_TURN_800: גם למקשי הסיבוב שבהליכה
    // ARROWS_441 (the user 25.11.2026: "חץ ללא כטרל גורר עם כטרל מסובב (לכל הכיונים)"; "חץ למעלה ולמטה מקרב ומרחיק (כמו שהיה) עולה ויורד
    // בלחיצה על שיפט"): ArrowLeft / ArrowRight move the eye and the target together sideways (the walk's side step, ent_walkStep - until
    // now they turned the view, which is now Ctrl + arrows, 70-ui.js); ArrowUp / ArrowDown walk forward and back as before; Shift + ArrowUp /
    // ArrowDown lift (as PageUp / PageDown - until now the tilt)
    const SIDE = { ArrowLeft: "left", ArrowRight: "right" };
    window.addEventListener("keydown", (e) => {
      const f = SIDE[e.key];
      if (!f || ent_wm.on || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || ent_load.loading) return;   // WALK_TURN_800: בהליכה - מקשי הסיבוב שלה (ent_walkModeSet). (29.12.2026, 22:28, יוני: ״לא תיקנת את הסיבוב״: הטיפול הזה רץ ראשון, וחסם אותם)
      if (!free(document.activeElement) || !free(e.target)) return;
      const cf = document.getElementById("tm-confirm");
      if (cf && cf.style.display === "flex") return;
      e.preventDefault();
      if (flyAnim) cam_flyStop();
      ent_walk[f] = true;
    }, true);
    window.addEventListener("keyup", (e) => { const f = SIDE[e.key]; if (f) ent_walk[f] = false; }, true);
    window.addEventListener("keydown", (e) => {
      const k = KEYS[e.key];
      if (!k || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || ent_load.loading) return;
      if (!free(document.activeElement) || !free(e.target)) return;
      const cf = document.getElementById("tm-confirm");   // the cloud's dialog (70-ui.js) is open: its keys
      if (cf && cf.style.display === "flex") return;
      e.preventDefault();
      if (flyAnim) cam_flyStop();   // CAM_219 (2)
      const walk = e.key.indexOf("Arrow") === 0 && (!e.shiftKey || ent_wm.on);   // 1.2.2: the arrows walk, PageUp / PageDown lift (ARROWS_441: and Shift + the arrows; WALKER_470: in walk mode Shift runs)
      const S = walk ? ent_walk : ent_lift, a = walk ? "fwd" : "up", b = walk ? "back" : "down";
      if (k > 0) {
        S[a] = true;
        if (!e.repeat) S[a + "To"] = performance.now() + ENT_LIFT_TAP;
      } else {
        S[b] = true;
        if (!e.repeat) S[b + "To"] = performance.now() + ENT_LIFT_TAP;
      }
    }, true);
    window.addEventListener("keyup", (e) => {
      const k = KEYS[e.key];
      if (!k) return;
      // ARROWS_441: an arrow let go stops both its walk and its lift (Shift may be let go first)
      if (e.key.indexOf("Arrow") === 0) { if (k > 0) { ent_walk.fwd = false; ent_lift.up = false; } else { ent_walk.back = false; ent_lift.down = false; } }
      else { if (k > 0) ent_lift.up = false; else ent_lift.down = false; }
    }, true);
    window.addEventListener("blur", () => { ent_lift.up = ent_lift.down = false; ent_walk.fwd = ent_walk.back = ent_walk.left = ent_walk.right = false; });
  })();
  //@@slot after-cam_walkFloor-note
  // WALKER_470 (the user, 30.11 - 1.12.2026: "מצב הליכה כולו בכלל לא ברור. מתי הוא מחליט שהוא כן גבוה, למה הוא לא תמיד יורד לרצפה";
  // "כאילו יש אדם שמסתובב ונכנס ויוצא... כמו שיש במשחקים"; "מה שיותר נכון לעבודה ולתוצאה מתוקנת"; "צריך להתאים לVR"): WALK MODE REBUILT.
  // A walker - a man - stands ON THE FLOOR always, his eye 3.3 amot over it (a man of 170 cm in the amah of 48 cm, as the scale figure of
  // the Second House); he climbs a step of up to 1.2 amot, a higher face is a wall (he walks along it - ent_walkWall), and he goes down to
  // any floor below. He starts on the floor under the point the view looks at, facing away from the eye. Two views (the button by the small
  // picture, or V): FROM BEHIND AND ABOVE - the walker seen, and in the corner a small picture of what he sees; and THROUGH HIS EYES. The
  // arrows / W S walk, ← → / Q E turn, Ctrl + ← → / A D step aside (WALK_TURN_800); the mouse (or a finger) dragged turns him and lifts or lowers his look;
  // the wheel walks; Shift runs. No pointer lock (it took the cursor from the menus - the user's recording). Until now (CAM_219 (4),
  // WALK_FLOOR_A2) the eye kept whatever height over the floor it had when a walk began, and began on the floor under the EYE - from the
  // first view, on the desert by the mount's wall. The walker's place, floor, eye and heading (ent_wm) are what a VR session stands on.
  // The walker's form, the eye's height and the pace - model choices.
  var ent_wm = { on: false, locked: false, eye: 3.3, view: "third", x: 0, z: 0, fy: 0, ey: 0, yaw: 0, pitch: -0.08, walked: 0,
    fig: null, cone: null, pipCam: null, pipEl: null, drag: null, turnL: false, turnR: false, run: false, legs: null, arms: null, resume: false };
  var WALK_PACE = 9, WALK_RUN = 18, WALK_UP = 1.2;   // WALK_FAST_603 (יוני, 14.12.2026: ״מצב הליכה האדם שם הולך מאוד לאט״): 9 אמות בשנייה (עד 6.0.2 - 6), ובריצה 18 (15)
  var ent_wv = { a: new Vector3(), b: new Vector3(), c: new Vector3(), d: new Vector3() };
  function ent_walkerFloor(x, z, from) { const y = cam_floorY({ x, y: from, z }, ent_solids("floor")); return Number.isFinite(y) ? y : NaN; }
  // WALK_SKY_470 (the check of F-A-7, 1.12.2026: from the place "המזבח" of Beit Sheni he started INSIDE the ramp's body - its floor was
  // looked for from under the ramp's slope, so the court under the ramp was found, and the roofed test sees no roof from within a solid;
  // the eye behind him saw the ramp's side, not him): a floor to start on away from the view's point is open - the first surface down
  // from the sky there is that floor itself (nothing over him: no roof, no ramp, no solid he would stand in) - and not roofed
  function ent_walkOpen(x, y, z) {
    const top = cam_floorY({ x, y: y + 150, z }, ent_solids(true));   // WALK_EDGE_702: 150 ולא 60 - קירוי הבית גבוה מאה אמה, ומתוך עובי הכותל ״נראו״ שמים (״ההיכל מבחוץ״)
    return !(Number.isFinite(top) && top > y + 0.3) && !ent_roofed(new Vector3(x, y + ent_wm.eye, z));
  }
  // PILGRIM_FIG_488 (the user, 8.12.2026 13:48: "עולה רגל תוסיף אדם שעולה לרגל (כרעיון של מצב הליכה)"): a pilgrim before the eye of the
  // pilgrim's walk, in both houses - the people kit's figure (an Israelite in a brown robe), his feet on the floor ahead of the eye
  // along its look, his face the way the eye goes, a little sway as he walks; the walk's eye stands over his head (the keys, the
  // modules). ctx.shared.demoWalker.set(on, { ahead }) - the module turns him on with its walk and off at its end
  var ent_pw = { on: false, g: null, ahead: 3.6, fy: NaN, last: null, walked: 0, rayAt: -1e9, wallAt: -1e9, wallD: Infinity };
  // WALKER_KOHEN_501 (יוני, 10.12.2026: ״הליכה במסיבה תעשה כמו מצב הליכה (כהן) וכן עליה בלולים בבית ראשון״): a second figure - a
  // priest in his robe, the people kit's "kohen" - for the walks in the house (the mesibah, the lulim); o.kind of demoWalker.set
  function ent_pwFig(kind) {
    const K = kind === "kohen" ? "kohen" : "pilgrim";
    ent_pw.figs = ent_pw.figs || {};
    if (ent_pw.figs[K]) return (ent_pw.g = ent_pw.figs[K]);
    const g = new Group(); g.name = K === "kohen" ? "tm-walk-kohen" : "tm-pilgrim"; g.visible = false;
    try { if (typeof tm_people === "function") tm_people(ctx).crowd(g, [[0, 0, 0]], K === "kohen" ? { y: 0, s: 1.45, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => 1, exact: true, armsDown: true, name: "tm-walk-kohen-man" } : { y: 0, s: 1.45, pose: "stand", kind: "worker", robe: 0x6e5034, tone: () => 1, exact: true, name: "tm-pilgrim-man" }); } catch (_) {}
    if (!g.children.length) {   // (without the kit: a plain robe and a head)
      const m = new MeshStandardMaterial({ color: 0x6e5034, roughness: 0.9 }), sk = new MeshStandardMaterial({ color: 0xc89b7b, roughness: 0.8 });
      const b = new Mesh(new LatheGeometry([[0.01, 0], [0.58, 0], [0.5, 0.6], [0.42, 1.6], [0.4, 2.3], [0.28, 2.6], [0.01, 2.62]].map(([r, y]) => new Vector2(r, y)), 18), m); g.add(b);
      const h = new Mesh(new SphereGeometry(0.26, 14, 10), sk); h.position.y = 2.9; g.add(h);
    }
    g.userData.noPickTree = true; g.traverse((o) => { o.userData.noPick = true; });
    scene.add(g); ent_pw.figs[K] = ent_pw.g = g;
    return g;
  }
  function ent_pwStep() {
    const g = ent_pwFig(ent_pw.kind), p = camera.position, q = controls.target;
    // CLOCK_BACK_800 (יוני, 30.12.2026, 01:25 ו־01:34, עם תמונה, בהליכת עולה רגל: ״הוא קופץ מלמעלה... הוא פתאום נוחת מהשמיים״): ״אחורה״ וגרירת ציר הזמן מחזירות את שעון
    // ההדגמות לאחור, וכל המדידות של ההולך (הרצפה תחתיו, הקיר שלפניו) היו רשומות בשעה שעוד לא הגיעה. עד שהשעון חזר אליה הוא נשאר בגובה הרצפה הקודמת - בכבש שלפני השער עד
    // שש אמות מעליו - ואז נחת. עכשיו, כשהשעון חזר, הוא מתחיל מחדש: הרצפה נמדדת מיד, והוא מופיע עליה
    { const n9 = performance.now(); if (n9 < (ent_pw.nowAt || -1e9) - 1) { ent_pw.fy = ent_pw.fyT = ent_pw.fyT0 = ent_pw.fyRef = ent_pw.sl = ent_pw.sx = ent_pw.sz = NaN; ent_pw.vy = ent_pw.tf = ent_pw.dropAt = 0; ent_pw.rayAt = ent_pw.wallAt = ent_pw.seenAt = -1e9; ent_pw.last = null; } ent_pw.nowAt = n9; }
    // WALKER_KOHEN_501: a walk that knows where he is (o.at: [x, y, z, yaw] or null) puts him there - the lulim's ring, where "ahead along
    // the look" falls inside the column
    if (ent_pw.at) {
      let r = null; try { r = ent_pw.at(); } catch (_) {}
      if (!r) { g.visible = false; ent_pw.last = null; return; }
      const last = ent_pw.last || (ent_pw.last = [r[0], r[2]]), moved = Math.hypot(r[0] - last[0], r[2] - last[1]);
      last[0] = r[0]; last[1] = r[2]; ent_pw.walked += moved;
      g.position.set(r[0], r[1], r[2]); g.rotation.y = r[3]; g.rotation.z = moved > 1e-4 ? Math.sin(ent_pw.walked * 2.6) * 0.035 : 0; g.visible = true;
      return;
    }
    // MES_JUMP_603: בזמן שהעין עוד טסה אל תחילת ההליכה (שעון ההליכה לפני אפס) הוא אינו מוצג - עד כאן נראה יורד מן השמיים עם העין
    // WALKER_START_702: ומי שהולך במסלול ההליכה עצמו (path) עומד שם וממתין לה
    { const Wk = ctx.shared && ctx.shared.walk; let t0 = 0; try { t0 = Wk && Wk.on && typeof Wk.now === "function" ? Wk.now() : 0; } catch (_) {} if (t0 < 0 && !ent_pw.path) { g.visible = false; ent_pw.last = null; ent_pw.fy = NaN; ent_pw.fyT = NaN; ent_pw.seenAt = -1e9; return; } }
    let dx = q.x - p.x, dz = q.z - p.z; const L = Math.hypot(dx, dz);
    if (!(L > 1e-6)) return;
    dx /= L; dz /= L;
    const now = performance.now();
    // PATH_AHEAD_702: במסלול ההליכה עצמו, ולא לפי כיוון המבט - בפנייה הוא נשאר על הדרך
    let pa = null, py = p.y; if (ent_pw.path) { try { pa = ctx.shared.walk.ahead(ent_pw.ahead); } catch (_) {} if (!pa) { g.visible = false; ent_pw.last = null; return; } py = pa[1]; if (pa[3] != null) ent_pw.yaw = pa[3]; const yw = Number.isFinite(ent_pw.yaw) ? ent_pw.yaw : Math.atan2(dx, dz); dx = Math.sin(yw); dz = Math.cos(yw); }
    // (its check: at a wall or a gate's pier before the eye he stood inside it) a wall between the eye and his place - he stands before
    // it, and where it is at the eye he is not shown; the ray an amah under the eye (over the steps of a stair ahead)
    if (!pa && now - ent_pw.wallAt > 60) {
      ent_pw.wallAt = now;
      const ray = ent_pw.ray || (ent_pw.ray = new Raycaster()), o = ent_pw.o || (ent_pw.o = new Vector3()), u = ent_pw.u || (ent_pw.u = new Vector3());
      // PILGRIM_UP_501: the ray a little under the eye (not an amah under it) - on a steep stair or ramp ahead its steps rose into the low
      // ray, and he vanished all the way up; a wall or a pier still meets this ray
      // WALKER_KOHEN_501: along the look's rise (a stair ahead - the mesibah's: the flat ray met its steps and he vanished all the way up)
      const sy = Math.min(0.7, Math.max(-0.15, (q.y - p.y) / L));
      ray.set(o.set(p.x, p.y - 0.35, p.z), u.set(dx, sy, dz).normalize()); ray.near = 0; ray.far = (ent_pw.ahead + 0.7) * Math.hypot(1, sy); ray.camera = camera;
      let h = null; try { h = ent_intersect.first(ray, ent_solids("floor")); } catch (_) {}
      ent_pw.wallD = h ? h.distance : Infinity; ent_pw.wallObj = h ? h.object : null;
    }
    const ah = pa ? ent_pw.ahead : Math.min(ent_pw.ahead, ent_pw.wallD - 0.7);
    if (ah < 1.2) { g.visible = false; ent_pw.last = null; return; }
    const x = pa ? pa[0] : p.x + dx * ah, z = pa ? pa[2] : p.z + dz * ah;
    // PILGRIM_SMOOTH_501 (״הקפיצות בהליכה״): the floor under him - the mean of three points along his way (half an amah behind, under him,
    // half an amah ahead: a stair's steps read as its slope), and he follows it smoothly every frame (a time constant of a sixth of a
    // second), not by half-steps every 60 ms; and no hop of his own as he walks - the sway only
    if (now - ent_pw.rayAt > 60 || !Number.isFinite(ent_pw.fy)) {
      ent_pw.rayAt = now;
      let sum = 0, n = 0, ya = NaN, yb = NaN;
      // PILGRIM_FLOAT_503 (סריקת ההדגמות 12.2026, בית ראשון ממצא 8: על הכבש העולה להר הבית הוא הלך בגובה קבוע, עד 28 אמות מעל הכבש):
      // הרצפה נחפשת עד 40 אמות מתחת לעין (12 עד כאן - כשהעין גבוהה מעל הכבש לא נמצאה, והוא נשאר בגובה ״העין פחות 4.6״); ואם אין רצפה
      // כלל - אינו מוצג, ולא מרחף
      // MES_JUMP_603 (יוני, 15.12.2026, 32: ״כשהכהן עולה קומה הוא פתאום קופץ ואיכשהו מגיע לקומה העליונה״): הרצפה נחפשה מגובה העין בלבד,
      // וכשהעין עלתה עד מתחת לתקרה, הקרן שלפניו פגעה בראש הקומה שמעליו והוא ״קפץ״ אליה. מעכשיו - כשהוא כבר הולך (נראה בחצי השנייה
      // האחרונה) - כשהרצפה שנמצאה מעל רגליו ביותר משתי אמות וחצי, היא נחפשת שוב מאמה וחצי מעל רגליו: מדרגה או כבש הוא עולה, קומה שמעל ראשו - לא
      const live = Number.isFinite(ent_pw.fy) && now - (ent_pw.seenAt || -1e9) < 500;
      for (const f of [-0.5, 0, 0.5]) {
        const pt = { x: x + dx * f, y: py + 0.5, z: z + dz * f };
        let y = cam_floorY(pt, ent_solids("floor"));
        if (live && Number.isFinite(y) && y > ent_pw.fy + 2.5) { const y2 = cam_floorY({ x: pt.x, y: ent_pw.fy + 1.5, z: pt.z }, ent_solids("floor")); if (Number.isFinite(y2) && y2 > ent_pw.fy - 1.5) y = y2; }
        // PILGRIM_LAG_603: מדרגות תלולות מאוד (העלייה אל פתח העלייה לרבנו שמעיה: יותר מאמה לאמה) - המדרגה שלפניו גבוהה מן העין,
        // והקרן שיורדת מגובה העין מתחילה מתחתיה ומוצאת את הגג שלמטה: הוא שקע במדרגות ונעלם. כשהוא כבר הולך והרצפה שנמצאה היא ירידה
        // (או שלא נמצאה), היא נחפשת שוב משתי אמות וחצי מעל רגליו; רצפה שנמצאת שם, ואינה ירידה, היא רצפתו
        if (live && !(Number.isFinite(y) && y >= ent_pw.fy - 0.8)) { const y3 = cam_floorY({ x: pt.x, y: ent_pw.fy + 2.5, z: pt.z }, ent_solids("floor")); if (Number.isFinite(y3) && y3 >= ent_pw.fy - 0.8 && !(y3 <= y)) y = y3; }
        if (Number.isFinite(y) && y > py - 40) { sum += y; n++; if (f < 0) yb = y; else if (f > 0) ya = y; }
      }
      { const s7 = Number.isFinite(ya) && Number.isFinite(yb) ? Math.min(1, Math.abs(ya - yb)) : 0; ent_pw.sl = Number.isFinite(ent_pw.sl) ? ent_pw.sl + (s7 - ent_pw.sl) * 0.35 : s7; }   // PILGRIM_SINK_701: השיפוע תחת רגליו
      // MES_JUMP_603: בהליכות הכהן (המסיבה) - רצפה שנמצאה יותר משבע אמות וחצי מתחת לעין אינה רצפתו: הקומה שהעין הולכת בה חתוכה או
      // פתוחה, והקרן ירדה עד הקומה שלמטה (בשיטת הלולים ירד עד רצפת ההיכל, וכעבור שתי שניות ״קפץ״ חזרה). אז אינו מוצג, ולא נופל
      if (n && ent_pw.kind === "kohen" && sum / n < py - 7.5) n = 0;
      ent_pw.noFloor = !n;
      if (n) ent_pw.fyT = sum / n;
      else { ent_pw.fyT = NaN; ent_pw.fy = NaN; }   // (הערות יוני, א 49: ״תחילת הצגתו כאילו יורד מן השמיים״ - הוא התחיל בגובה ״העין פחות 4.6״ וירד משם אל הרצפה; עכשיו מופיע ישר עליה)
      // MES_JUMP_603: מעל פתח (ראש מדרגות, חור בגג) הקרן יורדת לקומה שמתחת, והוא ״צנח״ וחזר. ירידה פתאומית של יותר מארבע חמישיות אמה - נשאר
      // בגובהו עד שנייה וחצי; נמשכה יותר - יורד (ירידה אמיתית: ממדרגה גבוהה, מן הכבש)
      // PILGRIM_LAG_603: ״פתאומית״ - ביחס לדרך שעבר מאז הבדיקה הקודמת (שבע עשיריות אמה לכל אמה, כשיפוע של כבש תלול). במחשב איטי הוא
      // עובר שלוש אמות בין בדיקה לבדיקה, וירידה רגילה בכבש (הכבש הצפוני של הר הבית בבית ראשון) נחשבה צניחה: הוא ריחף מעליו שנייה וחצי
      const sd = 0.7 * Math.min(6, Math.hypot(x - (Number.isFinite(ent_pw.sx) ? ent_pw.sx : x), z - (Number.isFinite(ent_pw.sz) ? ent_pw.sz : z))); ent_pw.sx = x; ent_pw.sz = z;
      if (n && live) { const ref = Number.isFinite(ent_pw.fyRef) ? ent_pw.fyRef : ent_pw.fy; if (ent_pw.fyT < ref - 0.8 - sd) { if (!ent_pw.dropAt) ent_pw.dropAt = now; if (now - ent_pw.dropAt < 1500) ent_pw.fyT = ref; else ent_pw.fyRef = NaN; } else { ent_pw.dropAt = 0; if (ent_pw.fyT >= ent_pw.fy - 0.3 - sd) ent_pw.fyRef = ent_pw.fyT; } } else { ent_pw.dropAt = 0; ent_pw.fyRef = NaN; }   // (הגובה שלפני הירידה - כך גם ירידה הדרגתית אל תוך פתח נבלמת)
    }
    if (ent_pw.noFloor || !Number.isFinite(ent_pw.fyT)) { g.visible = false; ent_pw.last = null; return; }
    // PILGRIM_LAG_603: הגובה. (א) הזמן שבין שני פריימים נספר עד 0.1 שנייה בלבד, ובמחשב איטי הוא עקב אחרי הרצפה לאט מן ההליכה ושקע
    // בכבש (נמדד: יותר משלוש אמות). עכשיו הזמן האמיתי, עד שנייה. (ב) גם במחשב מהיר הוא פיגר אחרי כבש עולה בקבוע הזמן שלו (שישית
    // שנייה): על כבש שערי חולדה שקע בו כחצי אמה עד שלושה רבעים לכל אורכו. עכשיו נמדד קצב העלייה של הרצפה (ממוצע של רבע שנייה, רק
    // כשהיא משתנה ברצף - לא בקפיצה לרצפה אחרת), והפיגור שהיה נוצר ממנו מתווסף ליעד, עד אמה ושלוש חמישיות: על שיפוע קבוע רגליו על הרצפה בדיוק
    { const dt = Math.min(1, Math.max(0, (now - (ent_pw.tf || now)) / 1000)), had = Number.isFinite(ent_pw.fy), k = 1 - Math.exp(-dt / 0.17); ent_pw.tf = now;
      const T0 = ent_pw.fyT0, steady = had && dt > 0 && Number.isFinite(T0) && Math.abs(ent_pw.fyT - T0) < Math.max(0.8, 6 * dt);
      ent_pw.vy = steady ? (ent_pw.vy || 0) + ((ent_pw.fyT - T0) / dt - (ent_pw.vy || 0)) * (1 - Math.exp(-dt / 0.25)) : 0;
      ent_pw.fyT0 = ent_pw.fyT;
      // PILGRIM_SINK_701 (דיווח משתמש, 23.12.2026: ״בהדגמת עלייה לרגל, העולים בכבש שלפני הר הבית שוקעים ברצפה״; נמדד: עשירית אמה עד שש
      // מאיות בכל הכבש, ורק במחשב מהיר): הרצפה נמדדת פעם בשישים אלפיות שנייה, ובין מדידה למדידה הוא ממשיך לעלות, והגובה נשאר של המדידה
      // הקודמת. עכשיו מתווסף מה שעלתה הרצפה מאז המדידה (הקצב כפול הזמן שעבר, עד שלוש עשיריות אמה). ועל שיפוע הקצה הקדמי של כף הרגל נמוך מן
      // הרצפה שלפניו - הוא מוגבה בחלק מן השיפוע (sl), עד שכף הרגל כולה על הכבש
      const stale = Math.max(-0.3, Math.min(0.3, (ent_pw.vy || 0) * Math.min(120, Math.max(0, now - ent_pw.rayAt)) / 1000));
      const ff = k > 1e-6 ? Math.max(-1.6, Math.min(1.6, ent_pw.vy * dt * (1 - k) / k)) : 0;
      ent_pw.fy = had ? ent_pw.fy + (ent_pw.fyT + stale + ff - ent_pw.fy) * k : ent_pw.fyT; }
    const last = ent_pw.last || (ent_pw.last = [x, z]), moved = Math.hypot(x - last[0], z - last[1]);
    last[0] = x; last[1] = z; ent_pw.walked += moved;
    g.position.set(x, ent_pw.fy + Math.min(0.06, (ent_pw.sl || 0) * 0.13), z);   // PILGRIM_SINK_701
    g.rotation.y = Math.atan2(dx, dz);
    g.rotation.z = moved > 1e-4 ? Math.sin(ent_pw.walked * 2.6) * 0.035 : 0;
    g.visible = true; ent_pw.seenAt = now;   // MES_JUMP_603
  }
  function ent_pwSet(on, o) {
    ent_pw.on = !!on; ent_pw.fy = NaN; ent_pw.fyT = NaN; ent_pw.tf = 0; ent_pw.fyT0 = NaN; ent_pw.vy = 0; ent_pw.sl = NaN; ent_pw.sx = NaN; ent_pw.sz = NaN; ent_pw.last = null; ent_pw.seenAt = -1e9; ent_pw.dropAt = 0;   // (MES_JUMP_603: הליכה חדשה - בלי זכר מן הקודמת)
    if (o && Number.isFinite(o.ahead)) ent_pw.ahead = o.ahead;
    if (on) ent_pw.kind = o && o.kind === "kohen" ? "kohen" : "pilgrim";   // WALKER_KOHEN_501
    ent_pw.at = on && o && typeof o.at === "function" ? o.at : null; ent_pw.path = !!(on && o && o.path && ctx.shared.walk && ctx.shared.walk.ahead); ent_pw.yaw = NaN;   // PATH_AHEAD_702
    for (const k in (ent_pw.figs || {})) if (!on || k !== ent_pw.kind) ent_pw.figs[k].visible = false;
    if (!on && ent_pw.g) ent_pw.g.visible = false;
  }
  function ent_walkerFig() {   // a man in a plain robe and a head covering, facing +z; his eye at ent_wm.eye; noPick - no ray, no click
    if (ent_wm.fig) return ent_wm.fig;
    const g = new Group(); g.name = "tm-walker";
    // WALKER_LEVI_471 (the user, 1.12.2026 17:34: "האדם תעשה אותו כדוג' לוי (דמות יפה - לא לכתוב במה חדש)"): the walker is one of the
    // model's own Levites - the people kit's standing figure (shared/frag/people-kit.js, kind "levi": the robe, the face, the beard and
    // the head covering of the Levites by the Shiloach and on the platform), its size a little above theirs (1.57 for their 1.4: his eyes at the walk's 3.3 amot - a man of about 1.70 m);
    // one figure, so its parts do not swing - he sways a little as he walks (ent_walkerStep). The old plain figure only where the kit is not
    let levi = null;
    // WALKER_NEAR_603 (יוני, 14.12.2026, בתמונה: ״בשיפוע - תראה מה קרה״ - ההולך בלי פנים ושיער): maxLv 0 - הדמות שלו תמיד ברמה הקרובה;
    // ערכת הדמויות בוחרת רמה לפי המרחק ולפי רוחב שדה הראייה, ובחלון צר הוא עבר לדמות הבינונית
    // KOHEN_ZONE_603 (יוני, 14.12.2026: ״יש סיכוי שהדמות תשתנה מכהן לאדם רגיל כשהיא יוצאת מן העזרה?״; ״שערי העזרה, ב1: חצר פנימית״):
    // שתי דמויות בתוך ההולך - בבגדים לבנים בתוך העזרה (בבית ראשון - החצר הפנימית), ואדם רגיל בבגד חום מחוצה לה. ההחלפה - ent_walkerZone
    const gK = new Group(), gP = new Group(); gK.name = "tm-walker-in"; gP.name = "tm-walker-out"; gP.visible = false; g.add(gK, gP);
    // WALKER_CLOTH_800 (יוני, 30.12.2026, 22:11: ״למה ההולך לא קיבל את הקוד לבוש של בגדים בכפלים וכאלה?״): הבגד המפורט (קפלים, שרוולים, אריג - CLOTH_702) שמור לדמויות שעד עשר אמות מן העין, והמצלמה
    // של ההולך עומדת אחת עשרה אמות ממנו - ולכן הוא נשאר תמיד בבגד הפשוט. closeK: אצלו הבגד המפורט בכל מרחק
    try { if (typeof tm_people === "function") { tm_people(ctx).crowd(gK, [[0, 0, 0]], { y: 0, s: 1.57, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: () => 2, exact: true, armsDown: true, name: "tm-walker-levi", maxLv: 0, closeK: 60 }); tm_people(ctx).crowd(gP, [[0, 0, 0]], { y: 0, s: 1.57, pose: "stand", kind: "worker", robe: 0x6e5034, tone: () => 2, exact: true, armsDown: true, name: "tm-walker-man", maxLv: 0, closeK: 60 }); levi = gK.children.length ? g : null; ent_wm.figIn = gK; ent_wm.figOut = gP; ent_wm.gait = typeof tm_walkGait === "function" ? tm_walkGait([gK, gP]) : null; } } catch (e) { console.warn("[walk] the Levite figure:", e && e.message); levi = null; }
    if (levi) {
      const cone = new Mesh(new ConeGeometry(1.15, 4.2, 24, 1, true), new MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.16, depthWrite: false, side: DoubleSide }));
      cone.geometry.translate(0, -2.1, 0); cone.geometry.rotateX(-Math.PI / 2); cone.userData.noPick = true; cone.renderOrder = 6;
      const conePiv = new Group(); conePiv.position.set(0, 3.15, 0.2); conePiv.add(cone); g.add(conePiv);
      ent_wm.fig = g; ent_wm.cone = conePiv; ent_wm.legs = []; ent_wm.arms = [];
      g.userData.noPickTree = true;
      g.traverse((o) => { o.userData.noPick = true; });
      g.visible = false;
      scene.add(g);
      return g;
    }
    const robe = new MeshStandardMaterial({ color: 0xe9e2d0, roughness: 0.85 }), band = new MeshStandardMaterial({ color: 0x3a5f9a, roughness: 0.7 });
    const skin = new MeshStandardMaterial({ color: 0xc89b7b, roughness: 0.8 }), cap = new MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.8 });
    const add = (geo, mat, x, y, z, parent) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.userData.noPick = true; (parent || g).add(m); return m; };
    add(new LatheGeometry([[0.01, 0], [0.62, 0], [0.56, 0.5], [0.46, 1.4], [0.4, 2.2], [0.44, 2.5], [0.3, 2.72], [0.01, 2.74]].map(([r, y]) => new Vector2(r, y)), 20), robe, 0, 0, 0);
    add(new CylinderGeometry(0.43, 0.45, 0.16, 20), band, 0, 1.55, 0);
    add(new CylinderGeometry(0.11, 0.13, 0.22, 12), skin, 0, 2.82, 0);
    add(new SphereGeometry(0.27, 18, 14), skin, 0, 3.13, 0.02);
    add(new SphereGeometry(0.3, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), cap, 0, 3.2, 0);
    add(new BoxGeometry(0.16, 0.05, 0.05), new MeshStandardMaterial({ color: 0x3b2a20 }), 0, 3.16, 0.25);   // (his eyes: which way he looks)
    const arms = [];
    for (const sx of [-1, 1]) { const piv = new Group(); piv.position.set(sx * 0.5, 2.55, 0); g.add(piv); add(new CylinderGeometry(0.1, 0.12, 1.2, 10), robe, 0, -0.6, 0, piv); add(new SphereGeometry(0.1, 10, 8), skin, 0, -1.25, 0, piv); arms.push(piv); }
    const legs = [];
    for (const sx of [-1, 1]) { const piv = new Group(); piv.position.set(sx * 0.2, 0.55, 0); g.add(piv); add(new BoxGeometry(0.2, 0.12, 0.42), new MeshStandardMaterial({ color: 0x5a3e2a, roughness: 0.9 }), 0, -0.5, 0.08, piv); legs.push(piv); }
    // the way he looks: a faint cone from his eyes (seen from behind and above only)
    const cone = new Mesh(new ConeGeometry(1.15, 4.2, 24, 1, true), new MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.16, depthWrite: false, side: DoubleSide }));
    cone.geometry.translate(0, -2.1, 0); cone.geometry.rotateX(-Math.PI / 2); cone.userData.noPick = true; cone.renderOrder = 6;
    const conePiv = new Group(); conePiv.position.set(0, 3.15, 0.2); conePiv.add(cone); g.add(conePiv);
    ent_wm.fig = g; ent_wm.cone = conePiv; ent_wm.legs = legs; ent_wm.arms = arms;
    g.traverse((o) => { o.userData.noPick = true; });
    g.visible = false;
    scene.add(g);
    return g;
  }
  // WALK_WHERE_603 (דיווח מאוצריא, 14.12.2026: ״כשעושים מצב הליכה זה מגיע למקום לא מוכר שאתה לא יודע איפה אתה נמצא... אני רוצה לעשות
  // מצב הליכה בעיר דוד״; יוני, 25: ״ג״ - שניהם): תיבה מתחת לתמונה הקטנה - ״אתה ליד: <המקום>״ (המקום שבתפריט שנקודת המבט שלו הקרובה
  // ביותר להולך, עד שלושים אמה; רחוק מכולם - הקרוב שבהם, ״בדרך אל״), ורשימה ״התחל ללכת מ…״ של המקומות העיקריים של הבית: בחירה בה
  // מעבירה את ההולך לשם (המבט של המקום, ומשם ההליכה מתחילה מחדש)
  // CITY_SWITCH_702: אחרי שהעיר נדלקה או כבתה סביב ההולך - אם הוא תקוע (עומד במקום של בית או של קיר), הוא עובר אל המקום הפתוח הקרוב, ואם אין רצפה תחתיו - יורד אל הקרקע
  function ent_walkCityFree(on) {
    const W = ent_wm; if (!W.on) return;
    try {
      const CT = ctx.shared.cityToggle;
      // (העיר שבבית ראשון עומדת על רכס שנדלק עמה, גבוה מן הקרקע שהייתה שם: עולה עמו)
      if (on && CT && typeof CT.y === "function") { const g = CT.y(W.x, W.z), f = Number.isFinite(g) && g > W.fy + 0.2 ? ent_walkerFloor(W.x, W.z, g + 2.6) : NaN; if (Number.isFinite(f) && f > W.fy) W.fy = f; }
      const q = on && CT && typeof CT.free === "function" ? CT.free(W.x, W.z) : null; if (q) { const yq = ent_walkerFloor(q[0], q[2], q[1] + WALK_UP); if (Number.isFinite(yq)) { W.x = q[0]; W.z = q[2]; W.fy = yq; } }
      const y = ent_walkerFloor(W.x, W.z, W.fy + WALK_UP); if (Number.isFinite(y) && (!on || y < W.fy)) W.fy = y;
      ent_walkerNear(W.x, W.z, W.fy, 1);
      if (!ent_walkerClear(W.x, W.z, W.fy) || ent_walkerBarrier(W.x, W.z, W.fy)) { const f = ent_walkerFree(); if (f) { W.x = f[0]; W.z = f[1]; W.fy = f[2]; } }
    } catch (_) {}
  }
  const ENT_WALK_FROM = ["עיר דוד", "ירושלים", "מעיין השילוח", "הר הבית", "שערי חולדה", "עזרת נשים", "העזרה", "החצר הפנימית", "החצר הגדולה", "המזבח", "שער ניקנור", "בית המוקד", "לשכת הגזית", "שווקי ירושלים", "בית המלך", "בית יער הלבנון", "גנת הוורדים"];
  function ent_walkWherePlaces() {
    if (ent_wm.wherePl) return ent_wm.wherePl;
    const out = [];
    try {
      const ui = ctx && ctx.ui, FP = (ctx && ctx.shared && ctx.shared.flyPoints) || {};
      for (const p of (ui && typeof ui.places === "function" ? ui.places() : [])) {
        if (!p || !p.title || /הדגמה|הדגמת|^מבט כללי|מבט מלמעלה|מבחוץ|שיפוע|סיבוב|^מידות |מדידת/.test(p.title) || /^השלמות|^הדגמות/.test(String(p.group || ""))) continue;   // (מבטים, ולא מקומות)
        let t = null;
        try { const it = p.item || {}; t = typeof it.tg === "function" ? it.tg() : it.tg; if (!t && p.fp) { const f = typeof p.fp === "string" ? FP[p.fp] : p.fp; t = f && f.target; } if (!t && p.view && FP[p.view]) t = FP[p.view].target; } catch (_) {}
        if (Array.isArray(t) && t.length >= 3 && t.every((v) => Number.isFinite(+v))) { const it = p.item || {}; out.push({ title: p.title, x: +t[0], y: +t[1], z: +t[2], card: !!(it.more || it.key || it.info) }); }
      }
    } catch (_) {}
    return (ent_wm.wherePl = out);
  }
  // WALK_CARD_AUTO_800 (יוני, 30.12.2026, 17:16: ״שבכל מקום... שאני נמצא, הוא יזהה את המיקום, יפתח את הכרטיס הרלוונטי, אפילו כל אלמנט, אם אני נמצא על הכבש, יפתח את הכרטיס על המזבח״; 17:18, על זמן ההתייצבות: ״2 שנ׳״):
  // המקום הקרוב אליו (עד שלושים אמה, ובגובה שלו) שיש לו הסבר. שתי שניות אצל אותו מקום - והכרטיס שלו נפתח. כרטיס שהוא פתח בעצמו, או שהיה פתוח בתחילת ההליכה - נשאר עד שהתרחק עשר אמות.
  // כבש, מזבח ושאר דברים רחבים: ctx.shared.walkZones של כל בית - [x0, x1, z0, z1, y0, y1, שם המקום, low]; low - רק כשאין שום מקום בתוך שלושים אמה. הראשון שמתאים - הוא
  function ent_walkZone(low) {
    const S = ctx.shared, W = ent_wm, wp = typeof S.warpP === "function" ? S.warpP : null;
    for (const z of S.walkZones || []) { if (!!z[7] !== low) continue; const a = wp ? wp([z[0], 0, z[2]]) : [z[0], 0, z[2]], b = wp ? wp([z[1], 0, z[3]]) : [z[1], 0, z[3]]; if (W.x >= a[0] && W.x <= b[0] && W.z >= a[2] && W.z <= b[2] && W.fy >= z[4] && W.fy <= z[5]) return z[6]; }
    return "";
  }
  // WALK_LEVEL_801 (יוני, 31.12.2026, 02:05, אחרי שחיפש את מגיני הזהב בקומה התחתונה: ״תוסיף כתובית במצב הליכה, אתה בקומה שנייה, ראשונה. אין לי מושג איזה קומה הייתי״): שורה שנייה בתיבה ״אתה ליד…״ - באיזו
  // קומה הוא עומד. ctx.shared.walkLevels של כל בית: { b: [x0, x1, z0, z1], no: מלבן שבתוך b ואינו בכלל, y: גבהי הרצפות מלמטה למעלה (או פונקציה), roof: האחרון שבהם הוא הגג, on: פונקציה, t: כיתוב
  // אחד לכל y0..y1 (במקום קומות) }. עד 2.2 אמות מעל רצפה - עליה; יותר מזה - בדרך אל הבאה. ובתי העיר (tm_city.lists): על הגג
  const ENT_LV = { n: ["הראשונה", "השנייה", "השלישית", "הרביעית"], of: ["", "", "שתיים", "שלוש", "ארבע"] };
  function ent_walkLevel() {
    const S = ctx.shared, W = ent_wm, wp = typeof S.warpP === "function" ? S.warpP : null, y = W.fy;
    const inB = (q) => { const a = wp ? wp([q[0], 0, q[2]]) : [q[0], 0, q[2]], b = wp ? wp([q[1], 0, q[3]]) : [q[1], 0, q[3]]; return W.x >= a[0] && W.x <= b[0] && W.z >= a[2] && W.z <= b[2]; };
    for (const L of S.walkLevels || []) {
      if (L.on && !L.on()) continue; if (!inB(L.b) || (L.no && inB(L.no))) continue;
      if (L.t) { if (y >= L.y0 && y <= L.y1) return L.t; continue; }
      const Y = typeof L.y === "function" ? L.y() : L.y, N = Y.length - (L.roof ? 1 : 0); if (y < Y[0] - 1 || y > Y[Y.length - 1] + 3) continue;
      let i = Y.length - 1; while (i > 0 && y < Y[i] - 0.7) i--;
      if (i >= N) return "אתה על הגג";
      if (y - Y[i] > 2.2 && i + 1 < Y.length) return i + 1 >= N ? "אתה בדרך אל הגג" : "אתה בדרך מן הקומה " + ENT_LV.n[i] + " אל הקומה " + ENT_LV.n[i + 1];
      return "אתה בקומה " + ENT_LV.n[i] + (i === 0 ? ", התחתונה" : i === N - 1 ? ", העליונה" : ", התיכונה") + " (מתוך " + ENT_LV.of[N] + ")";
    }
    for (const q of (typeof tm_city === "function" && tm_city.lists) || []) {
      let g = q.G, on = true; for (; g; g = g.parent) if (!g.visible) { on = false; break; } if (!on) continue;
      for (const h of q.list) { const dx = W.x - h.x, dz = W.z - h.z; if (Math.abs(dx) + Math.abs(dz) > 40 || y < h.y + h.h - 0.7 || y > h.y + h.h + 5) continue; const c = Math.cos(h.ry), n = Math.sin(h.ry); if (Math.abs(dx * c - dz * n) <= h.w / 2 && Math.abs(dx * n + dz * c) <= h.d / 2) return "אתה על גג הבית"; }
    }
    return "";
  }
  const ent_wc = { t: "", at: 0 };
  function ent_walkCard(Q) {
    const S = ctx.shared, W = ent_wm, now = performance.now(), H = S.walkCardHold; if (S.walkCardOff || typeof S.placeCard !== "function") return;
    if (H) { if (Math.hypot(W.x - H[0], W.z - H[2]) < 10 && Math.abs(W.fy - H[1]) < 6) { ent_wc.t = ""; return; } S.walkCardHold = null; }
    let t = ent_walkZone(false); if (!t) { const q = Q.find((v) => v.h <= 30 && v.p.card); t = q ? q.p.title : ent_walkZone(true); }
    if (t !== ent_wc.t) { ent_wc.t = t; ent_wc.at = now; return; }
    if (t && now - ent_wc.at >= 2000) S.placeCard(t);
  }
  function ent_walkWhere(on) {
    let el = ent_wm.whereEl;
    if (!el && on) {
      el = ent_wm.whereEl = document.createElement("div");
      el.id = "tm-walk-where";
      el.style.cssText = "position:fixed;left:12px;top:260px;z-index:30;direction:rtl;font:600 13px/1.35 sans-serif;color:#ffe9a8;background:rgba(30,24,12,.86);border:1px solid rgba(255,210,90,.9);border-radius:8px;padding:6px 8px;max-width:300px;box-shadow:0 2px 10px rgba(0,0,0,.45)";
      const here = document.createElement("div"); here.id = "tm-walk-here"; el.appendChild(here);
      { const lv = document.createElement("div"); lv.id = "tm-walk-storey"; lv.className = "tm-no-en"; lv.style.cssText = "display:none;margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,210,90,.35);color:#fff3cf"; el.appendChild(lv); }   // WALK_LEVEL_801
      const sel = document.createElement("select"); sel.id = "tm-walk-from";
      sel.style.cssText = "margin-top:5px;width:100%;font:600 13px sans-serif;background:#1e180c;color:#ffe9a8;border:1px solid rgba(255,210,90,.7);border-radius:6px;padding:2px 4px;direction:rtl";
      sel.addEventListener("pointerdown", (e) => e.stopPropagation());
      sel.addEventListener("change", (e) => {
        e.stopPropagation();
        const t = sel.value; sel.selectedIndex = 0;
        const ui = ctx && ctx.ui, b = t && ui && typeof ui.placeButton === "function" ? ui.placeButton(t) : null;
        if (!b) return;
        try { ent_walkModeSet(false); } catch (_) {}
        try { b.click(); } catch (_) {}
        // after the place's flight: when the eye stops (ctx.camFlying), at most twelve seconds
        { let n = 0; const go = () => { n++; const fl = typeof ctx.camFlying === "function" && ctx.camFlying(); if (fl && n < 60) { setTimeout(go, 200); return; } try { ent_walkModeSet(true); } catch (_) {} }; setTimeout(go, 600); }
      });
      el.appendChild(sel);
      // CITY_SWITCH_702 (יוני, 28.12.2026, 09:32: ״תשאיר את הבתים האלו גם כמתג - ירושלים + מצב הליכה״): בתי ירושלים - מתג גם כאן, באמצע ההליכה (ctx.shared.cityToggle של כל בית:
      // { label, title, get(), set(on) }). בכיבוי - מי שעומד בתוך בית יורד אל הקרקע; בהדלקה - מי שעומד במקום של בית יוצא אל המקום הפתוח הקרוב
      const CT = ctx && ctx.shared && ctx.shared.cityToggle;
      if (CT) {
        const lab = document.createElement("label"), inp = document.createElement("input"), kn = document.createElement("span"), tx = document.createElement("span");
        lab.id = "tm-walk-city"; lab.title = CT.title || ""; lab.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:8px;padding-top:7px;border-top:1px solid rgba(255,210,90,.35);cursor:pointer;user-select:none";
        inp.type = "checkbox"; inp.setAttribute("role", "switch"); inp.style.cssText = "position:absolute;opacity:0;width:1px;height:1px";
        kn.style.cssText = "flex:none;position:relative;width:32px;height:18px;border-radius:9px;border:1px solid rgba(255,210,90,.8);box-sizing:border-box;transition:background .15s";
        const dot = document.createElement("span"); dot.style.cssText = "position:absolute;top:2px;width:12px;height:12px;border-radius:50%;transition:right .15s,background .15s"; kn.appendChild(dot);
        tx.textContent = CT.walk || CT.label; lab.append(inp, kn, tx);
        const paint = ent_wm.cityPaint = () => { const v = !!CT.get(); if (inp.checked !== v) inp.checked = v; kn.style.background = v ? "#c9a227" : "rgba(240,228,200,.14)"; dot.style.right = v ? "16px" : "2px"; dot.style.background = v ? "#fff8e8" : "#cdbb8a";
          // CITY_NEAR_800 (יוני, 30.12.2026, 21:15, על ההולך שבהיכל, כשמתחת ל״התחל ללכת מ…״ כתוב ״עיר דוד והמלוא״: ״מה הקשר? זה אפילו לא קרוב, אפילו לא אותו כיוון״): המתג מוצג רק ליד הבתים (עד שמונים אמה מן
          // השטח שלהם - CT.box: x0, x1, z0, z1), ובו כתוב מה הוא עושה (CT.walk), וקו מפריד בינו לבין הרשימה. בתפריט הוא נשאר תמיד
          const b = CT.box, W = ent_wm, dy = !b || Math.hypot(Math.max(b[0] - W.x, 0, W.x - b[1]), Math.max(b[2] - W.z, 0, W.z - b[3])) <= 80 ? "flex" : "none"; if (lab.style.display !== dy) lab.style.display = dy; };
        lab.addEventListener("pointerdown", (e) => e.stopPropagation());
        inp.addEventListener("change", (e) => { e.stopPropagation(); try { CT.set(inp.checked); ent_sol.t = -1e9; ent_walkCityFree(inp.checked); } catch (_) {} paint(); inp.blur(); if (ctx.requestRender) ctx.requestRender(); });
        el.appendChild(lab); paint();
      }
      document.body.appendChild(el);
    }
    if (!el) return;
    el.style.display = on ? "block" : "none";
    clearInterval(ent_wm.whereT);
    if (!on) return;
    { const sel = el.querySelector("#tm-walk-from"), P = ent_walkWherePlaces(), seen = new Set();
      if (sel && !sel.options.length) {
        const o0 = document.createElement("option"); o0.value = ""; o0.textContent = "התחל ללכת מ…"; sel.appendChild(o0);
        for (const pre of ENT_WALK_FROM) { const q = P.find((p) => p.title === pre) || P.find((p) => p.title.indexOf(pre) === 0); if (q && !seen.has(q.title)) { seen.add(q.title); const o = document.createElement("option"); o.value = q.title; o.textContent = q.title; sel.appendChild(o); } }
      } }
    const tick = () => {
      const here = el.querySelector("#tm-walk-here"), P = ent_walkWherePlaces();
      if (ent_wm.cityPaint) ent_wm.cityPaint();   // CITY_SWITCH_702
      // WHERE_LEVEL_800: מקום שגבוה מראשו או נמוך מרגליו הרבה (התאים והעלייה שמעל ההיכל, כשהוא עומד ליד הפרוכת) - נחשב רחוק יותר
      // WHERE_FACE_800 (יוני, 30.12.2026, 17:03, כשהלך מזרחה אל העצים והתיבה כתבה ״בדרך אל: אמת המים — היציאה״: ״בכלל לא מזהה את הכיוון שאתה נמצא בו״): ״בדרך אל״ - רק מה שלפניו (עד 35 מעלות מכיוון
      // פניו), עם המרחק; ואם אין לפניו דבר - הקרוב אליו, ובאיזה צד הוא. ובראש הרשימה ״התחל ללכת מ…״ - חמשת המקומות הקרובים, כל אחד עם הצד והמרחק
      const fx = Math.sin(ent_wm.yaw), fz = Math.cos(ent_wm.yaw), Q = P.map((p) => { const dx = p.x - ent_wm.x, dz = p.z - ent_wm.z, h = Math.hypot(dx, dz), c = h > 1e-3 ? (dx * fx + dz * fz) / h : 1, r = dz * fx - dx * fz; return { p, h, d: Math.hypot(h, 1.5 * Math.max(0, Math.abs(p.y - ent_wm.fy) - 8)), c, side: c > 0.7 ? "לפניך" : c < -0.7 ? "מאחוריך" : r > 0 ? "מימינך" : "משמאלך" }; }).sort((u, v) => u.d - v.d);
      const T = (t) => tm_en(t), far = (q) => T("כ־") + Math.round(q.h / 10) * 10 + " " + T("אמה");
      const near = Q[0] && Q[0].h <= 30 ? Q[0] : null, ahead = near ? null : Q.filter((q) => q.c > 0.82 && q.h < 1600).sort((u, v) => u.d * (1.6 - u.c * 0.6) - v.d * (1.6 - v.c * 0.6))[0];
      try { ent_walkCard(Q); } catch (_) {}
      if (here) { here.classList.add("tm-no-en"); const zt = ent_walkZone(false); here.textContent = zt || near ? T("אתה ליד:") + " " + T(zt || near.p.title) : ahead ? T("בדרך אל:") + " " + T(ahead.p.title) + " · " + far(ahead) : Q[0] ? T("הקרוב אליך:") + " " + T(Q[0].p.title) + " · " + T(Q[0].side) + ", " + far(Q[0]) : ""; }
      // WALK_LEVEL_801: כשהקומה מתחלפת - התיבה מוצגת ארבע שניות גם בזמן ההליכה
      { const lv = el.querySelector("#tm-walk-storey"), t0 = ent_walkLevel(); if (lv && ent_wm.lvT !== t0) { ent_wm.lvT = t0; lv.textContent = t0 ? T(t0) : ""; lv.style.display = t0 ? "block" : "none"; if (t0) ent_wm.lvAt = performance.now(); } }
      { const sel = el.querySelector("#tm-walk-from"), k = Math.round(ent_wm.x / 12) + "," + Math.round(ent_wm.z / 12) + "," + Math.round(ent_wm.yaw / 0.4);
        if (sel && document.activeElement !== sel && ent_wm.whereK !== k) { ent_wm.whereK = k; let g = sel.querySelector("optgroup.near"); if (!g) { g = document.createElement("optgroup"); g.className = "near tm-no-en"; g.label = T("הקרובים אליך"); sel.insertBefore(g, sel.options[0] ? sel.options[0].nextSibling : null); }
          g.textContent = ""; const seen = new Set(), five = []; for (const q of Q) { if (five.length >= 5) break; if (seen.has(q.p.title)) continue; seen.add(q.p.title); five.push(q); }
          five.sort((u, v) => u.h - v.h); for (const q of five) { const o = document.createElement("option"); o.value = q.p.title; o.textContent = T(q.p.title) + " — " + T(q.side) + ", " + far(q); g.appendChild(o); } /* סריקה, E-019: לפי המרחק הכתוב */ sel.selectedIndex = 0; } }
      // (יוני, 14.12.2026: ״אם התחלתי ללכת זה כן נעלם?... שלא יישאר כל הזמן״): בזמן ההליכה התיבה נעלמת, וחוזרת כשהוא עומד ארבע שניות
      { const now = performance.now(), mv = Math.hypot(ent_wm.x - (ent_wm.whereX == null ? ent_wm.x : ent_wm.whereX), ent_wm.z - (ent_wm.whereZ == null ? ent_wm.z : ent_wm.whereZ));
        ent_wm.whereX = ent_wm.x; ent_wm.whereZ = ent_wm.z;
        if (mv > 0.2) ent_wm.whereMoved = now;
        const sel = el.querySelector("#tm-walk-from"), busy = sel && document.activeElement === sel;
        el.style.display = busy || !ent_wm.whereMoved || now - ent_wm.whereMoved > 4000 || now - (ent_wm.lvAt || -1e9) < 4000 ? "block" : "none"; }
      const pip = ent_wm.pipEl, r = pip && pip.style.display !== "none" ? pip.getBoundingClientRect() : null;
      el.style.top = ((r && r.height ? r.bottom : 56) + 6).toFixed(0) + "px";
    };
    ent_wm.whereMoved = 0; ent_wm.whereX = null; ent_wm.whereZ = null; ent_wm.lvT = null; ent_wm.lvAt = 0;
    ent_wc.t = ""; ctx.shared.walkCardHold = [ent_wm.x, ent_wm.fy, ent_wm.z];   // WALK_CARD_AUTO_800
    tick(); ent_wm.whereT = setInterval(tick, 500);
  }
  function ent_walkerPip(on) {   // the small picture's frame and its button (the picture itself is drawn by ent_renderFrame)
    let el = ent_wm.pipEl;
    if (!el && on) {
      el = ent_wm.pipEl = document.createElement("div");
      el.id = "tm-walk-pip";
      el.style.cssText = "position:fixed;left:12px;top:56px;z-index:30;border:2px solid rgba(255,210,90,.9);border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.45);pointer-events:none;box-sizing:border-box";
      // PIP_RATE_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית״): התמונה הקטנה נשמרת במשטח משלה, ולכן אין צורך לצייר אותה בכל תמונה (ent_walkerPipDraw)
      const cv = ent_wm.pipCv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border-radius:6px;display:block"; el.appendChild(cv);
      const cap = ent_wm.pipCap = document.createElement("div");
      cap.textContent = "מה שהוא רואה";
      cap.style.cssText = "position:absolute;right:6px;top:4px;font:600 12px/1.2 sans-serif;color:#fff;background:rgba(0,0,0,.45);padding:2px 6px;border-radius:5px;direction:rtl";
      el.appendChild(cap);
      const bt = document.createElement("button");
      bt.type = "button"; bt.id = "tm-walk-view";
      bt.style.cssText = "position:absolute;left:6px;bottom:6px;pointer-events:auto;font:600 12px/1.2 sans-serif;padding:4px 8px;border-radius:6px;border:1px solid rgba(255,210,90,.9);background:rgba(30,24,12,.82);color:#ffe9a8;cursor:pointer;direction:rtl";
      bt.addEventListener("click", (e) => { e.stopPropagation(); ent_walkerView(ent_wm.view === "third" ? "first" : "third"); });
      el.appendChild(bt);
      document.body.appendChild(el);
    }
    if (el) { el.style.display = on ? "block" : "none"; ent_walkerPipSize(); }
    // the pad: walk, back and turn by pressing (for a finger, and for whoever prefers it to the keys)
    let pad = ent_wm.padEl;
    if (!pad && on) {
      pad = ent_wm.padEl = document.createElement("div");
      pad.id = "tm-walk-pad";
      pad.style.cssText = "position:fixed;left:12px;bottom:118px;z-index:30;display:grid;grid-template-columns:repeat(3,40px);grid-template-rows:repeat(2,40px);gap:4px;direction:ltr";
      const mk = (txt, col, row, tip, down, up) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = txt; b.title = tip;
        b.style.cssText = "grid-column:" + col + ";grid-row:" + row + ";font:600 18px/1 sans-serif;border-radius:8px;border:1px solid rgba(255,210,90,.9);background:rgba(30,24,12,.8);color:#ffe9a8;cursor:pointer;touch-action:none;user-select:none";
        b.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); down(); try { b.setPointerCapture(e.pointerId); } catch (_) {} });
        const off = (e) => { if (e) e.stopPropagation(); up(); };
        b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off); b.addEventListener("lostpointercapture", () => up());
        pad.appendChild(b);
        return b;
      };
      mk("▲", 2, 1, "קדימה", () => { ent_walk.fwd = true; }, () => { ent_walk.fwd = false; });
      mk("▼", 2, 2, "אחורה", () => { ent_walk.back = true; }, () => { ent_walk.back = false; });
      mk("⟲", 1, 2, "סיבוב שמאלה", () => { ent_wm.turnL = true; }, () => { ent_wm.turnL = false; });
      mk("⟳", 3, 2, "סיבוב ימינה", () => { ent_wm.turnR = true; }, () => { ent_wm.turnR = false; });
      // WALK_LEVEL_480: the straightening button, in the pad's free corner (top, beside ▲): an eye over a level double arrow (no glyph
      // of a font - the same in every system); pressed (or Home) it is solid gold for a moment, as an "on" button of palette ב
      const lv = ent_wm.levelEl = mk("", 3, 1, "ישור המבט (Home)", () => { ent_walkerStraighten(); }, () => {});
      // WALK_LEAP_800: ״דילוג״, בפינה הפנויה שמשמאל ל־▲
      const lb = mk("", 1, 1, "דילוג (J): ריצה מהירה של עד שלוש מאות אמה, לכיוון שפניו אליו. הוא נעצר לפני קיר, בית או שפה. לחיצה נוספת ממשיכה הלאה.", () => { ent_walkLeap(); }, () => {});
      lb.id = "tm-walk-leap"; lb.setAttribute("aria-label", "דילוג"); lb.style.padding = "0"; lb.style.display = "flex"; lb.style.flexDirection = "column"; lb.style.alignItems = "center"; lb.style.justifyContent = "center"; lb.style.gap = "1px";
      lb.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="pointer-events:none"><path d="M6 12l6-6 6 6M6 19l6-6 6 6"/></svg>';
      { const t = document.createElement("span"); t.textContent = "דילוג"; t.style.cssText = "font:600 10px/1 sans-serif;pointer-events:none"; lb.appendChild(t); }
      lv.id = "tm-walk-level";
      lv.setAttribute("aria-label", "ישור המבט");
      lv.style.padding = "0"; lv.style.display = "flex"; lv.style.alignItems = "center"; lv.style.justifyContent = "center";
      lv.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="pointer-events:none">' +
        '<path d="M4.5 9.5c2-2.8 4.6-4.2 7.5-4.2s5.5 1.4 7.5 4.2c-2 2.8-4.6 4.2-7.5 4.2s-5.5-1.4-7.5-4.2z"/><circle cx="12" cy="9.5" r="1.6" fill="currentColor" stroke="none"/>' +
        '<path d="M4 19h16M7 16l-3 3 3 3M17 16l3 3-3 3"/></svg>';
      document.body.appendChild(pad);
    }
    if (pad) pad.style.display = on ? "grid" : "none";
    if (on) { if (ctx && ctx.shared) ctx.shared.walkPadPlace = ent_walkerPadPlace; ent_walkerPadPlace(); }
    try { ent_walkWhere(on); } catch (_) {}   // WALK_WHERE_603
  }
  // WALK_PAD_470 (the scan of 1.12.2026: at phone width the pad lay on the nav row - it wraps to four rows there - and hid its ⟲ ⟳): the pad
  // above the row's real top (and the compass's), 118 px from the foot at the least as before; placed on the walk's start, on a resize and
  // when the row's height changes (the reset pill, 70-ui.js); the phone's card sheet goes above it again (placeXCard)
  function ent_walkerPadPlace() {
    const pad = ent_wm.padEl;
    if (!pad || pad.style.display === "none") return;
    const H = window.innerHeight || 0;
    let top = H;
    for (const id of ["tm-nav", "tm-compass", "tm-reset-all"]) {   // BAR_480: the tools and the compass (70-ui.js) - the higher top of them, and "↺ חזרה למצב רגיל" where it stands over the tools
      const e = document.getElementById(id), r = e && typeof e.getBoundingClientRect === "function" ? e.getBoundingClientRect() : null;
      if (r && r.height && r.top > H / 2) top = Math.min(top, r.top);
    }
    const b = Math.max(118, Math.round(H - top + 8)) + "px";
    if (pad.style.bottom === b) return;
    pad.style.bottom = b;
    ent_walkerPipSize();
    if (ctx && ctx.shared && typeof ctx.shared.xcardPlace === "function") { try { ctx.shared.xcardPlace(); } catch (_) {} }
  }
  function ent_walkerPipSize() {   // the small picture: a quarter of the width (at least 200 px), 16:10; in the view through his eyes only the button stays
    const el = ent_wm.pipEl;
    if (!el) return null;
    const sz = renderer.getSize(ent_wv.v2 || (ent_wv.v2 = new Vector2())), W = sz.x || window.innerWidth, H = sz.y || window.innerHeight;   // (the canvas as drawn now)
    // WALK_PIP_470 (the scan: in a window under about 420 px the pad lay over the picture and its button): the picture keeps over the pad
    // (its top 202 px over the window's foot), at least 72 px high
    let h = Math.round(Math.max(200, Math.min(420, W * 0.26)) * 0.62);
    { const pb = (ent_wm.padEl && parseFloat(ent_wm.padEl.style.bottom)) || 118; h = Math.max(72, Math.min(h, H - 56 - (pb + 96))); }   // WALK_PAD_470: over the pad where it stands (214 with the pad at 118)
    const w = Math.round(h / 0.62);
    const first = ent_wm.view === "first" || !!ent_wm.tight;   // WALK_UNDER_470: while tight, as in the view through his eyes
    el.style.width = (first ? 150 : w) + "px"; el.style.height = (first ? 44 : h) + "px";
    el.style.borderColor = first ? "transparent" : "rgba(255,210,90,.9)"; el.style.boxShadow = first ? "none" : "0 2px 10px rgba(0,0,0,.45)";
    if (ent_wm.pipCap) ent_wm.pipCap.style.display = ent_wm.pipCv.style.display = first ? "none" : "block";
    if (first) ent_wm.pipAt = 0;   // PIP_RATE_800
    const bt = el.querySelector("#tm-walk-view");
    if (bt) bt.textContent = ent_wm.view === "first" ? "מבט מבחוץ — הדמות והתמונה הקטנה" : "מבט מן העיניים";
    return { x: 12, y: 56, w, h, W, H };   // (under the top bar)
  }
  // WALK_PIP_470: the small picture's rectangle while it is drawn - the model's pills keep off it (70-ui.js place; ctx.shared.walkPipRect)
  function ent_walkerPipRect() { return ent_wm.on && ent_wm.view === "third" && !ent_wm.tight && !ent_xr.on && ent_wm.pipEl && ent_wm.pipEl.style.display !== "none" ? ent_walkerPipSize() : null; }
  function ent_walkerView(v) {
    ent_wm.view = v === "first" ? "first" : "third";
    if (ent_wm.fig) ent_wm.fig.visible = ent_wm.on && ent_wm.view === "third" && !ent_wm.tight;
    ent_walkerPipSize();
    ent_walkerCam(true);
    if (ent_wm.on && ctx && ctx.shared && typeof ctx.shared.xcardPlace === "function") { try { ctx.shared.xcardPlace(); } catch (_) {} }   // WALK_CARD_470: the small picture's size changed
  }
  // WALK_LEVEL_480 (the user, 1.12.2026 23:28: "אני גם רוצה שתוסיף איזשהו חץ לישור. אני כל הזמן מתגלגל"): STRAIGHTENING THE VIEW - the
  // pad's button "ישור המבט" (an eye over a level arrow) or Home: his look level again (pitch 0 - the drag lifted or lowered it), and the
  // eye at once where it stands when nothing moved it - behind him at the usual distance and height, looking where he faces; through his
  // eyes - level, straight ahead. He does not move, and the view (from behind / through his eyes) stays as chosen
  function ent_walkerStraighten() {
    if (!ent_wm.on || ent_xr.on) return;
    ent_wm.pitch = 0;
    ent_walkerCam(true);
    const b = ent_wm.levelEl;
    if (b) {   // solid gold for a moment (palette ב's "on": --tm-ui-on #c9a84c, its letters --tm-ui-on-ink #1a1200)
      b.style.background = "#c9a84c"; b.style.color = "#1a1200"; b.style.borderColor = "#c9a84c";
      clearTimeout(ent_wm.levelT);
      ent_wm.levelT = setTimeout(() => { b.style.background = "rgba(30,24,12,.8)"; b.style.color = "#ffe9a8"; b.style.borderColor = "rgba(255,210,90,.9)"; }, 260);
    }
    cam_decideSoon(400);
  }
  // HOUSE_OPEN_800 (יוני, 30.12.2026, 01:08, עם תמונה: ״מבט בתוך בית... פשוט הכל נחסם, לא רואים מה קורה בפנים״; shared/frag/house-open.js): כשההולך בתוך בית של העיר, העין עולה
  // מעל החדר ומביטה אל תוכו מצדו של ההולך: כל החדר בתמונה, וההולך בו. העין נעה לשם ובחזרה בהדרגה (שלישית שנייה). בית שכן, הגבוה מן הקו - העין זקופה יותר. ״מבט מן
  // העיניים״ - מעיניו, בזווית רחבה (70 מעלות), כי החדר קטן; היא חוזרת כשהוא יוצא. מחזירה אמת כשקבעה את העין
  var ent_wr = { on: false, q: null, k: 0, fov: 0, pit: 0 };
  function ent_walkerFov(v) { const R = ent_wr; if (v) { if (!R.fov) R.fov = camera.fov; } else if (!R.fov) return; const want = v || R.fov, d = want - camera.fov; if (Math.abs(d) < 0.05) { if (camera.fov !== want) { camera.fov = want; camera.updateProjectionMatrix(); } if (!v) R.fov = 0; return; } camera.fov += d * (1 - Math.exp(-Math.min(200, ent_view.dt || 16.7) / 110)); camera.updateProjectionMatrix(); }
  function ent_walkerRoom(snap) {
    const W = ent_wm, R = ent_wr, I = typeof tm_HO !== "undefined" && W.on ? tm_HO.info() : null, p = camera.position, q = controls.target, dt = Math.min(200, ent_view.dt || 16.7);
    ent_walkerFov(I && W.view === "first" ? 70 : W.tight ? 68 : 0);   // ROOM_FOV_800: בחדר קטן של הבית, שאין בו מקום למצלמה שמאחורי ההולך (tight) - מעיניו, בזווית רחבה, שיראו את החדר ולא רק את הקיר שמולו
    if (!I || W.view === "first") {   // יצא: המבט חוזר אל הרגיל בהדרגה
      if (!R.on) return false; if (!R.out) R.out = performance.now(); const t = Math.abs(performance.now() - R.out); if (W.view === "first" || t > 420 || snap) { R.on = false; R.out = 0; R.q = null; return false; }
      ent_wr.on = false; try { ent_walkerCam(false); } finally { ent_wr.on = true; } R.q.lerp(q, 1 - Math.exp(-dt / 120)); q.copy(R.q); camera.lookAt(q); return true;
    }
    R.out = 0; if (!R.q) R.q = q.clone(); if (W.tight) { W.tight = false; ent_walkerPipSize(); } W.face = false; if (W.fig) W.fig.visible = true;
    const fx = Math.sin(W.yaw), fz = Math.cos(W.yaw), c = Math.cos(I.ry), n = Math.sin(I.ry), dx = W.x - I.x, dz = W.z - I.z, u = dx * c - dz * n, v = dx * n + dz * c;
    // אמצע המבט: בין אמצע החדר להולך; בחדר גדול - קרוב להולך
    const lim = (a, m) => Math.max(-m, Math.min(m, a)), cu = lim(u * 0.45, Math.max(0, I.iu - 1.2)) + (Math.abs(u) > 4 ? u - lim(u, 4) : 0) * 0.55, cv = lim(v * 0.45, Math.max(0, I.iv - 1.2)) + (Math.abs(v) > 4 ? v - lim(v, 4) : 0) * 0.55, X = I.x + cu * c + cv * n, Z = I.z - cu * n + cv * c, Y = I.y + 1.15;
    const th = Math.tan((camera.fov || 50) * Math.PI / 360), asp = Math.min(1.25, camera.aspect || 1.6), ru = Math.min(5.2, I.w / 2 + 0.3), rv = Math.min(5.2, I.d / 2 + 0.3), need = Math.max(4.1, Math.hypot(ru, rv) * 0.94), D = Math.max(8.6, need / (th * Math.min(1, asp)) * 0.98 + 1.4);
    const ray = cam.ray || (cam.ray = new Raycaster()), w = ent_solids("walkOnly"), own = (h) => { const m = h.object.userData.houseOf, H = m && h.instanceId != null ? m[h.instanceId] : null; return H !== I.H && ent_wlSeen(h); }, T = ent_wv.d.set(X, Y, Z), want = ent_wv.c, dir = ent_wv.e || (ent_wv.e = new Vector3());
    let ang = 0.94 + W.pitch * -0.35, ok = false; ang = Math.max(0.6, Math.min(1.35, ang));
    for (let k = 0; k < 4 && !ok; k++, ang = Math.min(1.5, ang + 0.17)) { dir.set(-fx * Math.cos(ang), Math.sin(ang), -fz * Math.cos(ang)); want.copy(T).addScaledVector(dir, D); ray.camera = camera; ray.set(want, dir.clone().negate()); ray.near = 0; ray.far = D - 1.6; let h = null; try { h = w.length ? ent_intersect.first(ray, w, own) : null; } catch (_) {} ok = !h; }
    R.pit += (ang - R.pit) * (R.on ? 1 - Math.exp(-dt / 200) : 1); { const a = R.pit; dir.set(-fx * Math.cos(a), Math.sin(a), -fz * Math.cos(a)); want.copy(T).addScaledVector(dir, D); }
    const s = snap || !Number.isFinite(p.x) ? 1 : 1 - Math.exp(-dt / 170); p.lerp(want, s); R.q.lerp(T, s); q.copy(R.q); camera.lookAt(q); R.on = true; return true;
  }
  function ent_walkerCam(snap) {   // the eye: his own, or behind and above him (pulled in before a wall)
    const W = ent_wm, p = camera.position, q = controls.target, f = ent_wv.a, e = ent_wv.b;
    const eyeY = W.ey;
    e.set(W.x, eyeY, W.z);
    if (ent_walkerRoom(snap)) return;   // HOUSE_OPEN_800
    if (W.rail && W.view !== "first") { ent_walkerRailCam(snap); return; }   // WALK_RAIL_800
    if (W.view === "first") {
      ent_walkerDir(f, W.pitch);
      p.copy(e);
      q.copy(e).addScaledVector(f, 12);
    } else {
      ent_walkerDir(f, 0);
      const back = 10.5, up = 3.8 - W.pitch * 4;   // behind and above him: he low in the picture, the way before him seen
      const want = ent_wv.c.set(W.x - f.x * back, eyeY + up, W.z - f.z * back), head = ent_wv.d.set(W.x, eyeY - 0.2, W.z);
      // a wall or a roof between his head and the eye: the eye before it
      // WALK_UNDER_470: and when that leaves the eye closer than 3 amot to his head (4 to leave it again), first a steeper eye - up and back
      // over him; failing that too (a low roof over him), the view through his own eyes until there is room again ("tight": his figure and
      // the small picture - which would show the same - are not drawn; the view he chose, V, stays as it was)
      let tight = false, face = 0;
      try {
        const dir = want.clone().sub(head), L = dir.length(); dir.divideScalar(L);
        const ray = cam.ray || (cam.ray = new Raycaster()); ray.camera = camera; ray.set(head, dir); ray.near = 0.3; ray.far = L;
        // WALK_EYE_484 (the user's note 103 b, 5.12.2026: in the City of David the eye behind the walker was at times behind a house's
        // roof - "אם זה בקלות"): the City's houses, walls and ground are the walk's alone (noPick, userData.walkFloor - ent_solids
        // "walkOnly"), so this test did not see them; now they too bring the eye in before them. The nearer of the two lists' hits
        const hitEye = () => { const a = ent_intersect.first(ray, ent_solids(false), ent_wlSeen), w = ent_solids("walkOnly"), b = w.length ? ent_intersect.first(ray, w) : null; return a && b ? (a.distance <= b.distance ? a : b) : a || b; };
        const h = hitEye();
        if (h) {
          const room = W.tight ? 4 : 3, d1 = Math.max(1.2, h.distance - 0.4);
          if (d1 >= room) want.copy(head).addScaledVector(dir, d1);
          else {
            const w2 = ent_wv.e || (ent_wv.e = new Vector3());
            w2.set(W.x - f.x * 4.5, eyeY + 9, W.z - f.z * 4.5);
            const dir2 = w2.sub(head), L2 = dir2.length(); dir2.divideScalar(L2);
            ray.set(head, dir2); ray.far = L2;
            const h2 = hitEye(), d2 = h2 ? Math.max(1.2, h2.distance - 0.4) : L2;
            if (d2 >= room) want.copy(head).addScaledVector(dir2, d2);
            else tight = true;
          }
        }
        if (!tight) { face = ent_walkerFace(want, head, f, eyeY, ray, hitEye, W.tight ? 4 : 3); if (face < 0) { tight = true; face = 0; } }
      } catch (_) {}
      const cut = face > 0 && !W.face; W.face = face > 0;   // WALK_FACE_701
      if (tight !== !!W.tight) { W.tight = tight; if (W.fig) W.fig.visible = W.on && W.view === "third" && !tight; ent_walkerPipSize(); snap = true; }
      if (tight) {
        ent_walkerDir(f, W.pitch);
        p.copy(e);
        q.copy(e).addScaledVector(f, 12);
      } else {
        if (snap || cut || !Number.isFinite(p.x)) p.copy(want); else p.lerp(want, 1 - Math.exp(-Math.min(WALK_DT_MAX, ent_view.dt || 16.7) / 58));   // WALK_FPS_472: a quarter of the way in a frame of 60 a second, as before - by the time passed
        // WALK_WALL_FLASH_701 (דיווח משתמש, 23.12.2026: ״במצב הליכה ליד י״ג שופרות, בנקודה מסוימת יש פתאום קיר, בפסיעה הבאה הוא נעלם״; נמדד: במקומות אלה
        // המסך נחסם בכותל לשתיים־שלוש תמונות): מקומה הרצוי של העין פנוי תמיד, אבל היא נעה אליו בהדרגה - וכשכותל נכנס בינה ובין ההולך היא נשארה מאחוריו עד
        // שהגיעה. עכשיו, כשיש דבר בין ראשו לבין העין שבדרך - היא עוברת מיד אל המקום הפנוי; וההתרחקות ממנו - בהדרגה, כמו שהייתה
        if (!snap && !cut && p.distanceToSquared(want) > 0.2) {
          try {
            const dv = ent_wv.g || (ent_wv.g = new Vector3()), L = dv.subVectors(p, head).length();
            if (L > 0.5) {
              const ray = cam.ray; ray.camera = camera; ray.set(head, dv.divideScalar(L)); ray.near = 0.3; ray.far = L + 0.25;
              const w = ent_solids("walkOnly");
              if (ent_intersect.first(ray, ent_solids(false), ent_wlSeen) || (w.length && ent_intersect.first(ray, w))) p.copy(want);
            }
          } catch (_) {}
        }
        q.set(W.x + f.x * 7, eyeY - 0.9 + W.pitch * 6, W.z + f.z * 7);
        if (W.railQ) { const a = W.railQ; a.lerp(q, 1 - Math.exp(-Math.min(WALK_DT_MAX, ent_view.dt || 16.7) / 130)); if (a.distanceToSquared(q) < 0.03) W.railQ = null; else q.copy(a); }   // WALK_RAIL_800: יצא מן הדרך - המבט חוזר אל הרגיל בהדרגה
      }
    }
    camera.lookAt(q);
  }
  // WALK_RAIL_800: המבט בדרך הקבועה: מאחור ומלמעלה, תמיד אל כיוון המעבר (ולא אל פניו, שמסתובבים בכל פינה), וזז איתו לצדדים; בסוף הדרך (end) - קרב אליו ונכנס אחריו. המידות - בחירת מודל
  function ent_walkerRailCam(snap) {
    const W = ent_wm, r = W.rail, p = camera.position, q = controls.target, D = r.dir, e = r.end * r.end * (3 - 2 * r.end), k = snap ? 1 : 1 - Math.exp(-Math.min(WALK_DT_MAX, ent_view.dt || 16.7) / 170);
    if (W.tight) { W.tight = false; ent_walkerPipSize(); } W.face = false; if (W.fig) W.fig.visible = true;
    p.lerp(ent_wv.c.set(W.x - D * (9.4 - 4.7 * e), W.ey + 5.2 - 2.4 * e, Math.max(-6.8, Math.min(6.8, W.z))), k); q.lerp(ent_wv.d.set(W.x + D * (1.5 + 3.5 * e), W.ey - 1.4 + 0.4 * e, W.z * 0.95), k); W.railQ = q.clone(); camera.lookAt(q);
  }
  // WALK_FACE_701 (אותו דיווח, ״יש פתאום קיר, בפסיעה הבאה הוא נעלם״): הקו מראשו אל העין אינו די. כשהוא עובר בפתח, העין שמאחוריו מגיעה אל הכותל שסביב הפתח:
  // הקו עובר בפתח, והכותל, פחות משתי אמות מן העין, ממלא את רוב המסך לתמונה או לשתיים. לכן חמש קרניים קצרות מן העין אל המסך (אמצעו וארבע פינותיו): כששלוש
  // מהן נחסמות - העין עוברת בבת אחת אל צדו של ההולך, מעבר לכותל, ונשארת שם עד שמקומה הרגיל פנוי (סף אחר ליציאה, שלא ירצד). מחזירה 0 - פנוי, 1 - העין הועברה,
  // 1- - אין מקום (המבט מעיניו). המרחקים - בחירת מודל
  var ent_wfV = null;
  function ent_walkerFace(want, head, f, eyeY, ray, hitEye, room) {
    const W = ent_wm, V = ent_wfV || (ent_wfV = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3()]), [lk, rt, up, d, back] = V;
    const tv = Math.tan((camera.fov || 50) * Math.PI / 360), th = tv * (camera.aspect || 1.6), PTS = [[0, 0], [-0.6, 0.5], [0.6, -0.45], [0.6, 0.5], [-0.6, -0.45]];
    let on = !!W.face, moved = 0;
    for (let k = 0; k < 3; k++) {
      lk.set(W.x + f.x * 7, eyeY - 0.9 + W.pitch * 6, W.z + f.z * 7).sub(want).normalize(); rt.crossVectors(lk, Y_AXIS_701).normalize(); up.crossVectors(rt, lk);
      const need = on ? 2 : 3, far = on ? 2.8 : 1.9; let n = 0, mx = 0;
      for (let i = 0; i < 5; i++) {
        if (n + (5 - i) < need) break;
        d.copy(lk).addScaledVector(rt, PTS[i][0] * th).addScaledVector(up, PTS[i][1] * tv).normalize();
        ray.set(want, d); ray.near = 0; ray.far = far; const h = hitEye(); if (h) { n++; mx = Math.max(mx, h.distance * d.dot(lk)); }
      }
      if (n < need) return moved;
      back.subVectors(head, want); const D = back.length(); if (D < 0.5) return moved; back.divideScalar(D);
      const go = Math.min(mx + 0.9, D - room);
      if (go < 0.3) return n >= 4 ? -1 : moved;
      want.addScaledVector(back, go); moved = 1; on = false;   // (במקום החדש - הסף הרגיל)
    }
    return moved;
  }
  var Y_AXIS_701 = new Vector3(0, 1, 0);
  // WALK_LEAF_701 (אותו דיווח, ״ליד י״ג שופרות יש פתאום קיר, ובפסיעה הבאה הוא נעלם״; נמדד: כנפי הפשפשים שמשני צדי שער ניקנור, הפתוחות אל העזרה): דלת אינה
  // עוצרת את ההולך (WALK_DOOR_480), והוא עבר דרך הכנף - והיא מילאה את המסך. עכשיו כנף שהוא הולך אליה, אמה וחצי לפניו, אינה מוצגת, כדלת שנפתחה, וחוזרת
  // כשהתרחק. רק הכנף שבדרכו, ורק כשהוא הולך; וגם העין שמאחוריו אינה נעצרת בה. המרחקים - בחירת מודל
  var ent_wl = { units: null, t: -1e9, off: [], lx: NaN, lz: NaN, m: new Matrix4(), v: new Vector3(), b: new Box3() };
  var ent_wlSeen = (h) => !(h && h.object && h.object.userData && h.object.userData.wlOff);
  function ent_walkLeafShow(u, on) { u.o.visible = on; u.o.traverse((o) => { if (o.isMesh) o.userData.wlOff = !on; }); }
  function ent_walkLeavesBack() { ent_walkDoorsBack(); for (const u of ent_wl.off) ent_walkLeafShow(u, true); ent_wl.off.length = 0; ent_wl.units = null; ent_wl.t = -1e9; ent_wl.lx = ent_wl.lz = NaN; }
  function ent_walkLeaves() {
    const L = ent_wl, W = ent_wm, now = performance.now();
    if (!L.units || now - L.t > 6000 || now < L.t) {   // הכנפיים: כל ילד של קבוצת דלתות, או הכנף עצמה; התיבה - במסגרת של הכנף, ולכן נכונה בכל זווית
      L.t = now; const off = new Set(L.off.map((u) => u.o)), U = L.off.slice();
      scene.traverse((o) => {
        if (!o.userData || !o.userData.walkDoor || o.userData.walkKeep) return;   // (walkKeep: הפרוכת שלפני קודש הקדשים - עוברים בדרכה, WALK_PAROCHET_800, והיא אינה נעלמת)
        for (const c of o.isMesh ? [o] : o.children) {
          if (off.has(c)) continue;
          off.add(c); L.b.makeEmpty(); L.m.copy(c.matrixWorld).invert(); let n = 0;
          c.traverse((q) => { if (q.isMesh && q.geometry && !q.isInstancedMesh) { if (!q.geometry.boundingBox) q.geometry.computeBoundingBox(); const bb = new Box3().copy(q.geometry.boundingBox).applyMatrix4(new Matrix4().multiplyMatrices(L.m, q.matrixWorld)); L.b.union(bb); n++; } });
          if (n && !L.b.isEmpty()) U.push({ o: c, min: L.b.min.clone(), max: L.b.max.clone(), r: L.b.min.distanceTo(L.b.max) });
        }
      });
      L.units = U;
    }
    // המרחק (במישור הרצפה) של נקודה בגובה גופו מן הכנף
    const dist = (u, x, z) => {
      const e = u.o.matrixWorld.elements;
      if (Math.abs(e[12] - x) > u.r + 7 || Math.abs(e[14] - z) > u.r + 7) return 99;
      const p = L.v.set(x, W.fy + 2, z).applyMatrix4(L.m.copy(u.o.matrixWorld).invert());
      if (p.y + 1.9 < u.min.y || p.y - 1.7 > u.max.y) return 99;
      return Math.hypot(Math.max(u.min.x - p.x, 0, p.x - u.max.x), Math.max(u.min.z - p.z, 0, p.z - u.max.z));
    };
    const dx = W.x - L.lx, dz = W.z - L.lz, d = Math.hypot(dx, dz); L.lx = W.x; L.lz = W.z;
    const keep = W.view === "third" ? 5 : 2.2;
    for (let i = L.off.length - 1; i >= 0; i--) if (dist(L.off[i], W.x, W.z) > keep) { ent_walkLeafShow(L.off[i], true); L.off.splice(i, 1); }
    if (!(d > 1e-4 && d < 4)) return;
    const ux = dx / d, uz = dz / d;
    for (const u of L.units) {
      if (u.o.visible === false || dist(u, W.x, W.z) > 2.2) continue;
      for (const t of u.o.userData.wd || u.o.parent && u.o.parent.userData.wd ? [0] : [0, 0.5, 1, 1.5]) if (dist(u, W.x + ux * t, W.z + uz * t) < 0.34) { ent_walkLeafShow(u, false); L.off.push(u); break; }
    }
  }
  // ===== WALK_DOORS_800 (יוני, 30.12.2026, 01:15: ״מצב הליכה, כל דלת שהוא עובר שתיפתח״). עד כאן כנף שההולך הלך אליה נעלמה לרגע וחזרה (WALK_LEAF_701). עכשיו היא נפתחת לפניו על צירה עד
  // הסוף, ונסגרת אל מקומה (סגורה, או פתוחה מעט - כפי שהמודל מציג אותה באותה שעה) אחרי שהוא, וגם העין שמאחוריו, עברו. הכנפיים: userData.wd (walk-hull.js tm_walkLeaf); מה שאינו כנף
  // על ציר (השער הגדול, פרוכת): ctx.shared.walkSwing - [{ x, z, nx, nz, half, R, y0, y1, pose(k) }]. המרחקים והזמנים - בחירת מודל
  var ent_wd = { L: null, t: -1e9, x: NaN, z: NaN };
  function ent_walkDoorUnits() {
    const out = [], v = new Vector3(), w = new Vector3(), b = new Box3(), m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0);
    for (const o of tm_walkLeaf.all) {
      const d = o.userData && o.userData.wd; if (!d || !o.parent) continue;
      b.makeEmpty(); o.updateWorldMatrix(true, true); m.copy(o.matrixWorld).invert();
      o.traverse((c) => { if (c.isMesh && c.geometry && !c.isInstancedMesh) { if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); b.union(new Box3().copy(c.geometry.boundingBox).applyMatrix4(new Matrix4().multiplyMatrices(m, c.matrixWorld))); } });
      if (b.isEmpty()) continue;
      const h = d.h || [0, 0], ax = b.max.x - b.min.x >= b.max.z - b.min.z, lo = (ax ? b.min.x : b.min.z) - (ax ? h[0] : h[1]), hi = (ax ? b.max.x : b.max.z) - (ax ? h[0] : h[1]), dir = Math.abs(hi) >= Math.abs(lo) ? 1 : -1, len = Math.max(Math.abs(lo), Math.abs(hi));
      const P = o.parent.matrixWorld; v.set(h[0], 0, h[1]).applyAxisAngle(up, o.rotation.y).add(o.position); const hp = [v.x, v.z]; v.set(h[0], 0, h[1]).applyMatrix4(o.matrixWorld);   // הציר: במספרי ההורה; ובעולם - כפי שהוא מוצג (גם אחרי ההזזה של 58-warp.js)
      w.set(ax ? dir : 0, 0, ax ? 0 : dir).applyAxisAngle(up, d.s).transformDirection(P);
      out.push({ o, d, h, hp, k: 0, base: 0, put: null, x: v.x, z: v.z, sx: w.x, sz: w.z, nx: -w.z, nz: w.x, len, wide: len, R: Math.max(4.6, len + 3), y0: v.y + b.min.y, y1: v.y + b.max.y });
    }
    // שתי כנפיים של פתח אחד: הציר האחד מול האחר - הפתח כולו שלהן
    for (const u of out) for (const p of out) { if (p === u || u.wide > u.len || Math.abs(p.y0 - u.y0) > 1 || Math.abs(p.len - u.len) > 0.4) continue; const dx = p.x - u.x, dz = p.z - u.z, a = dx * u.sx + dz * u.sz; if (a > 1.6 * u.len && a < 2.5 * u.len && Math.abs(dx * u.nx + dz * u.nz) < 0.4 && u.sx * p.sx + u.sz * p.sz < -0.9) u.wide = a; }
    for (const s of (ctx.shared && ctx.shared.walkSwing) || []) out.push({ sp: s, k: 0, x: s.x - s.nz * s.half, z: s.z + s.nx * s.half, sx: s.nz, sz: -s.nx, nx: s.nx, nz: s.nz, len: s.half, wide: 2 * s.half, R: s.R, y0: s.y0, y1: s.y1 });
    return out;
  }
  function ent_walkDoorPose(u) {
    const e = u.k * u.k * (3 - 2 * u.k);
    if (u.sp) { u.sp.pose(e); return; }
    const o = u.o; if (u.put === null || Math.abs(o.rotation.y - u.put) > 1e-6) u.base = o.rotation.y;   // הזווית שהמודל נתן (גם כשהשעה הזיזה את הכנף בינתיים)
    const a = u.k > 0 ? u.base + (u.d.o - u.base) * e : u.base; o.rotation.y = a; u.put = u.k > 0 ? a : null;
    if (u.d.h) { const c = Math.cos(a), s = Math.sin(a); o.position.x = u.hp[0] - (u.h[0] * c + u.h[1] * s); o.position.z = u.hp[1] - (-u.h[0] * s + u.h[1] * c); }
  }
  function ent_walkDoorsBack() { const D = ent_wd; for (const u of D.L || []) if (u.k > 0) { u.k = 0; try { ent_walkDoorPose(u); } catch (_) {} } D.L = null; D.t = -1e9; D.x = D.z = NaN; }
  function ent_walkerDoors(dt) {
    const D = ent_wd, W = ent_wm, now = performance.now(), cp = camera.position;
    if (!D.L || Math.abs(now - D.t) > 9000 && !D.L.some((u) => u.k > 0)) { D.t = now; D.L = ent_walkDoorUnits(); }
    let vx = W.x - D.x, vz = W.z - D.z; const vl = Math.hypot(vx, vz), mv = vl > 1e-4 && vl < 8; if (mv) { vx /= vl; vz /= vl; } D.x = W.x; D.z = W.z;
    for (const u of D.L) {
      const dx = W.x - u.x, dz = W.z - u.z; if (u.k === 0 && (dx * dx + dz * dz > (u.R + u.wide) * (u.R + u.wide) || !mv)) continue;
      const a = dx * u.sx + dz * u.sz, b = dx * u.nx + dz * u.nz, ab = Math.abs(b), lv = W.fy > u.y0 - 2.4 && W.fy < u.y1 - 0.6; let want = 0;
      if (lv && a > -0.9 && a < u.wide + 0.9 && (ab < 2.2 || ab < u.R && (u.k > 0 || (vx * u.nx + vz * u.nz) * (b > 0 ? -1 : 1) > 0.3))) want = 1;
      else if (u.k > 0 && lv) {
        if (ab < u.len + 0.6 && a > -2 && a < u.wide + 2) want = 1;
        else if (W.view === "third") { const cx = cp.x - u.x, cz = cp.z - u.z, cb = cx * u.nx + cz * u.nz; if (cb * b < 0 || Math.abs(cb) < 1.2) { const ca = cx * u.sx + cz * u.sz, at = a + (ca - a) * (b / (b - cb || 1e-6)); if (at > -0.6 && at < u.wide + 0.6 && ab < 22) want = 1; } }   // העין עוד לא עברה
      }
      if (want && u.k === 0 && u.o) { let vis = true; for (let p = u.o; p; p = p.parent) if (p.visible === false) { vis = false; break; } if (!vis) continue; }
      const k = want ? Math.min(1, u.k + dt / (W.run ? 0.32 : 0.52)) : Math.max(0, u.k - dt / 0.9);
      if (k !== u.k) { u.k = k; ent_walkDoorPose(u); }
    }
  }
  function ent_walkerDir(out, pitch) { const cp = Math.cos(pitch || 0); return out.set(Math.sin(ent_wm.yaw) * cp, Math.sin(pitch || 0), Math.cos(ent_wm.yaw) * cp); }
  // ===== WALK_BIG_212 + WALK_HOP_212 (branch walk-big-objects on wip-4.7.2, 2.12.2026; the user: "תגדיר למצב הליכה שאם הוא נתקע בחפץ
  // הוא לא יכול לדלג עליו. רק תחשוב בחפץ מאוד גדול, בסדר? לא חפץ קטן."): what stands across the walker's way is measured, and its size
  // decides. ent_walkWall stays THE wall test (two level rays along the middle of the way, WALK_WALL_441); these come after it.
  // (1) HIS BODY'S WIDTH (WALK_BIG_212, ent_walkerSide, called by ent_walkerMove after ent_walkWall): the middle rays alone let him walk in
  //     between the oxen of Solomon's Sea and on under its basin, through the frame of a laver's stand (מכונה), into the edge of Yachin,
  //     and up over the base of the Second House's menorah. Now also level rays WALK_BODY to either side of the way (at the heights
  //     ent_walkWall casts, 1.3 and the eye less 0.2) and at the chest (2.4, the middle too), and where he would stand a ray down from his
  //     head (ent_walkerClear, the floor loop): a table's top or a lamp between those heights stops him. A face the middle ray at the same height
  //     already met (the same mesh, about as far) is left to ent_walkWall - a door, a lintel, a step are its own decisions; door leaves
  //     (userData.walkDoor) are never met here; a face within WALK_UP of the floor before it is a step, as there. What stops him: he walks
  //     along its face, or stands (as at a wall).
  // (2) THE SIZE, when he is held against a face (the push of WALK_CLIMB_472 - a third of a second - in ent_walkerStep): first
  //     ent_walkerClimb, as before - a ledge he can stand on (1.2 - 2 amot with room over it: a ramp's kerb, a platform, a low table)
  //     is climbed onto. Only when there is none, ent_walkerHop: a face that ent_walkWall itself stopped him at (never a door - its leaves
  //     are not in the wall test, a low lintel is ducked under there), met head on (within 60 degrees), is measured beyond it - rays down
  //     every sixth of an amah, across his width, to where his own floor comes again (ent_walkerHopPlan). A SMALL object - its top no more
  //     than WALK_HOP_H over his floor, his floor again (within WALK_UP of it, and on for his body's length) no more than WALK_HOP_D beyond
  //     its face, room for his body over it and where he comes down (no wall, no ceiling, no lintel) - is HOPPED over (ent_walkerHopStep):
  //     up, across, and down on the floor beyond, in less than a second; the keys wait. Anything else is VERY LARGE: no hop - it stays a
  //     wall (taller, deeper, no floor beyond within the hop - the edge of a drop, a parapet over the void - or no room over it).
  // (3) Steps and ramps up to WALK_UP are climbed exactly as before. The list is the walk's floor list (ent_solids("floor")): the figures
  //     and the demonstrations' props are not in it, as before; no very large object stood outside it (checked in both houses).
  // (4) The rays of one step look only at the solids near him (ent_walkNear, WALK_FAST_212): a large mesh with nothing at his heights
  //     around him - the terrain under a court, 96,800 triangles - is left out of them.
  // The body's width, the hop's limits, its height over the object and its timing - model choices. VR: a hop under way ends there too
  // (ent_xrStep); a hop begins only from the push, as the climb (VR has neither).
  var WALK_BODY = 0.3, WALK_HOP_H = 3, WALK_HOP_D = 2.5, WALK_HOP_CLR = 0.25, WALK_HOP_ANG = 0.5, WALK_CHEST = 2.4;
  var ent_wb = { B: new Box3(), o: new Vector3(), u: new Vector3(), n: new Vector3(), m: new Matrix4(), ray: null, list: [], no: { key: "", until: 0 } };
  var ent_wbAccept = (h) => !(h && h.object && h.object.userData && h.object.userData.walkDoor);   // (a door leaf is not his to meet)
  // WALK_FAST_212: a coarse grid of a large mesh (6,000 triangles and more, not instanced) - per cell of 8 amot (more for a very wide
  // mesh: at most 40,000 cells) the lowest and the highest point of its triangles there; built once, anew when the mesh moved or its
  // geometry changed
  var ent_wgrid = new WeakMap();
  function ent_walkGrid(o) {
    const g = o.geometry, pa = g && g.attributes && g.attributes.position;
    if (!o.isMesh || o.isInstancedMesh || !pa || pa.isInterleavedBufferAttribute) return null;
    const ix = g.index, n = ix ? ix.count : pa.count;
    if (n < 18000) return null;
    const e = o.matrixWorld.elements;
    let G = ent_wgrid.get(o);
    if (G && G.pa === pa && G.ver === pa.version && G.iv === (ix ? ix.version : -1)) {
      let same = true;
      for (let i = 0; i < 16; i++) if (G.e[i] !== e[i]) { same = false; break; }
      if (same) return G;
    }
    const P = new Float32Array(pa.count * 3);
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
      const wx = e[0] * x + e[4] * y + e[8] * z + e[12], wy = e[1] * x + e[5] * y + e[9] * z + e[13], wz = e[2] * x + e[6] * y + e[10] * z + e[14];
      P[i * 3] = wx; P[i * 3 + 1] = wy; P[i * 3 + 2] = wz;
      if (wx < x0) x0 = wx; if (wx > x1) x1 = wx; if (wz < z0) z0 = wz; if (wz > z1) z1 = wz;
    }
    if (!Number.isFinite(x0 + x1 + z0 + z1)) return null;
    let cs = 8;
    while (((x1 - x0) / cs + 1) * ((z1 - z0) / cs + 1) > 40000) cs *= 2;
    const nx = Math.floor((x1 - x0) / cs) + 1, nz = Math.floor((z1 - z0) / cs) + 1;
    const lo = new Float32Array(nx * nz).fill(Infinity), hi = new Float32Array(nx * nz).fill(-Infinity);
    for (let t = 0; t + 2 < n; t += 3) {
      const a = (ix ? ix.getX(t) : t) * 3, b = (ix ? ix.getX(t + 1) : t + 1) * 3, c = (ix ? ix.getX(t + 2) : t + 2) * 3;
      const ya = Math.min(P[a + 1], P[b + 1], P[c + 1]), yb = Math.max(P[a + 1], P[b + 1], P[c + 1]);
      const i0 = Math.floor((Math.min(P[a], P[b], P[c]) - x0) / cs), i1 = Math.floor((Math.max(P[a], P[b], P[c]) - x0) / cs);
      const j0 = Math.floor((Math.min(P[a + 2], P[b + 2], P[c + 2]) - z0) / cs), j1 = Math.floor((Math.max(P[a + 2], P[b + 2], P[c + 2]) - z0) / cs);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = i * nz + j; if (ya < lo[k]) lo[k] = ya; if (yb > hi[k]) hi[k] = yb; }
    }
    G = { pa, ver: pa.version, iv: ix ? ix.version : -1, e: Float64Array.from(e), x0, z0, cs, nx, nz, lo, hi };
    ent_wgrid.set(o, G);
    return G;
  }
  function ent_walkGridMeets(G, B) {   // has the mesh anything within B's heights over B's cells?
    const i0 = Math.max(0, Math.floor((B.min.x - G.x0) / G.cs)), i1 = Math.min(G.nx - 1, Math.floor((B.max.x - G.x0) / G.cs));
    const j0 = Math.max(0, Math.floor((B.min.z - G.z0) / G.cs)), j1 = Math.min(G.nz - 1, Math.floor((B.max.z - G.z0) / G.cs));
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = i * G.nz + j; if (G.lo[k] <= B.max.y && G.hi[k] >= B.min.y) return true; }
    return false;
  }
  function ent_walkNear(list, B) {   // the solids of the list that a ray inside the box B can meet
    const out = typeof ent_intersect.near === "function" ? ent_intersect.near(list, B) : list.slice();
    let k = 0;
    for (let i = 0; i < out.length; i++) {
      let G = null;
      try { G = ent_walkGrid(out[i]); } catch (_) { G = null; }
      if (!G || ent_walkGridMeets(G, B)) out[k++] = out[i];
    }
    out.length = k;
    return out;
  }
  // the near solids around the walker (every ray below stays inside this box)
  function ent_walkerNear(x, z, fy, len) {
    const R = len + 2 * WALK_BODY + WALK_HOP_D + 2, B = ent_wb.B;
    B.min.set(x - R, fy - WALK_DROP - 0.3, z - R);   // WALK_EDGE_702: עד עומק השפה (קודם WALK_UP + 0.6)
    B.max.set(x + R, fy + WALK_HOP_H + 4.4, z + R);
    ent_wb.list = ent_walkNear(ent_solidsAll("floor"), B);
  }
  // WALK_EDGE_702: הרצפה תחת (x, z) מתוך הרשימה הקרובה בלבד - כמו ent_walkerFloor(x, z, fy + WALK_UP), ועד עומק WALK_DROP; NaN - שפה
  function ent_wbFloor(x, z, fy) { const h = ent_wbCast(x, fy + WALK_UP + 0.3, z, 0, -1, 0, WALK_UP + 0.3 + WALK_DROP); return h ? h.point.y : NaN; }
  function ent_wbCast(ox, oy, oz, dx, dy, dz, far) {   // the first solid on the ray (the near list), or null
    const ray = ent_wb.ray || (ent_wb.ray = new Raycaster());
    ray.camera = camera;
    ray.set(ent_wb.o.set(ox, oy, oz), ent_wb.u.set(dx, dy, dz));
    ray.near = 0;
    ray.far = far;
    try { return ent_intersect.first(ray, ent_wb.list, ent_wbAccept); } catch (_) { return null; }
  }
  // the level face of a hit, toward him (an instance's own turn counted); out.y = 0, unit - or a zero vector for a flat face
  function ent_walkerNormal(hit, ux, uz, out) {
    if (hit && hit.face && hit.object) {
      out.copy(hit.face.normal);
      if (hit.object.isInstancedMesh && hit.instanceId != null) { hit.object.getMatrixAt(hit.instanceId, ent_wb.m); ent_wb.m.premultiply(hit.object.matrixWorld); out.transformDirection(ent_wb.m); }
      else out.transformDirection(hit.object.matrixWorld);
    } else out.set(-ux, 0, -uz);
    out.y = 0;
    const nl = out.length();
    if (nl < 0.3) return out.set(0, 0, 0);
    out.divideScalar(nl);
    if (ux * out.x + uz * out.z > 0) out.negate();   // (a face seen from its back)
    return out;
  }
  // is a face hit at (its point) a step - the floor before it within WALK_UP under it?
  function ent_walkerStepFace(hit, fy, ux, uz) {
    const y = hit.point.y, f = ent_wbCast(hit.point.x - ux * 0.05, y + 0.01, hit.point.z - uz * 0.05, 0, -1, 0, y - (fy - WALK_UP - 0.6));
    return !!(f && y - f.point.y <= WALK_UP);
  }
  // (x, z) on his floor fy - is the space of his body clear there, from a step over the floor up to his head (his eye as it is now, and a
  // little - a lower eye, a lower head)?
  // (WALK_DOOR_480's low doorway: under the lintel by a door, where ent_walkWall lets him stoop through - ent_walkDuck - these rays let him too)
  function ent_wbDuck(hit, fy) { return !!(hit && hit.point.y > fy + 1.3 && typeof ent_walkDuck === "function" && ent_walkDuck(hit.point)); }
  function ent_walkerClearHit(x, z, fy) { const top = ent_wm.eye + 0.15, h = ent_wbCast(x, fy + top, z, 0, -1, 0, top - WALK_UP - 0.05); return ent_wbDuck(h, fy) ? null : h; }
  function ent_walkerClear(x, z, fy) { return !ent_walkerClearHit(x, z, fy); }
  // WALK_UNBURY_603 (יוני, 14.12.2026, בתמונה: ההולך ליד ננסי בית המטבחיים בבית שני, ורק ראשו וכתפיו מעל הריצוף - ״זה רוחבי ממש!״):
  // מתחת לריצוף העזרה יש רצפה נמוכה ממנו בכשתי אמות וחצי (13.4 תחת 16), ומי שנקלע אליה (פתח, קפיצה, או התחלת הליכה ממבט) היה הולך
  // שם בלי הפרעה: ent_walkerMove מתיר צעד ממקום שגופו כבר אינו פנוי בו (״יציאה מתוך מדרגה״), ולכן גם צעד מתחת לרצפה אל מתחת לרצפה.
  // עכשיו: כשבמרחב גופו יש פני רצפה פונים למעלה (מעל מה שהוא יכול לעלות בצעד, עד גובה ראשו), ומעליהם מקום לגופו, והם עצמם רצפה להולך -
  // הוא עולה עליהם. מחזיר את הגובה החדש, או null
  function ent_walkerUnbury(x, z, fy) {
    const h = ent_walkerClearHit(x, z, fy);
    if (!h || !h.point || !h.face || !h.object) return null;
    const y = h.point.y;
    if (y <= fy + WALK_UP + 0.05) return null;
    const n = h.face.normal.clone().transformDirection(h.object.matrixWorld);
    if (n.y < 0.7) return null;
    if (!ent_walkerClear(x, z, y)) return null;
    const f = ent_walkerFloor(x, z, y + 0.05);
    return Number.isFinite(f) && Math.abs(f - y) < 0.06 ? f : null;
  }
  // WALK_BIG_212: the faces ent_walkWall's middle rays do not meet, within l (and a third of an amah) along (ux, uz): { hit, d } or null.
  // all: the middle rays too (a face anywhere across his width - the push's face, the way along a face)
  function ent_walkerSide(x, z, fy, eyeH, ux, uz, l, all) {
    const px = -uz, pz = ux, far = l + 0.33;
    let best = null, bd = Infinity;
    for (const h of [1.3, WALK_CHEST, Math.max(1.3, eyeH - 0.2)]) {
      const mid = ent_wbCast(x, fy + h, z, ux, 0, uz, far);
      const cand = all || h === WALK_CHEST ? [mid] : [];
      for (const o of [-WALK_BODY, WALK_BODY]) {
        const hit = ent_wbCast(x + px * o, fy + h, z + pz * o, ux, 0, uz, far);
        if (!hit) continue;
        if (!all && h !== WALK_CHEST && mid && mid.object === hit.object && Math.abs(mid.distance - hit.distance) < 0.5) continue;   // ent_walkWall's own face
        hit.side = o;
        cand.push(hit);
      }
      for (const hit of cand) {
        if (!hit || hit.distance >= bd || ent_walkerStepFace(hit, fy, ux, uz) || ent_wbDuck(hit, fy)) continue;
        best = hit; bd = hit.distance;
      }
      if (mid && mid === best) best.side = 0;
    }
    if (all && bd > l + 0.21) {   // a flat face in his body's space just before him (a table's top)
      const s = l + 0.21, hit = ent_walkerClearHit(x + ux * s, z + uz * s, fy);
      if (hit) { best = hit; bd = s; }
    }
    return best ? { hit: best, d: bd } : null;
  }
  // after ent_walkWall (ent_walkerMove): the step d against the faces only his body's width meets - turned along the face, or cut
  function ent_walkerBody(d, eyeH) {
    const W = ent_wm, len = d.length();
    if (len < 1e-6) return;
    const ux = d.x / len, uz = d.z / len, f = ent_walkerSide(W.x, W.z, W.fy, eyeH, ux, uz, len, false);
    if (!f) return;
    const n = ent_walkerNormal(f.hit, ux, uz, ent_wb.n);
    d.set(0, 0, 0);
    W.bodyStop = { x: f.hit.point.x, z: f.hit.point.z, y: f.hit.point.y, d: f.d };   // (for the push: a kerb met at his side is stepped over - ent_walkerHop)
    if (n.lengthSq() < 0.5) return;
    const dot = ux * n.x + uz * n.z, sx = (ux - n.x * dot) * len, sz = (uz - n.z * dot) * len, sl = Math.hypot(sx, sz);
    if (sl >= len * 0.15) {
      const g = ent_walkerSide(W.x, W.z, W.fy, eyeH, sx / sl, sz / sl, sl, true);
      if (!g) { d.set(sx, 0, sz); return; }
      W.bodyStop = { x: g.hit.point.x, z: g.hit.point.z, y: g.hit.point.y, d: g.d, ux: sx / sl, uz: sz / sl };   // (the way along is barred too: by a kerb?)
    }
    // a corner at one side only (the jamb of a door he is not quite in the middle of, the edge of a pillar): he slips aside, away from it
    const o = f.hit.side || 0;
    if (!o) return;
    const qx = (uz * Math.sign(o)), qz = (-ux * Math.sign(o));   // (away from the side that met it)
    if (!ent_walkerSide(W.x, W.z, W.fy, eyeH, qx, qz, len, true)) d.set(qx * len, 0, qz * len);
  }
  // the face ent_walkWall's middle rays meet on the way (ux, uz) within l (and a third of an amah) - at 1.3 and at the eye less 0.2,
  // not a step: { hit, d } or null
  function ent_walkerWallFace(x, z, fy, eyeH, ux, uz, l) {
    let best = null;
    for (const h of [1.3, Math.max(1.3, eyeH - 0.2)]) {
      const hit = ent_wbCast(x, fy + h, z, ux, 0, uz, l + 0.33);
      if (!hit || (best && hit.distance >= best.distance) || ent_walkerStepFace(hit, fy, ux, uz)) continue;
      best = hit;
    }
    return best ? { hit: best, d: best.distance } : null;
  }
  // WALK_HOP_212: held against a face on the way (ux, uz) - the push of ent_walkerStep, after ent_walkerClimb found no ledge to stand on:
  // only a face that ent_walkWall itself stopped him at (W.wallStop, ent_walkerMove - never a door: its leaves are not in the wall test,
  // and a low lintel is ducked under there) is measured; a small object there is hopped over (the hop begins; true); a very large one,
  // or none, false - he stays where he is, as at a wall
  function ent_walkerHop(ux, uz) {
    const W = ent_wm;
    if (W.hop) return true;
    if (!W.wallStop && !W.floorStop && !W.bodyStop) return false;
    ent_walkerNear(W.x, W.z, W.fy, 0.4);
    let f = W.wallStop ? ent_walkerWallFace(W.x, W.z, W.fy, W.eye, ux, uz, 0.4) : null;
    // WALK_RIM_212: stopped by his body's rays or by the floor loop, not by the wall test - only a rim just over a step (a walk's kerb) is
    // stepped over from there (ent_walkerHopPlan1, rimOnly); anything else is not measured (so a door is never hopped)
    const F = f ? null : W.floorStop || W.bodyStop;
    if (F) f = { hit: { point: new Vector3(F.x, F.y, F.z), object: null, face: null }, d: Math.max(0.05, (F.d != null ? F.d : Math.hypot(F.x - W.x, F.z - W.z)) - 0.33), floor: true };
    if (!f) return false;
    if (F && F.ux != null) { ux = F.ux; uz = F.uz; }   // (a kerb across the way along a face: over it, that way)
    const n = ent_walkerNormal(f.hit, ux, uz, ent_wb.n);
    if (n.lengthSq() > 0.5 && -(ux * n.x + uz * n.z) < WALK_HOP_ANG) return false;   // not head on: along it, not over it
    const hop = ent_walkerHopPlan(W.x, W.z, W.fy, ux, uz, f);
    if (!hop) return false;
    hop.px = W.x; hop.pz = W.z;
    W.hop = hop;
    return true;
  }
  // WALK_LONG_212 (the user, 2.12.2026: a long, low barrier like the soreg counts as very large - one passes only through its openings):
  // the barrier he is held at, followed along its face at its own height (rays down, a quarter of an amah apart, from the highest hop to a
  // step over his floor; a gap of up to half an amah - a lattice - does not end it): if it goes on WALK_HOP_W or more to one of his sides,
  // it is long - very large, no hop. A rim just over a step (no higher than WALK_RIM over his floor, no deeper than half an amah - the
  // kerb of the walk to the yesod) is not a barrier: he steps over it. Both lengths - model choices
  var WALK_HOP_W = 4.5, WALK_RIM = 1.55;
  function ent_walkerLong(fy, hit, ux, uz, depth, top0) {
    const n = ent_walkerNormal(hit, ux, uz, ent_wb.n2 || (ent_wb.n2 = new Vector3()));
    const nx = n.lengthSq() > 0.5 ? n.x : -ux, nz = n.lengthSq() > 0.5 ? n.z : -uz, tx = -nz, tz = nx, h = Math.max(0.05, depth / 2);
    const cx = hit.point.x - nx * h, cz = hit.point.z - nz * h;
    for (const sg of [1, -1]) {
      let run = 0, gap = 0;
      for (let k = 0.25; k <= WALK_HOP_W + 1e-6; k += 0.25) {
        if (ent_wbCast(cx + tx * k * sg, top0 + 0.05, cz + tz * k * sg, 0, -1, 0, top0 + 0.05 - (fy + WALK_UP))) { run = k; gap = 0; }
        else if ((gap += 0.25) > 0.5) break;
      }
      if (run >= WALK_HOP_W - 0.01) return true;
    }
    return false;
  }
  // is what stands at f (its face f.d before him) a small object to hop over? the hop, or null (very large)
  function ent_walkerHopPlan(x, z, fy, ux, uz, f) {
    const now = performance.now(), h0 = f.hit;
    const key = (h0.object ? h0.object.id : 0) + ":" + (h0.faceIndex == null ? -1 : h0.faceIndex) + ":" + (h0.instanceId == null ? -1 : h0.instanceId) + ":" +
      Math.round(x * 4) + ":" + Math.round(z * 4) + ":" + Math.round(fy * 4) + ":" + Math.round(Math.atan2(ux, uz) * 8);
    if (ent_wb.no.key === key && now < ent_wb.no.until) return null;   // (the same face, the same place: "no" a moment ago)
    const plan = ent_walkerHopPlan1(x, z, fy, ux, uz, f);
    if (!plan) { ent_wb.no.key = key; ent_wb.no.until = now + 300; }
    return plan;
  }
  function ent_walkerHopPlan1(x, z, fy, ux, uz, f) {
    const px = -uz, pz = ux, top0 = fy + WALK_HOP_H, SIDES = [0, -WALK_BODY, WALK_BODY];
    if (f.hit && f.hit.object && f.hit.object.userData && f.hit.object.userData.walkBarrier) return null;   // WALK_BARRIER_483: a fence is not hopped
    let s0 = f.d;
    // taller than the highest hop: the face goes on over it (one level ray a side - the usual answer at a wall)
    for (const o of SIDES) if (ent_wbCast(x + px * o, top0 + 0.1, z + pz * o, ux, 0, uz, s0 + 0.6)) return null;
    // beyond the face, every sixth of an amah across his width: the highest surface down from top0 - its top, and his floor again
    const down = (s) => {
      let y = -Infinity;
      for (const o of SIDES) {
        const h = ent_wbCast(x + ux * s + px * o, top0 + 0.05, z + uz * s + pz * o, 0, -1, 0, WALK_HOP_H + WALK_UP + 0.25);
        if (!h) return NaN;   // nothing within a step under his floor: a drop
        if (h.point.y > y) y = h.point.y;
      }
      return y;
    };
    const floorish = (y) => Number.isFinite(y) && y <= fy + WALK_UP && y >= fy - WALK_UP;
    let top = Math.min(f.hit.point.y, top0), edge = -1, ly = NaN, seen = !f.floor;   // (the face's own height: the object is at least that high)
    for (let s = s0 + 0.02; s <= s0 + WALK_HOP_D + 0.33; s += 1 / 6) {
      const y = down(s);
      if (!Number.isFinite(y) || y < fy - WALK_UP) return null;   // a drop or a pit inside it: no hop over the edge
      if (floorish(y) && seen) {   // his floor again - and on for his body's length (to where he comes down, and his body's front there)
        const y1 = down(s + 0.33), y2 = down(s + 0.66), y3 = down(s + 1);
        if (floorish(y1) && floorish(y2) && floorish(y3) && Math.abs(y1 - y) <= WALK_UP && Math.abs(y2 - y1) <= WALK_UP && Math.abs(y3 - y2) <= WALK_UP) { edge = s; ly = y2; break; }
        continue;
      }
      if (floorish(y)) continue;   // (his floor still, before the rim that stopped him)
      if (!seen) { seen = true; s0 = s - 0.02; }
      if (y > top) top = y;
    }
    if (edge < 0 || !(top > fy + WALK_UP) || top > top0 + 0.06 || edge - s0 > WALK_HOP_D + 0.12) return null;   // deeper than WALK_HOP_D (or nothing to hop over)
    // WALK_BARRIER_483: what he would go over (found by the floor loop or his body's rays - no face of it in hand) is a fence
    for (const o of SIDES) { const sm = (s0 + edge) / 2, hb = ent_wbCast(x + ux * sm + px * o, top0 + 0.05, z + uz * sm + pz * o, 0, -1, 0, WALK_HOP_H + WALK_UP + 0.25); if (hb && hb.object && hb.object.userData && hb.object.userData.walkBarrier) return null; }
    // its own parts over the top the rays down found (a post at a corner, a rim at its very face): level rays across his width, a quarter
    // of an amah higher each time, to the first height clear over all of it
    for (let k = 0; k < 20; k++) {
      let met = false;
      for (const o of SIDES) if (ent_wbCast(x + px * o, top + 0.1, z + pz * o, ux, 0, uz, edge + 0.1)) { met = true; break; }
      if (!met) break;
      top += 0.25;
      if (top > top0 + 0.06) return null;   // taller than the highest hop
    }
    // WALK_LONG_212: a long barrier is very large, however low - except a rim just over a step (a walk's kerb), which he steps over
    const rim = top <= fy + WALK_RIM && edge - s0 <= 0.5;
    if (!rim && (f.floor || ent_walkerLong(fy, f.hit, ux, uz, edge - s0, top0))) return null;
    const A = top + WALK_HOP_CLR, sL = edge + 0.66, lx = x + ux * sL, lz = z + uz * sL;
    // room for his body: over his head as he rises and where he comes down, over the object, and before him where he lands
    if (ent_wbCast(x, fy + 3.4, z, 0, 1, 0, A - fy + 0.25)) return null;
    if (ent_wbCast(lx, ly + 3.4, lz, 0, 1, 0, A - ly + 0.25)) return null;
    for (const h of [0.1, 1.2, 2.4, 3.5]) if (ent_wbCast(x, A + h, z, ux, 0, uz, sL + WALK_BODY)) return null;
    for (const o of [-WALK_BODY, WALK_BODY]) if (ent_wbCast(x + px * o, A + 0.1, z + pz * o, ux, 0, uz, sL + WALK_BODY)) return null;
    for (const h of [1.3, 2.4, 3.45]) if (ent_wbCast(lx, ly + h, lz, ux, 0, uz, WALK_BODY + 0.05)) return null;
    if (!ent_walkerClear(lx, lz, ly)) return null;
    if (ent_walkerBarrier(lx, lz, ly)) return null;   // WALK_BARRIER_483: no landing on a fence or a roof
    const a = Math.max(0.12, s0 - WALK_BODY * 0.6), b = Math.max(a + 0.05, edge + WALK_BODY * 0.6);
    return { x0: x, z0: z, y0: fy, ux, uz, a, b, D: sL, y1: ly, A, t: 0, T: 0.45 + sL / 8 + 0.05 * (A - Math.min(fy, ly)) };
  }
  // WALK_CLIMB_GUARD_212 (optional, for the authors of WALK_CLIMB_472 to take or leave; the check of 2.12.2026): the climb took him onto
  // a parapet a metre wide at the edge of the palace's terrace - the next step fell 18 amot into the valley; into the frame of a laver's
  // stand (מכונה), 2.4 amot up inside it; and onto the ulam's table under the bread laid on it. A ledge (x, y, z) he climbs onto must be
  // one to stand on: his body's space clear over it (ent_walkerClear), nothing at his chest or his head half an amah on, and its floor on for
  // an amah beyond where he lands - or no more than a step under it - not the edge of a drop. A small object that this leaves out is hopped over instead (ent_walkerHop)
  function ent_walkerClimbOk(x, z, y, ux, uz) {
    ent_walkerNear(x, z, y, 1.2);
    if (!ent_walkerClear(x, z, y)) return false;
    for (const h of [WALK_CHEST, 3.45]) if (ent_wbCast(x, y + h, z, ux, 0, uz, 0.5)) return false;   // room to stand there: nothing at his chest or head half an amah on
    const y2 = ent_walkerFloor(x + ux, z + uz, y + WALK_UP);
    if (Number.isFinite(y2) && y2 >= y - WALK_UP) return true;
    return !!ent_wbCast(x, y + 0.6, z, ux, 0, uz, 1);   // (lower beyond - but a wall rises there: the ledge runs along it, not over a drop)
  }
  // WALK_BARRIER_483 (the user, 3.12.2026 02:49, of the City of David: "הוא לא קיבל את ההוראה שלא לעבור בתים... הוא מדלג, חוצה, עושה מה
  // שבא"; his rule of 2.12.2026: a low barrier like the soreg is very large - one passes only through its openings): some things are
  // walls and never floors. The low wall round a yard of the city is 5 to 9 amot long and 1.3 to 1.8 over the lane - under
  // WALK_LONG_212's length when met at its middle, and as low as a kerb, so he hopped over it (6 of 8 sent at one), climbed onto it by a
  // house's corner, or stepped down onto it from the higher ground behind; and a house's roof under a terrace's wall was two climbs of
  // under two amot from the lane above it (the wall's top, then the roof) - he stood on the roofs. A mesh that says
  // userData.walkBarrier (set where the house builds it: the yards' walls, the parapets, the garden's wall, the houses and their roofs)
  // is never stood upon: not stepped onto - from below, from its own height or from above - not a kerb to step over, not a ledge to
  // climb, not hopped over and not landed on. One who already stands on one (the walk begun there) walks on it and off it.
  // Is the top at (x, top, z) one? (the near list of the step - after ent_walkerNear)
  function ent_walkerBarrier(x, z, top) {
    const h = ent_wbCast(x, top + 0.3, z, 0, -1, 0, 0.6);
    return !!(h && h.object && h.object.userData && h.object.userData.walkBarrier);
  }
  // WALK_RIM_212 (the user's report: stuck by the walk to the yesod in the azara - its kerbs stand a hair over a step, 1.25 - 1.35 amot
  // over the court): a thin rim a little over a step (up to WALK_RIM over his floor) is stepped over at once, as a kerb is, when his floor
  // (a step from his own) goes on within half an amah beyond it and his body has room there; anything wider or higher stays as it was
  function ent_walkerRim(sx, sz, fy, d) {
    const L = d.length();
    if (!(L > 1e-6)) return null;
    for (const e of [0.17, 0.34, 0.5]) {
      const rx = sx + (d.x / L) * e, rz = sz + (d.z / L) * e, ry = ent_walkerFloor(rx, rz, fy + WALK_UP);
      if (Number.isFinite(ry) && ry <= fy + WALK_UP + 0.05 && ry >= fy - WALK_UP && ent_walkerClear(rx, rz, ry)) return { x: rx, z: rz, y: ry };
    }
    return null;
  }
  // WALK_HOP_212: the hop under way, dt seconds on - level along the way (slow, fast, slow), the feet up to A over the object and down on
  // the floor beyond; the eye with them. A hop whose walker was put elsewhere meanwhile (walk mode begun anew, a flight's walk) is
  // dropped. Returns the level way moved
  function ent_walkerHopStep(dt) {
    const W = ent_wm, H = W.hop;
    if (!H) return 0;
    if (Math.hypot(W.x - H.px, W.z - H.pz) > 0.01) { W.hop = null; return 0; }
    H.t = Math.min(H.T, H.t + Math.max(0, dt));
    const k = H.t / H.T, s = H.D * (k - Math.sin(2 * Math.PI * k) / (2 * Math.PI));
    let y;
    if (s <= H.a) y = H.y0 + (H.A - H.y0) * Math.sin((Math.PI / 2) * (s / H.a));
    else if (s <= H.b) y = H.A + 0.12 * Math.sin((Math.PI * (s - H.a)) / (H.b - H.a));
    else y = H.A + (H.y1 - H.A) * (1 - Math.cos((Math.PI / 2) * Math.min(1, (s - H.b) / Math.max(1e-3, H.D - H.b))));
    const nx = H.x0 + H.ux * s, nz = H.z0 + H.uz * s, moved = Math.hypot(nx - W.x, nz - W.z);
    W.x = H.px = nx; W.z = H.pz = nz;
    if (k >= 1) { y = H.y1; W.hop = null; W.floorAt = performance.now(); }
    W.fy = y;
    W.ey = y + W.eye;
    return moved;
  }
  // WALK_EDGE_702 (שישה דיווחים, 26–27.12.2026: ״באמצע העליה נפלתי מהמדרגות לצד ימין ונתקעתי״; ״כשאני ממשיך כאן ישר אני פתאום נופל לקומה מתחת״; ״יש מקום
  // שבמצב הליכה הוא מועד לנפילה... שאין משם אפשרות לעלות״; ״נפלנו בין הכבש ליציאה לסובב ולא הצלחנו להיחלץ״; ״אפשר ליפול מהמדרגות ללמטה״): עד כאן ירד ההולך
  // מכל שפה, מכל גובה, גם אל מקום שאין ממנו יציאה. עכשיו:
  // (א) ירידה של יותר מ־WALK_DROP - שתי אמות, מה שאפשר גם לטפס עליו בחזרה (WALK_CLIMB) - היא שפה: הוא נעצר לפניה, או הולך לאורכה. סדק צר, שהרצפה נמשכת
  //     מעברו, הוא פוסע מעליו (עד כאן נפל לתוכו).
  // (ב) ירידה מרצון: עומד בשפה, עוזב את המקש, לוחץ שוב ומחזיק (WALK_EDGE_HOLD) - הוא יורד; ורק כשמן המקום שלמטה יש דרך הלאה (ent_walkProbe).
  // (ג) חילוץ: נדחק שנייה וחצי במקום שסגור מכל צדדיו - מועבר אל המקום הפתוח הקרוב.
  // (ד) EDGE_STAIR_702 (יוני, 29.12.2026, 07:16: ״שההולך לא יפול, כגון במסיבה... אל תוסיף גדר - תבדוק אם זה עדיין יכול לקרות״): במעלות, בכבשים ובראשם אין ירידה מן הצד כלל, גם לא מרצון - מי
  //     שלחץ שוב והחזיק (כמי שפוסע בלחיצות קצרות) ירד מן המסיבה לתהום. הדרך למטה היא המעלות עצמן. ובשאר השפות - צריך להחזיק יותר (550 -> 900)
  // הגבהים, הזמנים והמרחקים - בחירת מודל
  var WALK_DROP = 2, WALK_EDGE_HOLD = 900, ent_we = { edge: null, pocket: null, side: 1, told: -1e9 };
  // סדק: הרצפה שלו נמשכת מעבר ל־(sx, sz), עד תשע עשיריות אמה, ואין ביניהם קיר
  function ent_walkerCrack(x, z, sx, sz, fy, d) {
    const L = d.length();
    if (!(L > 1e-6)) return null;
    const ux = d.x / L, uz = d.z / L;
    for (const e of [0.15, 0.3, 0.5, 0.7, 0.9]) {
      const rx = sx + ux * e, rz = sz + uz * e, ry = ent_wbFloor(rx, rz, fy);
      if (!(ry <= fy + WALK_UP + 0.05 && ry >= fy - WALK_UP)) continue;
      if (!ent_walkerClear(rx, rz, ry) || ent_walkerBarrier(rx, rz, ry)) return null;
      const far = Math.hypot(rx - x, rz - z) + 0.1;
      for (const h of [1.3, WALK_CHEST, 3.3]) if (ent_wbCast(x, fy + h, z, ux, 0, uz, far)) return null;
      return { x: rx, z: rz, y: ry };
    }
    return null;
  }
  // EDGE_SUM_702 (יוני, 29.12.2026, 07:16; נמצא בבדיקת כל העליות שבשני הבתים, asc.js): שתי ירידות, כל אחת של פחות משתי אמות, זו אחר זו בתוך צעד אחד - נפילה של שלוש אמות וחצי
  // (מן המעלות, על המעקה, אל הקרקע). עכשיו נמדד הסכום: הרצפה הגבוהה ביותר בתשע עשיריות האמה האחרונות של דרכו. ירידה גדולה ממדרגה (WALK_UP) שמגיעה ליותר מ־WALK_DROP מתחתיה היא שפה,
  // וכן ירידה כזאת אל מדף צר שמעברו תהום. מעלות, גם התלולות (המסיבה, הלולין), אינן נפגעות: כל אחת מהן נמוכה מ־WALK_UP. הדרך נמדדת מחדש אחרי העברה, טיפוס או דילוג
  var WALK_SUM = 0.9;
  function ent_walkerTrail() {   // הנקודות האחרונות בדרכו: [x, z, y, האם הגיע אליה בירידה גדולה]
    const W = ent_wm, T = W.trail, e = T && T[T.length - 1];
    return e && Math.hypot(e[0] - W.x, e[1] - W.z) < 0.02 && Math.abs(e[2] - W.fy) < 0.05 ? T : (W.trail = [[W.x, W.z, W.fy, false]]);
  }
  function ent_walkerTread(T, x, z, y, big) { T.push([x, z, y, big]); while (T.length > 1 && (T.length > 24 || Math.hypot(T[0][0] - x, T[0][1] - z) > WALK_SUM + 0.1)) T.shift(); }
  function ent_walkerDeep(T, x, z, y, fy, ux, uz) {
    if (!(y < fy - 0.3)) return false;
    const big = fy - y > WALK_UP + 0.05; let top = fy, any = big;
    for (const p of T) if (Math.hypot(p[0] - x, p[1] - z) <= WALK_SUM) { if (p[2] > top) top = p[2]; if (p[3]) any = true; }
    if (any && top - y > WALK_DROP + 0.05) return true;
    if (big) for (const e of [0.25, 0.5, 0.75]) if (!(ent_wbFloor(x + ux * e, z + uz * e, y) >= fy - WALK_DROP - 0.05)) return true;
    return false;
  }
  // לאורך השפה: הכיוון הקרוב ביותר לדרכו שבו הרצפה נמשכת (גם קצת מעבר לצעד הזה), ואין בו קיר. צד הפנייה האחרון קודם, שלא ירצד
  function ent_walkerAlong(x, z, fy, d, done, T) {
    const W = ent_wm, L = d.length(), rest = L - done;
    if (!(rest > L * 0.25)) return null;
    const ux = d.x / L, uz = d.z / L, okY = (px, pz) => { const y = ent_wbFloor(px, pz, fy); return y <= fy + WALK_UP + 0.05 ? y : NaN; };
    for (const a0 of [0.35, 0.7, 1.05, 1.35]) for (const sg of [ent_we.side, -ent_we.side]) {
      const c = Math.cos(a0), s = Math.sin(a0) * sg, vx = ux * c + uz * s, vz = uz * c - ux * s, l = Math.max(rest * c, 0.02);
      const nx = x + vx * l, nz = z + vz * l, y = okY(nx, nz);
      if (!Number.isFinite(y) || !Number.isFinite(okY(x + vx * (l + 0.22), z + vz * (l + 0.22)))) continue;
      if (ent_walkerSide(x, z, fy, W.eye, vx, vz, l, true) || !ent_walkerClear(nx, nz, y) || ent_walkerBarrier(nx, nz, y) || ent_walkerDeep(T, nx, nz, y, fy, vx, vz)) continue;
      ent_we.side = sg;
      return { x: nx, z: nz, y };
    }
    return null;
  }
  // האם יש מן המקום (x, z, y) דרך הלאה: הולכים ממנו לכל הצדדים, אמה בכל פעם, במידות ההולך - מדרגה, טיפוס וירידה עד שתי אמות, קיר, ומקום לגופו.
  // open: true - הגיעו far אמות ממנו; false - נגמרו המקומות; undefined - עוד לא נבדק (ent_walkProbeRun, מעט בכל תמונה)
  function ent_walkProbe(x, z, y, far) { return { x, z, y, far: far || 26, st: 1, open: undefined, n: 0, seen: new Map(), Q: [[[0, 0, y]]] }; }
  function ent_walkProbeStep(x, z, y, nx, nz) {   // הרצפה של המקום הסמוך, או NaN (ent_wb.list - סביב (x, z))
    const L = Math.hypot(nx - x, nz - z), ux = (nx - x) / L, uz = (nz - z) / L, top = y + WALK_CLIMB + 0.1;
    let y2 = NaN;
    for (const from of [y + WALK_UP + 0.05, top]) {
      const h = ent_wbCast(nx, from, nz, 0, -1, 0, from - (y - WALK_DROP));
      if (!h || (h.object && h.object.userData && h.object.userData.walkBarrier) || !ent_walkerClear(nx, nz, h.point.y)) continue;
      y2 = h.point.y; break;
    }
    if (!Number.isFinite(y2)) return NaN;
    const b = Math.max(y, y2);
    for (const h of [WALK_RIM + 0.02, WALK_CHEST, 3.3]) { const w = ent_wbCast(x, b + h, z, ux, 0, uz, L + 0.3); if (w && !ent_walkerStepFace(w, b, ux, uz) && !ent_wbDuck(w, b)) return NaN; }
    return y2;
  }
  function ent_walkProbeRun(P, ms) {
    const t0 = performance.now(), B = ent_wb.B;
    while (P.open === undefined) {
      let k = P.Q.length - 1;
      while (k >= 0 && !(P.Q[k] && P.Q[k].length)) k--;
      if (k < 0) {
        if (P.st === 1 && P.n > 3) { P.st = 0.5; P.n1 = P.n; P.n = 0; P.seen = new Map(); P.Q = [[[0, 0, P.y]]]; continue; }   // סגור במשבצות של אמה: עוד פעם בחצאי אמה - שמא יש פתח צר
        P.open = false; if (P.n1) P.n = P.n1; break;
      }
      const [i, j, y] = P.Q[k].pop(), st = P.st;
      if (Math.hypot(i, j) * st >= P.far || ++P.n > (P.max || 1500)) { P.open = true; break; }
      const x = P.x + i * st, z = P.z + j * st;
      B.min.set(x - 2.2, y - WALK_DROP - 0.2, z - 2.2); B.max.set(x + 2.2, y + WALK_CLIMB + 4.2, z + 2.2);
      // WALK_ENTER_800: הבדיקה אינה יוצאת מתחום של far אמות מן ההתחלה - קודם רק הגופים שבתחום הזה (פעם ברבע שנייה), ומהם - של המשבצת
      { const L0 = ent_solidsAll("floor"), n0 = performance.now(); if (P.src !== L0 || n0 - P.srcT > 250) { const R = P.far + 6, Q = P.box || (P.box = new Box3()); Q.min.set(P.x - R, -1e5, P.z - R); Q.max.set(P.x + R, 1e5, P.z + R); P.src = L0; P.srcT = n0; P.around = ent_intersect.near(L0, Q); } }
      ent_wb.list = ent_walkNear(P.around, B);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const y2 = ent_walkProbeStep(x, z, y, x + a * st, z + b * st);
        if (!Number.isFinite(y2)) continue;
        const key = (i + a) + "," + (j + b), S = P.seen.get(key);
        if (S && S.some((v) => Math.abs(v - y2) < 1)) continue;
        if (S) S.push(y2); else P.seen.set(key, [y2]);
        const q = Math.floor(Math.hypot(i + a, j + b) * st); (P.Q[q] || (P.Q[q] = [])).push([i + a, j + b, y2]);
      }
      if (performance.now() - t0 > ms || (P.lim && P.n % P.lim === 0)) break;   // (lim - לבדיקות, בשעון קפוא)
    }
    return P.open;
  }
  // המקום שיורדים אליו מן השפה שלפניו, בכיוון (ux, uz): [x, z, y], או null
  function ent_walkerLanding(ux, uz) {
    const W = ent_wm;
    for (let s = 0.15; s <= 1.6; s += 0.15) {
      const y0 = ent_walkerFloor(W.x + ux * s, W.z + uz * s, W.fy + 0.3);
      if (y0 >= W.fy - WALK_DROP) continue;
      if (!Number.isFinite(y0)) return null;
      const e = s + 0.45, x = W.x + ux * e, z = W.z + uz * e, y = ent_walkerFloor(x, z, W.fy + 0.3);
      if (!Number.isFinite(y) || y > W.fy - WALK_DROP || Math.abs(y - y0) > WALK_UP) return null;
      ent_walkerNear(W.x, W.z, W.fy, e);
      for (const h of [0.4, 1.3, WALK_CHEST, 3.3]) if (ent_wbCast(W.x, W.fy + h, W.z, ux, 0, uz, e + WALK_BODY)) return null;   // מעקה או קיר בשפה
      ent_walkerNear(x, z, y, 1);
      return ent_walkerClear(x, z, y) && !ent_walkerBarrier(x, z, y) ? { x, z, y, e } : null;
    }
    return null;
  }
  // EDGE_STAIR_702: האם הוא עומד במעלות או בכבש, או עד שתי אמות וחצי מהם: יש סביבו רצפה שעולה או יורדת בהדרגה
  function ent_walkerAscent() {
    const W = ent_wm; let n = 0;
    for (let k = 0; k < 16; k++) {
      const s = Math.sin(k * Math.PI / 8), c = Math.cos(k * Math.PI / 8); let y = W.fy;
      for (const r of [0.5, 1, 1.5, 2, 2.5]) { const y2 = ent_walkerFloor(W.x + s * r, W.z + c * r, y + WALK_UP); if (!(y2 >= y - 1.1 && y2 <= y + WALK_UP)) break; y = y2; }
      if (Math.abs(y - W.fy) > 0.25 && ++n >= 2) return true;
    }
    return false;
  }
  // בכל תמונה, אחרי הצעד: held - נדחק ואינו זז; (ux, uz) - לאן הוא נדחק; pressed - מקש לחוץ. מחזיר true כשהתחילה ירידה או חילוץ
  function ent_walkerEdge(held, ux, uz, pressed, ms) {
    const W = ent_wm, E0 = ent_we, now = performance.now();
    let E = E0.edge;
    if (E && Math.hypot(E.x - W.x, E.z - W.z) > 1) E = E0.edge = null;
    if (!pressed) { if (E) { E.armed = true; E.hold = 0; if (E.probe) ent_walkProbeRun(E.probe, 4); } return false; }
    if (!held) return false;
    if (W.edgeStop) {
      if (!E) E = E0.edge = { x: W.x, z: W.z, armed: false, hold: 0, land: undefined, probe: null };
      if (E.land === undefined || E.ux * ux + E.uz * uz < 0.9) { E.ux = ux; E.uz = uz; E.land = ent_walkerLanding(ux, uz); if (E.land && ent_walkerAscent()) E.land = null; /* EDGE_STAIR_702 */ E.probe = E.land ? ent_walkProbe(E.land.x, E.land.z, E.land.y) : null; E.hold = 0; }
      if (E.probe && ent_walkProbeRun(E.probe, 5) === true) {
        if (!E.armed) {
          if (now - E0.told > 12000) { E0.told = now; try { showToast("כאן שפה גבוהה. לירידה ממנה: עזוב את המקש, לחץ שוב והחזק", 4200); } catch (_) {} }
        } else if ((E.hold += ms) >= WALK_EDGE_HOLD) {
          const L = E.land, h = W.fy - L.y;
          W.hop = { x0: W.x, z0: W.z, y0: W.fy, ux, uz, a: 0.08, b: L.e * 0.55, D: L.e, y1: L.y, A: W.fy + 0.12, t: 0, T: 0.35 + Math.min(1.1, Math.sqrt(h) * 0.2), px: W.x, pz: W.z };
          E0.edge = null;
          return true;
        }
      }
    }
    // חילוץ (לא כשאפשר לרדת מכאן)
    if ((W.pushT || 0) < 600 || (W.edgeStop && E && E.probe && E.probe.open !== false)) return false;
    let P = E0.pocket;
    if (!P || Math.hypot(P.x - W.x, P.z - W.z) > 6 || Math.abs(P.y - W.fy) > 2 || now - P.at > 20000) { P = E0.pocket = ent_walkProbe(W.x, W.z, W.fy); P.at = now; }
    if (ent_walkProbeRun(P, 5) !== false || W.pushT < (P.n < 45 ? 1500 : 3500)) return false;   // כיס צר - שנייה וחצי; חדר שאין ממנו דרך (לשכה שדלתה אל האוויר) - שלוש וחצי
    const to = ent_walkerFree();
    P.at = now;   // (גם כשלא נמצא מקום - לא לחפש שוב בכל תמונה)
    if (!to) { P.open = true; return false; }
    Object.assign(W, { x: to[0], z: to[1], fy: to[2], ey: to[2] + W.eye, hop: null, pushT: 0 });
    E0.pocket = E0.edge = null;
    try { showToast("אין מכאן דרך הלאה. ההולך הועבר אל המקום הפתוח הקרוב", 4200); } catch (_) {}
    return true;
  }
  // התחלת ההליכה על ראש חפץ (תנור, נברשת, אבן המנורה): מקום קטן, סגור בשפות. הוא מתחיל על הרצפה שלידו - המקום הקרוב, עד שש אמות, שיש ממנו דרך הלאה,
  // או שהוא רחב ממנו הרבה (חדר סגור). [x, z, y], או null - להישאר
  function ent_walkStartFit(x, z, fy, ex, ez) {
    if (!Number.isFinite(fy)) return null;
    // SCAN_702 (M-003): ולא על ראש כלי שאפשר לרדת ממנו (מזבח הזהב, שלחן לחם הפנים): כשהרצפה נמוכה ממנו כמעט מכל צד - הוא עומד לפני הכלי, בצד שממנו הביט הצופה, ופניו אליו
    // (הקו נבדק מעל ראשו: מאחורי כותל, או בתוך גוף סגור כמו המזבח - אינו מקום לרדת אליו)
    { let low = 0; const past = (a, r) => { ent_walkerNear(x, z, fy, r); return !!ent_wbCast(x, fy + 3.6, z, Math.sin(a), 0, Math.cos(a), r + 0.4); };
      for (let k = 0; k < 8; k++) { const y = ent_walkerFloor(x + Math.sin(k * Math.PI / 4) * 1.7, z + Math.cos(k * Math.PI / 4) * 1.7, fy + 0.3); if (y < fy - 0.9 && y > fy - 4 && !past(k * Math.PI / 4, 1.7)) low++; }
      if (low >= 6) {
        const a0 = Number.isFinite(ex) ? Math.atan2(ex - x, ez - z) : 0;
        for (const r of [2.6, 3.3, 4, 5]) for (const da of [0, 0.4, -0.4, 0.8, -0.8, 1.3, -1.3, 2, -2, Math.PI]) {
          const sx = x + Math.sin(a0 + da) * r, sz = z + Math.cos(a0 + da) * r, y = ent_walkerFloor(sx, sz, fy + 0.3);
          if (!(y < fy - 0.9 && y > fy - 4) || past(a0 + da, r)) continue;
          ent_walkerNear(sx, sz, y, 1);
          if (!ent_walkerClear(sx, sz, y) || ent_walkerBarrier(sx, sz, y)) continue;
          const Q = ent_walkProbe(sx, sz, y); while (Q.open === undefined) ent_walkProbeRun(Q, 50);
          if (Q.open || Q.n > 40) return [sx, sz, y, Math.atan2(x - sx, z - sz)];
        }
      } }
    const P = ent_walkProbe(x, z, fy); while (P.open === undefined) ent_walkProbeRun(P, 50);
    if (P.open || P.n >= 14) return null;
    let best = null, bn = Math.max(20, P.n * 3), tries = 0;
    for (let r = 0.8; r <= 6 && tries < 30; r += 0.8) for (let k = 0; k < 12 && tries < 30; k++) {
      const a = k * Math.PI / 6 + r * 0.2, sx = x + Math.sin(a) * r, sz = z + Math.cos(a) * r, y = ent_walkerFloor(sx, sz, fy + 0.3);
      if (!Number.isFinite(y) || y < fy - 60) continue;
      ent_walkerNear(sx, sz, y, 1);
      if (!ent_walkerClear(sx, sz, y) || ent_walkerBarrier(sx, sz, y)) continue;
      tries++;
      const Q = ent_walkProbe(sx, sz, y); while (Q.open === undefined) ent_walkProbeRun(Q, 50);
      if (Q.open) return [sx, sz, y];
      if (Q.n > bn) { bn = Q.n; best = [sx, sz, y]; }
    }
    return best;
  }
  // המקום הפתוח הקרוב להולך: בטבעות סביבו, עד ארבעים אמות, בגובה שלו או מעליו; קודם מקום שתחת השמים (רצפה נסתרת, מתחת לריצוף, אינה מקום). [x, z, y], או null
  function ent_walkerFree() {
    const W = ent_wm;
    // SCAN_702 (M-005, A-016): קודם מקום בגובה שלו (מתא סגור הוא הועבר אל הגג שמעליו, שמונה עשרה אמות למעלה), ורק כשאין - גבוה ממנו
    for (const [sky, dy] of [[true, 3], [true, 99], [false, 99]]) {
      let n = 0;
      for (let r = 1.5; r <= 40; r += 1.5) {
        const C = [];
        for (let k = 0; k < 16; k++) {
          const a = k * Math.PI / 8 + r * 0.13, x = W.x + Math.sin(a) * r, z = W.z + Math.cos(a) * r;
          let last = NaN;
          for (const up of [WALK_UP, 9, 24]) {
            const y = ent_walkerFloor(x, z, W.fy + up);
            if (!Number.isFinite(y) || y < W.fy - 6 || Math.abs(y - W.fy) > dy || Math.abs(y - last) < 0.5) continue;
            last = y; C.push([x, z, y]);
          }
        }
        C.sort((a, b) => Math.abs(a[2] - W.fy) - Math.abs(b[2] - W.fy));
        for (const [x, z, y] of C) {
          ent_walkerNear(x, z, y, 1);
          if (!ent_walkerClear(x, z, y) || ent_walkerBarrier(x, z, y) || (sky && !ent_walkOpen(x, y, z))) continue;
          let room = true;
          for (const [a, b] of [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]]) if (!(Math.abs(ent_wbFloor(x + a, z + b, y) - y) < 0.7)) { room = false; break; }
          if (!room) continue;
          if (++n > 24) break;
          const P = ent_walkProbe(x, z, y); while (P.open === undefined) ent_walkProbeRun(P, 50);
          if (P.open) return [x, z, y];
        }
        if (n > 24) break;
      }
    }
    return null;
  }
  // the walker's step d (a level displacement, changed here): the walls (a face higher than WALK_UP over the floor before it) turn it
  // along them or stop it (WALK_WALL_441); then the floor, a third of an amah at a time - a step up to WALK_UP is climbed, a drop of up to
  // WALK_DROP is gone down, a deeper one - and no floor (the void) - is an edge (WALK_EDGE_702). Returns the way walked (walk mode and VR)
  function ent_walkerMove(d) {
    const W = ent_wm;
    { const ub = ent_walkerUnbury(W.x, W.z, W.fy); if (ub != null) W.fy = ub; }   // WALK_UNBURY_603: מתחת לרצפה - עולה עליה
    cam_wf.fy = W.fy;
    const dx0 = d.x, dz0 = d.z;
    ent_walkWall(ent_wv.d.set(W.x, W.fy + W.eye, W.z), d);
    W.wallStop = (dx0 !== 0 || dz0 !== 0) && (d.x !== dx0 || d.z !== dz0);   // WALK_HOP_212: the wall test stopped or turned this step
    W.bodyStop = null;
    ent_walkerNear(W.x, W.z, W.fy, d.length());   // WALK_BIG_212: the rays of his body's width - after the wall test
    ent_walkerBody(d, W.eye);
    const n = Math.max(1, Math.ceil(d.length() / 0.33));
    let x = W.x, z = W.z, fy = W.fy, moved = 0;
    let onBar = ent_walkerBarrier(x, z, fy);   // WALK_BARRIER_483: already on one - he may walk on it and off it
    W.floorStop = null;   // WALK_HOP_212: what stopped him in the floor (a kerb, a rim) - for the push's measuring (ent_walkerHop)
    W.edgeStop = null;   // WALK_EDGE_702
    const T = ent_walkerTrail(), dl = d.length(), ux = dl > 1e-6 ? d.x / dl : 0, uz = dl > 1e-6 ? d.z / dl : 0;   // EDGE_SUM_702
    for (let i = 1; i <= n; i++) {
      const sx = W.x + (d.x * i) / n, sz = W.z + (d.z * i) / n;
      // WALK_BIG_212: a table's top or a rim in his body's space there (where he already stands in one - a start inside a stair - he may walk out)
      let ch = ent_walkerClearHit(sx, sz, fy);
      if (ch && !ent_walkerClear(x, z, fy)) ch = null;
      const y = ent_walkerFloor(sx, sz, fy + WALK_UP);
      if (ch || (Number.isFinite(y) && y > fy + WALK_UP + 0.05)) {
        const ry = ch ? ch.point.y : y, bar = ch ? !!(ch.object && ch.object.userData && ch.object.userData.walkBarrier) : ent_walkerBarrier(sx, sz, y);   // WALK_BARRIER_483: a fence is no kerb
        const r = ry <= fy + WALK_RIM && !bar ? ent_walkerRim(sx, sz, fy, d) : null;
        if (r) { moved += Math.hypot(r.x - x, r.z - z); x = r.x; z = r.z; fy = r.y; ent_walkerTread(T, x, z, fy, false); break; }   // WALK_RIM_212: over a kerb
        W.floorStop = { x: sx, z: sz, y: ry, bar };   // (for the push's measuring, ent_walkerHop)
        break;
      }
      if (!(y >= fy - WALK_DROP) || ent_walkerDeep(T, sx, sz, y, fy, ux, uz)) {   // WALK_EDGE_702: שפה (או אין רצפה כלל) - סדק צר עוברים מעליו, ולפני שפה עוצרים
        const c = ent_walkerCrack(x, z, sx, sz, fy, d);
        if (c) { moved += Math.hypot(c.x - x, c.z - z); x = c.x; z = c.z; fy = c.y; ent_walkerTread(T, x, z, fy, false); break; }
        W.edgeStop = { x: sx, z: sz, y };
        break;
      }
      { const bar = ent_walkerBarrier(sx, sz, y);   // WALK_BARRIER_483: a fence's or a roof's top is no floor - from below, level or above
        if (bar && !onBar) { W.floorStop = { x: sx, z: sz, y, bar }; break; }
        onBar = bar; }
      moved += Math.hypot(sx - x, sz - z); ent_walkerTread(T, sx, sz, y, fy - y > WALK_UP + 0.05); x = sx; z = sz; fy = y;
    }
    // WALK_EDGE_702: לאורך השפה; EDGE_SUM_702: ולאורך מעקה שליד המעלות (עד כאן נעצר מי שנגע בו באלכסון)
    if (W.edgeStop || (W.floorStop && W.floorStop.bar)) { const g = ent_walkerAlong(x, z, fy, d, moved, T); if (g) { moved += Math.hypot(g.x - x, g.z - z); ent_walkerTread(T, g.x, g.z, g.y, fy - g.y > WALK_UP + 0.05); x = g.x; z = g.z; fy = g.y; } }
    W.x = x; W.z = z; W.fy = fy;
    return moved;
  }
  // WALK_CLIMB_472 (the user, 1.12.2026 19:33: "במתג העזרה הוא נתקע ליד כבש היסוד ולא מצליח לעלות עליו כדי להחלץ ממנו"): from the
  // view "העזרה" of Beit Sheni he starts between the big ramp, the altar and the walk to the yesod (Rashi's, 40-altar.js) - a pocket closed
  // on every side by faces over WALK_UP (the walk's kerbs at its low end stand 1.3 over the court). A face he is held against for a third
  // of a second, its top up to WALK_CLIMB over his floor (two amot - a man's climb onto a ledge of about a metre), he climbs onto: the
  // first floor 0.45 - 1.05 amot on the way he presses, with room over it for him (nothing at his chest or his eyes on the way there, no
  // roof over it lower than his height). Higher faces stay walls. Returns true when he climbed
  var WALK_CLIMB = 2;
  function ent_walkerClimb(ux, uz) {
    const W = ent_wm, list = ent_solids("floor"), ray = ent_wv.ray || (ent_wv.ray = new Raycaster()), o = ent_wv.o || (ent_wv.o = new Vector3()), u = ent_wv.u || (ent_wv.u = new Vector3());
    const hit = (px, py, pz, dx, dy, dz, far) => { ray.set(o.set(px, py, pz), u.set(dx, dy, dz)); ray.near = 0; ray.far = far; try { return ent_intersect.first(ray, list); } catch (_) { return null; } };
    for (const k of [0.45, 0.75, 1.05]) {
      const x = W.x + ux * k, z = W.z + uz * k, y = ent_walkerFloor(x, z, W.fy + WALK_CLIMB + 0.1);
      if (!Number.isFinite(y) || y <= W.fy + WALK_UP - 0.05 || y > W.fy + WALK_CLIMB + 0.05) continue;
      { const hb = hit(x, y + 0.3, z, 0, -1, 0, 0.6), ud = hb && hb.object && hb.object.userData; if (ud && (ud.walkBarrier || ud.walkNoClimb)) continue; }   // WALK_BARRIER_483: a fence's top is no ledge; SCAN_702 (C-024): walkNoClimb - עולים עליו רק ברגל, מעלה אחר מעלה, ולא בטיפוס מן הצד
      if (hit(W.x, y + 1.3, W.z, ux, 0, uz, k + 0.2) || hit(W.x, y + W.eye - 0.2, W.z, ux, 0, uz, k + 0.2)) continue;   // a wall over the ledge
      if (hit(x, y + 0.15, z, 0, 1, 0, W.eye + 0.3)) continue;   // a roof over it, under his head
      if (!ent_walkerClimbOk(x, z, y, ux, uz)) continue;   // WALK_CLIMB_GUARD_212: a ledge to stand on - not a rim over a drop, not into a solid
      W.x = x; W.z = z; W.fy = y;
      return true;
    }
    return false;
  }
  // WALK_FPS_472 (the user, 1.12.2026 19:33: "מצב הליכה נהיה אטי להחריד! א"א ללכת אית כך"): a frame's step was cut at 50 ms - below 20
  // frames a second (a large model, the small picture drawn too) he walked slower than his pace, and at 8 frames at 40% of it. Now up
  // to 150 ms (the step is walked a third of an amah at a time all the same, ent_walkerMove): his pace in amot a second holds down to
  // about 7 frames a second; the eye behind him follows by the time passed, not by the frame
  // WALK_SLOW_800 (יוני, 29.12.2026: ״בהליכה עצמה איטית, אני רוצה את הקצב שהיה ב־7.0.1״; באוצריא נמדדו אצלו חמש תמונות בשנייה): עד 400 אלפיות - הקצב נשמר גם בשתיים־שלוש תמונות בשנייה
  var WALK_DT_MAX = 400;
  // KOHEN_ZONE_603: איזו דמות מוצגת. הבית נותן את התחום (ctx.shared.kohenZone: מלבנים [x0, x1, z0, z1] במספרי העולם, או פונקציה שמחזירה
  // אותם). כדי שלא תתחלף הלוך ושוב בתוך שער - ההחלפה רק אמה וחצי אחרי הקו, לכל כיוון. בלי תחום - הדמות הלבנה תמיד, כמו עד 6.0.2
  function ent_walkerZone() {
    const W = ent_wm; if (!W.figIn || !W.figOut) return;
    let Z = ctx.shared && ctx.shared.kohenZone; try { if (typeof Z === "function") Z = Z(); } catch (_) { Z = null; }
    if (!Array.isArray(Z) || !Z.length) { W.figIn.visible = true; W.figOut.visible = false; return; }
    let d = Infinity;   // המרחק מחוץ לתחום (שלילי - בתוכו)
    for (const [x0, x1, z0, z1] of Z) { const dx = Math.max(x0 - W.x, W.x - x1), dz = Math.max(z0 - W.z, W.z - z1); const o = dx > 0 && dz > 0 ? Math.hypot(dx, dz) : Math.max(dx, dz); if (o < d) d = o; }
    if (W.out == null) W.out = d > 0;
    else if (W.out && d < -1.5) W.out = false;
    else if (!W.out && d > 1.5) W.out = true;
    W.figIn.visible = !W.out; W.figOut.visible = W.out;
  }
  // WALK_HOLY_800 (יוני, 30.12.2026, 01:12: ״תחסום שלא יוכל במצב הליכה לדלג מעל מזבח הזהב״): בהיכל ובקודש הקדשים, בשני הבתים, אין עולים על כלי ואין מדלגים מעליו - לא על מזבח הזהב, לא על
  // השולחן ולא על הארון. הוא נעצר לפניו, ומקיף אותו
  // WALK_LEAP_800 (יוני, 30.12.2026, 17:03, מן העמק שממזרח להר הבית: ״אם אני פה, אני רוצה לדלג עד העצים. זה מצוי בעיקר במרחבים. אולי תעשה איזה כפתור דילוג של קפיצה של כמה מאות אמות״):
  // הכפתור ״דילוג״ שליד החצים (או J): ריצה מהירה של עד שלוש מאות אמה לכיוון שפניו אליו - ולא העלמה מכאן והופעה שם, כדי שרואים לאן הגיעו. אותה בדיקה של קירות, שפות ומדרגות כמו בהליכה
  // (ent_walkerMove), ולכן הוא נעצר לפני כותל, בית או תהום, וגם בכל שער. לחיצה נוספת באמצע מוסיפה עוד שלוש מאות; תחת גג - ארבעים. המידות והמהירות - בחירת מודל
  var WALK_LEAP = 300, WALK_LEAP_V = 170, WALK_LEAP_A = 260;
  function ent_walkLeapUnder() { const W = ent_wm, ray = W.lpRay || (W.lpRay = new Raycaster()); ray.camera = camera; ray.set(new Vector3(W.x, W.fy + W.eye + 0.4, W.z), new Vector3(0, 1, 0)); ray.near = 0; ray.far = 90; try { return !!ent_intersect.first(ray, ent_solids("floor")); } catch (_) { return false; } }   // תחת גג, או תחת שער
  function ent_walkLeap() {
    const W = ent_wm; if (!W.on || W.hop || W.rail || flyAnim || ent_load.loading) return;
    const o = W.leap, inn = ent_walkLeapUnder(); W.leap = { left: Math.min(900, (o ? o.left : 0) + (inn ? 40 : WALK_LEAP)), v: o ? o.v : 0, inn }; ent_idleMark(); if (ctx && ctx.requestRender) ctx.requestRender();
  }
  // הצעד של תמונה אחת, בקטעים של עד שתי אמות וחצי. נעצר לפני כל קיר ושפה, ובכל שער ופתח (כשמגיע מן הפתוח אל תחת גג); רק אבן או עץ בודדים - עוקף מן הצד
  function ent_walkLeapGo(lp, want) {
    const W = ent_wm, f = ent_walkerDir(new Vector3(), 0); let sum = 0; W.pushT = 0;
    const step = (dx, dz) => { const d = new Vector3(dx, 0, dz); for (const r7 of ctx.shared.walkRail || []) r7.wall(W.x, W.z, W.fy, d); return ent_walkerMove(d); };
    for (let go = Math.min(want, lp.left), n = Math.max(1, Math.ceil(go / 2.5)), i = 0; i < n; i++) {
      const l = go / n, m = step(f.x * l, f.z * l); sum += m; lp.left -= Math.max(m, 0.01);
      if (m < l * 0.6 && !ent_walkLeapPass(lp, f, step)) { W.leap = null; break; }
      if (lp.left <= 0.05 || (!lp.inn && ent_walkLeapUnder())) { W.leap = null; break; }
    }
    return sum;
  }
  function ent_walkLeapPass(lp, f, step) {   // האם מה שעצר אותו קטן (אבן, גזע) - ואז צעד הצדה, וקדימה
    const W = ent_wm, ray = W.lpRay || (W.lpRay = new Raycaster()); let h = null;
    try { ray.camera = camera; for (const y of [1.3, 0.8, 2.2]) for (const o of [0, 0.7, -0.7]) { ray.set(new Vector3(W.x - f.z * o, W.fy + y, W.z + f.x * o), f); ray.near = 0; ray.far = 3.5; h = h || ent_intersect.first(ray, ent_solids("floor")); } } catch (_) { return false; }
    if (!h || !h.object) return false; const o = h.object, g = o.geometry; if (g && !g.boundingSphere) g.computeBoundingSphere();
    if (!(o.isInstancedMesh || (g && g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() < 7))) return false;
    const x0 = W.x, z0 = W.z, y0 = W.fy;
    for (const s of [2.2, -2.2, 4.5, -4.5]) { if (step(-f.z * s, f.x * s) > Math.abs(s) * 0.8 && step(f.x * 5, f.z * 5) > 4) { lp.v = Math.min(lp.v, 60); return true; } W.x = x0; W.z = z0; W.fy = y0; }
    return false;
  }
  function ent_walkerHoly() { const W = ent_wm; return W.x > -66 && W.x < -3 && Math.abs(W.z) < 10.4 && W.fy > 10 && W.fy < 32; }
  function ent_walkerStep() {   // every frame in walk mode (the animation loop, in place of ent_walkStep and the controls)
    const W = ent_wm, K = ent_walk, now = performance.now(), dt = Math.min(WALK_DT_MAX, ent_view.dt) / 1000;
    if (flyAnim || ent_load.loading) return;
    ent_walkerZone();
    const side = (K.right ? 1 : 0) - (K.left ? 1 : 0), turn = (W.turnR ? 1 : 0) - (W.turnL ? 1 : 0);
    if (W.leap && (K.back || now < K.backTo || side || W.hop || W.rail)) W.leap = null;   // WALK_LEAP_800: מקש אחר עוצר את הדילוג
    const lp = W.leap, fwd = lp ? 1 : (K.fwd || now < K.fwdTo ? 1 : 0) - (K.back || now < K.backTo ? 1 : 0);
    if (turn) W.yaw -= turn * 1.9 * dt;
    if (lp) { lp.v = Math.max(14, Math.min(lp.inn ? 50 : WALK_LEAP_V, lp.v + WALK_LEAP_A * dt, Math.sqrt(2 * WALK_LEAP_A * Math.max(0, lp.left)) + 5)); ent_idleMark(); }
    const pace = lp ? Math.min(lp.v, lp.left / Math.max(dt, 1e-3) + 0.5) : W.run ? WALK_RUN : WALK_PACE;
    let moved = 0;
    if (!(fwd || side)) { W.pushT = 0; if (!W.hop) ent_walkerEdge(false, 0, 0, false, 0); }   // WALK_CLIMB_472; WALK_EDGE_702
    // WALK_RAIL_800: דרך קבועה שהבית נותן (ctx.shared.walkRail - בין שתי הפרוכות): כל עוד הוא בה, היא קובעת את מקומו ואת פניו, והמבט - ent_walkerRailCam
    W.rail = null;
    if (!W.hop && ctx.shared.walkRail) {
      const f = ent_walkerDir(ent_wv.a, 0), sx = f.x * fwd - f.z * side, sz = f.z * fwd + f.x * side, l = Math.hypot(sx, sz) || 1;
      for (const r7 of ctx.shared.walkRail) { const a7 = { x: W.x, z: W.z, y: W.fy, ux: sx / l, uz: sz / l, fwd: fwd || (side && 1), turn: turn || W.drag, len: fwd || side ? pace * dt : 0, ms: dt * 1000, yaw: W.yaw, third: W.view === "third", cx: camera.position.x }; W.rail = r7.step(a7); if (a7.off) W.yaw = a7.yaw; if (W.rail) break; }
    }
    if (W.rail) { const r7 = W.rail, y = (W.x = r7.x, W.z = r7.z, ent_walkerFloor(r7.x, r7.z, W.fy + WALK_UP)); if (Number.isFinite(y) && Math.abs(y - W.fy) < 1.5) W.fy = y; W.yaw = r7.yaw; W.pushT = 0; moved = r7.moved; }
    else if (W.hop) moved = ent_walkerHopStep(dt);   // WALK_HOP_212: a hop under way carries him (the keys wait)
    else if (lp) moved = ent_walkLeapGo(lp, pace * dt);   // WALK_LEAP_800
    else if (fwd || side) {
      const f = ent_walkerDir(ent_wv.a, 0), r = ent_wv.b.set(-f.z, 0, f.x);
      const d = ent_wv.c.set(f.x * fwd + r.x * side, 0, f.z * fwd + r.z * side);
      const L = d.length();
      if (L > 1e-6) {
        const ux = d.x / L, uz = d.z / L, want = pace * dt;   // WALK_CLIMB_472: the way he presses, before the walls turn it
        d.multiplyScalar(want / L);
        const hd = ent_walkSpiral(W.x, W.z, W.fy, d, dt * 1000);   // MESIBAH_WALK_488: on a winding stair, along it
        for (const r7 of ctx.shared.walkRail || []) r7.wall(W.x, W.z, W.fy, d);   // WALK_PAROCHET_800: הפרוכת עצמה - קיר
        moved = ent_walkerMove(d);
        if (Number.isFinite(hd) && Number.isFinite(W.yaw)) { const dy = Math.atan2(Math.sin(hd - W.yaw), Math.cos(hd - W.yaw)); W.yaw += dy * (1 - Math.exp(-dt * 1000 / 160)); }
        if (moved < want * 0.2) {   // held against a face
          W.pushT = (W.pushT || 0) + dt * 1000;
          if (W.pushT >= 330 && !ent_walkerHoly() && (ent_walkerClimb(ux, uz) || ent_walkerHop(ux, uz))) { W.pushT = 0; moved = 0.45; }   // WALK_HOP_212: no ledge to climb - a small object is hopped over
          else ent_walkerEdge(true, ux, uz, true, dt * 1000);   // WALK_EDGE_702
        } else { W.pushT = 0; ent_walkerEdge(false, ux, uz, true, dt * 1000); }
      }
    } else if (Math.abs(now - (W.floorAt || 0)) > 400) {   // standing: the floor under him taken again now and then (a door opened, a floor shown)
      W.floorAt = now;
      let y = ent_walkerFloor(W.x, W.z, W.fy + WALK_UP);
      // WALK_BURIED_603: ורצפה שמעל רגליו ומתחת לעיניו, באותו המקום - הוא בתוכה: עולה עליה (בבית המטבחיים ובבית המוקד ההולך עמד
      // בתוך הרצפה עד כתפיו)
      { const yb = ent_walkerFloor(W.x, W.z, W.fy + ent_wm.eye - 0.2); if (Number.isFinite(yb) && yb > W.fy + 0.3) y = yb; }
      if (Number.isFinite(y) && Math.abs(y - W.fy) > 0.01) W.fy = y;
      const ub = ent_walkerUnbury(W.x, W.z, W.fy);   // WALK_UNBURY_603: גם בעמידה
      if (ub != null) W.fy = ub;
    }
    // the eye follows the floor: up in about 60 ms, down in about 110 (never more than 0.4 under its height)
    const want = W.fy + W.eye, dy = want - W.ey;
    W.ey += dy * (1 - Math.exp(-(dt * 1000) / (dy > 0 ? 60 : 110)));
    if (W.ey < want - 0.4) W.ey = want - 0.4;
    // his figure and its walk
    const g = W.fig;
    if (g) {
      g.position.set(W.x, Math.max(W.ey - W.eye, W.fy), W.z);   // WALK_PIP_470: on the floor at once when he steps up (the eased eye left him under the step's edge for a frame)
      g.rotation.x = 0; g.rotation.y = W.yaw;   // (x - SCAN_702, M-009)
      W.walked += moved;
      const sw = moved > 1e-5 ? Math.sin(W.walked * 2.6) * 0.5 : 0;
      if (W.legs && W.legs.length === 2) { W.legs[0].rotation.x = sw; W.legs[1].rotation.x = -sw; W.arms[0].rotation.x = -sw * 0.7; W.arms[1].rotation.x = sw * 0.7; g.rotation.z = 0; }
      else if (W.gait) {   // WALK_GAIT_800: פוסע. פסיעה לכל 2.6 אמות (ובריצה יותר), ולא יותר משלוש וחצי בשנייה; כשעומד - הרגליים נעמדות; כשרק מסתובב - פסיעות קטנות במקום
        const rn = Math.max(0, Math.min(1, (dt > 0 ? moved / dt : 0) / 7 - 1.45)), go = moved > 1e-5 ? 1 : turn ? 0.32 : 0, ms = dt * 1000;
        W.gA = (W.gA || 0) + (go - (W.gA || 0)) * (1 - Math.exp(-ms / (go ? 80 : 120))); W.gR = (W.gR || 0) + (rn - (W.gR || 0)) * (1 - Math.exp(-ms / 160));
        if (go) W.gP = ((W.gP || 0) + (fwd < 0 ? -1 : 1) * (moved > 1e-5 ? Math.min(Math.PI * moved / (2.6 + 1.4 * W.gR), dt * Math.PI * (3.5 + 0.9 * W.gR)) : dt * 7)) % (Math.PI * 2);
        const ph = W.gP || 0; if (g.visible) W.gait.set(ph, go || W.gA > 0.02 ? W.gA : 0, W.gR);
        g.position.y -= 0.07 * W.gA * Math.sin(ph) * Math.sin(ph); g.rotation.z = 0.022 * W.gA * Math.sin(ph);
      } else g.rotation.z = sw * 0.04;   // WALKER_LEVI_471: one figure - a slight sway from side to side with each step
      W.cone.rotation.x = -W.pitch;
    }
    try { ent_walkerDoors(dt); } catch (_) {}   // WALK_DOORS_800
    try { ent_walkLeaves(); } catch (_) {}   // WALK_LEAF_701
    ent_walkerCam(false);
    if (moved > 0 || turn) cam_decideSoon(400);
  }
  // WALK_PLACE_471 (the user, 1.12.2026 17:34: "אחרי שאני הולך איתו ולוחץ על מתג אחר הוא נתקע"; 17:38, "ב" - the walker goes to the
  // place, and the walk goes on from there): a place's or a view's button pressed in walk mode flew to its view, and at the flight's end
  // the walker took the eye back at once - the view "stuck" on him where he was. Now the walk ends for the flight, and at its end it
  // starts again from that view: the walker on the floor before the place looked at, as when the walk is started from a view (below).
  // A flight the user stops himself (a drag) does not start it again. ctx.shared.walkMode.flyAway (70-ui.js fly, in walk mode)
  function ent_walkFlyAway(pos, target, dur, opts) {
    const was = ent_wm.on;
    if (was) ent_walkModeSet(false);
    flyTo(pos, target, dur, opts);
    ent_wm.resume = was;
  }
  function ent_walkViewStart(p, q) {   // WALK_VIEW_472: the walk's own start of the view the eye stands at, or null
    const F = (ctx && ctx.shared && ctx.shared.flyPoints) || {}, V = Object.keys(F).map((k) => F[k]);
    // SCAN_702 (A-010, A-011, A-012): גם מקום של התפריט (tg, cam) יכול לומר איפה מתחילה ההליכה ממנו - walk, מספרים או פונקציה (70-ui.js: ctx.shared.walkPlaces)
    for (const it of (ctx && ctx.shared && ctx.shared.walkPlaces) || []) { const r = (v) => (typeof v === "function" ? v() : v); try { V.push({ pos: r(it.cam), target: r(it.tg), walk: r(it.walk) }); } catch (_) {} }
    for (const w of V) {
      if (!w || !Array.isArray(w.walk) || !Array.isArray(w.pos) || !Array.isArray(w.target)) continue;
      // WARP_487: the view's numbers are the house's own; the eye stands where they are shown (ctx.shared.warpP), and so does the walk
      const wp = typeof ctx.shared.warpP === "function" ? ctx.shared.warpP : null, P = wp ? wp(w.pos) : w.pos, T = wp ? wp(w.target) : w.target;
      if (Math.hypot(p.x - P[0], p.y - P[1], p.z - P[2]) < 4 && Math.hypot(q.x - T[0], q.y - T[1], q.z - T[2]) < 4) {
        if (!wp) return w.walk;
        const a = wp([w.walk[0], 0, w.walk[1]]);
        return [a[0], a[2]].concat(w.walk.slice(2));
      }
    }
    // THRONE_WALK_800: חדר שההליכה מתחילה בתוכו כשמביטים אליו (ctx.shared.walkRooms: box - x0, x1, z0, z1, y0, y1; at - x, z, כיוון, גובה)
    for (const r of (ctx && ctx.shared && ctx.shared.walkRooms) || []) { const b = r.box; if (q.x > b[0] && q.x < b[1] && q.z > b[2] && q.z < b[3] && q.y > b[4] && q.y < b[5]) return r.at; }
    return null;
  }
  // WALK_START_483 (the City of David, now that its houses are the walker's - WALK_CITY_483, WALK_BARRIER_483): the walk began under the
  // point the view looks at, as it is - inside a house (he then walked out through its wall, from within), or, when the view's point
  // hung over the lower city (a pan keeps the target's height), on a roof. Where a thing never stood upon (userData.walkBarrier: a house,
  // its roof, a fence) is over or under the start, he starts on the nearest spot that is free of one - the lane beside it: rings of an
  // amah round the start, twelve ways each, to 16 amot. A spot is taken when the floor seen from above there is no barrier and no more
  // than 8 amot off his own, goes on (within a step) 0.6 to four sides, and is not a high thing's top (nothing free of a barrier 3 amot
  // round it lies more than 4.2 under it - the city's wall, a tower). Elsewhere - no barrier over or under him, as everywhere in Beit
  // Sheni and in the Temple's own courts - nothing changes. Returns [x, z, fy], or null to keep the start
  function ent_walkStartFree(x, z, fy) {
    if (!Number.isFinite(fy)) return null;
    const list = ent_solids("floor"), ray = new Raycaster(), o = new Vector3();
    const top = (sx, sz) => { ray.set(o.set(sx, fy + 40, sz), CAM_DOWN); ray.near = 0; ray.far = 80; try { return ent_intersect.first(ray, list); } catch (_) { return null; } };
    const bar = (h) => !!(h && h.object && h.object.userData && h.object.userData.walkBarrier);
    if (!bar(top(x, z))) return null;
    for (let r = 1; r <= 16; r++) for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6 + r * 0.26, sx = x + Math.sin(a) * r, sz = z + Math.cos(a) * r, h = top(sx, sz);
      if (!h || bar(h) || Math.abs(h.point.y - fy) > 8) continue;
      let ok = true;
      for (const [dx, dz] of [[0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]) { const g = top(sx + dx, sz + dz); if (!g || bar(g) || Math.abs(g.point.y - h.point.y) > WALK_UP) { ok = false; break; } }
      for (let j = 0; ok && j < 8; j++) { const g = top(sx + Math.sin(j * Math.PI / 4) * 3, sz + Math.cos(j * Math.PI / 4) * 3); if (g && !bar(g) && g.point.y < h.point.y - 4.2) ok = false; }
      if (ok) return [sx, sz, h.point.y];
    }
    return null;
  }
  // WALK_ENTER_800 (יוני, 29.12.2026: ״תקע... במעבר למצב הליכה״): חיפוש המקום שבו עומד ההולך שולח מאות קרניים, ובזמן הזה דבר אינו זז - תיבות הגופים נשאלות פעם אחת (hold), וקרני הרצפה
  // שואלות רק את מי שבמשבצת שלהן (DOWN_GRID_800). אותו מקום, בפחות זמן
  function ent_walkModeSet(on) { ent_intersect.hold(true); try { ent_walkModeSet0(on); } finally { ent_intersect.hold(false); } }
  function ent_walkModeSet0(on) {
    on = !!on;
    ent_wm.resume = false;   // WALK_PLACE_471: a walk set on or off by hand - no flight's walk after it
    if (on === ent_wm.on) return;
    ent_wm.on = on;
    if (!on && ent_wr.fov) { camera.fov = ent_wr.fov; ent_wr.fov = 0; camera.updateProjectionMatrix(); }   // ROOM_FOV_800: מי שיצא ממצב הליכה בתוך חדר - הזווית חוזרת לרגיל
    // WALK_AFTER_DEMO_702 (בדיקת ההליכה מכל המקומות שבתפריט, 29.12.2026): מי שלחץ על ״מצב הליכה״ בזמן הדגמה - ההדגמה נעצרה, אבל ״רצה הדגמה״ נזכר עוד ארבע עשיריות שנייה (ent_idleStride),
    // וההליכה שזה עתה נדלקה נכבתה מיד, וצריך היה ללחוץ שוב. עכשיו זה נבדק מחדש ברגע ההדלקה
    if (on) { try { ent_idle.busyAt = -1e9; ent_idle.busy = false; } catch (_) {} }
    try { ent_walkLeavesBack(); } catch (_) {}   // WALK_LEAF_701
    ent_wm.leap = null; ent_wm.gA = ent_wm.gR = 0; if (ent_wm.gait) ent_wm.gait.set(0, 0, 0);   // WALK_LEAP_800, WALK_GAIT_800
    ent_wm.rail = ent_wm.railQ = null; try { for (const r7 of (ctx && ctx.shared && ctx.shared.walkRail) || []) r7.off(); } catch (_) {}   // WALK_RAIL_800
    if (ctx && ctx.shared && !ctx.shared.walkerAt) ctx.shared.walkerAt = () => (ent_wm.on ? [ent_wm.x, ent_wm.fy, ent_wm.z] : null);   // WALK_DOORS_800
    const p = camera.position, q = controls.target;
    // nothing of a move begun before (or kept while he walked) goes on after: the wheel's zoom, a lift, the arrows' glide, the controls' own
    try { ent_zoom.pending = 0; ent_zoom.held = false; } catch (_) {}
    Object.assign(ent_lift, { up: false, down: false, upTo: 0, downTo: 0, v: 0, pending: 0 });
    Object.assign(ent_walk, { fwd: false, back: false, left: false, right: false, fwdTo: 0, backTo: 0, v: 0, vs: 0 });
    if (on) {
      // WALK_FLYEND_800: מי שלוחץ על ״הליכה״ בזמן שהמבט עוד טס אל המקום שבחר - ההליכה מתחילה במקום עצמו, ולא באמצע הדרך אליו
      if (flyAnim) { camera.position.copy(flyAnim.p1); controls.target.copy(flyAnim.c1); ent_wm.wheeled = false; cam_flyStop(); }
      // where he stands: the floor under the point the view looks at (else under the eye); facing away from the eye
      const v = cam.tmp.copy(q).sub(p); v.y = 0;
      if (v.lengthSq() < 1e-6) v.set(1, 0, 0);
      v.normalize();
      let yaw = Math.atan2(v.x, v.z), pitch = -0.08;
      let x = q.x, z = q.z, fy = ent_walkerFloor(q.x, q.z, q.y + 1.2);
      // WALK_VIEW_472 (the user, 1.12.2026 21:15, "4. כן": from the view "העזרה" of Beit Sheni he started in the pocket by the walk to the
      // yesod; he starts in the open court before the altar): a view of ctx.shared.flyPoints may say where the walk starts from it -
      // walk: [x, z, yaw] - while the eye still stands at that view (a few amot of slack: the flight's end, the camera's own corrections)
      const vw = ent_walkViewStart(p, q), vwY = vw ? ent_walkerFloor(vw[0], vw[1], vw[3] != null ? vw[3] : q.y + 3) : NaN;   // vw[3]: הגובה שממנו מחפשים את הרצפה, כשהמבט מכוון מתחת לה (WALK_BATH_702)
      if (vw && Number.isFinite(vwY)) { x = vw[0]; z = vw[1]; fy = vwY; yaw = vw[2]; if (vw[4] != null) pitch = vw[4]; }   // vw[4]: מבטו למעלה או למטה (SCAN_702, A-012)
      // WALK_START_470 (the scan: from the first view - the house's middle under it - he started inside the closed house): from far off
      // (90 amot and more) he starts before what the view looks at - on the first floor with no roof over it, from the view's point toward
      // the eye - facing it; from near, under the view's point as before
      // WALK_UNDER_470 (the scan of 1.12.2026: from the place "המזבח" of Beit Sheni, 85 amot off, he started under the ramp's head - inside
      // the altar's structure, the eye behind him one amah from the ramp): from near too, when the floor under the view's point has a roof
      // over it and the eye has none (the view looks from outside at a point under a ramp or an overhang), he starts as from far - on the
      // first open floor toward the eye. An eye inside a house (its rooms seen from within) - under the view's point, as before
      const under = !vw && p.distanceTo(q) <= 90 && Number.isFinite(fy) && ent_roofed(new Vector3(q.x, fy + ent_wm.eye, q.z)) && !ent_roofed(p);
      // WALK_SEEN_484 (a report passed on by the user, 5.12.2026 19:54: "כשמפעילים הליכה בהקטנה הענין מסתבך"): found - the view made small
      // with the wheel (the zoom keeps the point under the cursor, so the view's point - the orbit's own target - drifts: after 25
      // notches it lay on the Mount's floor 150 amot behind the House, hidden by it), then the walk button: he started under that
      // hidden point, in a far corner of the Mount, facing a wall - not at what the picture's middle shows. Now, from far (90 amot and
      // more), in a view zoomed by the wheel since the last flight (ent_wm.wheeled - a view as a flight left it keeps its own point: the
      // check of every place's view, 228 of them, showed six whose point stands 40 amot and more behind what the ray meets first - a
      // gate seen over its ramp, the chel, the Mount of Olives - and they start where they did): the first thing the middle of the picture shows (a ray from the eye through the view's point, on the solids and on
      // the walk's own - the City of David); when it lies more than 40 amot (level) from the view's point, that point is not what is
      // seen and is left: inside the Temple Mount he starts at the house's own start of a walk (ctx.shared.walkHome [x, z, yaw] - the
      // open court before the altar, facing the House), and outside it on the lowest open ground that goes on (three samples within
      // WALK_UP), from what is seen toward the eye, within 60 amot - facing it. A view whose point is what is seen: as before.
      let seenStart = false;
      if (ent_wm.wheeled && !(vw && Number.isFinite(vwY)) && p.distanceTo(q) > 90) {
        try {
          const ray = ent_look.ray || (ent_look.ray = new Raycaster()), dirS = new Vector3().subVectors(q, p).normalize();
          ray.camera = camera; ray.set(p, dirS); ray.near = 0.5; ray.far = 8000;
          const hA = ent_intersect.first(ray, ent_solids(false)), wOnly = ent_solids("walkOnly"), hB = wOnly.length ? ent_intersect.first(ray, wOnly) : null;
          const hS = hA && hB ? (hA.distance <= hB.distance ? hA : hB) : hA || hB;
          if (hS && Math.hypot(hS.point.x - q.x, hS.point.z - q.z) > 40) {
            const S = (ctx && ctx.shared) || {}, sx0 = hS.point.x, sz0 = hS.point.z, inMount = typeof S.harHabayitHas === "function" ? S.harHabayitHas(sx0, sz0) : true, H0 = S.walkHome;
            if (inMount && Array.isArray(H0)) {
              const hy = ent_walkerFloor(H0[0], H0[1], 400);
              if (Number.isFinite(hy)) { x = H0[0]; z = H0[1]; fy = hy; yaw = H0[2]; seenStart = true; }
            } else if (!inMount) {
              const hx = p.x - sx0, hz = p.z - sz0, hl = Math.hypot(hx, hz) || 1, ys = [];
              for (let d = 0; d <= 60; d += 2.5) { const sx = sx0 + (hx / hl) * d, sz = sz0 + (hz / hl) * d; ys.push([ent_walkerFloor(sx, sz, 400), sx, sz]); }
              let low = Infinity;
              for (let i = 0; i + 2 < ys.length; i++) { const a = ys[i][0], b = ys[i + 1][0], c = ys[i + 2][0]; if (Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && Math.max(a, b, c) - Math.min(a, b, c) <= WALK_UP && a < low) low = a; }
              for (const [y, sx, sz] of ys) if (Number.isFinite(y) && y <= low + WALK_UP && ent_walkOpen(sx, y, sz)) { x = sx; z = sz; fy = y; seenStart = true; break; }
            }
          }
        } catch (_) {}
      }
      if (!seenStart && !(vw && Number.isFinite(vwY)) && (p.distanceTo(q) > 90 || under)) {
        const hx = p.x - q.x, hz = p.z - q.z, hl = Math.hypot(hx, hz) || 1, at = new Vector3();
        let d0 = -1;
        for (let d = 0; d <= 70; d += 2.5) {
          const sx = q.x + (hx / hl) * d, sz = q.z + (hz / hl) * d, y = ent_walkerFloor(sx, sz, q.y + 1.2);
          if (!Number.isFinite(y)) continue;
          if (ent_walkOpen(sx, y, sz)) { x = sx; z = sz; fy = y; d0 = d; break; }   // WALK_SKY_470
        }
        // WALK_DOWN_470 (the scan of 1.12.2026: from the far view of "מזבח הנחושת" he started on the altar's ledge, six amot over the
        // court): when the view's point itself stands on an open floor raised over the ground before it (the altar's top, its ledges), he
        // starts on that ground - the first point out from there whose floor is within WALK_UP of the lowest floor that goes on (three
        // samples, five amot, within WALK_UP: not a pit) in the next thirty amot toward the eye; and the fourteen amot further out keep to
        // that floor (WALK_UP, not 8). Out of a roofed house (d0 > 0, the threshold first) - as before
        let tol = 8;
        if (d0 === 0) {
          tol = WALK_UP;
          const ys = [];
          for (let d = 0; d <= 30; d += 2.5) { const sx = q.x + (hx / hl) * d, sz = q.z + (hz / hl) * d; ys.push([d, ent_walkerFloor(sx, sz, q.y + 1.2), sx, sz]); }
          let low = Infinity;
          for (let i = 0; i + 2 < ys.length; i++) {
            const a = ys[i][1], b = ys[i + 1][1], c = ys[i + 2][1];
            if (Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && Math.max(a, b, c) - Math.min(a, b, c) <= WALK_UP && a < low) low = a;
          }
          if (fy > low + WALK_UP) {
            for (const [d, y, sx, sz] of ys) {
              if (Number.isFinite(y) && y <= low + WALK_UP && ent_walkOpen(sx, y, sz)) { x = sx; z = sz; fy = y; d0 = d; break; }   // WALK_SKY_470
            }
          }
        }
        // and some fourteen amot further out, where the floor goes on - the house before him, not its wall at his nose (the first open
        // floor is often the threshold itself)
        for (let d = d0 + 14; d0 >= 0 && d > d0; d -= 2) {
          const sx = q.x + (hx / hl) * d, sz = q.z + (hz / hl) * d, y = ent_walkerFloor(sx, sz, q.y + 1.2);
          if (Number.isFinite(y) && Math.abs(y - fy) < tol && ent_walkOpen(sx, y, sz)) { x = sx; z = sz; fy = y; break; }   // WALK_SKY_470
        }
      }
      if (!Number.isFinite(fy)) { x = p.x; z = p.z; fy = ent_walkerFloor(p.x, p.z, p.y); }
      if (!Number.isFinite(fy)) fy = Math.max(0, q.y);
      { const st = ent_walkStartFree(x, z, fy); if (st) { x = st[0]; z = st[1]; fy = st[2]; } }   // WALK_START_483: not in a house, not on its roof
      // WALK_BURIED_603 (יוני, 14.12.2026, עם תמונה מבית המוקד בבית שני - ההולך שקוע עד כתפיו ברצפה: ״מצב הליכה לאורך כל הלשכה - באמת
      // בדקת את זה?״): מבט שנקודת המבט שלו נמוכה מן הרצפה (בבית המוקד: הרצפה בגובה 16, ומתחתיה המילוי של העזרה בגובה 13.35) - הרצפה
      // נמצאה מתחת לנקודה, וההולך יצא לדרך בתוך הרצפה, ולא יכול היה לעלות ממנה (מדרגה של יותר מ־WALK_UP). רצפה שמעל רגליו ומתחת לעיניו
      // באותו המקום - אין אדם עומד כך: הוא עומד עליה
      for (let k = 0; k < 4 && Number.isFinite(fy); k++) {
        const y2 = ent_walkerFloor(x, z, fy + ent_wm.eye - 0.2);
        if (!(Number.isFinite(y2) && y2 > fy + 0.3)) break;
        fy = y2;
      }
      // WALK_EDGE_702: לא מתחת לריצוף ולא בתוך כבש (״שתי הסנהדראות הקטנות״, ״הכבש הגדול״: נקודת המבט נמוכה מן הרצפה שנראית, וההולך יצא לדרך בחלל שתחתיה) -
      // כשהעין מעל פני רצפה פתוחה, עד שש אמות וחצי מעל רגליו - הוא עומד עליה; ולא על ראש חפץ (ent_walkStartFit)
      if (Number.isFinite(fy)) { const yT = ent_walkerFloor(x, z, fy + 6.5); if (Number.isFinite(yT) && yT > fy + WALK_UP && p.y > yT + 2 && ent_walkOpen(x, yT, z)) { ent_walkerNear(x, z, yT, 1); if (ent_walkerClear(x, z, yT) && !ent_walkerBarrier(x, z, yT)) fy = yT; } }
      try { const st = ent_walkStartFit(x, z, fy, p.x, p.z); if (st) { x = st[0]; z = st[1]; fy = st[2]; if (st[3] != null) yaw = st[3]; } } catch (_) {}
      ent_we.edge = ent_we.pocket = null;
      Object.assign(ent_wm, { x, z, fy, ey: fy + ent_wm.eye, yaw, pitch, walked: 0, turnL: false, turnR: false, run: false, drag: null, tight: false });
      ent_walkerFig(); ent_wm.out = null;   // KOHEN_ZONE_603: בכל כניסה למצב הליכה - נקבע מחדש לפי המקום
      controls.enabled = false;
      ent_walkerPip(true);
      ent_walkerView(ent_wm.view);
    } else {
      ent_walk.fwd = ent_walk.back = ent_walk.left = ent_walk.right = false;
      ent_wm.turnL = ent_wm.turnR = false;
      ent_wm.drag = null;
      if (ent_wm.fig) ent_wm.fig.visible = false;
      ent_walkerPip(false);
      // the view stays where it was, turning about the place where he stood
      { const f = ent_walkerDir(ent_wv.a, 0), k = Math.max(8, (controls.minDistance || 0) + 1); q.set(p.x + f.x * k, p.y - 0.8, p.z + f.z * k); }   // (the eye stays where it was - his, or the one behind him; the target past the controls' least distance)
      controls.enabled = true;
      cam.lookLock = false;
      cam_killInertia();
      controls.update();
      cam_decide();
    }
    try { document.documentElement.classList.toggle("tm-walk", on); } catch (_) {}
    if (ctx && ctx.shared && ctx.shared.walkMode) ctx.shared.walkMode.on = on;
    if (ctx && ctx.shared && typeof ctx.shared.xcardWalk === "function") { try { ctx.shared.xcardWalk(on); } catch (_) {} }   // WALK_CARD_470: the open card off the walker's side
    //@@slot ent_walkModeSet
  }
  // VR_470 (the user, 1.12.2026: "צריך להתאים לVR"; "אולי ברירת מחדל כבוי - ורק עם הרשאה בתפריט מסך הבחירה נדלק"; "6. כן" - and where
  // Otzaria has no VR, only in the HTML for viewing without Otzaria): EXPERIMENTAL VR. Nothing of it runs unless the choice screen's switch
  // allows it (localStorage "tm.vr.allow", unified/shell.html) and the browser offers an immersive VR session (WebXR) - then the button 🥽
  // stands in the nav box. In VR the viewer stands where the walker stands (walk mode's floor and heading, ent_wm): the headset's own
  // height and turning on top of it, in amot (the rig scaled by 1 / 0.48 - the amah of 48 cm); the left stick walks (on the floor, up steps,
  // along walls - as the walker), the right stick turns by 30 degrees. Leaving VR - back to the screen as it was. Untested on a headset here.
  var ent_xr = { on: false, rig: null, session: null, supported: null, snapT: 0, camParent: null, camPos: new Vector3(), camQuat: new Quaternion(), tgt: new Vector3(), near: 0.1 };
  function ent_vrAllowed() { try { return localStorage.getItem("tm.vr.allow") === "1"; } catch (_) { return false; } }
  function ent_vrCheck() {   // the browser's answer - asked again until it is "yes" (VR_BTN_471: a headset connected after the first press is found)
    if (ent_xr.supported === true) return Promise.resolve(true);
    const xr = navigator.xr;
    if (!xr || typeof xr.isSessionSupported !== "function") { ent_xr.supported = false; return Promise.resolve(false); }
    return xr.isSessionSupported("immersive-vr").then((ok) => (ent_xr.supported = !!ok), () => (ent_xr.supported = false));
  }
  function ent_xrPlace() {   // the rig on the walker's floor, turned to his heading (the headset looks along -z: half a turn)
    const r = ent_xr.rig;
    if (!r) return;
    r.position.set(ent_wm.x, ent_wm.fy, ent_wm.z);
    r.rotation.set(0, ent_wm.yaw + Math.PI, 0);
    r.updateMatrixWorld(true);
  }
  async function ent_vrStart() {
    if (ent_xr.on || !ent_vrAllowed() || !(await ent_vrCheck())) return false;
    let session = null;
    try { session = await navigator.xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor", "bounded-floor"] }); } catch (e) { console.warn("[vr] no session:", e && e.message); return false; }
    if (flyAnim) cam_flyStop();
    if (!ent_wm.on) ent_walkModeSet(true);
    if (ent_wm.fig) ent_wm.fig.visible = false;
    ent_walkerPip(false);
    ent_xr.camParent = camera.parent; ent_xr.camPos.copy(camera.position); ent_xr.camQuat.copy(camera.quaternion); ent_xr.tgt.copy(controls.target); ent_xr.near = camera.near;
    const rig = ent_xr.rig || (ent_xr.rig = new Group());
    rig.name = "tm-vr-rig";
    scene.add(rig);
    rig.add(camera);
    camera.position.set(0, 0, 0); camera.quaternion.identity();
    camera.near = 0.05; camera.updateProjectionMatrix();
    rig.scale.setScalar(1 / 0.48);
    ent_xrPlace();
    try { if (ent_hq.on) ent_hq.set(false, false); } catch (_) {}
    renderer.xr.enabled = true;
    try { renderer.xr.setReferenceSpaceType("local-floor"); } catch (_) {}
    try { await renderer.xr.setSession(session); } catch (e) { console.warn("[vr] the session did not start:", e && e.message); ent_vrEnded(); return false; }
    ent_xr.session = session;
    ent_xr.on = true;
    session.addEventListener("end", ent_vrEnded);
    try { document.documentElement.classList.add("tm-vr"); } catch (_) {}
    return true;
  }
  function ent_vrEnded() {
    ent_xr.on = false;
    ent_xr.session = null;
    renderer.xr.enabled = false;
    if (ent_xr.rig) { (ent_xr.camParent || scene).add(camera); scene.remove(ent_xr.rig); }
    camera.position.copy(ent_xr.camPos); camera.quaternion.copy(ent_xr.camQuat); controls.target.copy(ent_xr.tgt);
    camera.near = ent_xr.near || 0.1; camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    try { document.documentElement.classList.remove("tm-vr"); } catch (_) {}
    if (ent_wm.on) { ent_walkerPip(true); ent_walkerView(ent_wm.view); }
  }
  function ent_xrStep() {   // the sticks: the left walks along the head's heading, the right turns by 30 degrees
    const s = ent_xr.session;
    if (!s) return;
    let mx = 0, mz = 0, turn = 0;
    for (const src of s.inputSources || []) {
      const gp = src.gamepad;
      if (!gp || !gp.axes || !gp.axes.length) continue;
      const ax = gp.axes.length >= 4 ? [gp.axes[2], gp.axes[3]] : [gp.axes[0], gp.axes[1] || 0];
      if (src.handedness === "right") turn = ax[0]; else { mx = ax[0]; mz = ax[1]; }
    }
    const now = performance.now(), dt = Math.min(50, ent_view.dt) / 1000;
    if (Math.abs(turn) > 0.7 && now - ent_xr.snapT > 350) { ent_xr.snapT = now; ent_wm.yaw -= Math.sign(turn) * (Math.PI / 6); }
    if (ent_wm.hop) ent_walkerHopStep(dt);   // WALK_HOP_212: a hop under way ends in VR too
    else if (Math.hypot(mx, mz) > 0.15) {
      const head = renderer.xr.getCamera(), f = ent_wv.a;
      head.getWorldDirection(f); f.y = 0;
      if (f.lengthSq() > 1e-6) {
        f.normalize();
        const r = ent_wv.b.set(-f.z, 0, f.x), pace = WALK_PACE * Math.min(1, Math.hypot(mx, mz));
        const d = ent_wv.c.set(f.x * -mz + r.x * mx, 0, f.z * -mz + r.z * mx);
        const L = d.length();
        if (L > 1e-6) ent_walkerMove(d.multiplyScalar((pace * dt) / L));
      }
    } else if (Math.abs(now - (ent_wm.floorAt || 0)) > 400) {
      ent_wm.floorAt = now;
      const y = ent_walkerFloor(ent_wm.x, ent_wm.z, ent_wm.fy + WALK_UP);
      if (Number.isFinite(y)) ent_wm.fy = y;
    }
    ent_wm.ey = ent_wm.fy + ent_wm.eye;
    ent_xrPlace();
  }
  {   // walk mode's drag: the mouse or one finger turns him (left / right) and lifts or lowers his look (up / down)
    const el = renderer.domElement;
    el.addEventListener("pointerdown", (e) => {
      if (!ent_wm.on || e.button !== 0 || ent_load.loading) return;
      ent_wm.drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    }, true);
    el.addEventListener("pointermove", (e) => {
      const D = ent_wm.drag;
      if (!ent_wm.on || !D || e.pointerId !== D.id) return;
      const k = (2 * Math.PI) / Math.max(400, viewWH[0] || el.clientWidth || 1000);
      ent_wm.yaw -= (e.clientX - D.x) * k * 1.2;
      ent_wm.pitch = Math.max(-1.25, Math.min(1.1, ent_wm.pitch - (e.clientY - D.y) * k));
      D.x = e.clientX; D.y = e.clientY;
    }, true);
    const end = (e) => { if (ent_wm.drag && (!e || e.pointerId === ent_wm.drag.id)) ent_wm.drag = null; };
    el.addEventListener("pointerup", end, true);
    el.addEventListener("pointercancel", end, true);
    window.addEventListener("pointerup", end, true);
    // turning (← →, Q E), a side step (Ctrl + ← →, A D), running (Shift), the view (V)
    const TURN = { q: "turnL", e: "turnR", Q: "turnL", E: "turnR", "/": "turnL", "ק": "turnR" };
    window.addEventListener("keydown", (e) => {
      if (!ent_wm.on || e.altKey || e.metaKey) return;
      const t = e.target;
      if (t && t.nodeType === 1 && (/^(INPUT|TEXTAREA|SELECT)$/i.test(t.tagName || "") || t.isContentEditable)) return;
      ent_wm.run = !!e.shiftKey;
      // WALK_TURN_800 (יוני, 29.12.2026: ״תוכל להגדיר שרק במצב הליכה בשביל להסתובב ימינה או שמאלה לא יצטרכו את הכטרל?״): בהליכה חץ ימינה או שמאלה לבדו מסובב, ועם Ctrl -
      // צעד הצידה. מחוץ להליכה - כמו שקבע ב־25.11.2026 (ARROWS_441): חץ לבדו גורר, ועם Ctrl מסובב
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const cf = document.getElementById("tm-confirm");
        if (e.defaultPrevented || ent_load.loading || !ent_keyFree(document.activeElement) || !ent_keyFree(t) || (cf && cf.style.display === "flex")) return;
        const l = e.key === "ArrowLeft"; if (flyAnim) cam_flyStop();
        if (e.ctrlKey) { ent_walk[l ? "left" : "right"] = true; ent_wm.turnL = ent_wm.turnR = false; }
        else { ent_wm[l ? "turnL" : "turnR"] = true; ent_wm[l ? "turnR" : "turnL"] = false; }
        e.preventDefault(); e.stopImmediatePropagation(); return;
      }
      if (e.ctrlKey) return;
      if (TURN[e.key]) { ent_wm[TURN[e.key]] = true; e.preventDefault(); return; }
      if (e.key === "v" || e.key === "V" || e.key === "ה") { ent_walkerView(ent_wm.view === "third" ? "first" : "third"); e.preventDefault(); return; }
      if (e.key === "Home") { ent_walkerStraighten(); e.preventDefault(); return; }   // WALK_LEVEL_480
      if (e.key === "j" || e.key === "J" || e.key === "ח") { if (!e.repeat) ent_walkLeap(); e.preventDefault(); return; }   // WALK_LEAP_800
      if (e.key === "Escape") { ent_walkModeSet(false); e.preventDefault(); e.stopImmediatePropagation(); }   // (Esc ends walk mode, and nothing else)
    }, true);
    window.addEventListener("keyup", (e) => {
      ent_wm.run = !!e.shiftKey;
      if (e.key === "ArrowLeft") ent_wm.turnL = false;
      if (e.key === "ArrowRight") ent_wm.turnR = false;
      if (TURN[e.key]) ent_wm[TURN[e.key]] = false;
      if (e.key === "Control") ent_walk.left = ent_walk.right = false;   // WALK_TURN_800
    }, true);
    window.addEventListener("blur", () => { ent_wm.turnL = ent_wm.turnR = false; });   // WALK_TURN_800: החלון איבד את המקלדת כשהמקש לחוץ - לא ממשיכים להסתובב
    window.addEventListener("resize", () => { if (ent_wm.on) { ent_walkerPipSize(); ent_walkerPadPlace(); } });
  }
  //@@slot after-ent_walkModeSet-note
  var ent_sec = { on: false, axis: "z", v: 0, plane: new Plane(new Vector3(0, 0, -1), 0), sides: new Map(), key: "", capKey: "", capT: 0, caps: new Set(), capMat: new Map(), capOf: new WeakMap() };   // SECTION_CAPS_502
  function ent_sectionMaterial(m) {
    if (!m || m.isShaderMaterial || m.isSpriteMaterial) return;
    const P = ent_sec.plane;
    if (m.clippingPlanes && m.clippingPlanes.length === 1 && m.clippingPlanes[0] === P) return;
    //@@slot ent_sectionApply-note-2
    if (!ent_sec.sides.has(m)) ent_sec.sides.set(m, m.clippingPlanes && m.clippingPlanes.length ? FrontSide : m.side);
    m.clippingPlanes = [P];
    m.clipShadows = true;
    m.side = DoubleSide;
    m.needsUpdate = true;
  }
  // SECTION_CAPS_502 (יוני, 10.12.2026 19:29: ״כותל התא לא יכול גלוי (לא ניכר שהוא כותל) צריך לסגור אותו תמיד!״): until now a wall the
  // section cut showed as an empty shell (its inner faces, DoubleSide) - now every box the plane goes through gets a lid on the cut: a
  // quad of its cross-section, a child of the box (so it is shown and hidden with it), a hundredth of an amah on the kept side, in the
  // box's own material a little darker (so the cut reads as a cut). Only plain opaque boxes (BoxGeometry, not instanced, not transparent,
  // no clipping of their own - the holes cut by planes stay open); built when the plane moves and for boxes that appear while it is on
  // (ent_sectionApply), removed when the section goes off
  // CAP_TIER_502 (סריקת Fable, 10.12.2026: ״כתם שחור מנוקד״ בתא, בחתך): קופסה קטנה שבתוך קופסה גדולה - פתח שבתוך כותל - נתנה מכסה
  // באותו המישור של מכסה הכותל, והשניים נלחמו זה בזה. עתה לכל מכסה דרגה לפי שטחו: הקטן קודם (דוחפים אותו מעט יותר אל העין)
  // (CAP_ANY_502: התנאים נבדקים בכל קריאה, ורק השכפול נשמר. עד כאן נשמר גם ״אין״ לכל דרגה, ודרגה שנבדקה בזמן שהחומר היה שקוף
  // נתנה מכסה בלי חומר - והציור נפל)
  function ent_capMat(m, tier) {
    tier = tier | 0;
    if (!(m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshBasicMaterial) &&
      !m.transparent && m.opacity >= 1 && m.visible !== false && m.depthTest !== false && !m.wireframe)) return null;
    let mm = ent_sec.capMat.get(m);
    if (!mm) { mm = []; mm.k = (ent_sec.capMatN = (ent_sec.capMatN || 0) + 1) % 4; ent_sec.capMat.set(m, mm); }
    let c = mm[tier];
    if (!c) {
      c = m.clone();
      if (c.color) c.color.multiplyScalar(0.8);
      c.side = DoubleSide;
      c.vertexColors = false;   // CAP_COLOR_603: למכסה אין צבע קודקודים. חומר שצבוע לפי קודקודים (קורות היציע, בגדי הדמויות) נתן מכסה שחור.
      // CAP_TIER_502; CAP_ANY_502: ובתוך הדרגה - קפיצה קטנה לכל חומר (0-3), כדי ששני גופים חופפים מחומרים שונים לא יילחמו זה בזה
      c.polygonOffset = true; c.polygonOffsetFactor = -1; c.polygonOffsetUnits = -1 - 4 * tier - mm.k;
      c.userData = Object.assign({}, c.userData, { __secCap: true });
      mm[tier] = c;
    }
    return c;
  }
  // (the scan of 10.12.2026, 1-3: the state is kept beside the mesh, in ent_sec.capOf - nothing written on its userData, which the
  // batches (BATCH_R15) compare and clone() copies through JSON; a part drawn in a batch (its layer moved away) gets no lid; the lids are
  // built for ent_sec.capKey, which follows the plane a fifth of a second after it stops - while it moves they are hidden)
  // CAP_ANY_502 (יוני, 10.12.2026 21:50-21:52: ״רואים את כל הבית פתאום מכוסה... רצפת הבית מיושרת או משופעת... צריך לבדוק״; ״כל מקום
  // שיש חתך ויש כותל, הכותל צריך להיות סגור״): עד כאן נסגרה רק קופסה פשוטה שהמישור ניצב לה. עתה:
  // (1) כל גוף סגור אחר (כותל משוך עם פתחים, טריז הרצפה המשופעת, עמוד, קופסה נטויה): צורת החתך שלו מחושבת מן המשולשים - הקטעים שהמישור
  //     חותך בהם, מחוברים ללולאות; לולאה שבתוך לולאה היא חור (פתח שבכותל נשאר פתוח). גוף שאינו סגור (לולאה שאינה נסגרת) - בלי מכסה;
  // (2) חלק קטן שמצויר באיחוד (BATCH_R15): המכסה שלו נתלה על מש האיחוד, במקום החלק, ולא עליו (כדי שהאיחוד לא יתבטל);
  // (3) גוף שזז או שהשתנה (דלת בהדגמה, הרצפה המשופעת) - המכסה שלו נבנה מחדש;
  // (4) מש של העתקים (עמודים, קורות) - כל העתק לחוד
  var ent_capPn = new Vector3();
  function ent_capSig(o) { const e = o.matrixWorld.elements; return e[0] + e[1] * 3 + e[2] * 5 + e[4] * 7 + e[5] * 11 + e[6] * 13 + e[8] * 17 + e[9] * 19 + e[10] * 23 + e[12] * 29 + e[13] * 31 + e[14] * 37 + (o.isInstancedMesh ? o.instanceMatrix.version * 41 + o.count * 43 : 0); }
  // צורת החתך של גוף סגור במישור lp (במערכת של הגוף): { tris - משולשים בשני ממדים, על בסיס המישור; area; u, w - הבסיס }, או null
  function ent_capSection(g, lp) {
    const PA = g.attributes && g.attributes.position;
    if (!PA || PA.itemSize !== 3 || (g.morphAttributes && Object.keys(g.morphAttributes).some((q) => g.morphAttributes[q].length))) return null;
    const I = g.index, nV = PA.count, nT = Math.floor((I ? I.count : nV) / 3);
    if (!nT || nT > 60000) return null;
    const n = lp.normal, c = lp.constant, d = new Float64Array(nV);
    let dmin = Infinity, dmax = -Infinity;
    for (let v = 0; v < nV; v++) { let q = n.x * PA.getX(v) + n.y * PA.getY(v) + n.z * PA.getZ(v) + c; if (dmin > q) dmin = q; if (dmax < q) dmax = q; if (Math.abs(q) < 1e-7) q = 1e-7; d[v] = q; }
    if (dmax < 1e-3 || dmin > -1e-3) return null;   // המישור אינו עובר בו
    // בסיס המישור
    const u = Math.abs(n.x) < 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
    u.sub(n.clone().multiplyScalar(u.dot(n))).normalize();
    const w = new Vector3().crossVectors(n, u);
    // הנקודה שבה צלע חוצה את המישור: מחושבת תמיד מאותו הקצה (הנמוך ב־x, y, z), כדי ששני המשולשים של צלע אחת ייתנו נקודה אחת בדיוק
    const xp = (a, b) => {
      const ax = PA.getX(a), ay = PA.getY(a), az = PA.getZ(a), bx = PA.getX(b), by = PA.getY(b), bz = PA.getZ(b);
      if (ax > bx || (ax === bx && (ay > by || (ay === by && az > bz)))) return xp(b, a);
      const t = d[a] / (d[a] - d[b]), X = ax + (bx - ax) * t, Y = ay + (by - ay) * t, Z = az + (bz - az) * t;
      return [X * u.x + Y * u.y + Z * u.z, X * w.x + Y * w.y + Z * w.z];
    };
    const pts = [], keyOf = new Map(), adj = [];
    const vid = (p) => { const k = p[0].toFixed(5) + "," + p[1].toFixed(5); let i = keyOf.get(k); if (i === undefined) { i = pts.length; keyOf.set(k, i); pts.push(p); adj.push([]); } return i; };
    const segs = [];
    for (let t = 0; t < nT; t++) {
      const A = I ? I.getX(3 * t) : 3 * t, B = I ? I.getX(3 * t + 1) : 3 * t + 1, C = I ? I.getX(3 * t + 2) : 3 * t + 2;
      const sa = d[A] > 0, sb = d[B] > 0, sc = d[C] > 0;
      if (sa === sb && sb === sc) continue;
      let L0, L1, L2;
      if (sa !== sb && sa !== sc) { L0 = A; L1 = B; L2 = C; } else if (sb !== sa && sb !== sc) { L0 = B; L1 = C; L2 = A; } else { L0 = C; L1 = A; L2 = B; }
      const i0 = vid(xp(L0, L1)), i1 = vid(xp(L0, L2));
      if (i0 === i1) continue;
      const si = segs.length; segs.push([i0, i1]); adj[i0].push(si); adj[i1].push(si);
      if (segs.length > 200000) return null;
    }
    if (!segs.length) return null;
    // הלולאות
    const used = new Uint8Array(segs.length), loops = [];
    for (let s0 = 0; s0 < segs.length; s0++) {
      if (used[s0]) continue;
      used[s0] = 1;
      const start = segs[s0][0], loop = [start];
      let cur = segs[s0][1], guard = 0;
      while (cur !== start) {
        loop.push(cur);
        let nx = -1;
        for (const si of adj[cur]) if (!used[si]) { nx = si; break; }
        if (nx < 0 || ++guard > 200000) return null;   // לא נסגרה - משטח פתוח: בלי מכסה
        used[nx] = 1;
        cur = segs[nx][0] === cur ? segs[nx][1] : segs[nx][0];
      }
      if (loop.length >= 3) loops.push(loop.map((i) => new Vector2(pts[i][0], pts[i][1])));
    }
    if (!loops.length) return null;
    const area2 = (L) => { let a = 0; for (let i = 0, j = L.length - 1; i < L.length; j = i++) a += (L[j].x - L[i].x) * (L[j].y + L[i].y); return a / 2; };
    const inside = (p, L) => { let r = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const a = L[i], b = L[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) r = !r; } return r; };
    const info = loops.map((L) => ({ L, A: Math.abs(area2(L)), depth: 0, holes: [], par: -1 })).filter((q) => q.A > 1e-6);
    info.sort((p, q) => q.A - p.A);
    for (let i = 0; i < info.length; i++) {
      const p = info[i].L[0].clone().lerp(info[i].L[1], 0.5);
      for (let j = 0; j < i; j++) if (inside(p, info[j].L)) { info[i].depth++; info[i].par = j; }   // (האחרונה שנמצאה - הקטנה שסביבה)
    }
    const tris = [];
    let area = 0;
    for (let i = 0; i < info.length; i++) if (info[i].depth % 2 === 0) {
      const holes = info.filter((q) => q.depth === info[i].depth + 1 && q.par === i).map((q) => q.L);
      let faces;
      try { faces = ShapeUtils.triangulateShape(info[i].L.slice(), holes.map((h) => h.slice())); } catch (_) { faces = null; }
      if (!faces || !faces.length) continue;
      const all = info[i].L.concat(...holes);
      // כל משולש בכיוון השעון בבסיס (u, w) - פניו אל ‎-n, אל העין שבצד החתוך (חומר דו־צדדי מהפך את הנורמל של פאה אחורית, והמכסה נראה כהה)
      for (const f of faces) {
        const A = all[f[0]], B = all[f[1]], C = all[f[2]], cr = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x);
        if (cr > 0) tris.push(A.x, A.y, C.x, C.y, B.x, B.y); else tris.push(A.x, A.y, B.x, B.y, C.x, C.y);
      }
      area += info[i].A - holes.reduce((sum, h) => sum + Math.abs(area2(h)), 0);
    }
    if (!tris.length) return null;
    return { tris, area, u, w };
  }
  // the section of one body (in its own coordinates; M - its matrix in the world): { pos, nor, uv - not indexed; area - in the world } or null
  // (UB: the merged boxes of the First Temple's walls - hei_boxMesh, userData.boxes = [[x0, x1, y0, y1, z0, z1], ...])
  var ent_capM3 = new Matrix3(), ent_capInvB = new Matrix4();
  function ent_capBody(g, UB, M) {
    const P = ent_sec.plane;
    const lp = P.clone().applyMatrix4(ent_capInvB.copy(M).invert()), n = lp.normal;
    // מהר: התיבה של הגוף כולה בצד אחד של המישור - אין מה לסגור; וגוף ענק (קרקע, שמים) - לא
    if (!g.boundingBox) g.computeBoundingBox();
    const q = g.boundingBox;
    if (q.isEmpty()) return null;
    let lo = Infinity, hi = -Infinity;
    for (const X of [q.min.x, q.max.x]) for (const Y of [q.min.y, q.max.y]) for (const Z of [q.min.z, q.max.z]) { const dd = n.x * X + n.y * Y + n.z * Z + lp.constant; if (lo > dd) lo = dd; if (hi < dd) hi = dd; }
    if (hi < 1e-3 || lo > -1e-3) return null;
    ent_capM3.setFromMatrix4(M);
    if (q.getSize(ent_capPn).applyMatrix3(ent_capM3).length() > 1500) return null;
    // CAP_PLAN_502 (יוני, 10.12.2026 22:16: ״לא לכסות את המבט של התאים״): בחתך אופקי (מבט מלמעלה) נסגרים רק גופים עומדים - כתלים,
    // עמודים. גוף שוכב - רצפה, תקרה, גג, קורה רחבה - אינו נסגר: חתך שעובר בתקרה לא יכסה את התא שמתחתיו
    if (Math.abs(P.normal.y) > 0.9) {
      const e = M.elements, sx = q.max.x - q.min.x, sy = q.max.y - q.min.y, sz = q.max.z - q.min.z;
      const wx = Math.abs(e[0]) * sx + Math.abs(e[4]) * sy + Math.abs(e[8]) * sz, wy = Math.abs(e[1]) * sx + Math.abs(e[5]) * sy + Math.abs(e[9]) * sz, wz = Math.abs(e[2]) * sx + Math.abs(e[6]) * sy + Math.abs(e[10]) * sz;
      if (wy < Math.min(wx, wz)) return null;
    }
    const sc = Math.cbrt(Math.abs(ent_capM3.determinant())) || 1;
    const a = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)], i = a[0] >= a[1] && a[0] >= a[2] ? 0 : a[1] >= a[2] ? 1 : 2;
    const isBox = g.type === "BoxGeometry" || (Array.isArray(UB) && UB.length);
    const pos = [], nor = [], uv = [];
    if (!isBox || a[i] < 0.999) {   // CAP_ANY_502 (1): כל גוף סגור אחר, או קופסה שהמישור אינו ניצב לה
      if (Array.isArray(UB) && UB.length) return null;   // (הקופסאות המאוחדות חופפות זו את זו - החתך שלהן היה נקרא כחורים)
      const S = ent_capSection(g, lp);
      if (!S) return null;
      // מאית אמה (בעולם) אל הצד הנשאר
      ent_capM3.transpose();
      const kk = ent_capPn.copy(P.normal).applyMatrix3(ent_capM3).length() || 1, eps = 0.01 / kk;
      const p0 = n.clone().multiplyScalar(-lp.constant + eps), nv = S.tris.length / 2;
      for (let v = 0; v < nv; v++) {
        const x = S.tris[2 * v], y = S.tris[2 * v + 1];
        pos.push(p0.x + S.u.x * x + S.w.x * y, p0.y + S.u.y * x + S.w.y * y, p0.z + S.u.z * x + S.w.z * y);
        nor.push(-n.x, -n.y, -n.z);
        uv.push(x / 4, y / 4);
      }
      return { pos, nor, uv, area: S.area * sc * sc };
    }
    const L = g.type === "BoxGeometry" ? [[q.min.x, q.max.x, q.min.y, q.max.y, q.min.z, q.max.z]] : UB;
    const ni = n.getComponent(i), at = -lp.constant / ni, j = (i + 1) % 3, k = (i + 2) % 3, x = at + Math.sign(ni) * 0.01;
    // CAP_TIER_502: השטח של המכסה הקטן שבגוף (ביחידות העולם)
    let area = Infinity;
    for (const B of L) {
      if (!(at > B[2 * i] + 1e-3 && at < B[2 * i + 1] - 1e-3)) continue;
      const j0 = B[2 * j], j1 = B[2 * j + 1], k0 = B[2 * k], k1 = B[2 * k + 1];
      const C = [[j0, k0], [j1, k0], [j1, k1], [j0, k1]], ord = ni > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];   // (CAP_ANY_502: הפנים אל העין)
      for (const t of ord) {
        const pq = [0, 0, 0], nq = [0, 0, 0];
        pq[i] = x; pq[j] = C[t][0]; pq[k] = C[t][1]; nq[i] = -Math.sign(ni);
        pos.push(...pq); nor.push(...nq); uv.push((C[t][0] - j0) / 4, (C[t][1] - k0) / 4);
      }
      area = Math.min(area, (j1 - j0) * (k1 - k0) * sc * sc);
    }
    return pos.length ? { pos, nor, uv, area } : null;
  }
  var ent_capMi = new Matrix4(), ent_capMw = new Matrix4(), ent_capNi = new Matrix3(), ent_capV3 = new Vector3();
  function ent_sectionCap(o) {
    const key = ent_sec.capKey, st = ent_sec.capOf.get(o);
    const tr = !!(o.material && !Array.isArray(o.material) && (o.material.transparent || o.material.opacity < 1 || o.material.visible === false));
    if (st && st.k === key && st.m === o.material && st.tr === tr && st.mask === o.layers.mask && (!key || st.w === ent_capSig(o))) return;   // (חומר שהוחלף - דהיית הכתלים -, חלק שיצא מן האיחוד, גוף שזז: נבדק מחדש)
    if (st && st.cap) { if (st.cap.parent) st.cap.parent.remove(st.cap); st.cap.geometry.dispose(); }
    ent_sec.capOf.set(o, { k: key, m: o.material, tr, cap: null, mask: o.layers.mask, w: ent_capSig(o) });   // (tr: חומר שנעשה שקוף - המכסה יורד)
    if (!key || o.isSkinnedMesh || (o.userData && (o.userData.__secCap || o.userData.noCap || o.userData.tmBatch)) || Array.isArray(o.material)) return;
    // CAP_ANY_502 (2): היכן תלוי המכסה - על המש עצמו, או (חלק שבאיחוד) על מש האיחוד, במקומו של החלק
    let host = o;
    if (o.layers.mask !== 1) {
      const b = ent_batch && ent_batch.B.partOf ? ent_batch.B.partOf.get(o) : null;
      if (!b || b.done || !b.mesh.parent) return;
      host = b.mesh;
    }
    const g = o.geometry, m = o.material, P = ent_sec.plane, UB = o.userData.boxes;
    if (!g || !m) return;
    if (m.clippingPlanes && m.clippingPlanes.some((q) => q !== P)) return;
    if ((ent_sec.sides.has(m) ? ent_sec.sides.get(m) : m.side) === BackSide || !ent_capMat(m, 0)) return;   // (כיפה או שמים, מבפנים; הצד המקורי - החתך הופך הכל לדו־צדדי)
    o.updateWorldMatrix(true, false);
    let R = null;
    if (!o.isInstancedMesh) R = ent_capBody(g, UB, o.matrixWorld);
    else {
      // CAP_ANY_502 (4): מש של העתקים (עמודים, קורות, אבנים) - כל העתק לחוד, והכל במכסה אחד שתלוי על המש
      const N = o.count;
      if (!(N > 0 && N <= 6000)) return;
      if (!o.boundingSphere) o.computeBoundingSphere();
      if (o.boundingSphere) { ent_capV3.copy(o.boundingSphere.center).applyMatrix4(o.matrixWorld); if (Math.abs(P.distanceToPoint(ent_capV3)) > o.boundingSphere.radius * 1.8 + 1) return; }
      const pos = [], nor = [], uv = [];
      let area = Infinity;
      for (let t = 0; t < N; t++) {
        o.getMatrixAt(t, ent_capMi);
        ent_capMw.multiplyMatrices(o.matrixWorld, ent_capMi);
        const B = ent_capBody(g, null, ent_capMw);
        if (!B) continue;
        ent_capNi.getNormalMatrix(ent_capMi);
        for (let v = 0; v < B.pos.length; v += 3) {
          ent_capV3.set(B.pos[v], B.pos[v + 1], B.pos[v + 2]).applyMatrix4(ent_capMi); pos.push(ent_capV3.x, ent_capV3.y, ent_capV3.z);
          ent_capV3.set(B.nor[v], B.nor[v + 1], B.nor[v + 2]).applyMatrix3(ent_capNi).normalize(); nor.push(ent_capV3.x, ent_capV3.y, ent_capV3.z);
        }
        uv.push(...B.uv);
        area = Math.min(area, B.area);
        if (pos.length > 600000) break;
      }
      if (pos.length) R = { pos, nor, uv, area };
    }
    if (!R) return;
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(R.pos), 3));
    geo.setAttribute("normal", new BufferAttribute(new Float32Array(R.nor), 3));
    geo.setAttribute("uv", new BufferAttribute(new Float32Array(R.uv), 2));
    // CAP_TIER_502: 30 אמה רבועה ומעלה - דרגה 0; 8 - 1; 2 - 2; פחות - 3
    ent_capHang(o, host, geo, ent_capMat(m, R.area >= 30 ? 0 : R.area >= 8 ? 1 : R.area >= 2 ? 2 : 3));
  }
  function ent_capHang(o, host, geo, cm) {
    if (!cm) { geo.dispose(); return; }
    const cap = new Mesh(geo, cm);
    cap.userData.noPick = true; cap.userData.__secCap = true; cap.userData.noCap = true;
    cap.castShadow = false; cap.receiveShadow = true;
    cap.raycast = () => {};   // (העכבר, המדידה וקרני העין אינם פוגעים בו)
    cap.clone = () => { const e = new Object3D(); e.visible = false; return e; };   // (a copy of the box - the ark's demo clones its parts - does not take the lid)
    if (host !== o) { o.updateMatrix(); cap.matrixAutoUpdate = false; cap.matrix.copy(o.matrix); }   // CAP_ANY_502 (2): במקום החלק, על מש האיחוד
    host.add(cap);
    ent_sec.capOf.get(o).cap = cap;
    ent_sec.caps.add(o);
  }
  function ent_sectionCapsOff() {
    for (const o of ent_sec.caps) { const st = ent_sec.capOf.get(o); if (st && st.cap) { if (st.cap.parent) st.cap.parent.remove(st.cap); st.cap.geometry.dispose(); } ent_sec.capOf.delete(o); }
    ent_sec.caps.clear();
  }
  function ent_sectionCapsHide() { for (const o of ent_sec.caps) { const st = ent_sec.capOf.get(o); if (st && st.cap) st.cap.visible = false; } }
  function ent_sectionObject(o) {
    //@@slot ent_sectionApply-note
    if (o.isMesh && ent_sec.on) ent_sectionCap(o);   // SECTION_CAPS_502
    if (!(o.isMesh || o.isLine || o.isPoints) || !o.material) return;
    if (Array.isArray(o.material)) { for (const m of o.material) ent_sectionMaterial(m); }
    else ent_sectionMaterial(o.material);
  }
  // SECTION_DIRTY_441 (issue #2, R3 - "חתך יציב ללא סריקה מלאה"): while the section is on, the model is walked for materials not yet cut
  // every fourth frame, and at once when something marked a change - a wall's material swapped by the fade (70-ui.js hideStart:
  // ctx.shared.sectionDirty) or a module's ctx.requestRender(); until now every frame (30,000 objects)
  var ent_secN = 0;
  // SECTION_WARM_702 (הבדיקה של כל המקומות, 29.12.2026: פתיחת ״התאים״ - חתך ראשון - עצרה את התמונה; כך גם ב־7.0.1): החתך מחליף לכל החומרים שבתמונה את תוכנית הציור (נמדד בבית שני: 95 תוכניות
  // חדשות), והן נבנו זו אחר זו באמצע התמונה הראשונה - שניות ארוכות שבהן הכול עומד. עכשיו, בפתיחה הראשונה בלבד: העתקי החומרים, עם המישור, נבנים ברקע ובמקביל (compileAsync, כמו בטעינה);
  // עד שהם מוכנים - עד שתים עשרה שניות - הבית מוצג שלם, והמודל ממשיך לזוז; ואז החתך מופיע בבת אחת. החומרים שאינם בתמונה - אחר כך, ברקע. ההעתקים נשמרים (warmKeep), שלא ייזרקו התוכניות
  function ent_sectionWarm() {
    if (ent_sec.warm) return ent_sec.warm === 2;
    if (typeof renderer.compileAsync !== "function") { ent_sec.warm = 2; return true; }
    ent_sec.warm = 1;
    const P = ent_sec.plane, twins = new Map(), seen = new Set(), shown = [], rest = [], keep = ent_sec.warmKeep = [];
    const twin = (m, lid) => {
      const k = m.uuid + (lid ? "|lid" : ""); let c = twins.get(k); if (c) return c;
      const ud = m.userData; m.userData = {}; try { c = m.clone(); } finally { m.userData = ud; } c.userData = ud;   // (מפתח התוכנית של המתכות נקרא מ־userData - 85-hq.js)
      c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.side = DoubleSide; c.clippingPlanes = [P]; c.clipIntersection = false; c.clipShadows = true;
      if (lid) c.vertexColors = false;
      twins.set(k, c); keep.push(c); return c;
    };
    const lidG = new BufferGeometry(); for (const [k, n] of [["position", 3], ["normal", 3], ["uv", 2]]) lidG.setAttribute(k, new BufferAttribute(new Float32Array(3 * n), n));
    const add = (o, L) => {
      const g = o.geometry, at = g && g.attributes; if (!at || !at.position || (o.userData && o.userData.__secCap)) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m || m.isShaderMaterial || m.isSpriteMaterial) continue;
        const k = m.uuid + "|" + (o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0) + (o.isBatchedMesh ? "b" : "") + (o.isSkinnedMesh ? "k" : "") + (o.receiveShadow ? "s" : "") + "|" + Object.keys(at).join() + (at.color ? at.color.itemSize : "") + "|" + (g.morphAttributes ? Object.keys(g.morphAttributes).join() : "");
        if (seen.has(k)) continue; seen.add(k);
        L.push(Object.create(o, { material: { value: twin(m, false) } }));
        if (o.isMesh && !m.transparent && (m.vertexColors || o.isInstancedMesh) && !seen.has(m.uuid + "|lid")) { seen.add(m.uuid + "|lid"); const q = new Mesh(lidG, twin(m, true)); q.receiveShadow = true; L.push(q); }   // (המכסים שעל קו החתך)
      }
    };
    const fake = (L) => ({ traverse: (f) => L.forEach(f), traverseVisible() {} });
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const done = () => {
      if (ent_sec.warm === 2) return; ent_sec.warm = 2; ent_sec.dirty = true;
      if (ent_sec.on) { ent_sectionApply(true); try { ctx.requestRender(); } catch (_) {} }
      wait(900).then(() => { try { if (rest.length) return renderer.compileAsync(fake(rest), camera, scene); } catch (_) {} });
    };
    try {
      ctx.root.traverseVisible((o) => { if (o.isMesh || o.isLine || o.isPoints) add(o, shown); });
      ctx.root.traverse((o) => { if (o.isMesh || o.isLine || o.isPoints) add(o, rest); });
      const ps = [renderer.compileAsync(fake(shown), camera, scene)], ds = ent_depthScene(), rt = new WebGLRenderTarget(4, 4), dk = new Set();
      for (const q of ds.tiny.children.slice()) { const m = q.material; if (!m) continue; const k = (q.isInstancedMesh ? (q.instanceColor ? 2 : 1) : 0) + "|" + !!m.map + "|" + !!m.alphaMap + "|" + m.wireframe; if (dk.has(k)) { ds.tiny.remove(q); continue; } dk.add(k); m.side = DoubleSide; m.clippingPlanes = [P]; m.clipIntersection = false; m.clipShadows = true; keep.push(m); }
      const tg = renderer.getRenderTarget(); renderer.setRenderTarget(rt); try { ps.push(renderer.compileAsync(ds.tiny, camera)); } finally { renderer.setRenderTarget(tg); }
      const T = document.getElementById("toast"), txt = "מכין את החתך…"; let said = "";
      const note = setTimeout(() => { if (ent_sec.warm !== 1 || !ent_sec.on || !T) return; T.textContent = said = typeof tm_en === "function" ? tm_en(txt) || txt : txt; T.classList.add("show"); }, 700);
      const end = () => { clearTimeout(note); if (said && T.textContent === said) T.classList.remove("show"); try { rt.dispose(); } catch (_) {} done(); };
      Promise.race([Promise.all(ps), wait(12e3)]).then(end, end);
    } catch (e) { console.warn("[section]", e && e.message); ent_sec.warm = 2; return true; }
    return false;
  }
  function ent_sectionApply(force) {
    if (!ent_sec.on || !ctx || !ctx.root) return;
    if (!ent_sectionWarm()) return;   // SECTION_WARM_702
    if (!force && !ent_sec.dirty && (++ent_secN & 3)) return;
    ent_sec.dirty = false;
    ctx.root.traverse(ent_sectionObject);
  }
  function ent_sectionSet(on, axis, v) {
    on = !!on;
    if (axis === "x" || axis === "z" || axis === "y") ent_sec.axis = axis;
    if (Number.isFinite(v)) ent_sec.v = v;
    const P = ent_sec.plane;
    //@@slot ent_sectionSet
    // CUT_OFFSET_502 (סריקת Fable, 10.12.2026): המישור עצמו זז במעט (0.0137 אמה אל הצד הנשאר) - פאה שעומדת במספר עגול (מחיצה, קורה,
    // כותל) כבר לא תעמוד בדיוק על מישור החתך ותהבהב. המספר שבמתג ובתפריט (ctx.shared.section.v) כמות שהוא
    P.constant += 0.0137;
    if (on !== ent_sec.on) {
      ent_sec.on = on;
      renderer.localClippingEnabled = on || renderer.localClippingEnabled;
      if (on) ent_sectionApply(true);
      else {
        for (const [m, side] of ent_sec.sides) {
          if (m.clippingPlanes && m.clippingPlanes.indexOf(P) >= 0) m.clippingPlanes = null;
          m.clipShadows = false;
          m.side = side;
          m.needsUpdate = true;
        }
        ent_sec.sides.clear();
      }
    }
    try { document.documentElement.classList.toggle("tm-section", on); } catch (_) {}
    if (ctx && ctx.shared && ctx.shared.section) Object.assign(ctx.shared.section, { on: ent_sec.on, axis: ent_sec.axis, v: ent_sec.v });
    // SECTION_CAPS_502: the lids follow the plane (its key: the normal and the constant, set by the slot above); off - all removed
    if (!ent_sec.on) { clearTimeout(ent_sec.capT); ent_sectionCapsOff(); ent_sec.key = ent_sec.capKey = ""; }
    else {
      const k2 = P.normal.x.toFixed(3) + "," + P.normal.y.toFixed(3) + "," + P.normal.z.toFixed(3) + "," + P.constant.toFixed(3);
      if (k2 !== ent_sec.key) {
        ent_sec.key = k2;
        ent_sectionCapsHide();
        clearTimeout(ent_sec.capT);
        ent_sec.capT = setTimeout(() => { if (!ent_sec.on || ent_sec.key !== k2) return; ent_sec.capKey = k2; ent_sec.dirty = true; ent_sectionApply(true); }, 200);
      }
    }
    //@@slot ent_sectionSet-2
  }
  // 1.0.1-H (the user: "נתקע ולא מסתובב נכון"): pointer safety for the embedded webview. OrbitControls (r160) captures the pointer on
  // pointerdown and ends a drag only on a pointerup that reaches the canvas. Inside the host app the release can be lost (the button is let
  // go outside the webview, or the host takes the mouse) and setPointerCapture may throw before the drag listeners are attached; then the
  // controls stay in "rotate" (every later mouse move turns the view) or never rotate at all. Two guards: (1) setPointerCapture /
  // releasePointerCapture never throw; (2) a pointer's drag is ended by a synthetic pointerup on the canvas when the window sees its release
  // elsewhere, when a mouse move arrives with no button pressed, when its capture is lost, or when the window loses focus / is hidden.
  // The synthetic event carries __tmSynthetic so the UI's click handlers (measuring, labels) ignore it.
  // 1.0.1-K (review entry-pointersafety-single-pointer): EVERY pointer that is down on the canvas is tracked (a Map by pointerId) - 1.0.1-H
  // kept only the last one, so a pinch whose two releases were lost left OrbitControls with a phantom finger (every later one-finger
  // drag zoomed instead of turning). Blur / hide end them all, one synthetic pointerup each. A pointercancel is OrbitControls' own
  // business (it listens to it), so it only clears the entry.
  (function pointerSafety(el) {
    for (const name of ["setPointerCapture", "releasePointerCapture"]) {
      const orig = el[name];
      if (typeof orig !== "function") continue;
      el[name] = function(id) {
        try {
          return orig.call(el, id);
        } catch (_) {
          return void 0;
        }
      };
    }
    const active = new Map();   // pointerId -> {id, type, primary, x, y}: the pointers that went down on the canvas and are not released
    const endOne = (a, x, y) => {
      if (!a || !active.has(a.id)) return;
      active.delete(a.id);
      let ev = null;
      try {
        ev = new PointerEvent("pointerup", { bubbles: true, cancelable: true, pointerId: a.id, pointerType: a.type, isPrimary: !!a.primary,
          clientX: x == null ? a.x : x, clientY: y == null ? a.y : y, button: 0, buttons: 0 });
      } catch (_) {
        return;
      }
      ev.__tmSynthetic = true;
      el.dispatchEvent(ev);
    };
    const endAll = () => {
      for (const a of Array.from(active.values())) endOne(a);
    };
    el.addEventListener("pointerdown", (e) => {
      if (!e.__tmSynthetic) active.set(e.pointerId, { id: e.pointerId, type: e.pointerType, primary: e.isPrimary, x: e.clientX, y: e.clientY });
    });
    el.addEventListener("pointerup", (e) => {
      if (!e.__tmSynthetic) active.delete(e.pointerId);
    });
    el.addEventListener("pointercancel", (e) => {
      active.delete(e.pointerId);
    });
    el.addEventListener("lostpointercapture", (e) => {
      const a = active.get(e.pointerId);
      if (a) endOne(a, e.clientX, e.clientY);
    });
    window.addEventListener("pointerup", (e) => {
      const a = active.get(e.pointerId);
      if (a && e.target !== el) endOne(a, e.clientX, e.clientY);
    }, true);
    window.addEventListener("pointercancel", (e) => {
      const a = active.get(e.pointerId);
      if (a && e.target !== el) endOne(a, e.clientX, e.clientY);   // cancelled elsewhere (no capture): OrbitControls never hears of it
    }, true);
    window.addEventListener("pointermove", (e) => {
      const a = active.get(e.pointerId);
      if (a) {
        a.x = e.clientX;
        a.y = e.clientY;
      }
      if (e.pointerType === "mouse" && e.buttons === 0) {
        for (const b of Array.from(active.values())) if (b.type === "mouse") endOne(b, e.clientX, e.clientY);
      }
    }, true);
    window.addEventListener("blur", () => endAll());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) endAll();
    });
  })(renderer.domElement);
  var flyAnim = null;
  var ent_flyLastT = null;   // DEMO_PAUSE_FLY_420: the frame's time of the flight's last step
  // 1.9.2 / 1.3.4: a flight's eye nearer the zenith of its target than ENT_MIN_POLAR is tilted to it - the same distance, the same side
  // (the small offset that set the picture's up), or from the south when there is none
  function ent_tiltFromZenith(p, q) {
    const d = p.clone().sub(q), r = d.length();
    if (!(r > 1e-6)) return p;
    const h = Math.hypot(d.x, d.z), phi = Math.atan2(h, d.y);
    // CAM_219 (2): and from the nadir too (OrbitControls' maxPolarAngle): the first update() after a landing changes nothing
    const lim = d.y > 0 ? ENT_MIN_POLAR : ENT_POLAR;
    if (d.y > 0 ? phi >= lim - 1e-4 : phi <= lim + 1e-4) return p;
    const ux = h > 1e-3 ? d.x / h : 0, uz = h > 1e-3 ? d.z / h : 1;
    const nh = r * Math.sin(lim), ny = r * Math.cos(lim);
    return new Vector3(q.x + ux * nh, q.y + ny, q.z + uz * nh);
  }
  // CAM_RESET_N8 (the user, 24.11.2026: "בכל כרטיס שנפתח, המודל 'רץ' באוויר הלוך וחזור עד שהוא מתמקם", gone after a refresh - a state that stays from
  // the clicks before): what a place's or a view's click starts from: no flight, no glide of a drag, no pending zoom or lift, no look
  // lock, and no demonstration that still drives the eye (stopDemos) - the flight of the click is then the ONLY writer of the camera
  const camResetImpl = () => {
    let pres = false;
    try { const T = ctx.shared.tour; pres = !!(T && typeof T.state === "function" && T.state().running); } catch (_) {}
    try { if (!pres && typeof ctx.shared.stopDemos === "function") ctx.shared.stopDemos(); } catch (_) {}   // (the presentation drives its own scenes)
    flyAnim = null;
    ent_lift.pending = 0; ent_lift.v = 0;
    cam_killInertia();
    ent_zoom.pending = 0;
    cam_lookEnd();
    cam.lookLock = false;
    cam.lookForce = false;   // ULAM_PILL_470
    cam.decideAt = 0;
    cam_drag = null;
  };
  function flyTo(pos, target, dur, opts) {
    // WARP_487: a flight to a house's own numbers (its places, views, demonstrations) goes to where the house SHOWS them - Beit Sheni draws
    // its courts moved out (sheni 58-warp.js; ctx.shared.warpP); a flight back to where the eye itself stood (opts.rendered) is not moved again
    if (ctx && ctx.shared && typeof ctx.shared.warpP === "function" && !(opts && opts.rendered)) { pos = ctx.shared.warpP(pos); target = ctx.shared.warpP(target); }
    // CAM_RESET_N8: a far flight (the Shiloach spring, 600 amot) takes longer than a near one, not 1.6 s for any distance
    if (dur == null) { const far = camera.position.distanceTo(new Vector3(...pos)); dur = Math.max(1600, Math.min(3600, 1000 + 9 * far)); }
    cam_killInertia();   // CAM_219 (2): the glide of a drag just before is spent where it stands
    cam_lookEnd();   // 1.2.0
    cam.lookLock = false;   // a flight decides afresh (cam_decide at its end)
    cam.lookForce = false;   // ULAM_PILL_470: (opts.look - below)
    ent_zoom.pending = 0;   // 1.0.1-K: a fly cancels a smooth zoom that is still running
    ent_viewInclude(target);   // 1.0.1-L (L.87): a flight's target is always inside the limits of the view
    ent_flyLastT = null;   // DEMO_PAUSE_FLY_420
    flyAnim = {
      t0: performance.now(),
      dur,
      p0: camera.position.clone(),
      p1: ent_tiltFromZenith(new Vector3(...pos), new Vector3(...target)),   // 1.9.2 / 1.3.4: never straight down
      c0: controls.target.clone(),
      c1: new Vector3(...target),
      look: !!(opts && opts.look)   // ULAM_PILL_470: it ends in "look" - a drag turns the view in place (the pill "כניסה לאולם": the hall's far wall is nearer than CAM_NEAR)
    };
    // 1.0.4: a target close to the flight's eye is a thing to orbit round (ent_passOn), if the flight ends under a roof (the animation loop)
  }
  // ===== 1.0.1-K: two-finger zoom (the user: "תוסיף אופציה להגדלת זום או להקטנה באמצעות שתי אצבעות על עכבר על לפטופ") =====
  // A touchpad pinch reaches the page as "wheel" events with ctrlKey = true and small deltaY (Chromium / WebView2: the pinch scale is
  // exp(-deltaY / 100)); without preventDefault the WEBVIEW zooms (the whole page - and a page zoom below 100% was exactly the DPR bug).
  // r160's OrbitControls treats it as a plain wheel (0.95 ^ (|deltaY| / 100): a 10% pinch zoomed 0.5%), and skips preventDefault while a
  // drag is on. So the canvas gets its own non-passive capture listener: a pinch (ctrlKey, pixel deltas below 50) follows the fingers
  // (distance * exp(deltaY / 100)); a two-finger slide (no ctrlKey, pixel deltas below 50: a mouse notch is 100 or 120, or a line/page
  // delta) zooms at 0.1% per pixel; a Ctrl + mouse-wheel notch zooms 5% like the plain wheel. All three are applied smoothly by the
  // animation loop (ent_zoom.pending, in log-distance units, eased at 35% a frame) and clamped to [minDistance, maxDistance]. OrbitControls
  // is kept out of these events by switching its enableZoom off during their dispatch only (restored in a window bubble listener and at
  // the next frame): its touch pinch, middle-button dolly and plain mouse wheel are unchanged; other listeners (the presentation pauses on
  // a wheel) still see the event.
  var ent_zoom = { pending: 0, held: false, off: new Vector3(), anchor: null, aT: 0, ax: 0, ay: 0, P: new Vector3(), O: new Vector3(), cur: 0, notch: false };   // notch: WHEEL_9_NZR
  // CURSOR_211 (the user, 14.11.2026: "עוד לא הוספת לי סמן כפי שדיברנו"; 12.11.2026: "יהיה אפשר לעמוד עם סמן (בצורת זכוכית מגדלת)"):
  // the cursor over the model is a magnifying glass at all times - a style rule on the canvas; a label's hand ("pointer") still wins
  try {
    const st = document.createElement("style");
    st.textContent = "canvas{cursor:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30' viewBox='0 0 30 30'><circle cx='12' cy='12' r='8' fill='rgba(255,255,255,0.22)' stroke='%23000' stroke-width='3.4'/><circle cx='12' cy='12' r='8' fill='none' stroke='%23f3dc9a' stroke-width='1.7'/><line x1='18' y1='18' x2='27' y2='27' stroke='%23000' stroke-width='5.4' stroke-linecap='round'/><line x1='18' y1='18' x2='27' y2='27' stroke='%23c9a84c' stroke-width='3' stroke-linecap='round'/><path d='M8.2 12h7.6M12 8.2v7.6' stroke='%23000' stroke-width='1.7'/></svg>\") 12 12, zoom-in}";
    document.head.appendChild(st);
  } catch (_) {}
  // ZOOM_CURSOR_207 (the user, 12.11.2026 20:23: "המקום עליו עומד הסמן - הוא זה שיוגדל בזום"): the point of the model under the cursor -
  // a ray from the cursor (x, y: the canvas's own pixels); the first solid that is seen (not hidden, not see-through, not a sprite, not the
  // sky); over the sky the point of the ray at the target's distance
  var ent_zoomRay = null;
  function ent_zoomAnchor(el, cx, cy) {
    try {
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0)) return null;
      const ray = ent_zoomRay || (ent_zoomRay = new Raycaster());
      ray.setFromCamera(new Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      ray.camera = camera;
      ray.near = 0.3;
      ray.far = 3000;
      // Filter before raycasting: the hidden demonstrations/alternate readings and the
      // sky used to be intersected in full, only to have all their hits thrown away.
      const hit = ent_intersect.first(ray, ent_pickable(scene));
      if (hit) return hit.point.clone();
      const d = camera.position.distanceTo(controls.target);
      return ray.ray.origin.clone().addScaledVector(ray.ray.direction, Math.max(4, d));
    } catch (_) {
      return null;
    }
  }
  (function wheelZoom(el) {
    window.__zoomQA = { anchor: () => (ent_zoom.anchor ? ent_zoom.anchor.toArray() : null), at: (x, y) => { const p = ent_zoomAnchor(el, x, y); return p ? p.toArray() : null; } };   // ZOOM_CURSOR_207 (tests)
    const release = () => {
      if (ent_zoom.held) {
        ent_zoom.held = false;
        if (controls) controls.enableZoom = true;
      }
    };
    // PINCH_ANY_NZR: the handler of the canvas's wheel - and, with ui true, of a pinch (Ctrl + wheel) over the house's own panels (below)
    const onWheel = (e, ui) => {
      if (ent_load.loading || !controls) return;
      // WALK_FLOOR_A2 (4): in walk mode the wheel walks (forward when turned away from the user), and the eye climbs and descends with
      // the floors as with the keys; Shift + wheel still lifts (below). WHEEL_WALK_470 (the scan: the wheel did nothing in walk mode - the
      // walker turns the controls off, and the wheel left before it came here): asked before the controls are
      if (ent_wm.on && !ent_xr.on && !e.shiftKey) {
        e.preventDefault();
        if (!ent_zoom.held) {
          ent_zoom.held = true;
          controls.enableZoom = false;
        }
        const dw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0;
        if (dw && isFinite(dw)) ent_walkNudge(dw < 0 ? 1 : -1, Math.min(1.5, Math.abs(dw) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 800 : 1) / 100));
        return;
      }
      if (controls.enabled === false) return;
      // 1.0.2 (M): Shift + wheel raises or lowers the eye (ent_liftWheel), never zooms; Chromium on Windows turns a Shift + wheel into a sideways one (deltaX), so the
      // larger delta counts (a line is 33 pixels, a page 800, as near enough)
      if (e.shiftKey && !e.ctrlKey) {
        e.preventDefault();
        if (!ent_zoom.held) {
          ent_zoom.held = true;
          controls.enableZoom = false;
        }
        const dd = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (dd && isFinite(dd)) ent_liftWheel(dd * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 800 : 1));
        return;
      }
      // 1.0.1-L (L.87): a slide mostly sideways on a touchpad (or a tilted wheel) moves nothing: its small vertical part is not a zoom for
      // either handler, and the page does not take it (no sideways scroll or back-swipe)
      // PINCH_ANY_NZR: not a pinch (Ctrl): its zoom is deltaY, whatever sideways part comes with it
      if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        if (!ent_zoom.held) {
          ent_zoom.held = true;
          controls.enableZoom = false;
        }
        return;
      }
      ent_wm.wheeled = true;   // WALK_SEEN_484: the wheel's zoom keeps the point under the cursor - the view's point may no longer be what is seen
      const dy = e.deltaY;
      if (!dy || !isFinite(dy)) {
        if (e.ctrlKey) e.preventDefault();   // a pinch event with no vertical delta: still never zoom the page
        return;
      }
      const pixel = e.deltaMode === 0, small = pixel && Math.abs(dy) < 50;
      let k;
      // PINCH_FLIP_208 (the user, 12.11.2026 22:56: "בעכבר של מחשב נייד, הצביטה... הפוכה, כשפותחים את האצבעות התצוגה רחוקה יותר"): on his
      // laptop's touchpad the pinch came the other way round - so every Ctrl + wheel (his touchpad sends the pinch so) now zooms the other way
      // PINCH_STD_NZR (nav-zoom-rotate, 2.12.2026; the user: the pinch is reversed - on the laptop's touchpad and on a touch screen, fingers
      // apart take the view AWAY and fingers together bring it closer): back to the browsers' own rule. Chromium / Edge / WebView2 send a
      // touchpad pinch as Ctrl + wheel with deltaY = -100 ln(scale): fingers apart (scale > 1) give deltaY < 0. The distance * exp(deltaY / 100)
      // = the distance / scale: fingers 10% apart - the eye 9% closer, the picture 10% larger. A Ctrl + mouse notch zooms as the plain wheel
      // (turned away from the user - closer; PINCH_FLIP_208 had made it the opposite of the plain wheel). A touch screen's pinch (two fingers,
      // pointer events) is OrbitControls' own dolly - fingers apart, closer - and never came here; where a host hands it on as Ctrl + wheel,
      // it is this rule too
      if (e.ctrlKey) k = small ? dy / 100 : Math.sign(dy) * 0.0513;   // pinch: follow the fingers; Ctrl + notch: 5% (= ln(1 / 0.95))
      else if (small) k = dy * 0.001;                                   // two-finger slide on a touchpad
      // WHEEL_9_NZR (2.12.2026; the user: "להאיץ במקצת שיהיה נורמלי ולא ירוץ"): a mouse notch 9% (= ln(1 / 0.91)) - it was 5%, as
      // OrbitControls' own; the touchpad's pinch and slide, the Ctrl + notch (above) and walk mode's wheel are as they were
      else k = Math.sign(dy) * 0.0943 * Math.max(0.3, Math.min(3, Math.abs(dy) / 100));   // a mouse notch (ZOOM_CURSOR_207: by this handler everywhere - to the cursor)
      ent_zoom.notch = !e.ctrlKey && !small;   // WHEEL_9_NZR: a burst of notches is drawn out (ent_zoomStep)
      // ZOOM_CURSOR_207: the point under the cursor, once a burst (a new one after a quarter second, or when the cursor moved)
      const now = performance.now();
      if (ui) {   // PINCH_ANY_NZR: over a panel - toward the view's target, as the + / − buttons
        ent_zoom.anchor = null;
        ent_zoom.aT = 0;
      } else if (!ent_zoom.anchor || now - ent_zoom.aT > 250 || Math.abs(e.clientX - ent_zoom.ax) + Math.abs(e.clientY - ent_zoom.ay) > 6) {
        ent_zoom.anchor = ent_zoomAnchor(el, e.clientX, e.clientY);
        ent_zoom.ax = e.clientX;
        ent_zoom.ay = e.clientY;
      }
      if (!ui) ent_zoom.aT = now;
      el.style.cursor = k < 0 ? "zoom-in" : "zoom-out";   // the magnifying glass while the wheel turns

      clearTimeout(ent_zoom.cur);
      ent_zoom.cur = setTimeout(() => { el.style.cursor = ""; }, 450);
      // WHEEL_ROOFED_205 (the user's recording, 12.11.2026: "ריצה בגלילה" - under a roof, with the target far, a notch was 5% of a long way:
      // ten amot and more, through walls and floors): under a roof no single wheel event moves the eye more than two amot
      if (cam.roofed) {
        const L0 = ent_zoom.anchor ? camera.position.distanceTo(ent_zoom.anchor) : camera.position.distanceTo(controls.target);   // ZOOM_CURSOR_207: to the point
        if (L0 > 0 && isFinite(L0)) k = k < 0 ? Math.max(k, Math.log(1 - Math.min(0.9, 2 / L0))) : Math.min(k, Math.log(1 + 2 / L0));
      }
      e.preventDefault();
      ent_zoom.pending = Math.max(-4, Math.min(4, ent_zoom.pending + k));
      if (cam.roofed) {   // WHEEL_ROOFED_205 b: what is still to travel under a roof is never more than 8 amot
        const L1 = ent_zoom.anchor ? camera.position.distanceTo(ent_zoom.anchor) : camera.position.distanceTo(controls.target);   // ZOOM_CURSOR_207
        if (L1 > 0 && isFinite(L1)) ent_zoom.pending = Math.max(Math.log(1 - Math.min(0.9, 8 / L1)), Math.min(Math.log(1 + 8 / L1), ent_zoom.pending));
      }
      if (!ent_zoom.held) {
        ent_zoom.held = true;
        controls.enableZoom = false;
      }
    };
    el.addEventListener("wheel", (e) => onWheel(e, false), { capture: true, passive: false });
    // ENTER_ZOOM_211 (the user, 15.11.2026: "הסמן לא עושה כלום אמנם רואים אותו אבל הוא לא מגדיל את המקום (צריך שבלחיצה על אנטר יגדיל
    // את המקום שנמצא עליו)"; his recording: the magnifying glass went from place to place in the Holy and nothing grew): Enter brings
    // the eye half the way to the point of the model under the cursor - Shift + Enter takes it back, twice as far - and a double
    // click does as Enter. While the cursor is over the picture the key is the picture's, whichever button the last click left the
    // focus on (a field one types in keeps its own Enter, and so do the open dialogs). Never nearer than six amot to the point: the
    // wheel's own limit is two and a half, and at a point of a floor the picture went white (the end of his recording).
    const curAt = { x: 0, y: 0, over: false };
    el.addEventListener("pointermove", (e) => { curAt.x = e.clientX; curAt.y = e.clientY; curAt.over = true; }, { passive: true });
    el.addEventListener("pointerenter", (e) => { curAt.x = e.clientX; curAt.y = e.clientY; curAt.over = true; }, { passive: true });
    el.addEventListener("pointerleave", () => { curAt.over = false; }, { passive: true });
    const zoomAtCursor = (x, y, out) => {
      if (ent_load.loading || !controls || controls.enabled === false || flyAnim) return false;
      const P = ent_zoomAnchor(el, x, y);
      const Lp = P ? camera.position.distanceTo(P) : 0;
      if (!(Lp > 0) || !isFinite(Lp)) return false;
      const NEAR = 6;
      if (!out && Lp <= NEAR + 0.05) return true;   // there already (the key is still the picture's)
      ent_zoom.anchor = P;
      ent_zoom.ax = x;
      ent_zoom.ay = y;
      ent_zoom.aT = performance.now();
      ent_zoom.pending = out ? Math.log(2) : Math.log(Math.max(0.5, NEAR / Lp));
      ent_zoom.notch = false;   // WHEEL_9_NZR
      return true;
    };
    window.__zoomQA.enter = (x, y, out) => zoomAtCursor(x, y, !!out);   // (tests)
    window.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented || e.repeat || !curAt.over) return;
      const a = document.activeElement, tag = a && a.tagName ? String(a.tagName).toUpperCase() : "";
      if (tag === "TEXTAREA" || tag === "SELECT" || (a && a.isContentEditable) ||
        (tag === "INPUT" && !/^(checkbox|radio|button|submit|reset|range|color)$/i.test(String(a.type || "text")))) return;
      for (const id of ["tm-confirm", "tm-help", "tm-news"]) { const d = document.getElementById(id); if (d && d.style.display === "flex") return; }
      if (document.querySelector("dialog[open]")) return;
      if (zoomAtCursor(curAt.x, curAt.y, e.shiftKey)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    el.addEventListener("dblclick", (e) => { if (zoomAtCursor(e.clientX, e.clientY, e.shiftKey)) e.preventDefault(); });
    window.addEventListener("wheel", release, { passive: true });
    // 1.0.1-K review (ui-4): a pinch with the pointer over a pill, the label's card, the side panel, the nav row or the presentation's
    // box never reached the canvas listener (they are the canvas's siblings under body), so nothing prevented it and the WebView zoomed
    // the whole page - and a later pinch over the canvas could not undo it. This window listener (capture, non-passive) keeps EVERY
    // ctrl + wheel from zooming the page, during the load too; over the canvas the listener above still dollies the camera, and a plain
    // wheel (the panel's scrolling) is left alone.
    // PINCH_ANY_NZR (nav-zoom-rotate, 2.12.2026; the user: in Beit Rishon the touchpad's pinch did nothing at all, in Beit Sheni it
    // worked): a pinch zoomed only with the pointer over the picture itself - over the side panel, the nav row, the compass, an on-model
    // pill, an open card or the top bar this listener took it from the page and nothing else did (the code of the two houses is one; in
    // a probe of every view of both houses the pinch over the picture moved the eye everywhere). Now a pinch over the house's own panels
    // zooms the view too, toward its target (the + / − buttons' way); not over a dialog (what's new, the help, the report, printing, the
    // cloud's question) or the presentation's box and menu
    const PINCH_SKIP = "#tm-news, #tm-help, #tm-report, #tm-printdlg, #tm-confirm, #tm-tour-box, #tm-tour-menu, dialog";
    window.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const t = e.target;
      if (t === el || !t || t.nodeType !== 1 || (t.closest && t.closest(PINCH_SKIP))) return;
      onWheel(e, true);
    }, { capture: true, passive: false });
  })(renderer.domElement);
  // WHEEL_9_NZR: a burst of mouse notches (a wheel spun fast) is drawn out at 6 of the log-distance a second at most - 10% of the
  // distance in a frame of 60 a second; a notch alone (9%, of which 35% goes in the first frame) is never held by it. The pinch, the
  // touchpad's slide and Enter are not bound
  var ENT_WHEEL_RATE = 6;
  function ent_zoomBurst(step) {
    if (!ent_zoom.notch) return step;
    const lim = ENT_WHEEL_RATE * Math.min(250, Math.max(1, ent_view.dt || 16.7)) / 1000;
    return Math.max(-lim, Math.min(lim, step));
  }
  // one easing step of the pending zoom (called by the animation loop before controls.update)
  function ent_zoomStep() {
    if (ent_zoom.held) {
      ent_zoom.held = false;
      controls.enableZoom = true;
    }
    if (flyAnim) {
      ent_zoom.pending = 0;
      ent_zoom.anchor = null;   // ZOOM_CURSOR_207
      return;
    }
    const p = ent_zoom.pending;
    if (Math.abs(p) < 1e-4) {
      ent_zoom.pending = 0;
      return;
    }
    // ZOOM_CURSOR_207: to the point under the cursor - the eye and the target scaled toward it by one ratio (it stays under the cursor)
    if (ent_zoom.anchor) {
      const P = ent_zoom.anchor;
      let step = ent_zoomBurst(Math.abs(p) < 2e-3 ? p : p * Math.max(0.35, 1 - Math.exp(-ent_view.dt / 40)));
      const Lp = camera.position.distanceTo(P), L = camera.position.distanceTo(controls.target);
      if (!(Lp > 0) || !isFinite(Lp) || !(L > 0) || !isFinite(L)) {
        ent_zoom.pending = 0;
        ent_zoom.anchor = null;
        return;
      }
      if (cam.roofed) {   // WHEEL_ROOFED_205 b, to the point: 20 amot a second at most
        const lim = 20 * Math.min(100, Math.max(1, ent_view.dt || 16)) / 1000, d = Lp * (Math.exp(step) - 1);
        if (Math.abs(d) > lim) step = Math.log(Math.max(0.05, 1 + Math.sign(d) * lim / Lp));
      }
      let s = Math.exp(step);
      const DMIN = cam.roofed ? 2 : 2.5;   // never into the thing itself (under a roof 2: cam_keepInside's own margin is not met)
      if (s < 1 && Lp * s < DMIN) {
        if (Lp <= DMIN + 1e-3) { ent_zoom.pending = 0; return; }
        s = DMIN / Lp;
      }
      const L2 = Math.min(controls.maxDistance || 2200, Math.max(controls.minDistance || 2, L * s));
      s = L2 / L;
      camera.position.sub(P).multiplyScalar(s).add(P);
      controls.target.sub(P).multiplyScalar(s).add(P);
      ent_zoom.pending = Math.abs(Math.log(s) - step) < 1e-6 ? p - step : 0;   // at a limit: drop the rest
      return;
    }
    // 1.0.1-L (L.87): eased in time, not per frame (at a low frame rate 35% a frame ran on for a second after the fingers stopped)
    let step = ent_zoomBurst(Math.abs(p) < 2e-3 ? p : p * Math.max(0.35, 1 - Math.exp(-ent_view.dt / 40)));
    const off = ent_zoom.off.copy(camera.position).sub(controls.target);
    const L = off.length();
    if (!(L > 0) || !isFinite(L)) {
      ent_zoom.pending = 0;
      return;
    }
    if (cam.roofed) {   // WHEEL_ROOFED_205 b: under a roof the eye goes 20 amot a second at most
      const lim = 20 * Math.min(100, Math.max(1, ent_view.dt || 16)) / 1000, d = L * (Math.exp(step) - 1);
      if (Math.abs(d) > lim) step = Math.log(Math.max(0.05, 1 + Math.sign(d) * lim / L));
    }
    const L2 = Math.min(controls.maxDistance || 2200, Math.max(controls.minDistance || 2, L * Math.exp(step)));
    camera.position.copy(controls.target).add(off.setLength(L2));
    ent_zoom.pending = L2 === L * Math.exp(step) ? p - step : 0;   // at a limit: drop the rest
  }
  // ZOOM_EASE_NZR (nav-zoom-rotate, 2.12.2026; the user's recording: the + and − buttons zoom very slowly - a press was one jump of 3% of
  // the distance (70-ui.js zoomBy 0.97 / 1.03), and holding repeated it every 40 ms: x 0.47 a second, in jumps): THE ZOOM DRIVE of the
  // + / − buttons and keys (70-ui.js zoomHold -> ctx.shared.zoomDrive), as Google Earth's. A press is an eased step of 30% of the distance
  // to the target - x 0.7 closer, x 1 / 0.7 farther (− undoes +) - drawn out over about a quarter of a second (an ease-out: the rest of
  // the step shrinks by e every 65 ms, 97% of it done in 230 ms). Held past 0.2 s, the zoom goes on smoothly in every frame, at 0.75 of
  // the log-distance a second rising to 1.1 at 1.4 s (the distance halves in 0.92 s at first and in 0.63 s from 1.4 s on; with the press's
  // step: x 0.51 in 0.7 s, x 0.26 in 1.4 s, x 0.12 in 2.1 s - half the distance every 0.7 s). Let go - the zoom ends, smoothly (the rest
  // of the step, 65 ms). Toward the target, as the buttons always were (the wheel goes to the point under the cursor). The limits are
  // the wheel's: controls.minDistance and maxDistance (0.3 and 1400) - a step that meets one stops there; under a roof the eye goes 20
  // amot a second at most (WHEEL_ROOFED_205 b: a hall's far target - the step longer, not a run through it). In "look" (a hall seen
  // from within) it is the wheel's dolly too - the eye walks toward the target and back. After it the camera's mode is decided again,
  // as after the wheel (cam_decideSoon: CAM_NEAR, the roof). The real clock (window.performance: a demonstration's speed does not hurry
  // it), each frame's part at most a quarter second.
  // In walk mode the walker walks instead: a press, four amot (0.67 s at WALK_PACE, 6 amot a second); held, on at the walking pace until
  // let go (until now each call walked 0.16 s more - a key's press one amah, a click of 0.1 s three calls, 2.9 amot - and a hold walked on
  // up to 0.9 s, five amot, after it was let go: ent_walkNudge, which the wheel keeps).
  var ZB_STEP = -Math.log(0.7), ZB_TAU = 65, ZB_WALK_MS = 670;
  var ent_zb = { pend: 0, dir: 0, t0: 0, last: 0, walk: 0, walkMin: 0, off: new Vector3() };
  function ent_zbSs(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function ent_zbRate(s) { return 0.75 * ent_zbSs(0.2, 0.4, s) + 0.35 * ent_zbSs(0.4, 1.4, s); }   // the hold's pace after s seconds held (log-distance a second)
  function ent_zbIdle() { return !ent_zb.dir && !ent_zb.pend; }
  function ent_zbPress(dir) {   // dir -1: closer (+), 1: farther (−)
    const Z = ent_zb;
    dir = dir < 0 ? -1 : 1;
    if (ent_load.loading || !controls || ent_xr.on) return;
    if (flyAnim) cam_flyStop();   // CAM_219 (2): a nav button or key in a flight ends it, and acts at once
    if (ent_wm.on) {   // walk mode: forward (+) or back (−) - at least the press's four amot
      const W = ent_walk, now = performance.now(), a = dir < 0 ? "fwdTo" : "backTo", b = dir < 0 ? "backTo" : "fwdTo";
      Z.dir = 0;
      Z.pend = 0;
      W[b] = 0;
      W[a] = Math.max(W[a], now + ZB_WALK_MS);
      Z.walk = dir;
      Z.walkMin = W[a];
      return;
    }
    const now = window.performance.now();
    if (ent_zbIdle()) Z.last = now;
    Z.walk = 0;
    Z.dir = dir;
    Z.t0 = now;
    Z.pend += dir * ZB_STEP;
  }
  function ent_zbRelease() {
    const Z = ent_zb;
    Z.dir = 0;
    if (Z.walk) {   // the walk ends now - or when the press's four amot are walked
      const W = ent_walk, a = Z.walk < 0 ? "fwdTo" : "backTo";
      W[a] = Math.min(W[a], Math.max(Z.walkMin, performance.now()));
      Z.walk = 0;
    }
  }
  function ent_zbStepBy(lnf) {   // one eased step to exp(lnf) times the distance (70-ui.js zoomBy); in walk mode a short walk, as before
    if (!(isFinite(lnf) && lnf)) return;
    if (ent_load.loading || !controls || ent_xr.on) return;
    if (ent_wm.on) { ent_walkNudge(lnf < 0 ? 1 : -1); return; }
    if (flyAnim) cam_flyStop();
    if (ent_zbIdle()) ent_zb.last = window.performance.now();
    ent_zb.pend += lnf;
  }
  function ent_zbStep() {   // every frame, after the wheel's step (the animation loop)
    const Z = ent_zb;
    if (Z.walk) {   // held in walk mode: the walk goes on while it is held
      if (!ent_wm.on) Z.walk = 0;
      else { const W = ent_walk, a = Z.walk < 0 ? "fwdTo" : "backTo"; W[a] = Math.max(W[a], performance.now() + 250); }
      return;
    }
    if (ent_zbIdle()) return;
    const now = window.performance.now(), dt = Math.max(0, Math.min(250, now - Z.last));
    Z.last = now;
    if (flyAnim || ent_load.loading || ent_wm.on || !controls) {   // a flight (a place, a view), walk mode, a load: the zoom ends
      Z.pend = 0;
      Z.dir = 0;
      return;
    }
    if (Z.dir) Z.pend += Z.dir * ent_zbRate((now - Z.t0) / 1000) * dt / 1000;
    if (!Z.pend) return;
    let step = Math.abs(Z.pend) < 1e-3 ? Z.pend : Z.pend * (1 - Math.exp(-dt / ZB_TAU));
    const off = Z.off.copy(camera.position).sub(controls.target);
    const L = off.length();
    if (!(L > 0) || !isFinite(L)) {
      Z.pend = 0;
      return;
    }
    if (cam.roofed) {   // WHEEL_ROOFED_205 b: under a roof the eye goes 20 amot a second at most
      const lim = 20 * Math.max(1, dt) / 1000, d = L * (Math.exp(step) - 1);
      if (Math.abs(d) > lim) step = Math.log(Math.max(0.05, 1 + Math.sign(d) * lim / L));
    }
    const want = L * Math.exp(step), L2 = Math.min(controls.maxDistance || 2200, Math.max(controls.minDistance || 2, want));
    camera.position.copy(controls.target).add(off.setLength(L2));
    Z.pend = Math.abs(L2 - want) <= want * 1e-9 ? Z.pend - step : 0;   // at a limit: the rest is dropped (held, the next frame's part too)
    if (Math.abs(Z.pend) < 1e-6) Z.pend = 0;
    cam_decideSoon(400);   // the mode, the roof and the floor afresh - as after the wheel
  }
  // TURN_DIR_NZR: the nav row's ⟲ ⟳ in walk mode turn the walker, as his own ⟲ ⟳, Ctrl + ← → and Q E do (ent_walkerStep: 1.9 radians a
  // second; until now they turned the eye, and the walker took it back the next frame - nothing happened). The buttons call it every 50 ms
  // while held: each call keeps his turn on 90 ms more
  var ent_wturn = { t: 0, k: "" };
  function ent_walkTurnPulse(dir) {
    if (!ent_wm.on) return;
    const k = dir > 0 ? "turnR" : "turnL";
    if (ent_wturn.k && ent_wturn.k !== k) ent_wm[ent_wturn.k] = false;
    ent_wturn.k = k;
    ent_wm[k] = true;
    clearTimeout(ent_wturn.t);
    ent_wturn.t = setTimeout(() => { if (ent_wturn.k) ent_wm[ent_wturn.k] = false; ent_wturn.k = ""; }, 90);
  }
  //@@slot ent_view
  var ent_viewN = [0, 0];
  function ent_viewNear(x, z) {   // the nearest point of the axis, into ent_viewN
    const ax = ENT_BX[0] - ENT_AX[0], az = ENT_BX[1] - ENT_AX[1];
    const t = Math.max(0, Math.min(1, ((x - ENT_AX[0]) * ax + (z - ENT_AX[1]) * az) / (ax * ax + az * az)));
    ent_viewN[0] = ENT_AX[0] + ax * t;
    ent_viewN[1] = ENT_AX[1] + az * t;
  }
  function ent_viewInclude(p) {   // a flight: its target is inside the limit
    ent_viewNear(p[0], p[2]);
    ent_view.R = Math.max(ent_view.R0, Math.hypot(p[0] - ent_viewN[0], p[2] - ent_viewN[1]) + 30);
    ent_view.yMax = Math.max(ent_view.yMax, p[1]);
    ent_view.yMin = Math.min(ent_view.yMin, p[1]);
  }
  function ent_clampView() {
    if (flyAnim || ent_load.loading || !controls) { if (flyAnim) ent_view.back = false; return; }
    if (ent_view.back) { ent_view.back = false; if (ent_viewHome()) return; }   // VIEW_BACK_701
    // WALK_LIMITS_701 (דיווחי משתמש, 23.12.2026: ״בירידה משער טדי החוצה, לקראת סוף הירידה, המסך מתחיל לרקוד״; ״הכבש נעלם וההולך מרחף באוויר והמסך מרצד״):
    // הגבול התחתון של המבט הוא חמש עשרה אמות תחת הר הבית, והכבשים שמחוץ לשערים יורדים עשרים ושמונה. מאמצע הכבש ומטה הורמה העין בכל תמונה אל הגבול,
    // ומצלמת ההולך החזירה אותה - ומכאן הריצוד. במצב הליכה העין של ההולך: היא במקום שבו הוא עומד, והגבולות אינם נוגעים בה
    if (ent_wm.on) return;
    const q = controls.target, d = ent_view.d;
    ent_viewNear(q.x, q.z);
    const nx = q.x - ent_viewN[0], nz = q.z - ent_viewN[1], L = Math.hypot(nx, nz), k = L > ent_view.R ? ent_view.R / L : 1;
    d.set(ent_viewN[0] + nx * k - q.x, Math.min(ent_view.yMax, Math.max(ent_view.yMin, q.y)) - q.y, ent_viewN[1] + nz * k - q.z);
    if (d.x === 0 && d.y === 0 && d.z === 0) return;
    q.add(d);
    camera.position.add(d);
  }
  // VIEW_BACK_701 (הסריקה הכללית, 23.12.2026): הדגמה שנגמרת מחוץ למקדש (שפך הדשן, תנור הפסח, הר המשחה), או שנעצרת באמצע הדרך, מחזירה את גבולות המבט
  // למקומם, והמצלמה נגררה אל הגבול הקרוב - אל תוך כותל של הר הבית, או אל האוויר. עכשיו, כשמה שרואים נמצא רחוק מן הגבולות, חוזרים אל המבט הרגיל של המזבח.
  // ctx.shared.viewLimits.back - במקום set, בסוף הדגמה; הבדיקה בתמונה הבאה (ent_clampView), וכשכבר יוצאים אל מקום אחר או שהתחילה הדגמה אחרת - אין חוזרים.
  // (במצב הליכה המצלמה של ההולך - אין נוגעים בה)
  function ent_viewBack(o) { if (o) Object.assign(ent_view, o); ent_view.back = true; }
  function ent_viewHome() {
    try {
      if (ent_wm.on) return false;
      const q = controls.target;
      ent_viewNear(q.x, q.z);
      if (Math.hypot(q.x - ent_viewN[0], q.z - ent_viewN[1]) < ent_view.R + 12 && q.y > ent_view.yMin - 12) return false;
      const V = ctx.shared.flyPoints && ctx.shared.flyPoints.mizbeach;
      if (!V) return false;
      const W = typeof ctx.shared.warpP === "function" ? ctx.shared.warpP : (p) => p, p = W(V.pos), t = W(V.target);
      cam_killInertia(); cam_lookEnd();
      cam.lookLock = false; cam.lookForce = false; ent_zoom.pending = 0; ent_lift.pending = 0; ent_lift.v = 0;
      camera.position.set(p[0], p[1], p[2]); controls.target.set(t[0], t[1], t[2]);
      return true;
    } catch (_) { return false; }
  }
  function ent_damp(t) {
    const dt = ent_view.last == null ? 16.7 : Math.max(1, Math.min(1000, t - ent_view.last));
    ent_view.last = t;
    ent_view.dt = dt;
    controls.dampingFactor = Math.max(0.06, Math.min(0.85, 1 - Math.exp(-dt / 140)));
  }
  var root = new Group();
  scene.add(root);
  ctx = {
    THREE: three_module_exports,
    scene,
    root,
    M,
    TEX,
    H,
    LV,
    CO,
    labels: [],
    animated: [],
    cutaway: [],
    interiorOnly: [],
    layers: {},
    shared: {
      //@@slot set
      // GI_OFF_303 (the user, 18.11.2026, over a picture of the heichal: "טכנולוגיית האור החוזר אתה מבטל עכשיו! לא לזה התכוונתי, אא\"כ
      // זה באג"; "תראה את העמעום מה זה האפור הזה?"): with both light rows on, the bounce's own ambient occlusion (radius 12 amot, 2
      // slices of 6 steps a pixel, no filter over time) took the place of the soft corner shadow, and every floor and wall came out
      // dimmed grey in blotches, the bounced light itself speckled - not a slip of the code but the method at a cost a weak computer
      // can bear. The row "אור חוזר מהקירות" is gone (giReady false: 70-ui.js builds no row and reads no stored "tm.hq.gi") and the
      // bounce is never drawn, whatever is asked; "צל רך בפינות" (GTAO) stays. The GI code stays in 85-hq.js, idle.
      gpu: { name: ent_gpu.name, maker: ent_gpu.maker, kind: ent_gpu.kind, raw: ent_gpu.raw, rate: () => ent_res.rate(), adapt: (on) => { if (typeof on === "boolean") ent_res.on = on; return ent_res.on; } },   // GPU_702, ADAPT_702 (70-ui.js: ההגדרות והדיווח)
      hq: { get ao() { return ent_hq.S.ao; }, get gi() { return false; }, giReady: false, set: (aoOn) => ent_hq.set(aoOn, false), get freed() { return ent_hq.freed; } }   // HQ_302; GI_OFF_303; HQ_FREE_R16: freed - for the tests
    },
    // WALK_PLACE_471: a module's own flight in walk mode (a row's view flown by the module itself - the slaughterhouse's layouts) takes
    // the walker there too, as the UI's flights do (70-ui.js fly)
    flyTo: (p, t, d, o) => (ent_wm.on ? ent_walkFlyAway(p, t, d, o) : flyTo(p, t, d, o)),
    raycast: ent_intersect,
    camIndoors: cam_indoors,   // 1.2.0: mode "look" - 70-ui.js's nav buttons and keys turn in place
    camPass: cam_pass,         // 1.2.0: indoors the fade loop of 70-ui.js lets the eye see through the buildings' walls and ceilings
    camPassHit: cam_passHit,   //   (every building surface but a floor at or under the target)
    camMode: () => cam.mode,
    camDecide: cam_decide,
    // CAM_FOLLOW_G15 (the user, 24.11.2026: "המכונה מאבדת את המצלמה לאחר הקידוש הראשון"): the floor under the target, taken afresh (cam.floorY is
    // otherwise decided only at the rare moments listed above, e.g. at the end of a flight). A demonstration that moves the eye and the target by itself
    // (the laver's base: its follow view, 45-vessels.js) asks for it, and keeps the eye over it - the guard below then never lifts that eye
    // (the follow took any lift for a hand on the camera and ended)
    camFloorUnderTarget: () => cam_floorTake(controls.target),
    camFlying: () => !!flyAnim,      // CAM_219 (2): 70-ui.js's compass turn gives way to a flight
    camFlyStop: () => cam_flyStop(), // CAM_219 (2): the nav buttons and keys end a flight, as a press on the model does
    camInside: { get: () => cam_inRoom(), set: (on) => { const fs = ctx.shared && ctx.shared.fadeState; if (!fs) return; if (on) fs.hide = false; else { fs.on = true; fs.hide = true; } } },   // MERGE_WALLS_480: the walls tool's "גם קירות הבניין"
    camera,
    controls,
    renderer
  };
  //@@slot after-root
  ctx.shared.batch = { stats: () => ent_batch.stats(), off: () => ent_batch.off(), list: () => ent_batch.B.batches.map((b) => b.mesh), undoAt: (i) => ent_batch.undo(ent_batch.B.batches[i]) };   // BATCH_R15 (list, undoAt - for the tests)
  if (ctx.shared.walkMode) Object.defineProperties(ctx.shared.walkMode, { view: { configurable: true, get: () => ent_wm.view }, yaw: { configurable: true, get: () => ent_wm.yaw } });   // HOUSE_OPEN_800
  if (ctx.shared.walkMode) ctx.shared.walkMode.at = () => [ent_wm.x, ent_wm.fy, ent_wm.z];   // WALKERS_ASIDE_702: איפה עומד ההולך (ההולכים האחרים זזים מדרכו)
  if (ctx.shared.walkMode) ctx.shared.walkMode.nudge = ent_walkNudge;   // WALK_FLOOR_A2 (4): 70-ui.js zoomBy, in walk mode
  if (ctx.shared.walkMode) ctx.shared.walkMode.turnPulse = ent_walkTurnPulse;   // TURN_DIR_NZR: 70-ui.js orbitBy, in walk mode
  ctx.shared.demoWalker = { set: ent_pwSet, get on() { return ent_pw.on; }, dbg: () => ent_pw };   // PILGRIM_FIG_488: the pilgrim's walk (both houses)
  // ZOOM_EASE_NZR: 70-ui.js zoomHold (the + / − buttons and keys) and zoomBy; held - for the tests
  ctx.shared.rayFirst = (ray, list, accept) => ent_intersect.first(ray, list, accept);   // CHEL_FAST_800: הפגיעה הראשונה ברשימה
  ctx.shared.rayHold = (f) => { ent_intersect.hold(true); try { return f(); } finally { ent_intersect.hold(false); } };   // NEAR_LIST_800: כמה קרניים ברצף שביניהן דבר אינו זז - התיבות נשאלות פעם אחת
  ctx.shared.zoomDrive = { press: ent_zbPress, release: ent_zbRelease, step: ent_zbStepBy, get held() { return ent_zb.dir || ent_zb.walk; }, get pending() { return ent_zb.pend; } };
  ctx.shared.vr = { allowed: ent_vrAllowed, check: ent_vrCheck, start: ent_vrStart, end: () => { try { if (ent_xr.session) ent_xr.session.end(); } catch (_) {} }, get on() { return ent_xr.on; } };   // VR_470
  if (!ctx.shared.floorY) ctx.shared.floorY = (x, y, z) => cam_floorY({ x, y, z });
  // STEP_OVER_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות הגובה): בין ראש הכבש למזבח יש רווח - מלא נימא, חצי אמה או אמה ורבע, לפי השיטה.
  // הרצפה שתחת הדמויות נמדדת בקרן אחת כלפי מטה, ומי שעבר שם נפל לרגע אל הסובב (כשלוש אמות) וחזר. כך בניסוך המים שבבית ראשון, ובשני הבתים
  // בשיטות הרווח הרחב. להולך במצב הליכה יש שם משטח שקוף (RAMP_BRIDGE_482: מישור הכבש הנמשך עד ראש המזבח); מעתה הדמויות פוסעות עליו גם
  // הן. המשטח זז עם הכבש, ולכן הוא במקומו בכל שיטה - במקום המזבח, במידותיו ובכבשיו
  {
    const fy0 = ctx.shared.floorY, bv = new Vector3();
    let L = [], next = 0;
    const list = () => {
      const now = performance.now();
      if (!L.length && now >= next) {
        next = now + 2000;
        scene.traverse((o) => {
          if (!o.isMesh || o.name !== "rampWalkBridge") return;
          const p = o.geometry.attributes.position;
          L.push({ o, x0: p.getX(0), x1: p.getX(1), z0: p.getZ(0), z1: p.getZ(2), y0: p.getY(0), y1: p.getY(2) });
        });
      }
      return L;
    };
    const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    // FLOOR_RETRY_701 (אותה סריקה): רשימת הגופים שהקרן פוגשת נאספת פעם בשנייה, ומה שלא הוצג באותו רגע (למשל קרקע העמק, כשהמצלמה מתקרבת אליו)
    // חסר בה עד האיסוף הבא. הכהן שהלך אל השילוח בבית ראשון נפל כך לרגע, אחת־עשרה פעמים, ארבע עד תשע אמות אל תוך האדמה. לא נמצאה רצפה - אוספים שוב
    // ומודדים שוב, מיד
    let retryAt = 0;
    ctx.shared.floorY = (x, y, z) => {
      let g = fy0(x, y, z);
      if (!(g > -1e8)) { const now = performance.now(); if (now >= retryAt) { ent_sol.t = -1e9; g = fy0(x, y, z); if (!(g > -1e8)) retryAt = now + 400; } }
      for (const b of list()) {
        b.o.worldToLocal(bv.set(x, 0, z));
        if (bv.x < b.x0 || bv.x > b.x1 || bv.z < b.z0 || bv.z > b.z1 || !shown(b.o)) continue;
        bv.y = b.y0 + (b.y1 - b.y0) * (bv.z - b.z0) / (b.z1 - b.z0);
        b.o.localToWorld(bv);
        if (bv.y > g && bv.y <= y + 0.3) g = bv.y;
      }
      return g;
    };
  }
  ctx.shared.wallBetween = ent_wallBetween;   // WALKERS_WALL_701
  // SEEN_FROM_702: האם הנקודה (במספרי העולם) נראית מן העין - אין דבר ביניהן, עד skip אמות לפניה. לתוויות שתלויות על חפץ (מה שבתוך הארון)
  ctx.shared.seenFromEye = (x, y, z, skip) => {
    const S = ctx.shared.seenFromEye, ray = S.ray || (S.ray = new Raycaster()), v = S.v || (S.v = new Vector3());
    const L = v.set(x, y, z).sub(camera.position).length() - (skip || 0);
    if (!(L > 0.05)) return true;
    ray.camera = camera; ray.set(camera.position, v.normalize()); ray.near = 0; ray.far = L;
    try { return !ent_intersect.first(ray, ent_solids(false)); } catch (_) { return true; }
  };
  // LABEL_SEEN_801 (יוני, 31.12.2026, 02:00: ״התוויות של הגן עדיין נשארו״ - דרך קירות בית יער הלבנון; ״יש תוויות שנחתכות בבית ראשון״): האם תווית נראית מן העין. קרן אל אמצע התווית: אין דבר לפניה -
  // נראית; התווית עומדת בתוך הקיר עצמו או סמוך לו (שם של שער, של משקוף; עד שלוש אמות מפניו, ועד שש כשאין דבר בינה ובין העין מבפנים) - נראית; קיר שעומד לפניה - אינה נראית. top - מספר: תווית שנקבעה מעל החפץ שהיא מתארת (l.onTop) או שם של שער: רק דבר שרחוק ממנה
  // יותר מכך מסתיר אותה. מסתירים: כל המוצקים של המצלמה, וגם בתי העיר (walkOnly). לולאת התוויות (70-ui.js) מציגה תווית שנראית - שלמה, ואחרת - אינה מציגה אותה
  // חמש נקודות לאורך התווית (האמצע, ושתיים לכל צד; half - שליש מרוחבה) - והרוב קובע: עמוד דק או קורות גג שעומדים בדיוק לפני האמצע או לפני הצדדים אינם מעלימים אותה. כשהאמצע והצד נראים - די בשתיים
  ctx.shared.labelShown = (p, half, top) => {
    const f = ctx.shared.labelSeen, e = camera.matrixWorld.elements, at = (k) => f(p.x + e[0] * half * k, p.y + e[1] * half * k, p.z + e[2] * half * k, top), a = at(0); if (!(half > 0.4)) return a;
    const b = at(1); if (a && b) return true; const c = at(-1); if (!a && !b && !c) return false;
    let n = (a ? 1 : 0) + (b ? 1 : 0) + (c ? 1 : 0); if (at(0.5)) n++; if (n < 3 && at(-0.5)) n++; return n >= 3;
  };
  // כותל שמוצג שקוף עכשיו (וכותל שהוסר מעיני ההולך) וגם הצד שחתך הסיר - אינם מסתירים תווית, אף שהם ברשימת המוצקים (tmPass)
  const lblSolid = (h) => { const o = h.object, M = o.material, m = Array.isArray(M) ? M[h.face ? h.face.materialIndex : 0] : M; if (m && m.transparent && m.opacity < 0.5) return false;
    const P = m && m.clippingPlanes; if (P && P.length) { let n = 0; for (const p of P) if (p.distanceToPoint(h.point) < 0) n++; if (m.clipIntersection ? n === P.length : n > 0) return false; }   // הצד שהחתך הסיר
    return ent_wlSeen(h); };
  ctx.shared.labelSeen = (x, y, z, top) => {
    const S = ctx.shared.labelSeen, ray = S.ray || (S.ray = new Raycaster()), v = S.v || (S.v = new Vector3()), w = S.w || (S.w = new Vector3()), A = ent_solidsAll(false), O = ent_sol.walkOnly;
    // הרשימה: רק מה שצויר בתמונה האחרונה - גוף שלא צויר עומד מאחורי כותל או מחוץ לתמונה, ואינו מסתיר דבר. כשהמנגנון שיודע מה צויר אינו פועל (engine.js, ent_occ) - כל המוצקים
    let Q = S.q; const F = ent_occ.frame, dr = F > 0 && ent_occ.mk === F; if (!Q || Q.a !== A || Q.o !== O || Q.f !== F || Q.dr !== dr) { let k = 0; const D = dr ? A.filter((o) => (o.__df === F ? ++k : !o.frustumCulled)) : A, L = dr && k > 2 ? D : A; Q = S.q = { a: A, o: O, f: F, dr, l: O.length ? L.concat(O) : L }; }
    const d = v.set(x, y, z).sub(camera.position).length(); if (!(d > 1.6)) return true; v.multiplyScalar(1 / d);
    ray.camera = camera; ray.set(camera.position, v); ray.near = 0; ray.far = d - 0.9;
    if (camera.userData.planCut) { const m = camera.matrixWorld.elements; ray.near = camera.near / Math.max(0.2, -(v.x * m[8] + v.y * m[9] + v.z * m[10])); if (!(ray.near < ray.far)) return true; }   // מבט־על חתוך (GATE_PLAN_702): מה שמעל החתך אינו מצויר, ואינו מסתיר
    let h = null; try { h = ent_intersect.first(ray, Q.l, lblSolid); } catch (_) { return true; }
    if (!h) return true; const gap = d - h.distance; if (top === 7 && h.face && Math.abs(w.copy(h.face.normal).transformDirection(h.object.matrixWorld).y) > 0.5) top = 0;   // שם של שער - רק דרך הכותל שלו, ולא דרך רצפה של עלייה שמעליו
    if (top) return gap < top; if (gap > 6) return false; if (gap < 3) return true;
    ray.set(w.set(x, y, z), v.negate()); ray.near = 0; ray.far = gap + 0.05; try { return !ent_intersect.first(ray, Q.l, lblSolid); } catch (_) { return true; }
  };
  ctx.shared.isFlying = () => !!flyAnim;   // WALKERS_EAGER_700: ההולכים אינם מופיעים לראשונה באמצע תעופה (sheni 57-chatat.js, src 61-hakhel.js)
  // KID_CLEAR_470: the first solid on the line from a to b ([x, y, z]) - its distance from a - or null when the line is clear (the camera's
  // solids: the demonstrations' figures and props are not among them); Beit Sheni's kiddush keeps its side view clear with it (55-tamid.js)
  ctx.shared.sightHit = (a, b) => {
    try {
      const A = new Vector3(a[0], a[1], a[2]), dir = new Vector3(b[0], b[1], b[2]).sub(A), L = dir.length();
      if (!(L > 0.01)) return null;
      const ray = cam.raySight || (cam.raySight = new Raycaster());
      ray.camera = camera;
      ray.set(A, dir.divideScalar(L));
      ray.near = 0;
      ray.far = L;
      const h = ent_intersect.first(ray, ent_solids(false));
      return h ? h.distance : null;
    } catch (_) {
      return null;
    }
  };
  ctx.shared.solidsChanged = () => { ent_sol.t = -1e9; };   // ONE_FLIGHT_420: a reading that puts parts in or out of the scene - the floors' list made again at once   // SCALE_FIG_A2: the floor under a point, in both houses (the Second's had it)
  // CAP_FREE_470 (the scan of 1.12.2026: in a small window a demonstration's caption, centred on the window, lay over the open panel): the
  // demonstrations' captions - the walks', the mesibah's, the kiddush's, the lots', the rejoicing's - centred on the part of the picture left
  // of the open panel, their width kept within it (not at phone width, where the panel is a sheet); with the panel closed as they were.
  // Looked at every 300 ms while one shows
  {
    const CAPS = ["tm-walk-cap", "tm-mes-cap", "tm-kidd-cap", "tm-payis-cap", "tm-simcha-cap", "tm-korban-cap", "tm-aravah-cap", "tm-mukhni-cap", "tm-gates-cap"];   // (+ tm-korban-cap: הסריקה 12.2026, ב2 36 - כתובית הקרבנות ישבה על סרגל הכלים)
    setInterval(() => {
      let cap8 = null;
      try {
        const W = window.innerWidth || 0, pn = document.getElementById("tm-panel");
        const pr = pn && pn.style.display !== "none" ? pn.getBoundingClientRect() : null;
        const free = pr && pr.width > 0 && pr.left > W * 0.4 && pr.left < W && W > (typeof ui_PHONE_MAX === "number" ? ui_PHONE_MAX : 639) ? pr.left : 0;
        for (const id of CAPS) {
          const el = document.getElementById(id);
          if (!el || el.style.display === "none") continue;
          if (el.dataset.mw0 == null) el.dataset.mw0 = el.style.maxWidth || "";
          // CAP_MIDDLE_501 (יוני, 9.12.2026 14:28: ״את פס הכתובית תמרכז״): הכתובית באמצע החלון גם כשהלוח פתוח - ורוחבה עד שפת הלוח
          // משני צדי האמצע. רק כשאין כך מקום ל־320 פיקסלים - באמצע החלק שמשמאל ללוח, כמו עד עכשיו
          // CAP_CARD_503 (סריקת ההדגמות 12.2026, בית ראשון ממצא 10: הכתובית עלתה על פינת הכרטיס הצף, על כפתור ״הצג מקורות״): כרטיס פתוח
          // משמאל מצר אותה משני צדי האמצע - עד שפתו; ורק כשאין כך מקום ל־320 פיקסלים - באמצע החלק שבין הכרטיס ללוח
          let cL = 0;
          try { const xc = document.getElementById("tm-xcard"); if (xc && xc.style.display !== "none" && !xc.classList.contains("min")) { const r = xc.getBoundingClientRect(); if (r.width > 0 && r.right < W * 0.5 && r.bottom > (window.innerHeight || 0) - 220) cL = r.right; } } catch (_) {}
          const PN = ctx.shared.panes, bes = !!(PN && PN.mode && PN.mode() === "beside" && (PN.l || PN.r)); if (bes) cL = PN.l;   // PANES_702: ״ליד התמונה״ - באמצע מה שבין שני הטורים
          const R0 = free || W, halfP = free ? Math.round(2 * (free - W / 2) - 24) : 100000, halfC = cL ? Math.round(2 * (W / 2 - cL) - 24) : 100000;
          const half = Math.min(halfP, halfC), mid = half >= 320 && !bes;
          const left = mid ? "50%" : Math.round((cL + R0) / 2) + "px";
          const mw = !free && !cL ? el.dataset.mw0 : "min(" + (el.dataset.mw0 || "760px") + ", " + (mid ? half : Math.max(160, Math.round(R0 - cL - 24))) + "px)";
          if (el.style.left !== left) el.style.left = left;
          if (el.style.maxWidth !== mw) el.style.maxWidth = mw;
          // CAP_OVER_BAR_482 (seen in the pictures of 2.12.2026: since the new bottom bar, BAR_480, a demonstration's caption - 64 px
          // over the window's foot, in the middle - lay on the tools, and with three lines covered them): the caption stands 10 px
          // above the tools and above the compass, wherever they are under it; 64 px as before where neither is
          const H = window.innerHeight || 0, er = el.getBoundingClientRect();
          let foot = 64;
          for (const bid of ["tm-nav", "tm-compass"]) {
            const b = document.getElementById(bid);
            if (!b) continue;
            const cs = getComputedStyle(b);
            if (cs.display === "none" || cs.visibility === "hidden") continue;
            const r = b.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.right > er.left && r.left < er.right) foot = Math.max(foot, Math.round(H - r.top + 10));
          }
          if (el.style.bottom !== foot + "px") el.style.bottom = foot + "px";
          { const r8 = el.getBoundingClientRect(), v8 = renderer.domElement.getBoundingClientRect(); if (r8.width > 0 && v8.width > 0) cap8 = [(r8.left - v8.left) / v8.width * 2 - 1, (r8.right - v8.left) / v8.width * 2 - 1, 1 - (r8.bottom - v8.top) / v8.height * 2, 1 - (r8.top - v8.top) / v8.height * 2]; }
        }
      } catch (_) {}
      ctx.shared.capRect = cap8;   // LABEL_CAP_800: 70-ui.js, לולאת התוויות
    }, 300);
  }
  ctx.shared.camUnder = (list) => {
    if (!list || !list.length) return false;
    const p = camera.position;
    if (!list.__boxes || list.__boxes.n !== list.length) {
      const bs = [];
      for (const o of list) { try { if (o) bs.push(new Box3().setFromObject(o)); } catch (_) {} }
      bs.n = list.length;
      list.__boxes = bs;
    }
    // ROOF_HOLD_211 (the user's recording, 15.11.2026: "נסגר מיד, לא מציג" - Beit HaMoked's dome came back while he was still looking
    // at the room from outside): a roof also stays off while one LOOKS at what is under it from near by - the view's target is inside
    // the piece's plan and under its top, the eye within 150 of it. Flying to another place still puts it back at once (closeAuto).
    const q = controls ? controls.target : null, look = !!q && p.distanceTo(q) < 150;
    for (const b of list.__boxes) {
      if (b.isEmpty()) continue;
      if (p.x > b.min.x - 1 && p.x < b.max.x + 1 && p.z > b.min.z - 1 && p.z < b.max.z + 1 && p.y < b.max.y + 0.5) return true;
      if (look && q.x > b.min.x - 1 && q.x < b.max.x + 1 && q.z > b.min.z - 1 && q.z < b.max.z + 1 && q.y < b.max.y + 0.5) return true;
    }
    return false;
  };
  // ROOF_BACK_486 (the user's recording, 7.12.2026 00:20: "תראה מה קורה כשלוחצים על מתג שנפגש עם קיר/חומה" - from לשכת העץ, seen from
  // just over the chambers' roofs, to לשכת בית האבן: the roofs came back at the click, right before the eye, and the picture was all
  // stone until the flight had left them): is the eye within d amot of one of the pieces (their boxes, cached as camUnder's)
  ctx.shared.camNear = (list, d) => {
    if (!list || !list.length) return false;
    if (!list.__boxes || list.__boxes.n !== list.length) {
      const bs = [];
      for (const o of list) { try { if (o) bs.push(new Box3().setFromObject(o)); } catch (_) {} }
      bs.n = list.length;
      list.__boxes = bs;
    }
    const p = camera.position;
    for (const b of list.__boxes) if (!b.isEmpty() && b.distanceToPoint(p) < d) return true;
    return false;
  };
  ctx.shared.openFor = (id, ms) => {
    const b = (ctx.shared.modelButtons || []).find((x) => x && x.id === id);
    if (!b) return false;
    const T = ctx.shared.__pillT || (ctx.shared.__pillT = {});
    if (!b.get()) { b.set(true); T[id] = T[id] || -1; }
    if (!T[id]) return true;   // opened by the user himself: no timer
    if (T[id] > 0) clearTimeout(T[id]);
    const close = () => {
      let again = false;
      try {
        if (ctx.shared.__autoHold && b.get()) again = true;   // the presentation holds it until the slide is left
        else if (b.get() && typeof b.under === "function" && b.under()) again = true;
        else if (b.get()) b.set(false);
      } catch (_) {}
      T[id] = again ? setTimeout(close, 4000) : 0;
    };
    T[id] = setTimeout(close, ms || 30000);
    return true;
  };
  //@@slot after-root-note
  ctx.shared.sectionFor = (axis, v, ms) => {
    const S = ctx.shared.__secT || (ctx.shared.__secT = { t: 0, axis: "z", v: 0 });
    if (S.t) clearTimeout(S.t);
    ent_sectionSet(true, axis, v);
    S.axis = ent_sec.axis;
    S.v = ent_sec.v;
    if (ctx.shared.sectionPaint) try { ctx.shared.sectionPaint(); } catch (_) {}
    const close = () => {
      // SECTION_HOLD_205: while the eye stands in the half that the section cut away, the section stays (the wall would come back over the eye)
      const inCut = ent_sec.on && ent_sec.axis === S.axis && ent_sec.v === S.v && camera && camera.position[S.axis] > S.v;
      if (ctx.shared.__autoHold || inCut) { S.t = setTimeout(close, 2000); return; }
      S.t = 0;
      if (ent_sec.on && ent_sec.axis === S.axis && ent_sec.v === S.v) {
        ent_sectionSet(false, S.axis, S.v);
        if (ctx.shared.sectionPaint) try { ctx.shared.sectionPaint(); } catch (_) {}
      }
    };
    S.t = setTimeout(close, ms || 30000);
    return true;
  };
  // FADE_HOLD_211 (the user, 15.11.2026, the row of the eastern wall's height: "החומות משתקפות, ואי אפשר לראות את גובה החומה אם היא
  // שקופה"): a reading whose SUBJECT is a wall itself shows it whole - its fly sets the hold at its target (fadeHold.set([x, y, z]));
  // the fade loop of 70-ui.js fades nothing while the hold is on. It ends when another place or reading is chosen (closeAuto), or
  // when the view's target has gone 30 amot away from it (the user went on to look at something else).
  ctx.shared.fadeHold = { on: false, arrived: false, t0: 0, at: new Vector3(),
    set(t) { if (Array.isArray(t) && t.length >= 3 && isFinite(t[0] + t[1] + t[2])) { this.at.set(t[0], t[1], t[2]); this.arrived = false; this.t0 = performance.now(); this.on = true; } else this.on = false; },
    held() {
      if (!this.on || !controls) return false;
      const d = controls.target.distanceTo(this.at);
      if (!this.arrived) {   // the flight to it: until the target is there (or 4 s: a flight that ends a little elsewhere)
        if (d < 2 || performance.now() - this.t0 > 4000) { this.arrived = true; this.at.copy(controls.target); }
        return true;
      }
      if (d > 30) { this.on = false; return false; }
      return true;
    } };
  ctx.shared.closeAuto = () => {
    try { ctx.shared.fadeHold.on = false; } catch (_) {}
    const T = ctx.shared.__pillT;
    if (T) {
      for (const id of Object.keys(T)) {
        if (!(T[id] > 0)) continue;
        clearTimeout(T[id]);
        T[id] = 0;
        const b = (ctx.shared.modelButtons || []).find((x) => x && x.id === id);
        // ROOF_BACK_486: a button that says the eye is next to its pieces (near()) puts them back only when the flight has taken the
        // eye away from them (asked every half second, up to eight seconds); the next place may open them again meanwhile (openFor)
        try {
          if (b && b.get()) {
            if (typeof b.near === "function" && b.near()) {
              let n = 0;
              const later = () => { T[id] = 0; try { if (!b.get()) return; if (++n < 16 && b.near()) { T[id] = setTimeout(later, 500); return; } b.set(false); } catch (_) {} };
              T[id] = setTimeout(later, 500);
            } else b.set(false);
          }
        } catch (_) {}
      }
    }
    const S = ctx.shared.__secT;
    if (S && S.t) {
      clearTimeout(S.t);
      S.t = 0;
      if (ent_sec.on && ent_sec.axis === S.axis && ent_sec.v === S.v) {
        ent_sectionSet(false, S.axis, S.v);
        if (ctx.shared.sectionPaint) try { ctx.shared.sectionPaint(); } catch (_) {}
      }
    }
  };
  ctx.shared.holdAuto = (on) => { ctx.shared.__autoHold = !!on; };
  // 1.9.2 / 1.3.4 (the user: "בלחיצה על כל מתג הוא חייב לבטל את ההדגמות ולעבור לפקודת המתג"): every demonstration registers itself in
  // ctx.shared.demoStops ({ id, running(), stop() }); a switch - a chip of the opinions table, a place, a button of the panel, of the
  // navigation box or of the top bar - first stops whatever runs, then does its own thing. The pills call stopDemos(their id) themselves
  // (70-ui.js), so that a demonstration's own pill still toggles it; a pill marked keepDemos (the throne's mute) leaves the scene running.
  // ctx.shared.demoSlow: every demonstration runs at 1.5 of its written seconds (the user: "כל ההדגמות יותר איטיות")
  ctx.shared.demoSlow = ctx.shared.demoSlow || 1.5;
  ctx.shared.demoStops = ctx.shared.demoStops || [];
  ctx.shared.stopDemos = (except) => {
    let any = false;
    for (const d of ctx.shared.demoStops) {
      if (except && d.id === except) continue;
      try { if (d.running()) { d.stop(); any = true; } } catch (_) {}
    }
    // SOUNDS_300: what a stopped demonstration sounds stops with it (a one-shot already playing - the gate, the wheel - is cut, not left to end)
    if (any && typeof ctx.shared.sfxCut === "function") ctx.shared.sfxCut();
    // DEMO_CLOCK_N1: the speed chosen for a demonstration is for it alone - with none left running the clock goes back to the real time
    if (tm_clock.rate !== 1) { let live = false; for (const d of ctx.shared.demoStops) { try { if (d.running()) live = true; } catch (_) {} } if (!live) tm_clock.setRate(1); }
  };
  // DEMO_PAUSE_207 (the user, 12.11.2026 20:34: "יש סיכוי להשהות"): a demonstration may pause - its entry has pause(), resume(), paused()
  // (and restart()). A press on the model pauses it; the bar below resumes it from the same second, starts it again or ends it.
  (function demoPause() {
    const fnc = (f) => typeof f === "function";
    const tourOn = () => { const T = ctx.shared.tour; try { const s = T && fnc(T.state) ? T.state() : null; return !!(s && s.running); } catch (_) { return false; } };
    const live = () => ctx.shared.demoStops.filter((d) => { try { return fnc(d.pause) && d.running(); } catch (_) { return false; } });
    const isPaused = (d) => { try { return fnc(d.paused) && !!d.paused(); } catch (_) { return false; } };
    let el = null, bP = null, bR = null, bS = null, bBk = null, bFw = null, bSl = null, bFa = null, lR = null, lH = null, lP = null, shown = false;
    const RATES = [0.5, 0.75, 1, 1.5, 2, 3], E = { v: 0, last: 0 };   // DEMO_BAR_N1: the speeds; E - the time a demonstration with no walk has run (the clock's ms), to keep "אחורה" from going before its start
    const press = (fn) => (e) => { e.preventDefault(); e.stopPropagation(); try { fn(); } catch (_) {} paint(); };
    const mk = (txt, title, fn) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = txt;
      b.title = title;
      b.setAttribute("aria-label", txt.replace(/^[^\u0590-\u05FF]+/, ""));   // BAR_TOP_420: the word (the docked bar shows a sign only)
      // DEMO_BAR_SMALL_N9 (the user, 24.11.2026: "תקטין מאוד" - the demonstration's buttons): a small bar - the letters, the padding and the gaps in rem / em
      // (clamp by the window's width: smaller in a small window), no px; a touch still has its 1.5 rem of height (24 px at the browser's size)
      Object.assign(b.style, { background: "rgba(201,168,76,0.16)", color: "#f4ead0", border: "0.07em solid rgba(201,168,76,0.55)", borderRadius: "0.45em",
        padding: "0.1em 0.55em", minHeight: "1.5rem", font: "clamp(0.6rem, 0.48rem + 0.45vw, 0.74rem)/1.2 var(--font-main, inherit)", cursor: "pointer", whiteSpace: "nowrap" });
      b.addEventListener("click", press(fn));
      return b;
    };
    const build = () => {
      el = document.createElement("div");
      el.id = "tm-dpause";
      el.setAttribute("dir", "rtl");
      // DPAUSE_LEFT_300 (the user, 18.11.2026: "הכפתור הזה לא במרכז, הוא מסתיר ראות, שים אותו בצד שמאל מעל המצפן"): no longer in the
      // middle of the picture - at the left, over the compass and the nav row (place(), below)
      // DEMO_BAR_N1: two rows - the pause, the start again and the stop; below them the stages and the speed
      Object.assign(el.style, { position: "fixed", left: "0.5rem", bottom: "6rem", display: "none", flexDirection: "column", gap: "0.2rem", maxWidth: "calc(100vw - 1rem)", boxSizing: "border-box",
        background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.78)", padding: "0.2rem 0.3rem 0.45rem", borderRadius: "0.45rem", zIndex: "41", boxShadow: "0 0.1rem 0.5rem rgba(0,0,0,0.35)" });
      const row1 = document.createElement("div"), row2 = document.createElement("div");
      for (const r of [row1, row2]) Object.assign(r.style, { display: "flex", gap: "0.2rem", alignItems: "center", justifyContent: "center", flexWrap: "wrap" });
      bP = mk("⏸ השהה", "השהיית ההדגמה. אפשר להסתובב ולהסתכל, ואחר כך להמשיך מאותו רגע.", () => (live().some((d) => !isPaused(d)) ? ctx.shared.demoPause() : ctx.shared.demoResume()));
      bR = mk("⟲ מההתחלה", "מתחיל את ההדגמה מההתחלה.", () => { const L = live(), d = L.find((q) => q.id !== "walk" && fnc(q.restart)) || L.find((q) => fnc(q.restart)); if (d) d.restart(); });   // PISH_RESTART_503: קודם ההתחלה מחדש של ההדגמה עצמה, ואחריה של ההליכה (ההליכה היא רק המבט שלה)
      bS = mk("■ עצור", "עוצר את ההדגמה.", () => ctx.shared.stopDemos());
      row1.appendChild(bP); row1.appendChild(bR); row1.appendChild(bS);
      // DEMO_BAR_N1 (the user, 23.11.2026: "בכל המצגות: קדימה ואחורה, מהר יותר ולאט יותר"): a stage forward or back (a stage is a caption of the walk; a
      // demonstration with no walk - a step of 6 written seconds), and the speed of every clock of the demonstration (tm_clock, 00-lib.js)
      bBk = mk("אחורה", "חוזר להתחלת השלב שבו ההדגמה נמצאת (שלב הוא כיתוב אחד); ואם השלב התחיל זה עתה - לשלב שלפניו.", () => skip(-1));
      bFw = mk("קדימה", "מדלג אל השלב הבא של ההדגמה.", () => skip(1));
      bSl = mk("לאט יותר", "מאט את ההדגמה. הקולות שנקבעו מראש נפסקים.", () => speed(-1));
      bFa = mk("מהר יותר", "מאיץ את ההדגמה. הקולות שנקבעו מראש נפסקים.", () => speed(1));
      lR = document.createElement("span");
      Object.assign(lR.style, { color: "#f4ead0", font: "clamp(0.58rem, 0.46rem + 0.42vw, 0.7rem)/1.2 var(--font-main, inherit)", minWidth: "2.2em", textAlign: "center", whiteSpace: "nowrap" });
      // DEMO_HOUR_487 (the user, 8.12.2026 00:29: "תוסיף שעון לפי שלב"): the hour of the stage that runs (ctx.shared.demoHour, set by the
      // demonstration; a model choice where no source gives it - its tooltip says so)
      lH = document.createElement("span");
      Object.assign(lH.style, { color: "#f4ead0", font: "600 clamp(0.6rem, 0.48rem + 0.45vw, 0.74rem)/1.2 var(--font-main, inherit)", textAlign: "center", whiteSpace: "nowrap", display: "none", padding: "0 0.3em" });
      row1.insertBefore(lH, row1.firstChild);
      // SPEED_METER_501 (יוני, 9.12.2026 14:28: ״תוסיף מד מהירות (*1, 1.5 וכן הלאה) בפס ההדגמות (אחרי הפלוס)״): מד המהירות אחרי ה־+,
      // וגלוי תמיד - גם בפס המצומצם שבסרגל העליון (עד עכשיו עמד בין − ל־+, והוסתר בפס המצומצם)
      lR.title = "מהירות ההדגמה"; lR.setAttribute("aria-live", "polite");
      row2.appendChild(bBk); row2.appendChild(bFw); row2.appendChild(bSl); row2.appendChild(bFa); row2.appendChild(lR);
      el.appendChild(row1); el.appendChild(row2);
      // DEMO_PROGRESS_487 (the user's 341: "פס התקדמות"): a thin line along the bar's foot - how much of the demonstration has gone (its walk:
      // ctx.shared.walk.frac); none for a demonstration with no walk
      lP = document.createElement("div");
      Object.assign(lP.style, { position: "absolute", right: "0", bottom: "0", height: "0.16rem", width: "0", borderRadius: "0.1rem", background: "#c9a84c", pointerEvents: "none", display: "none" });
      lP.setAttribute("aria-hidden", "true");
      el.appendChild(lP);   // (the bar is fixed always - docked or not: the line lies along its own foot)
      scrubBuild();
      for (const b of [bR, bS, bBk, bFw, bSl, bFa]) if (b) b.setAttribute("data-full", b.textContent);
      el.style.zIndex = "60";   // BAR_TOP_420: over the top bar
      document.body.appendChild(el);
    };
    // DEMO_SCRUB_702 (יוני, 27.12.2026, על סעיף 53 - ציר זמן שאפשר לגרור בסרגל ההדגמה): קו ההתקדמות (DEMO_PROGRESS_487) הוא עכשיו ציר זמן: גוררים אותו, או לוחצים בו,
    // וההדגמה עוברת לשם; בזמן הגרירה מוצגים הכיתוב של אותו שלב והאחוז. מימין לשמאל, ככיוון הקריאה. במקלדת: חץ שמאלה - קדימה, חץ ימינה - אחורה. הדגמה שהייתה מושהית נשארת
    // מושהית במקום החדש. הדגמה שאינה הליכה זזה לפי החלק שעבר ממנה (frac)
    let lT = null, lK = null, lG = null, lM = null, scrub = null, marksSig = "";
    const fracNow = () => { const W = ctx.shared.walk; let f = W && W.on && fnc(W.frac) ? W.frac() : -1; if (f < 0) for (const d of live()) if (fnc(d.frac)) { const v = +d.frac(); if (v >= 0) { f = Math.min(1, v); break; } } return f; };
    const seekTo = (f, last) => {
      const W = ctx.shared.walk; let ms = null; f = Math.max(0, Math.min(0.995, f));
      if (W && W.on && fnc(W.seekMs)) ms = W.seekMs(f);
      else if (live().some((q) => fnc(q.seek))) { ctx.shared.demoResume(); try { live().find((q) => fnc(q.seek)).seek(f); } catch (_) {} E.last = tm_clock.now(); if (fnc(ctx.shared.sfxCut)) ctx.shared.sfxCut(); }   // הדגמה שיש לה קפיצה משלה (הפיס)
      else { const v = fracNow(), d = v >= 0 ? live().find((q) => fnc(q.total) && q.total() > 0) : null; if (d) ms = (f - v) * d.total(); else if (v > 0.004 && E.v > 300) ms = (f - v) * E.v / v; }   // total() - אורך ההדגמה, במילישניות של שעון ההדגמה
      if (ms != null && Math.abs(ms) > 40) {
        ctx.shared.demoResume(); tm_clock.jump(ms); E.v = Math.max(0, E.v + ms); E.last = tm_clock.now();
        if (fnc(ctx.shared.sfxCut)) ctx.shared.sfxCut();
      }
      if (last) resound();
    };
    const marksNow = () => { const W = ctx.shared.walk; if (W && W.on) return fnc(W.marks) ? W.marks() : []; for (const d of live()) if (fnc(d.marks)) { try { return d.marks() || []; } catch (_) {} } return []; };   // [[חלק, כיתוב]]
    // PRES_BAR_801: אותה קפיצה, אותם שלבים ואותו כיתוב - גם לפס של המצגת (75-tour.js): שם סרגל ההדגמה מוסתר
    ctx.shared.demoScrub = { frac: fracNow, seek: seekTo, marks: marksNow, tip: (f, box) => { if (!el) build(); scrubTip(f, box); lG.style.zIndex = "95"; }, untip: () => { if (lG) { lG.style.display = "none"; lG.style.zIndex = "62"; } } };
    const scrubAt = (e) => { const r = lT.getBoundingClientRect(); return r.width > 0 ? Math.max(0, Math.min(1, (r.right - e.clientX) / r.width)) : 0; };
    const scrubTip = (f, box) => {   // box - PRES_BAR_801: הפס של המצגת (בלעדיו: הפס שבסרגל ההדגמה)
      const M = marksNow(); let cap = ""; for (const [q, x] of M) if (f >= q - 1e-4) cap = x;
      cap = tm_en(String(cap || "")).replace(/[*@]|<[^>]*>/g, ""); if (cap.length > 90) cap = cap.slice(0, cap.lastIndexOf(" ", 88)) + "…";
      lG.textContent = Math.round(f * 100) + "%" + (cap ? " — " + cap : ""); lG.style.display = "";
      const r = (box || lT).getBoundingClientRect(), w = lG.offsetWidth || 120, x = r.right - (box ? box.__f : f) * r.width, below = r.top < window.innerHeight / 2;
      lG.style.left = Math.round(Math.max(6, Math.min(window.innerWidth - w - 6, x - w / 2))) + "px"; lG.style.top = below ? Math.round(r.bottom + 8) + "px" : Math.round(r.top - (lG.offsetHeight || 24) - 8) + "px";
    };
    const scrubPaint = (f) => { lP.style.width = (f * 100).toFixed(1) + "%"; lK.style.right = "calc(" + (f * 100).toFixed(1) + "% - 0.3rem)"; lT.setAttribute("aria-valuenow", String(Math.round(f * 100))); };
    function scrubBuild() {
      lT = document.createElement("div"); lT.id = "tm-dscrub";   // אזור הלחיצה: גבוה מן הקו, וקל לתפוס אותו גם במגע
      Object.assign(lT.style, { position: "absolute", right: "0", left: "0", bottom: "-0.42rem", height: "0.95rem", cursor: "pointer", touchAction: "none", display: "none", outline: "none" });
      for (const [k, v] of [["role", "slider"], ["tabindex", "0"], ["aria-label", "ציר הזמן של ההדגמה"], ["aria-valuemin", "0"], ["aria-valuemax", "100"]]) lT.setAttribute(k, v);
      const ln = document.createElement("div"); Object.assign(ln.style, { position: "absolute", right: "0", left: "0", bottom: "0.42rem", height: "0.16rem", borderRadius: "0.1rem", background: "rgba(201,168,76,0.28)", pointerEvents: "none" });
      lM = document.createElement("div"); Object.assign(lM.style, { position: "absolute", right: "0", left: "0", bottom: "0.42rem", height: "0.16rem", pointerEvents: "none" });
      lK = document.createElement("div"); Object.assign(lK.style, { position: "absolute", bottom: "0.2rem", width: "0.6rem", height: "0.6rem", borderRadius: "50%", background: "#c9a84c", boxShadow: "0 0 0 0.1rem rgba(255,250,236,0.9), 0 0.06rem 0.25rem rgba(0,0,0,0.45)", pointerEvents: "none", transform: "scale(0.7)", transition: "transform 0.12s" });
      for (const x of [ln, lM, lK]) lT.appendChild(x); el.insertBefore(lT, lP);
      lG = document.createElement("div"); Object.assign(lG.style, { position: "fixed", zIndex: "62", display: "none", direction: "rtl", maxWidth: "min(30rem, 80vw)", padding: "0.25rem 0.55rem", borderRadius: "0.4rem", background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.94)", color: "#f4ead0", font: "clamp(0.66rem, 0.5rem + 0.45vw, 0.82rem)/1.35 var(--font-main, inherit)", boxShadow: "0 0.1rem 0.6rem rgba(0,0,0,0.4)", pointerEvents: "none", textAlign: "center" }); lG.setAttribute("aria-hidden", "true"); document.body.appendChild(lG);
      const big = (on) => { lK.style.transform = on ? "scale(1.15)" : "scale(0.7)"; };
      const hide = () => { if (!scrub) { lG.style.display = "none"; big(false); } };
      lT.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return; e.preventDefault(); e.stopPropagation(); try { lT.setPointerCapture(e.pointerId); } catch (_) {}
        scrub = { was: !!ctx.shared.demoPaused(), f: scrubAt(e), at: 0 }; big(true); scrubPaint(scrub.f); scrubTip(scrub.f); seekTo(scrub.f); scrub.at = window.performance.now();
      });
      lT.addEventListener("pointermove", (e) => {
        const f = scrubAt(e); if (!scrub) { big(true); scrubTip(f); return; }
        scrub.f = f; scrubPaint(f); scrubTip(f); const n = window.performance.now(); if (n - scrub.at > 140) { scrub.at = n; seekTo(f); }   // (תוך כדי גרירה - שבע פעמים בשנייה לכל היותר)
      });
      const end = (e) => { if (!scrub) return; const q = scrub; scrub = null; seekTo(q.f, true); if (q.was) setTimeout(() => ctx.shared.demoPause(), 160); hide(); paint(); };
      lT.addEventListener("pointerup", end); lT.addEventListener("pointercancel", end); lT.addEventListener("lostpointercapture", end);
      lT.addEventListener("pointerleave", hide); lT.addEventListener("click", (e) => e.stopPropagation());
      lT.addEventListener("focus", () => big(true)); lT.addEventListener("blur", hide);
      lT.addEventListener("keydown", (e) => { const d = { ArrowLeft: 0.02, ArrowUp: 0.02, ArrowRight: -0.02, ArrowDown: -0.02, PageUp: 0.1, PageDown: -0.1 }[e.key], f0 = Math.max(0, fracNow()); let f = d != null ? f0 + d : e.key === "Home" ? 0 : e.key === "End" ? 0.98 : null; if (f == null) return; e.preventDefault(); e.stopPropagation(); const was = !!ctx.shared.demoPaused(); f = Math.max(0, Math.min(0.99, f)); seekTo(f, true); scrubPaint(f); scrubTip(f); if (was) setTimeout(() => ctx.shared.demoPause(), 160); });
    }
    const scrubMarks = () => {   // סימן קטן בתחילת כל שלב (כיתוב)
      const M = marksNow(), sig = M.length + ":" + (M.length ? M[M.length - 1][0].toFixed(3) + String(M[0][1]).slice(0, 12) : ""); if (sig === marksSig) return; marksSig = sig; lM.textContent = "";
      if (M.length < 2 || M.length > 60) return; for (const [q] of M) { if (q < 0.01) continue; const b = document.createElement("div"); Object.assign(b.style, { position: "absolute", right: (q * 100).toFixed(2) + "%", top: "0", bottom: "0", width: "0.09rem", background: "rgba(42,32,22,0.6)" }); lM.appendChild(b); }
    };
    // DPAUSE_LEFT_300: over whichever is higher, the compass or the nav row, 8 px above it; its left edge with the compass's
    // BAR_TOP_420 (the user, 24.11.2026: "את הבאנר הזה תגדיר בכל ההדגמות שיהיה בסרגל הקשיח, במיקום שמעל הכרטיס"; of the ways: "א" - in the
    // top bar itself, one row, at the left over the card): the bar lies in the top bar's free left part, its buttons a sign each (the word in
    // their tooltip and aria-label). Where the free part is too narrow (a narrow window) - as before (DPAUSE_LEFT_300 below)
    const SIGNS = () => [[bP, null], [bR, "⟲"], [bS, "■"], [bBk, "⏮"], [bFw, "⏭"], [bSl, "−"], [bFa, "+"]];
    let docked = false;
    const dock = (on) => {
      if (on === docked) return;
      docked = on;
      el.style.flexDirection = on ? "row" : "column";
      for (const [b, sg] of SIGNS()) if (b && sg) b.textContent = on ? sg : b.getAttribute("data-full") || b.textContent;
      for (const r of el.children) r.style.flexWrap = on ? "nowrap" : "wrap";
      for (const r of el.children) r.style.gap = on ? "0.12rem" : "0.2rem";
      el.style.gap = on ? "0.12rem" : "0.2rem"; el.style.padding = on ? "0 0 0.42rem" : "0.2rem 0.3rem 0.45rem";   // SCRUB_GAP_702: ציר הזמן מתחת לכפתורים, ולא על שפתם
      for (const b of el.querySelectorAll("button")) b.style.padding = on ? "0.1em 0.42em" : "0.1em 0.55em";
      el.style.background = on ? "transparent" : "rgba(var(--tm-ui-rgb, 42,32,22), 0.78)"; el.style.boxShadow = on ? "none" : "0 0.1rem 0.5rem rgba(0,0,0,0.35)";
      // BAR_COLORS_451 (the user 26.11.2026: "פס ההדגמה נמצא אך הוא בהיר ולא נראה כלל עשה אותו בצבעי הסרגל (כולל צבע הגופן)"): in the top bar
      // its buttons take the bar's own buttons' colours (index.html .tm-topbtn: the theme's primary, its pale tint, the text of the surface) -
      // the light letters on the pale gold were meant for the dark box over the picture
      for (const b of el.querySelectorAll("button")) Object.assign(b.style, on
        ? { background: "var(--color-primary-subtle, rgba(201,168,76,0.16))", color: "var(--color-on-surface, #2b2416)", border: "0.07em solid var(--color-primary, #c9a84c)", fontWeight: "600" }
        : { background: "rgba(201,168,76,0.16)", color: "#f4ead0", border: "0.07em solid rgba(201,168,76,0.55)", fontWeight: "" });
      if (lR) lR.style.color = on ? "var(--color-on-surface, #2b2416)" : "#f4ead0";
      if (lH) lH.style.color = on ? "var(--color-on-surface, #2b2416)" : "#f4ead0";
    };
    // BAR_DOCK_441 (the user 25.11.2026, with a picture of the bar over the model: "לא סכמנו שפס ההדגמה עובר לסרגל?" - "פס ההדגמה לא עבר
    // בכל ההדגמות"): in a window narrower than about 1250 (or with larger letters) the top bar's free left part was narrower than the bar, and
    // the bar went back to the foot of the picture. Now, in turn: the free part at the left; the bar made compact (the speed's number
    // hidden, smaller signs) there; the free part at the right, between the buttons and the title; and last - one row just under the top
    // bar at its left, over the card - never at the foot of the picture
    const compact = (on) => {
      if (lR) lR.style.minWidth = on ? "1.8em" : "2.2em";   // SPEED_METER_501: המד נשאר גלוי גם בפס המצומצם
      for (const b of el.querySelectorAll("button")) b.style.fontSize = on ? "0.85em" : "";
    };
    // DEMO_BAR_CARD_470: where the bar stands - "" (not shown), "dock" (in the top bar), "row" (in its row under it); a change places the card
    // again (70-ui.js placeXCard: below the row where the row has no room beside it)
    let rowWas = "";
    const rowAt = (m) => { if (m === rowWas) return; rowWas = m; if (fnc(ctx.shared.xcardPlace)) ctx.shared.xcardPlace(); };
    const placeTop = () => {
      // BAR_TITLE_470 (the scan of 1.12.2026: in a window of 800 - 1100 px the demonstration's buttons lay over the house's title): the
      // title's group is div.tb-start (index.html) - a class, not an id; getElementById found nothing, and the free part at the right ran
      // to the top bar's edge, across the title
      const tb = document.getElementById("tm-topbar"), tbn = document.getElementById("tm-topbtns"), tbs = tb ? tb.querySelector(".tb-start") : null;
      if (!tb) return false;
      const r = tb.getBoundingClientRect(), rb = tbn ? tbn.getBoundingClientRect() : null, rs = tbs ? tbs.getBoundingClientRect() : null;
      if (!(r.width > 0 && r.height > 0)) return false;
      dock(true);
      // VERSION_GAP_470 (the scan of 1.12.2026: in the left part the bar's first button touched the version's number - 50 px were kept for
      // it, and the number itself ends at about 50): the part starts 8 px after the number's own right edge
      const rv = document.getElementById("version"), qv = rv ? rv.getBoundingClientRect() : null;
      const slots = [[Math.max(r.left + 50, qv && qv.width > 0 ? qv.right + 8 : 0), rb && rb.width > 0 ? rb.left - 6 : r.left + r.width * 0.3]];   // (the version's number at the very left)
      if (rb && rb.width > 0) slots.push([rb.right + 6, rs && rs.width > 0 ? rs.left - 6 : r.right - 8]);
      for (const cmp of [false, true]) {
        compact(cmp);
        const w = el.offsetWidth || 240, h = el.offsetHeight || 28;
        for (const [x0, x1] of slots) {
          if (x1 - x0 < w) continue;
          el.style.background = "transparent"; el.style.boxShadow = "none"; el.style.padding = "0 0 0.42rem";
          el.style.left = Math.round(x0) + "px"; el.style.top = Math.round(r.top + (r.height - h) / 2) + "px"; el.style.bottom = "auto";
          rowAt("dock");
          return true;
        }
      }
      // under the top bar, at its left (one row, on a dark ground - it lies over the picture)
      const h = el.offsetHeight || 28;
      el.style.background = "rgba(var(--tm-ui-rgb, 42,32,22), 0.78)"; el.style.boxShadow = "0 0.1rem 0.5rem rgba(0,0,0,0.35)"; el.style.padding = "0.15rem 0.25rem 0.42rem";
      // DEMO_BAR_CARD_470 (the scan of 1.12.2026: in a window of 800 - 1100 px this row lay on the open card's ✕ and ▾ - the card could be
      // neither closed nor folded while the demonstration ran, and a press there changed its speed): an explanation card at the left
      // (#tm-xcard) - the row starts at the card's right when it fits before the panel (or the window's edge); where it does not, the card
      // goes below the row (70-ui.js placeXCard)
      // BAR_MIDDLE_487 (the user, 8.12.2026 07:27, a picture of this row at the left: "למה זה בשמאל ולא מתחת לסרגל (באמצע)"): the row stands
      // in the middle, under the top bar's middle - between the card (when it is open at the left) and the panel; until now at the left
      const w = el.offsetWidth || 220;
      const pn = document.getElementById("tm-panel"), pr = pn && pn.style.display !== "none" ? pn.getBoundingClientRect() : null;
      let x0 = r.left + 8, x1 = (pr && pr.width > 0 && pr.left > r.left + w ? pr.left : r.right) - 8;
      const xc = document.getElementById("tm-xcard");
      if (xc && xc.style.display !== "none") {
        const q = xc.getBoundingClientRect();
        if (q.width > 0 && q.top < r.bottom + 4 + h && q.right > x0) {
          if (q.right + 8 + w <= x1) x0 = q.right + 8;
          else if (fnc(ctx.shared.xcardPlace)) ctx.shared.xcardPlace();
        }
      }
      const left = Math.max(x0, Math.min(x1 - w, r.left + (r.width - w) / 2));
      el.style.left = Math.round(left) + "px"; el.style.top = Math.round(r.bottom + 4) + "px"; el.style.bottom = "auto";
      rowAt("row");
      return true;
    };
    const place = () => {
      // BAR_FOOT_501 (יוני, 9.12.2026: ״באופן חריג! תעביר את פס ההדגמות במוכני לתחתית המסך כי הוא מסתיר את המוכני עצמו״): הדגמה שמסומנת
      // barFoot (המוכני - 40-altar.js) - הפס למטה, כמו בחלון צר; כל השאר - בסרגל העליון
      const foot = live().some((d) => d && d.barFoot);
      if (foot) { if (docked) dock(false); compact(false); rowAt(""); el.style.top = "auto"; }
      else try { if (placeTop()) return; el.style.top = "auto"; } catch (_) {}
      try {
        const c = document.getElementById("tm-compass"), n = document.getElementById("tm-nav");
        let top = window.innerHeight - 102, left = 12;
        for (const x of [c, n]) {
          if (!x) continue;
          const r = x.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) top = Math.min(top, r.top);
        }
        if (c) { const r = c.getBoundingClientRect(); if (r.width > 0) left = Math.max(4, Math.round(r.left)); }
        let bottom = Math.max(8, Math.round(window.innerHeight - top + 8));
        // DPAUSE_CARD_S1 (scan 1, finding 6): an open explanation card (#tm-xcard - a demonstration started from the group "הדגמות" opens
        // its card at the left) is not covered: the bar moves to the right of the card, or, where there is no room there (a narrow window,
        // the phone's bottom sheet), above it - and above the demonstration's caption, if it would lie on it there. Until now it sat on the
        // card's foot, over its "למקור" tabs.
        const xc = document.getElementById("tm-xcard");
        const seen = (e) => { if (!e) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };
        if (seen(xc)) {
          const r = xc.getBoundingClientRect(), w = el.offsetWidth || 260, h = el.offsetHeight || 40;
          const bT = window.innerHeight - bottom - h, bB = window.innerHeight - bottom;
          if (r.width > 0 && r.left < left + w && left < r.right && r.top < bB && bT < r.bottom) {
            const pn = document.getElementById("tm-panel"), pr = seen(pn) ? pn.getBoundingClientRect() : null;
            const room = (pr && pr.width > 0 && pr.left > r.right ? pr.left : window.innerWidth) - 8;
            if (r.right + 8 + w <= room || r.top - h - 8 < 56) left = Math.round(r.right + 8);
            else bottom = Math.round(window.innerHeight - r.top + 8);
            // and not on the demonstration's caption (#tm-...-cap, at the foot of the picture) either: above it
            for (const cp of document.body.children) {
              if (!/-cap$/.test(cp.id || "") || !seen(cp)) continue;
              const q = cp.getBoundingClientRect(), t = window.innerHeight - bottom - h, bt = window.innerHeight - bottom;
              if (q.width > 0 && q.left < left + w && left < q.right && q.top < bt && t < q.bottom) bottom = Math.round(window.innerHeight - q.top + 8);
            }
          }
        }
        // DEMO_BAR_N1: the bar is two rows now - it does not lie on the demonstration's caption (#tm-walk-cap and its like), also with no card open
        {
          const w = el.offsetWidth || 260, h = el.offsetHeight || 40;
          for (const cp of document.body.children) {
            if (!/-cap$/.test(cp.id || "") || !seen(cp)) continue;
            const q = cp.getBoundingClientRect(), t = window.innerHeight - bottom - h, bt = window.innerHeight - bottom;
            if (q.width > 0 && q.left < left + w && left < q.right && q.top < bt && t < q.bottom) bottom = Math.round(window.innerHeight - q.top + 8);
          }
        }
        const R0 = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;   // DEMO_BAR_SMALL_N9: the measured places in rem
        el.style.left = (left / R0).toFixed(3) + "rem";
        el.style.bottom = (bottom / R0).toFixed(3) + "rem";
      } catch (_) {}
    };
    ctx.shared.demoBarPlace = () => { if (el && shown) place(); };   // DEMO_BAR_CARD_470: when a card is placed (70-ui.js placeXCard)
    // DEMO_BAR_N1: a stage forward or back. With a walk (most of the demonstrations: its captions are its stages) - to the start of the next
    // stage or of this one; without - 6 written seconds (the demonstration clock's ms: 6 x demoSlow x 1000), and "אחורה" near the start - from the start.
    // The demonstration runs on from there (one paused is resumed: the eye is to show the stage). The clock of the plugin jumps, and with it every
    // clock of the demonstration (its own and the walk's); the sounds timed ahead are cut.
    const STEP_MS = () => 6 * (ctx.shared.demoSlow || 1.5) * 1000;
    const skip = (dir) => {
      const W = ctx.shared.walk;
      let ms = null;
      if (W && W.on && fnc(W.stageMs)) ms = W.stageMs(dir);
      else if (live().some((q) => fnc(q.seek)) && fracNow() >= 0) {   // DEMO_SCRUB_702: הדגמה שיש לה קפיצה משלה - אל תחילת השלב הבא, השלב הזה או הקודם (לפי כיתוביה); בלי כיתובים - צעד
        const v = fracNow(), M = marksNow(), d = live().find((q) => fnc(q.seek)), T = fnc(d.total) ? +d.total() : 0, st = T > 0 ? Math.min(0.25, STEP_MS() / T) : 0.1; let f = Math.max(0, v + dir * st);
        if (M.length > 1) { const n = M.find((q) => q[0] > v + 0.002), b = M.filter((q) => q[0] < v - 0.012); f = dir > 0 ? (n ? n[0] + 2e-4 : v + st) : b.length ? b[b.length - 1][0] : 0; }
        seekTo(f, true); return;
      }
      else if (dir > 0) ms = STEP_MS();
      else if (E.v > STEP_MS() + 500) ms = -STEP_MS();
      else { const L = live(), d = L.find((q) => q.id !== "walk" && fnc(q.restart)) || L.find((q) => fnc(q.restart)); if (d) { d.restart(); E.v = 0; } return; }   // PISH_RESTART_503
      if (ms == null) return;
      ctx.shared.demoResume();
      tm_clock.jump(ms);
      E.v = Math.max(0, E.v + ms);
      if (typeof ctx.shared.sfxCut === "function") ctx.shared.sfxCut();
      resound();
    };
    // RESOUND_503 (הערות יוני 12.2026, א 50: ״בהרצת ההדגמה — בכל ההדגמות — הרעש נעלם, כמו״כ מתג החזר אחורה לא עובד״): הדגמה שקולותיה
    // מתוזמנים מראש (בלחיצה) נשארה בלי קול אחרי ״השהה״ ו״המשך״, ואחרי ״קדימה״/״אחורה״ - הקולות נקטעו ולא שבו. הדגמה כזו נותנת resound():
    // היא מתזמנת מחדש את מה שנשאר מקולותיה, מן הרגע שבו היא עומדת עכשיו
    const resound = () => { for (const d of live()) if (fnc(d.resound) && !isPaused(d)) { try { d.resound(); } catch (_) {} } };
    const speed = (dir) => {
      const i = RATES.indexOf(tm_clock.rate), j = Math.max(0, Math.min(RATES.length - 1, (i < 0 ? RATES.indexOf(1) : i) + dir));
      if (j === i) return;
      tm_clock.setRate(RATES[j]);
      if (typeof ctx.shared.sfxCut === "function") ctx.shared.sfxCut();
    };
    const paint = () => {
      const L = tourOn() ? [] : live();
      const on = L.length > 0;
      if (on && !el) build();
      if (!el) return;
      if (on !== shown) { el.style.display = on ? "flex" : "none"; shown = on; if (!on) { rowAt(""); scrub = null; if (lG) lG.style.display = "none"; } }   // DEMO_BAR_CARD_470: (gone - a card below its row comes back up)
      if (!on) { E.v = 0; E.last = 0; if (tm_clock.rate !== 1 && !tourOn()) tm_clock.setRate(1); return; }   // DEMO_CLOCK_N1: no demonstration - the real time
      place();   // DPAUSE_LEFT_300
      const any = L.some((d) => !isPaused(d));
      // DEMO_BAR_N1: the speed's label, the buttons at the ends of the speeds
      const rt = tm_clock.rate, ri = RATES.indexOf(rt);
      const rl = (docked ? "×" : "מהירות ×") + (rt === 0.75 ? "¾" : rt === 0.5 ? "½" : String(rt));
      if (lR && lR.textContent !== rl) lR.textContent = rl;
      if (bSl) bSl.disabled = ri === 0;
      if (bFa) bFa.disabled = ri === RATES.length - 1;
      { const nw = tm_clock.now(); if (any && E.last) E.v += Math.max(0, nw - E.last); E.last = nw; }
      const t = tm_en(docked ? (any ? "⏸" : "▶") : any ? "⏸ השהה" : "▶ המשך");
      bP.setAttribute("aria-label", any ? "השהה" : "המשך");
      if (bP.textContent !== t) bP.textContent = t;
      bP.title = any ? "השהיית ההדגמה. אפשר להסתובב ולהסתכל, ואחר כך להמשיך מאותו רגע." : "ממשיך את ההדגמה מהרגע שבו נעצרה.";
      const rs = L.some((d) => fnc(d.restart));
      bR.style.display = rs ? "" : "none";
      {   // DEMO_PROGRESS_487
        // DEMO_FRAC_503 (הערות יוני 12.2026, ב2 43: ״פס ההדגמות לא התעדכן בהדגמת המוכני״): הדגמה שאינה הליכה מוסרת את חלקה שעבר בעצמה (frac)
        const W = ctx.shared.walk;
        let f = W && W.on && fnc(W.frac) ? W.frac() : -1;
        if (f < 0) for (const d of L) if (fnc(d.frac)) { const v = +d.frac(); if (v >= 0) { f = Math.min(1, v); break; } }
        const pw = f >= 0 ? (f * 100).toFixed(1) + "%" : "";
        if (!scrub) { if (lP.style.width !== pw) lP.style.width = pw || "0"; if (f >= 0) scrubPaint(f); }
        lP.style.display = lT.style.display = f >= 0 ? "" : "none"; if (f >= 0) scrubMarks(); else if (lG.style.display !== "none") lG.style.display = "none";   // DEMO_SCRUB_702
        el.title = f >= 0 ? "ההדגמה — " + Math.round(f * 100) + "% עברו" : "";
      }
      {   // DEMO_HOUR_487
        const DH = ctx.shared.demoHour, c = DH && DH.cur;
        const txt = c ? "🕐 " + DH.hm(c.h) : "";
        if (lH.textContent !== txt) lH.textContent = txt;
        lH.style.display = c ? "" : "none";
        const tt = c ? tm_en("השעה בשלב הזה") + (c.label ? " — " + tm_en(c.label) : "") + (c.model ? " (" + tm_en("בחירת מודל") + ")" : "") : "";   // FABLE_FIX_500 (F6): "בחירת מודל", as everywhere in the plugin (the word of the hours was another)
        if (lH.title !== tt) lH.title = tt;
      }
    };
    ctx.shared.demoPause = () => { const L = live(); for (const d of L) if (!isPaused(d)) { try { d.pause(); } catch (_) {} } paint();
      if (L.length && typeof ctx.shared.sfxCut === "function") ctx.shared.sfxCut();   // SOUNDS_300: a pause is silent at once
      return L.length > 0; };
    ctx.shared.demoResume = () => { let any = false; for (const d of live()) if (isPaused(d)) { try { d.resume(); any = true; } catch (_) {} } if (any) resound(); paint(); };   // RESOUND_503
    ctx.shared.demoPaused = () => live().some(isPaused);
    // TIMERS_HIDDEN_R12 (issue #2 R12): the bar's check (its buttons, its place - a layout read) only while the house is seen; when it is
    // seen again, at once
    // BAR_HIDDEN_FIX_451 (the user 26.11.2026, a picture from Otzaria: the bar's buttons all pale, "נעלמו לגמרי"): Otzaria's WebView says
    // document.hidden while the model is in view (see the background loop below), so the check never ran there - only the house's own
    // visibility counts, as in ent_isVisible
    setInterval(() => { if (window.__tmHouseVisible !== false) paint(); }, 300);
    window.addEventListener("resize", () => { if (window.__tmHouseVisible !== false) paint(); });
    // a press on the model: a running demonstration pauses (the presentation's own press is the presentation's)
    try {
      renderer.domElement.addEventListener("pointerdown", () => {
        if (tourOn()) return;
        if (live().some((d) => !isPaused(d))) ctx.shared.demoPause();
      }, true);
    } catch (_) {}
  })();
  // ===== SOUNDS_300 (the user, 18.11.2026: "תוסיף קולות. מה שאפשר לכל ההדגמות, להוסיף קולות"; the list he approved, items 1-4, 6-10,
  // 12, 16; and "תעשה התאמת ווליום לקולות, לדוג' קול צעדים יחפ אמור להיות יחסית נמוך"): one small synthesizer for the demonstrations -
  // WebAudio, made here, no files (the plugin works offline), as the doors' and the witnesses' sounds. "קולות בהדגמות"
  // (ctx.shared.soundOff) silences it; its stopper is in ctx.shared.soundStops (what sounds now is cut). Every sound has its own level
  // (LEVEL), all under one master gain and a compressor; the steps - barefoot on stone, as the priests walked - are the softest.
  // The sounds and their levels - model choices.
  //   ctx.shared.sfx(name, { at, dur, gain, pattern }) - once: "water" (a stream, dur), "creak" (a heavy door or gate on its pivot),
  //     "bigGate" (the great gate: deep, heard far), "trumpets" (silver trumpets; pattern "long" - one long blast together, else tekia -
  //     terua - tekia), "cymbals", "click" (a step of the throne's work), "step" (one barefoot step), "hiss" (incense put on the
  //     coals, dur), "wicket" (a small door on its pivot), "wheel" (a wooden wheel turning: the laver's machine, dur)
  //   ctx.shared.sfxLoop(name) -> { set(level 0..1), stop() } - while a thing moves: "wheels" (bronze wheels on stone), "steps" (a
  //     walk: soft barefoot steps, about two a second while the level is up)
  (function sounds() {
    let ac = null, comp = null, master = null, noiseBuf = null;
    const loops = new Set();
    const A = () => {
      if (ctx.shared.soundOff) return null;
      try {
        if (!ac) {
          const C = window.AudioContext || window.webkitAudioContext;
          if (!C) return null;
          ac = new C();
          comp = ac.createDynamicsCompressor();
          comp.connect(ac.destination);
          master = ac.createGain();
          master.gain.value = 0.9;
          master.connect(comp);
          const n = ac.sampleRate * 2, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
          for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
          noiseBuf = buf;
        }
        if (ac.state === "suspended") ac.resume();
        return ac;
      } catch (_) {
        return null;
      }
    };
    const cut = () => {   // what sounds now stops: the master is replaced (every node scheduled on the old one goes silent)
      for (const L of Array.from(loops)) L.stop();
      try {
        if (ac && master) { const old = master; master = ac.createGain(); master.gain.value = 0.9; master.connect(comp); old.disconnect(); }
      } catch (_) {}
    };
    //@@slot sounds.LEVEL
    const env = (g, t, att, peak, hold, rel) => {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + att);
      g.gain.setValueAtTime(peak, t + att + hold);
      g.gain.linearRampToValueAtTime(0, t + att + hold + rel);
    };
    const noise = (a, t, dur, peak, type, freq, q, att, rel) => {
      const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      src.buffer = noiseBuf;
      src.loop = true;
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      env(g, t, att, peak, Math.max(0, dur - att - rel), rel);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t, Math.random() * 1.5);
      src.stop(t + dur + 0.05);
      return { src, f, g };
    };
    const osc = (a, type, freq, t, dur, peak, att, rel) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      env(g, t, att, peak, Math.max(0, dur - att - rel), rel);
      o.connect(g); g.connect(master);
      o.start(t);
      o.stop(t + dur + 0.05);
      return o;
    };
    const brass = (a, t, dur, k, f) => {   // a silver trumpet: two detuned saws through a low-pass that opens
      const g = a.createGain(), lp = a.createBiquadFilter();
      env(g, t, 0.04, k, Math.max(0, dur - 0.12), 0.08);
      lp.type = "lowpass";
      lp.Q.value = 1.2;
      lp.frequency.setValueAtTime(700, t);
      lp.frequency.linearRampToValueAtTime(2600, t + Math.min(0.3, dur));
      for (const dt of [-5, 5]) { const o = a.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(f || 466, t); o.detune.value = dt; o.connect(lp); o.start(t); o.stop(t + dur + 0.1); }
      lp.connect(g); g.connect(master);
    };
    //@@slot pluck
    const make = {
      water(a, t, k, o) {
        const dur = Math.max(0.8, +o.dur || 2.5);
        noise(a, t, dur, 0.9 * k, "bandpass", 1100, 0.7, 0.25, Math.min(0.8, dur / 3));
        for (let i = 0; i < dur * 7; i++) noise(a, t + Math.random() * dur, 0.08, 0.6 * k, "bandpass", 1400 + Math.random() * 1800, 2, 0.01, 0.06);
      },
      creak(a, t, k) {
        const o = osc(a, "sawtooth", 85, t, 1.6, 0.5 * k, 0.15, 0.5);
        o.frequency.linearRampToValueAtTime(62, t + 1.6);
        noise(a, t, 1.6, 0.35 * k, "bandpass", 700, 4, 0.2, 0.5);
        osc(a, "sine", 48, t + 1.5, 0.5, 0.9 * k, 0.01, 0.45);
      },
      bigGate(a, t, k) {
        const o = osc(a, "sawtooth", 46, t, 4.5, 0.55 * k, 0.6, 1.8);
        o.frequency.linearRampToValueAtTime(38, t + 4.5);
        noise(a, t, 4.5, 0.6 * k, "lowpass", 220, 0.8, 0.8, 2);
        osc(a, "sine", 34, t + 4, 1.4, k, 0.02, 1.2);
      },
      trumpets(a, t, k, o) {
        if (o.pattern === "note") { brass(a, t, Math.max(0.08, +o.dur || 0.2), k, +o.f || 466); return; }   // TRUMPET_SYNC_700: צליל אחד באורך נתון - ההדגמה משמיעה את תקיעותיה צליל צליל, לפי השעון שלה (sheni 57-add208.js)
        if (o.pattern === "long") { const ld = Math.max(2.6, +o.dur || 0); brass(a, t, ld, k, 466); brass(a, t + 0.03, ld - 0.03, k * 0.8, 470); return; }   // LONG_DUR_G1: o.dur - the blast lasts until the next (the whole march)
        if (o.pattern === "drawn") {   // TERUAH_305: Rashi's - the tekia, the teruah and the tekia drawn out over o.dur seconds
          const d = Math.max(4.5, +o.dur || 20) / 3;
          brass(a, t, d - 0.25, k);
          for (let i = 0, n = Math.max(9, Math.round((d - 0.3) / 0.2)); i < n; i++) brass(a, t + d + i * 0.2, 0.2, k * 1.1);   // TEKIA_LEGATO_G1: bursts touch - no silence along the march
          brass(a, t + 2 * d + 0.15, d - 0.15, k);
          return;
        }
        brass(a, t, 1.4, k);
        // TERUAH_305 (the user, 21:10: "ונראה לי יש תרועה שם גם"): the teruah's nine short blasts, each long enough to be heard as one
        // (0.08 s every 0.16 until 2.0.13 - one rattle)
        for (let i = 0; i < 9; i++) brass(a, t + 1.75 + i * 0.2, 0.13, k * 1.1);
        brass(a, t + 3.75, 1.4, k);
      },
      cymbals(a, t, k) {
        for (let i = 0; i < 3; i++) {
          noise(a, t + i * 0.9, 1.6, 0.8 * k, "highpass", 5200, 0.7, 0.005, 1.5);
          noise(a, t + i * 0.9, 0.6, 0.4 * k, "bandpass", 3200, 3, 0.005, 0.5);
        }
      },
      click(a, t, k) {
        noise(a, t, 0.06, k, "bandpass", 1800, 5, 0.002, 0.05);
        osc(a, "sine", 220, t, 0.08, 0.6 * k, 0.002, 0.07);
      },
      step(a, t, k) {
        noise(a, t, 0.09, k, "lowpass", 380, 0.8, 0.008, 0.07);
      },
      hiss(a, t, k, o) {
        const dur = Math.max(1, +o.dur || 2.4);
        noise(a, t, dur, 0.9 * k, "highpass", 3800, 0.6, 0.15, dur * 0.6);
        for (let i = 0; i < dur * 5; i++) noise(a, t + Math.random() * dur, 0.015, 0.7 * k, "highpass", 5000, 1, 0.002, 0.012);
      },
      wicket(a, t, k) {
        const o = osc(a, "sawtooth", 160, t, 0.9, 0.35 * k, 0.05, 0.3);
        o.frequency.linearRampToValueAtTime(110, t + 0.9);
        noise(a, t, 0.9, 0.3 * k, "bandpass", 1100, 5, 0.05, 0.3);
        osc(a, "sine", 90, t + 0.85, 0.25, 0.7 * k, 0.005, 0.22);
      },
      wheel(a, t, k, o) {
        const dur = Math.max(1, +o.dur || 3), w = osc(a, "sawtooth", 70, t, dur, 0.4 * k, 0.3, 0.5);
        w.frequency.linearRampToValueAtTime(92, t + dur);
        noise(a, t, dur, 0.4 * k, "bandpass", 600, 3, 0.3, 0.5);
        for (let i = 0; i < dur * 2.5; i++) noise(a, t + i * 0.4, 0.05, 0.6 * k, "bandpass", 900, 6, 0.004, 0.04);
      }
    };
    // AUDIO_IDLE_501 (יוני, 9.12.2026: ״כשהתוסף פתוח המחשב לא עובר למצב שינה ואפי' לא נכבה המסך, למה?״): מנוע הקולות נשאר פעיל (״running״)
    // מן הקול הראשון ועד סגירת התוסף - Windows יכול לראות בזה ניגון. עכשיו הוא מושהה (suspend) שתי שניות אחרי שאין קול, וכשהבית מוסתר;
    // הקול הבא מחזיר אותו (A: resume). הזמן - בשעון האמיתי (Date), לא בשעון ההדגמה
    let busyUntil = 0;
    setInterval(() => {
      try {
        if (!ac || ac.state !== "running") return;
        const loud = Array.from(loops).some((L) => L.level > 0.02);
        if ((!loud && Date.now() > busyUntil) || window.__tmHouseVisible === false) ac.suspend();
      } catch (_) {}
    }, 2000);
    ctx.shared.sfx = (name, o) => {
      o = o || {};
      const fn = make[name], a = fn ? A() : null;
      if (!a) return;
      busyUntil = Math.max(busyUntil, Date.now() + ((+o.at || 0) + Math.max(3, +o.dur || 0) + 2) * 1000);
      try { fn(a, a.currentTime + Math.max(0, +o.at || 0) + 0.02, (LEVEL[name] || 0.05) * (o.gain == null ? 1 : +o.gain), o); } catch (_) {}
    };
    ctx.shared.sfxLoop = (name) => {
      const L = { level: 0, bed: null, timer: 0, next: 0 };
      L.stop = () => {
        loops.delete(L);
        if (L.timer) { clearInterval(L.timer); L.timer = 0; }
        if (L.bed) { const b = L.bed; L.bed = null; try { b.g.gain.setTargetAtTime(0, ac.currentTime, 0.05); setTimeout(() => { try { b.srcs.forEach((x) => x.stop()); } catch (_) {} }, 400); } catch (_) {} }
        L.level = 0;
      };
      L.set = (v) => {
        v = Math.max(0, Math.min(1, +v || 0));
        if (v === L.level && (v === 0 || L.bed || L.timer)) return;
        L.level = v;
        if (v > 0 && !A()) return;
        if (name === "steps") {
          if (v > 0 && !L.timer) {
            loops.add(L);
            L.timer = setInterval(() => {
              if (ctx.shared.soundOff || L.level <= 0.02) return;
              const now = performance.now();
              if (now < L.next) return;
              L.next = now + 520 + Math.random() * 60;
              ctx.shared.sfx("step", { gain: L.level });
            //@@slot sounds
            }, 60);
          }
          return;
        }
        if (name === "wheels" && ac) {
          if (!L.bed && v > 0) {
            const g = ac.createGain(), srcs = [];
            g.gain.value = 0;
            g.connect(master);
            for (const [type, f, q, m] of [["lowpass", 260, 0.9, 1], ["bandpass", 1500, 9, 0.18]]) {
              const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), gg = ac.createGain();
              s.buffer = noiseBuf; s.loop = true;
              fl.type = type; fl.frequency.value = f; fl.Q.value = q;
              gg.gain.value = m;
              s.connect(fl); fl.connect(gg); gg.connect(g);
              s.start(0, Math.random() * 1.5);
              srcs.push(s);
            }
            L.bed = { g, srcs };
            loops.add(L);
          }
          if (L.bed) L.bed.g.gain.setTargetAtTime(LEVEL.wheels * v * 2.2, ac.currentTime, 0.12);
        }
      };
      return L;
    };
    (ctx.shared.soundStops || (ctx.shared.soundStops = [])).push(cut);
    ctx.shared.sfxCut = cut;   // (stopDemos and demoPause above: a stop or a pause cuts what sounds now)
  })();
  // ===== DAYNIGHT_486 (the user, 6.12.2026: "אולי כדאי להוסיף מצב לילה/24 שעות"; "תעשה בסבב הזה גם את מצב לילה"; "שלב 3 כולל";
  // "239. א הכל ב. הכל ג. לפי שעות רגילות - זריחה ב6"; "240. כמה שיותר"; "241. כן"): THE HOUR OF THE DAY - the sun, the sky, the
  // shadows, the moon and the stars, and at night the fires. ctx.shared.daytime = { on, hours, set(h), off(), nightK(), fires: { lights,
  // setLights(on) } } - the bar's tool "יום ולילה" (70-ui.js) moves it.
  //   THE SUN'S PATH: one great circle through the east (sunrise 6:00) and the west (sunset 18:00), tilted to the south so that at 10:00 the
  //   sun stands exactly where the model's sun always stood (sunDir: 36 degrees up, south-east) - so "יום" as it always was is 10:00, and
  //   the noon is about 43 degrees up (a day of the cold half of the year in Jerusalem: a model choice; the equinox would be 58). The hours
  //   are even, 12 of the day and 12 of the night (the user: "לפי שעות רגילות - זריחה ב6").
  //   THE LIGHT by the sun's height: the night, the dawn's grey, the dawn and the morning as the Second House's presentations' (55-payis.js
  //   NIGHT, tuned with the user, NIGHT_CLEAR_208: a clear night where the places are seen), and from the height of 10:00 up the model's
  //   own day, untouched. Under the horizon the one directional light is the moon's (full, against the sun - a model choice: rises at
  //   sunset, sets at sunrise), with its shadows; the environment's light is dimmed (envScale - ENV_FADE_500: אור הסביבה נחלש עד
  //   מחציתו, environmentIntensity). Nothing is touched until the hour is first moved, and "חזרה ליום" gives every value back as it was.
  //   THE FIRES (FIRES_486): what burns in the model is found by itself - the additive flames (the altar's fire, the lamps' fire, torches,
  //   candles) and the glowing ones (an emissive orange) - and grouped by place (4 amot); at night each group gets a glow round it, and the
  //   three nearest the eye a real light on the stones round them (ctx.shared.daytime.fires.setLights(false): without them). The real
  //   lights' shaders are compiled beforehand, in parallel, against a copy of the scene's lights (renderer.compileAsync with a target
  //   scene), so the first night does not stop; by day they are taken out of the scene (the day draws exactly as before).
  var ent_dn = (() => {
    const H0 = 10, D0 = sunDir, DEG = Math.PI / 180;
    const len0 = D0.length();
    const T0 = Math.acos(Math.max(-1, Math.min(1, D0.x / len0))), BETA = Math.atan2(D0.z, D0.y);
    const dirAt = (h, out) => {
      if (Math.abs(h - H0) < 1e-9) return out.copy(D0);
      const t = T0 + (h - H0) * Math.PI / 12;
      return out.set(Math.cos(t), Math.sin(t) * Math.cos(BETA), Math.sin(t) * Math.sin(BETA));
    };
    const hemi = scene.children.find((o) => o.isHemisphereLight) || null;
    const DAY = { sunI: sun.intensity, sunC: sun.color.getHex(), hemI: hemi ? hemi.intensity : 0, hemC: hemi ? hemi.color.getHex() : 0,
      gndC: hemi ? hemi.groundColor.getHex() : 0, fog: scene.fog ? scene.fog.color.getHex() : 0, exp: renderer.toneMappingExposure, env: 1 };
    const EL0 = Math.asin(D0.y / len0) / DEG;
    const KEYS = [
      { el: -16, sunI: 0.5, sunC: 0x8fa6d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x0a0f1c, exp: 1.0, env: 0 },
      { el: -11, sunI: 0.5, sunC: 0x94a9d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x121829, exp: 1.0, env: 0 },
      { el: -7, sunI: 0.55, sunC: 0x9fb0d8, hemI: 1.35, hemC: 0x8494c4, gndC: 0x424a6a, fog: 0x1a2238, exp: 1.0, env: 0 },
      { el: -2, sunI: 0.7, sunC: 0xffd9b0, hemI: 1.3, hemC: 0xa0a6c0, gndC: 0x5a5a68, fog: 0x4a4a58, exp: 0.95, env: 0.08 },
      { el: 9, sunI: 1.5, sunC: 0xffe2bd, hemI: 0.62, hemC: 0xa9b3c8, gndC: 0x4a4436, fog: 0x8d8f98, exp: 0.9, env: 0.75 },
      Object.assign({ el: EL0 }, DAY)
    ];
    const cA = new Color(), cB = new Color();
    const mix = (a, b, k) => cA.setHex(a).lerp(cB.setHex(b), k).getHex();
    const paramsAt = (el) => {
      if (el >= EL0) return DAY;
      if (el <= KEYS[0].el) return KEYS[0];
      let i = 1;
      while (KEYS[i].el < el) i++;
      const A = KEYS[i - 1], B = KEYS[i], k = (el - A.el) / (B.el - A.el), L = (a, b) => a + (b - a) * k;
      return { sunI: L(A.sunI, B.sunI), sunC: mix(A.sunC, B.sunC, k), hemI: L(A.hemI, B.hemI), hemC: mix(A.hemC, B.hemC, k), gndC: mix(A.gndC, B.gndC, k),
        fog: mix(A.fog, B.fog, k), exp: L(A.exp, B.exp), env: L(A.env, B.env) };
    };
    const S = { on: false, h: H0, dir: new Vector3(), moon: new Vector3(), el: EL0, listeners: [] };
    // ----- the environment's light under the day's height: a target of the same size and kind as its map (the shaders stay)
    // FABLE_FIX_500 (the scan's F12: "WebGL: INVALID_OPERATION: bindTexture: textures can not be used with multiple targets" at every
    // change of the hour): the map of this three.js (r187) is a cube map with its levels (PMREMGenerator: a cube render target), and the
    // copy "multiplied by k" read it as a flat picture (sampler2D, texelFetch) into one face of the copy - the browser refused to bind it,
    // the draw drew nothing, and the copy stayed black. So since DAYNIGHT_486 the environment's light was NONE at every hour under the
    // height of 10:00 (measured: the picture with the copy and the picture with a black map of the same kind are the same, 17:30 and
    // 22:00), whatever k. Kept as it was seen - black, the same pictures - without the refused draw: the copy is only made (once; WebGL
    // gives a new target zeros) and given. (Following k - a brighter evening and night than until now - is a question of the look)
    // ENV_FADE_500 (המשתמש, 9.12.2026 01:07: "614. ב" - להפעיל את ההחלשה ההדרגתית של אור הסביבה, בחצי עוצמה): אור הסביבה נחלש עם
    // השמש לפי KEYS (env: 1 ביום, 0.75 בגובה 9, 0.08 בשקיעה, 0 בלילה), אבל רק עד מחציתו - בלילה חצי מאור היום, והמקומות שבצל נראים.
    // דרך scene.environmentIntensity (three.js r187) - בלי עותק של המפה (שנפסל בדפדפן, F12), והמפה עצמה נשארת. מידת החצי - בחירת מודל
    const ENV_NIGHT = 0.5;
    const envScale = (k) => {
      k = Math.max(0, Math.min(1, k));
      try {
        if (scene.environment !== ent_envRT.texture) scene.environment = ent_envRT.texture;
        scene.environmentIntensity = k >= 0.999 ? 1 : ENV_NIGHT + (1 - ENV_NIGHT) * k;
      } catch (e) { console.warn("[daytime] environment:", e && e.message); }
    };
    // ----- the stars and the moon (follow the eye: no parallax), seen by the night's depth
    const sky2 = new Group();
    sky2.name = "tm-nightSky";
    sky2.userData.noPick = true;
    let stars = null, moon = null, dome = null;
    const nightSky = () => {
      if (stars) return;
      const N = 1800, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
      let seed = 4861;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < N; i++) {
        const y = 0.02 + 0.98 * Math.pow(rnd(), 0.8), a = rnd() * Math.PI * 2, r = Math.sqrt(1 - y * y);
        pos[i * 3] = r * Math.cos(a) * 2400; pos[i * 3 + 1] = y * 2400; pos[i * 3 + 2] = r * Math.sin(a) * 2400;
        const b = 0.35 + 0.65 * Math.pow(rnd(), 2.2), w = rnd();
        col[i * 3] = b * (w < 0.15 ? 0.85 : 1); col[i * 3 + 1] = b * 0.95; col[i * 3 + 2] = b * (w > 0.85 ? 0.8 : 1);
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new BufferAttribute(pos, 3));
      g.setAttribute("color", new BufferAttribute(col, 3));
      stars = new Points(g, new PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      stars.frustumCulled = false;
      stars.raycast = () => {};
      stars.renderOrder = -5;
      const cv = document.createElement("canvas");
      cv.width = cv.height = 128;
      const c = cv.getContext("2d");
      const gr = c.createRadialGradient(64, 64, 40, 64, 64, 64);
      gr.addColorStop(0, "rgba(255,250,235,0.55)"); gr.addColorStop(1, "rgba(255,250,235,0)");
      c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
      c.beginPath(); c.arc(64, 64, 40, 0, Math.PI * 2); c.fillStyle = "#f4f0e2"; c.fill();
      c.fillStyle = "rgba(150,150,140,0.35)";
      for (const [x, y, r] of [[52, 52, 11], [74, 58, 8], [60, 76, 9], [80, 76, 5], [46, 70, 5]]) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
      const tx = new CanvasTexture(cv);
      tx.colorSpace = SRGBColorSpace;
      moon = new Sprite(new SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      moon.scale.setScalar(110);
      moon.frustumCulled = false;
      moon.raycast = () => {};
      moon.renderOrder = -4;
      // the night's sky: the sky's shader is black under the horizon - a dome of a deep blue, lighter toward the horizon, is added to it
      // by the night's depth (model choice: the colours)
      dome = new Mesh(new SphereGeometry(2650, 32, 16), new ShaderMaterial({
        side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false, toneMapped: false,
        uniforms: { k: { value: 0 } },
        vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform float k; varying vec3 vD; void main(){ float y = clamp(vD.y, 0.0, 1.0); vec3 c = mix(vec3(0.075, 0.095, 0.16), vec3(0.018, 0.026, 0.06), pow(y, 0.55)); gl_FragColor = vec4(c * k, 1.0); }"
      }));
      dome.frustumCulled = false;
      dome.raycast = () => {};
      dome.renderOrder = -6;
      sky2.add(dome);
      sky2.add(stars);
      sky2.add(moon);
      scene.add(sky2);
    };
    // NIGHT_EMISSIVE_501 (נשאר מ־5.0.0: ״בלילה חלק מן האבנים והזהב נשארים בהירים כמו ביום״): the materials that glow by themselves - the
    // gold (emissive 0x5a400f), the bronze, and the stones given a little light of their own for the day's shadows - kept that glow at
    // night. Now it goes down with the night (to 15% at full night); what burns (the fires' test, isFire) and what is not of the model
    // (the night's sky, the plate of Helene - skipUnder) is not touched. A material made later is found at the next hour's move (a scan
    // at most every 2 seconds); "חזרה ליום" gives each its own back
    const EM = { at: -1e9, list: [], seen: new Set() };
    const emScan = () => {
      const now = performance.now();
      if (now >= EM.at && now - EM.at < 2000) return;
      EM.at = now;
      scene.traverse((o) => {
        if (!o.isMesh) return;
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          if (!m || EM.seen.has(m) || m.isMeshBasicMaterial) continue;
          const em = !!(m.emissive && m.emissive.getHex() !== 0), env = !!m.envMap;   // (a material with an envMap of its own does not take the scene's environmentIntensity - it kept the day's reflection at night)
          if (!em && !env) continue;
          let skip = false; try { skip = isFire(o, m) || skipUnder(o); } catch (_) {}
          if (skip) continue;
          EM.seen.add(m);
          if (em && m.userData.dnEm0 == null) m.userData.dnEm0 = m.emissiveIntensity;
          if (env && m.userData.dnEnv0 == null) m.userData.dnEnv0 = m.envMapIntensity;
          EM.list.push(m);
        }
      });
    };
    const emDim = (f, fe) => { for (const m of EM.list) { if (m.userData.dnEm0 != null) m.emissiveIntensity = m.userData.dnEm0 * f; if (m.userData.dnEnv0 != null) m.envMapIntensity = m.userData.dnEnv0 * (fe == null ? 1 : fe); } };
    // ----- the hour
    const apply = () => {
      const h = S.h, dir = dirAt(h, S.dir), el = Math.asin(Math.max(-1, Math.min(1, dir.y / dir.length()))) / DEG;
      S.el = el;
      sky.material.uniforms.sunPosition.value.copy(dir);
      const P = paramsAt(el);
      S.moon.copy(dir).negate();
      const dip = Math.min(1, Math.abs(el + 4) / 3);
      let I = P.sunI;
      if (el > -4) { sun.position.copy(dir).multiplyScalar(700); I *= el >= EL0 ? 1 : dip; }
      else { sun.position.copy(S.moon).multiplyScalar(700); I *= dip * Math.max(0, Math.min(1, S.moon.y / 0.12)); }
      sun.intensity = I;
      sun.color.setHex(P.sunC);
      if (hemi) { hemi.intensity = P.hemI; hemi.color.setHex(P.hemC); hemi.groundColor.setHex(P.gndC); }
      if (scene.fog) scene.fog.color.setHex(P.fog);
      renderer.toneMappingExposure = P.exp;
      envScale(P.env);
      try { const pe = Math.max(0, Math.min(1, P.env)); emScan(); emDim(1 - 0.85 * Math.max(0, Math.min(1, (2 - el) / 10)), pe >= 0.999 ? 1 : ENV_NIGHT + (1 - ENV_NIGHT) * pe); } catch (e) { console.warn("[daytime] emissive:", e && e.message); }   // NIGHT_EMISSIVE_501 (and the own envMaps, as the scene's environment)
      if (el < 0) nightSky();
      try { if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); } catch (_) {}
      for (const f of S.listeners) { try { f(S); } catch (_) {} }
    };
    const restore = () => {
      sky.material.uniforms.sunPosition.value.copy(D0);
      sun.position.copy(D0).multiplyScalar(700);
      sun.intensity = DAY.sunI; sun.color.setHex(DAY.sunC);
      if (hemi) { hemi.intensity = DAY.hemI; hemi.color.setHex(DAY.hemC); hemi.groundColor.setHex(DAY.gndC); }
      if (scene.fog) scene.fog.color.setHex(DAY.fog);
      renderer.toneMappingExposure = DAY.exp;
      envScale(1);
      emDim(1, 1);   // NIGHT_EMISSIVE_501
      S.el = EL0;
      try { if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); } catch (_) {}
      for (const f of S.listeners) { try { f(S); } catch (_) {} }
    };
    // how dark it is now, by the sky's own sun (so a presentation that turns the sky - 55-payis.js NIGHT - gets the fires too): 0 by day,
    // 1 from about 8 degrees under the horizon
    const nightK = () => {
      const p = sky.material.uniforms.sunPosition.value, el = Math.asin(Math.max(-1, Math.min(1, p.y / (p.length() || 1)))) / DEG;
      return Math.max(0, Math.min(1, (2 - el) / 10));
    };
    // ----- FIRES_486
    const F = { groups: [], scanAt: -1e9, glows: [], glowTex: null, lights: [], lightsIn: false, useLights: true, ready: false, compiling: false, seen: 0, hold: false,
      lamp: { on: false, p: new Vector3(), d: 48, i: 95 } };   // NIGHT_DEMO_487: the demonstration's lamp (fires.lamp below) - the last of the real lights
    try { F.useLights = localStorage.getItem("tm.night.lights") !== "0"; } catch (_) {}
    const WARM = (c) => !!c && c.r > 0.75 && c.g > 0.25 && c.g < 0.9 && c.b < 0.45;
    const texWarm = new WeakMap();   // a white additive picture is a fire when the picture itself is orange (the torches' flames and halos)
    const warmTex = (t) => {
      if (!t || !t.image) return false;
      if (texWarm.has(t)) return texWarm.get(t);
      let w = false;
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 8;
        const g = c.getContext("2d");
        g.drawImage(t.image, 0, 0, 8, 8);
        const d = g.getImageData(0, 0, 8, 8).data;
        let r = 0, gg = 0, b = 0, a = 0;
        for (let i = 0; i < d.length; i += 4) { const al = d[i + 3] / 255; r += d[i] * al; gg += d[i + 1] * al; b += d[i + 2] * al; a += al; }
        if (a > 0.5) w = WARM({ r: r / a / 255, g: gg / a / 255, b: b / a / 255 });
      } catch (_) {}
      texWarm.set(t, w);
      return w;
    };
    const isFire = (o, m) => {
      if (!m || m.visible === false) return false;
      if (m.blending === AdditiveBlending) return m.isShaderMaterial || WARM(m.color) || (m.map && m.color && m.color.r > 0.99 && m.color.g > 0.99 && m.color.b > 0.99 && warmTex(m.map));
      return !!(m.emissive && m.emissiveIntensity >= 1.4 && WARM(m.emissive) && (m.transparent || o.isInstancedMesh));
    };
    const skipUnder = (o) => { for (let q = o; q; q = q.parent) if (q === sky2 || q.name === "heleneShamshit" || (q.userData && q.userData.noFire)) return true; return false; };
    const v1 = new Vector3(), v2 = new Vector3(), m1 = new Matrix4(), bx = new Box3();
    const scan = () => {
      const pts = [];
      scene.updateMatrixWorld();
      scene.traverse((o) => {
        if (!(o.isMesh || o.isSprite || o.isPoints) || o === sky) return;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        if (!ms.some((m) => isFire(o, m)) || skipUnder(o)) return;
        const g = o.geometry;
        if (o.isInstancedMesh) {
          if (!g.boundingBox) g.computeBoundingBox();
          g.boundingBox.getCenter(v2);
          for (let i = 0; i < Math.min(o.count, 400); i++) {
            o.getMatrixAt(i, m1);
            if (Math.abs(m1.elements[5]) < 1e-4 && Math.abs(m1.elements[0]) < 1e-4) continue;   // put out (scale 0)
            const lp = v2.clone().applyMatrix4(m1);
            v1.copy(lp).applyMatrix4(o.matrixWorld);
            if (v1.y < -20) continue;   // parked under the ground
            pts.push({ o, lp, w: v1.clone(), inst: i });
          }
        } else if (o.isPoints && g && g.attributes.position) {
          const a = g.attributes.position, step = Math.max(1, Math.floor(a.count / 60));
          for (let i = 0; i < a.count; i += step) { const lp = new Vector3().fromBufferAttribute(a, i); pts.push({ o, lp, w: lp.clone().applyMatrix4(o.matrixWorld) }); }
        } else {
          let lp = new Vector3();
          if (o.isMesh && g) { if (!g.boundingBox) g.computeBoundingBox(); g.boundingBox.getCenter(lp); }
          pts.push({ o, lp, w: lp.clone().applyMatrix4(o.matrixWorld) });
        }
      });
      const groups = [];
      for (const p of pts) {
        let best = null, bd = 16;
        for (const G of groups) { const d = G.c.distanceToSquared(p.w); if (d < bd) { bd = d; best = G; } }
        if (best) { best.pts.push(p); best.c.multiplyScalar(best.pts.length - 1).add(p.w).multiplyScalar(1 / best.pts.length); }
        else groups.push({ pts: [p], c: p.w.clone(), seed: groups.length * 1.7 + 0.3 });
      }
      for (const G of groups) {
        bx.makeEmpty();
        for (const p of G.pts) bx.expandByPoint(p.w);
        G.ext = bx.getSize(v1).length();
        G.n = G.pts.length;
        G.objs = [...new Set(G.pts.map((p) => p.o))];
        G.w = new Vector3();
        G.vis = false;
        G.d = 1e9;
      }
      F.groups = groups;
      F.scanAt = performance.now();
    };
    const visUp = (o) => { for (let q = o; q; q = q.parent) { if (q.visible === false) return false; if (q === scene) return true; } return false; };
    const glowTex = () => {
      if (F.glowTex) return F.glowTex;
      const cv = document.createElement("canvas");
      cv.width = cv.height = 128;
      const c = cv.getContext("2d"), gr = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, "rgba(255,214,150,0.9)"); gr.addColorStop(0.18, "rgba(255,170,80,0.55)"); gr.addColorStop(0.5, "rgba(255,120,40,0.16)"); gr.addColorStop(1, "rgba(255,90,20,0)");
      c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
      F.glowTex = new CanvasTexture(cv);
      F.glowTex.colorSpace = SRGBColorSpace;
      return F.glowTex;
    };
    const glowAt = (i) => {
      while (F.glows.length <= i) {
        const s = new Sprite(new SpriteMaterial({ map: glowTex(), transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false, opacity: 0 }));
        s.raycast = () => {};
        s.userData.noPick = true;
        s.renderOrder = 6;
        s.visible = false;
        sky2.add(s);
        F.glows.push(s);
      }
      return F.glows[i];
    };
    // the real lights: made once, their shaders compiled against a copy of the scene's lights, then in the scene only while it is dark
    const lightsReady = () => {
      if (F.ready || F.compiling || !F.useLights) return F.ready;
      F.compiling = true;
      if (!F.lights.length) for (let i = 0; i < 3; i++) { const L = new PointLight(0xff9a48, 0, 55, 2); L.castShadow = false; L.userData.noPick = true; F.lights.push(L); }   // (DEMO_WARM_700: hold() may have made them)
      try {
        // PERF_800: אורות הלילה מעלים את מספר האורות אל המדרגה הגבוהה של מאגר האורות (ent_lp). התוכניות של המדרגה הזאת מהודרות בתור הרקע (ent_warm), לא בבת אחת;
        // עד שהן מוכנות - הלילה בלי שלושת האורות האלה, כמו שהיה בזמן ההידור גם עד כאן. (תוכניות העומק של הצל אינן תלויות עוד במספר האורות)
        const HI = ent_lp.TIERS[ent_lp.TIERS.length - 1];
        if (HI === ent_lp.TIERS[0]) { F.ready = true; F.compiling = false; }   // (מדרגה אחת: אותן תוכניות ביום ובלילה)
        else { ent_warm.all(HI, false, () => { F.ready = true; F.compiling = false; }); ent_warm.all(HI, true); }
      } catch (e) { console.warn("[daytime] fire lights:", e && e.message); F.ready = true; F.compiling = false; }
      return false;
    };
    const lightsIn = (on) => {
      if (on === F.lightsIn) return;
      F.lightsIn = on;
      for (const L of F.lights) { if (on) scene.add(L); else scene.remove(L); }
    };
    // a presentation that turns the sky and gives the model's own day back at its end (55-tamid.js leaveWorld) leaves the chosen hour
    // unseen: when no demonstration or presentation runs and the sky's sun is not the hour's, the hour is put back
    const demoBusy = () => {
      try {
        if ((ctx.shared.demoStops || []).some((d) => d && typeof d.running === "function" && d.running())) return true;
        const T = ctx.shared.tour;
        return !!(T && typeof T.state === "function" && T.state().running);
      } catch (_) { return false; }
    };
    const fireStep = (t) => {
      if (S.on && sky.material.uniforms.sunPosition.value.distanceToSquared(S.dir) > 1e-10 && !demoBusy()) apply();
      const k = nightK();
      if (k <= 0.001) {
        if (F.seen) { for (const s of F.glows) s.visible = false; lightsIn(F.hold && F.useLights); F.seen = 0; }
        if (F.hold) for (const L of F.lights) L.intensity = 0;   // DEMO_WARM_700: in the scene, dark
        if (stars) { stars.visible = false; moon.visible = false; dome.visible = false; }
        return;
      }
      F.seen = 1;
      if (!sky2.parent) nightSky();
      const now = performance.now();
      if (Math.abs(now - F.scanAt) > 3500) scan();
      sky2.position.copy(camera.position);
      if (dome) { dome.visible = k > 0.01; dome.material.uniforms.k.value = k; }
      if (stars) {
        const ks = Math.max(0, Math.min(1, (nightK() - 0.35) / 0.5));
        stars.visible = ks > 0.01;
        stars.material.opacity = ks;
        const md = S.on ? S.moon : v1.copy(sky.material.uniforms.sunPosition.value).normalize().negate();
        moon.visible = ks > 0.01 && md.y > -0.03;
        moon.material.opacity = Math.min(1, ks * 1.2);
        moon.position.copy(md).normalize().multiplyScalar(2200);
      }
      const cp = camera.position, time = t * 0.001;
      let gi = 0;
      for (const G of F.groups) {
        G.vis = false;
        G.w.set(0, 0, 0);
        let n = 0;
        for (const p of G.pts) {
          if (!visUp(p.o)) continue;
          if (p.inst != null) { p.o.getMatrixAt(p.inst, m1); if (Math.abs(m1.elements[5]) < 1e-4 && Math.abs(m1.elements[0]) < 1e-4) continue; }
          v2.copy(p.lp).applyMatrix4(p.o.matrixWorld);
          G.w.add(v2);
          n++;
        }
        if (!n) continue;
        G.w.multiplyScalar(1 / n);
        G.vis = true;
        G.d = G.w.distanceTo(cp);
        const fl = 0.82 + 0.1 * Math.sin(time * 7.3 + G.seed) + 0.08 * Math.sin(time * 13.1 + G.seed * 2.3);
        G.fl = fl;
        const s = glowAt(gi++);
        s.visible = true;
        s.position.copy(G.w).sub(sky2.position);
        const sz = Math.min(40, 2.6 + 1.8 * Math.sqrt(n) + G.ext * 0.9);
        s.scale.set(sz, sz, 1);
        s.material.opacity = k * 0.62 * fl;
      }
      for (let i = gi; i < F.glows.length; i++) F.glows[i].visible = false;
      // the three nearest groups in sight of the eye (within 160 amot) light the stones round them
      if (F.useLights && (F.hold ? F.lights.length > 0 : lightsReady())) {   // DEMO_WARM_700: while held, the demonstration's own warm compiled them
        const lamp = F.lamp.on ? F.lamp : null, nF = F.lights.length - (lamp ? 1 : 0);
        const near = F.groups.filter((G) => G.vis && G.d < 160).sort((a, b) => a.d - b.d).slice(0, nF);
        // FLY_HITCH_603: the fires' lights come in only when no flight is on - a material made on the way (a wall faded, a reading
        // switched) still needs its program for three more lights, and that compile stops a frame; better after the flight than in it
        const wantIn = near.length > 0 || !!lamp;
        if (F.hold) lightsIn(true);   // DEMO_WARM_700: their number does not change while a demonstration holds them
        else if (!(wantIn && !F.lightsIn && flyAnim && !lamp && !demoBusy())) lightsIn(wantIn);   // (a demonstration or a tour - as before: its own flights, its lamp)
        F.lights.forEach((L, i) => {
          // NIGHT_DEMO_487: a night demonstration's place lit round where the eye looks (a warm light, as of torches); no new light - the
          // last of the three fires' lights (their shaders are ready), so the first night of a demonstration does not stop to compile
          // FIG_GLARE_702 (סריקת ההדגמות, C-041): מי שעובר סמוך לנר או לאבוקה נשרף באורם (העוצמה כאחד חלקי המרחק בריבוע), וכן באור ההדגמה כשהמבט על פניו. הדגמה שמסרה את מקום האיש
          // (ctx.shared.glareAt - [x, y, z, מתי]) - כל אחד מן האורות מוגבל, כך שמה שמגיע ממנו אל האיש אינו עובר מידה אחת. הקיר, הרצפה והלהבה עצמה - כמו שהיו
          const soft7 = () => { const ga = ctx.shared.glareAt; if (!ga || now - ga[3] > 500) return; let dx = L.position.x - ga[0], dz = L.position.z - ga[2]; const dy = L.position.y - ga[1];
            // GUARD_GLARE_702 (M-068): ga[5] - מי שעומד או יושב ליד פנס בקביעות (שומרי הלילה): האור עצמו מתרחק ממנו מעט, לצד שבו הפנס עומד, וכך הקיר שלידו נשאר מואר ופניו אינם נשרפים
            const h7 = Math.hypot(dx, dz), m7 = ga[5] || 0; if (m7 && h7 > 0.2 && dx * dx + dy * dy + dz * dz < m7 * m7) { const q7 = Math.sqrt(Math.max(0.04, m7 * m7 - dy * dy)) / h7; dx *= q7; dz *= q7; L.position.x = ga[0] + dx; L.position.z = ga[2] + dz; }
            L.intensity = Math.min(L.intensity, (ga[4] || 1.3) * Math.max(0.25, dx * dx + dy * dy + dz * dz)); };
          if (lamp && i === F.lights.length - 1) { L.position.copy(lamp.p); L.distance = lamp.d; L.intensity = k * lamp.i; soft7(); return; }
          const G = near[i];
          if (!G) { L.intensity = 0; return; }
          L.position.copy(G.w);
          L.position.y += 0.6;
          const big = Math.min(1, (G.n + G.ext) / 14);
          L.distance = 22 + 50 * big;
          L.intensity = k * (14 + 110 * big) * G.fl;
          soft7();   // FIG_GLARE_702
        });
      } else lightsIn(F.hold && F.useLights && F.lights.length > 0);
    };
    ctx.animated.push(fireStep);
    // NIGHT_OWN_800: הדגמה שמביאה לילה משלה (עבודת הבוקר, הפייסות, ניסוך המים - ctx.shared.nightKit) כותבת את האור בכל תמונה. שעה שנבחרה ביד בזמן הזה (סרגל ״יום ולילה״) התערבבה בו -
    // שמי צהריים והכתלים שחורים. עכשיו היא ממתינה, ומוצגת כשההדגמה מסתיימת
    let wait = null, told = 0;
    const ownNight = () => { const NK = ctx.shared.nightKit; return !!(NK && NK.on); };
    const later = (h) => { wait = h; const t = Date.now(); if (t - told > 6000) { told = t; try { showToast("להדגמה הזאת שעה משלה. השעה שבחרת תוצג כשתסתיים", 4200); } catch (_) {} } };
    ctx.animated.push(() => { if (wait === null || ownNight()) return; const h = wait; wait = null; if (h < 0) api.off(); else api.set(h); });
    // ----- the interface
    const api = {
      get on() { return S.on; },
      get hours() { return S.h; },
      get el() { return S.el; },
      DAY_HOUR: H0,
      // h: 0..24 (fractions of an hour); the first call takes the model's light over until off()
      set(h) {
        h = ((+h % 24) + 24) % 24;
        if (!isFinite(h)) return;
        if (ownNight()) { later(h); return; }
        S.h = h;
        S.on = true;
        apply();
      },
      off() { if (ownNight()) { later(-1); return; } if (!S.on) return; S.on = false; S.h = H0; restore(); },
      nightK,
      sunEl: (h) => { const d = dirAt(h, v1); return Math.asin(Math.max(-1, Math.min(1, d.y / d.length()))) / DEG; },
      listen(f) { if (typeof f === "function") S.listeners.push(f); },
      fires: {
        get lights() { return F.useLights; },
        setLights(on) { F.useLights = !!on; try { localStorage.setItem("tm.night.lights", on ? "1" : "0"); } catch (_) {} if (!on) lightsIn(false); },
        lamp(on, p) { F.lamp.on = !!on; if (on && p) F.lamp.p.copy(p); },   // NIGHT_DEMO_487 (ent_demoHour)
        // DEMO_WARM_700 (55-tamid.js): while a demonstration holds them, the three lights stay in the scene by day too (dark), and the night's
        // sky and glows are made at once - so the number of the scene's lights does not change in it, and their programs are compiled with the rest
        hold(on) {
          F.hold = !!on;
          if (!F.hold) return;
          if (!F.lights.length) for (let i = 0; i < 3; i++) { const L = new PointLight(0xff9a48, 0, 55, 2); L.castShadow = false; L.userData.noPick = true; F.lights.push(L); }
          if (nightK() <= 0.001) for (const L of F.lights) L.intensity = 0;
          if (F.useLights) lightsIn(true);
          try { if (!sky2.parent) nightSky(); glowAt(7); } catch (_) {}
        },
        groups: () => F.groups.map((G) => ({ x: G.w.x, y: G.w.y, z: G.w.z, n: G.n, vis: G.vis })),
        state: () => ({ groups: F.groups.length, lightsIn: F.lightsIn, ready: F.ready, glows: F.glows.filter((s) => s.visible).length })
      }
    };
    // WARM_702 (70.9 - ״אפשר כמתג בהגדרות״): ״אור חם וקרני שמש״, כבוי כברירת מחדל. משתנים רק ערכים קיימים - צבע השמש, צבע השמים, האוויר שבמרחק - ונוספת הילה אחת סביב השמש (תמונה אחת): אין שלב ציור נוסף ואין צל נוסף.
    // בהיכל - האור הרגיל (״בהיכל אין מוסיפים אור חיצוני״). בלילה ובהדגמות שיש להן אור משלהן - אינו נוגע
    { const D1 = Object.assign({}, DAY), KL = KEYS[KEYS.length - 1], U = sky.material.uniforms, W = { on: false, inn: false, act: false, halo: null, chk: 0 }, U0 = [U.turbidity.value, U.rayleigh.value, U.mieCoefficient.value, U.mieDirectionalG.value];
      const HOT = { sunI: DAY.sunI * 1.05, sunC: 0xffcf98, hemI: DAY.hemI * 1.04, hemC: 0xd9cfc0, gndC: 0x9a7c50, fog: mix(DAY.fog, 0xf1d7ae, 0.5), exp: DAY.exp }, IN = TM_HOUSE1 === "r" ? [-48, 18.3, 10, 11, 60] : [-66, -4.6, 10, 21, 68];
      const halo = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"), q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, "rgba(255,240,205,0.95)"); q.addColorStop(0.07, "rgba(255,226,170,0.62)"); q.addColorStop(0.26, "rgba(255,205,140,0.2)"); q.addColorStop(0.6, "rgba(255,190,120,0.06)"); q.addColorStop(1, "rgba(255,180,110,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
        g.globalCompositeOperation = "lighter"; for (let i = 0; i < 11; i++) { const a = i * 2.39996 + 0.3, L = 74 + 50 * hash(i * 1.7), w = 0.035 + 0.05 * hash(i * 3.1), r = g.createRadialGradient(128, 128, 6, 128, 128, L); r.addColorStop(0, "rgba(255,222,165,0.2)"); r.addColorStop(1, "rgba(255,205,140,0)"); g.fillStyle = r; g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, L, a - w, a + w); g.fill(); }
        const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; const s = new Sprite(new SpriteMaterial({ map: t, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); s.scale.setScalar(1500); s.frustumCulled = false; s.raycast = () => {}; s.renderOrder = -3; s.name = "tm-sunHalo"; s.userData.noPick = s.userData.noFire = true; scene.add(s); return s; };
      const put = () => { const v = W.on && !W.inn; if (v === W.act) return; W.act = v; Object.assign(DAY, v ? HOT : D1); Object.assign(KL, DAY, { el: EL0 }); const u = v ? [7.2, 1.15, 0.0085, 0.86] : U0; U.turbidity.value = u[0]; U.rayleigh.value = u[1]; U.mieCoefficient.value = u[2]; U.mieDirectionalG.value = u[3]; if (S.on) apply(); else if (nightK() <= 0.001) restore(); if (v && !W.halo) W.halo = halo(); if (W.halo) W.halo.visible = v; };
      ctx.animated.push(() => { if (!W.on && !W.act) return; const p = camera.position; W.inn = p.x > IN[0] && p.x < IN[1] && Math.abs(p.z) < IN[2] && p.y > IN[3] && p.y < IN[4]; put(); if (!W.act) return;
        const h = W.halo, d = U.sunPosition.value, el = d.y / (d.length() || 1); h.material.opacity = 0.62 * Math.max(0, Math.min(1, (el + 0.02) / 0.12)) * (1 - nightK()); h.visible = h.material.opacity > 0.01; h.position.copy(d).normalize().multiplyScalar(2300).add(p);
        if (!S.on && ++W.chk % 30 === 0 && sun.color.getHex() === D1.sunC && Math.abs(sun.intensity - D1.sunI) < 1e-6) restore(); });   // הדגמה שהחזירה את אור היום הרגיל - האור החם חוזר
      Object.assign(api, { warm(on) { W.on = !!on; if (!W.on) put(); if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); }, get isWarm() { return W.on; } }); }
    ctx.shared.daytime = api;
    return api;
  })();
  // DEMO_WARM_700 (55-tamid.js, יוני 21.12.2026: ״עבודת בוקר עדיין נתקע ממש״): every material's program (the hidden ones too) and the
  // shadow pass's depth programs, compiled now for the lights that are in the scene now - in parallel where the browser can
  // (KHR_parallel_shader_compile), as at the loading; resolves when they are ready (at most 25 s). The heavy quality's passes too, when on
  ctx.shared.warmShaders = (opts) => {
    try {
      const ds = ent_depthScene(), rt = new WebGLRenderTarget(4, 4);
      if (typeof renderer.compileAsync !== "function") {
        renderer.compile(scene, camera);
        renderer.setRenderTarget(rt); renderer.compile(ds.tiny, camera); renderer.setRenderTarget(null);
        rt.dispose();
        return Promise.resolve(true);
      }
      // PERF_800: עד כאן הודרה כאן כל הסצנה מחדש (מעבר על כתשעת אלפים גופים בתוך הלחיצה, כשנייה ויותר של קפיאה). עכשיו: רק הגופים שנוספו מאז (ההדגמה
      // שנבנתה) מהודרים וממתינים להם; ושאר הסצנה, במצב שההדגמה קבעה, עוברת בתור הרקע (ent_warm), שרובו כבר מוכן.
      // הדגמה שמדליקה אורות משלה (opts.hi) עולה אל המדרגה הגבוהה של מאגר האורות - גם התוכניות של המדרגה הזאת מוכנות לפני שהיא מתחילה
      const HI = ent_lp.TIERS[ent_lp.TIERS.length - 1], LO = ent_lp.TIERS[0], fresh = ent_warm.fresh(), fm = ent_warm.compile(fresh, 0);
      if (opts && opts.hi && HI !== LO) for (const m of ent_warm.compile(fresh, HI)) fm.add(m);
      const ps = [new Promise((res) => { const w = () => { if (ent_gate.matsReady(fm)) res(true); else setTimeout(w, 20); }; w(); })];
      ent_warm.all(opts && opts.hi ? HI : LO, renderer.localClippingEnabled);
      renderer.setRenderTarget(rt);
      ps.push(renderer.compileAsync(ds.tiny, camera));
      renderer.setRenderTarget(null);
      try { if (ent_hq && ent_hq.on) ps.push(renderer.compileAsync(ent_hq.warmScene(ctx.shared.hq.giReady), camera, scene)); } catch (_) {}
      return Promise.race([Promise.all(ps), new Promise((r) => setTimeout(r, 25e3))]).then(() => { try { rt.dispose(); } catch (_) {} return true; }, () => false);
    } catch (e) {
      try { renderer.setRenderTarget(null); } catch (_) {}
      console.warn("[warm]", e && e.message);
      return Promise.resolve(false);
    }
  };
  // ===== GATES_HOUR_487 (the user, 8.12.2026 01:07: "מאושר" to 360-361 - his sources of 01:04: Tamid 1:1 "בא וישב לו אצל אחיו הכהנים
  // עד שהשערים נפתחים"; Yachin there (818:54) "שלא היו פותחין שום שער, עד בששומעין שנפתח שער הגדול [כלקמן פ"ג מ"ז], אז פותחין כל
  // השערים"): THE GATES BY THE HOUR. With "יום ולילה" on, the gates that each house finds (ctx.shared.gateCollectors: functions that
  // return [{ at, pose(t) }] - t 1 open as the model draws it, 0 shut) are shut from 18:00 (a model choice; Ben Gever "על נעילת שערים",
  // Shekalim 5:1) until their own hour of opening, `at` (the Second House: the great gate of the heichal at 5:40 - its event - and every
  // other gate after it, at 5:42; the First: all at 5:40, its event "פתיחת השערים"). Off - and as the model always was - they stand open.
  // A demonstration or a presentation (the registry of 90-entry.js; not the continuous features) owns the gates while it runs: they are
  // given back open at once (release() - called also by the presentations that shut gates themselves, before they save them: the
  // lotteries' night, 55-payis.js), and the hour takes them again when it ends - so the water-drawing's night (Sukkah 5:4) has them
  // open: "וברגלים מאשמורה הראשונה, ולא היתה קריאת הגבר מגעת עד שהיתה עזרה מלאה מישראל" (Yoma 1:8). The leaves swing in 2.5 seconds.
  var ent_gates = (() => {
    const NG = { items: null, held: false, SHUT: 18, SWING: 2.5 };
    const collect = () => {
      const out = [];
      for (const f of ctx.shared.gateCollectors || []) { try { for (const it of f() || []) if (it && typeof it.pose === "function") out.push(Object.assign(it, { t: 1 })); } catch (e) { console.warn("[gates]", e && e.message); } }
      return out;
    };
    const busy = () => {
      try {
        // ARAVAH_DAY_702: גם מצות ערבה (continuous) נחשבת הדגמה: היא בשמונה בבוקר. עד כאן, למי שהמודל אצלו לפי שעת המחשב, בלילה היא הוצגה בחושך ובשערים נעולים
        if ((ctx.shared.demoStops || []).some((d) => d && typeof d.running === "function" && d.running())) return true;
        const T = ctx.shared.tour;
        return !!(T && typeof T.state === "function" && T.state().running);
      } catch (_) { return false; }
    };
    const ease = (t) => t * t * (3 - 2 * t);
    const api = {
      // every gate open at once, and the hour lets them be until no demonstration runs
      release() {
        NG.held = true;
        if (!NG.items) return;
        for (const it of NG.items) if (it.t !== 1) { it.t = 1; try { it.pose(1); } catch (_) {} }
      },
      shut: (h, at) => h >= NG.SHUT || h < at,
      busy,   // CLOCK_487 (70-ui.js): the computer's clock waits while a demonstration turns the sky
      // LECHEM_487: a demonstration that shuts the gates itself (the doors of the evening, 57-lechem.js) - while it runs (t 1 open, 0 shut);
      // the hour takes them back from there when it ends
      demoPose(t) {
        if (!NG.items) NG.items = collect();
        for (const it of NG.items) if (it.t !== t) { it.t = t; try { it.pose(ease(t)); } catch (_) {} }
      },
      state: () => (NG.items || []).map((it) => Math.round(it.t * 100) / 100),
      info: () => ({ held: NG.held, items: NG.items ? NG.items.length : null, ticks: NG.ticks || 0 }),
      get SHUT() { return NG.SHUT; }
    };
    let last = 0;
    ctx.animated.push(() => {
      const now = performance.now(), dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      const DN = ctx.shared.daytime;
      NG.ticks = (NG.ticks || 0) + 1;
      if (!DN) return;
      if (!NG.items) { if (!DN.on) return; NG.items = collect(); NG.snap = true; }   // the first time (the model opened at night): at once, no swing
      if (busy()) { if (!NG.held) api.release(); return; }
      NG.held = false;
      const on = DN.on, h = DN.hours, k = NG.snap ? 1 : dt / NG.SWING;
      NG.snap = false;
      for (const it of NG.items) {
        const tg = on && api.shut(h, it.at) ? 0 : 1;
        if (it.t === tg) continue;
        it.t = tg > it.t ? Math.min(tg, it.t + k) : Math.max(tg, it.t - k);
        try { it.pose(ease(it.t)); } catch (_) {}
      }
    });
    ctx.shared.nightGates = api;
    return api;
  })();
  // ===== DEMO_HOUR_487 (the user, 8.12.2026 00:29: "תוסיף שעון לפי שלב"; and 01:29 "ב" - the model opens at the computer's hour): A
  // DEMONSTRATION AT ITS OWN HOUR. ctx.shared.demoHour.set(h, label, model) - the hour of the stage that runs, shown in the demonstration's
  // bar (cleared when no demonstration runs). The light: a demonstration that brings its own night (the night kit of the Second House's
  // presentations) has it; any other one, begun while "יום ולילה" shows a night or a twilight, runs by day (10:00, the model's own day)
  // and the hour comes back as it was when it ends - a demonstration of the day is not seen in the dark.
  var ent_demoHour = (() => {
    const S = { cur: null, was: false, saved: null, lit: false };
    const hm = (h) => { const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
    const api = {
      set(h, label, model) { if (typeof h !== "number" || !isFinite(h)) { S.cur = null; return; } S.cur = { h: ((h % 24) + 24) % 24, label: label || "", model: model !== false }; },
      clear() { S.cur = null; },
      get cur() { return S.cur; },
      hm
    };
    // NIGHT_DEMO_487 (the user's 407, 8.12.2026 07:25: "אולי אפשר להאיר נקודתית ואת הכל להחשיך?"): a demonstration whose stage is at night
    // and has no night of its own (the immersion at 01:00, the laver by night, the golden lamps, the going out of Pesach on Shabbat) is
    // shown at its hour - dark - and a warm light lies round the place the eye looks at (the lamp above), so its figures are seen; a stage of
    // the day as before (the model's day, 10:00, when "יום ולילה" shows a night). When it ends, the hour is given back as it was
    const _lp = new Vector3();
    ctx.animated.push(() => {
      const DN = ctx.shared.daytime, G = ctx.shared.nightGates;
      const busy = !!(G && typeof G.busy === "function" && G.busy());
      const lamp = (on) => { try { if (DN && DN.fires && typeof DN.fires.lamp === "function") { if (on && ctx.controls) { _lp.copy(ctx.controls.target); _lp.y += 5; } DN.fires.lamp(on, _lp); } } catch (_) {} };
      if (busy && !S.was) { S.was = true; S.saved = DN && DN.on ? DN.hours : null; S.wasOn = !!(DN && DN.on); S.lit = false; S.dark = -1; }
      if (busy && DN && typeof DN.sunEl === "function") {
        const NK = ctx.shared.nightKit, own = !!(NK && NK.on), c = S.cur;
        if (!own && c && c.model !== false && DN.sunEl(c.h) < 3) {
          if (S.dark < 0 || Math.abs(c.h - S.dark) > 0.02) { S.dark = c.h; S.lit = true; DN.set(c.h); }
          lamp(true);
        } else {
          lamp(false);
          if (S.dark >= 0) { S.dark = -1; DN.set(DN.DAY_HOUR); }
          else if (!S.lit && !own && DN.on && DN.sunEl(DN.hours) < 3) { S.lit = true; DN.set(DN.DAY_HOUR); }
        }
      }
      if (!busy && S.was) {
        S.was = false; S.cur = null; lamp(false);
        if (S.lit && DN) { if (S.saved != null) DN.set(S.saved); else if (!S.wasOn) DN.off(); }
        S.lit = false; S.saved = null; S.dark = -1;
      }
      // FABLE_FIX_500 (the scan's F3; the user's rule: no tefillin by night): the hour of "יום ולילה" (and "לפי השעה במחשב") wrote no
      // reason into ctx.shared.tefOff, so the figures of the model (the chambers' priests and Levites, the kit's priests) kept their
      // tefillin at a night hour - and so did a demonstration shown dark at its hour (NIGHT_DEMO_487) that has no reason of its own. Now,
      // once a frame: while the sun of the hour shown is under the horizon (the model's night: sunset 18:00, sunrise 6:00) the reason
      // "night" stands, and the readers (55-payis.js, 59-parallels.js, the people kit's tefOK) hide them. Not while a demonstration brings
      // its own night (ctx.shared.nightKit: the lotteries, the morning service, the Shiloach) - its own reasons give them back with its dawn
      {
        const TO = ctx.shared.tefOff || (ctx.shared.tefOff = new Set()), NK = ctx.shared.nightKit;
        const nt = !!(DN && DN.on && typeof DN.sunEl === "function" && !(NK && NK.on) && DN.sunEl(DN.hours) < 0);
        if (nt) TO.add("night"); else TO.delete("night");
      }
    });
    ctx.shared.demoHour = api;
    return api;
  })();
  // REPORT_DEMO_702: פתיחת חלון הדיווח אינה פקודה שעוצרת את ההדגמה: היא מושהית במקומה כל זמן שהחלון פתוח, וממשיכה כשהוא נסגר (נשלח או בוטל). במצגת - REPORT_PAUSE_503 (75-tour.js)
  let repHeld = 0;
  const reportUp = () => { const d = document.getElementById("tm-report"); return !!d && d.style.display === "flex"; };
  const reportHold = () => { if (repHeld) return; setTimeout(() => {
    if (repHeld || !reportUp()) return; let live = false; const T = ctx.shared.tour; try { if (T && T.state().running) return; } catch (_) {}
    for (const d of ctx.shared.demoStops) { try { if (typeof d.pause === "function" && d.running() && !(typeof d.paused === "function" && d.paused())) live = true; } catch (_) {} }
    if (!live || typeof ctx.shared.demoPause !== "function") return; ctx.shared.demoPause();
    repHeld = setInterval(() => { if (reportUp()) return; clearInterval(repHeld); repHeld = 0; try { ctx.shared.demoResume(); } catch (_) {} }, 250);
  }, 0); };
  document.addEventListener("click", (ev) => {
    const t = ev.target && ev.target.closest ? ev.target.closest("button, input, select, [role='button'], .tm-op a") : null;
    // TOUR_SOFT_204 (the user, 12.11.2026 02:14): closing a floating card, folding it, folding the panel - no command, the demonstration goes on
    if (!t || t.closest(".tm-pill, #tm-news, #tm-help, .tm-src, .tm-srcl, #tm-xcard .x, #tm-card .x, .tm-more, .tm-rt, #tm-burger, #tm-dpause, #tm-tour-box, #tm-report-link, #tm-report")) { reportHold(); return; }   // REPORT_DEMO_702 (דיווח על 7.0.1); DEMO_PAUSE_207: + the pause bar; TOUR_DEMO_PAUSE_209: + the presentation's banner (its buttons pause, step and end it - its own undo stops a slide's demonstration; until 2.0.8 its "⏸" ENDED the slide's demonstration)
    // DEMO_STOP_G (the user, 23.11.2026 01:18): THE RULE - a place, a view or a switch elsewhere ends the demonstration that runs and takes its
    // figures away (every demonstration, also an untimed one like the willow's circuit, is in ctx.shared.demoStops). THE EXCEPTION, one hook:
    // ctx.shared.ui_chipKeepsDemo(button, event) - true for a chip on the running demonstration's own card or on the presentation's bar
    // (fix-t); such a click changes the reading while the demonstration goes on
    try { if (typeof ctx.shared.ui_chipKeepsDemo === "function" && ctx.shared.ui_chipKeepsDemo(t, ev)) return; } catch (_) {}
    ctx.shared.stopDemos();
  }, true);
  // 1.0.1-K: the shadow pass's depth programs. renderer.compile() prepares the materials of the scene only; WebGLShadowMap draws every
  // shadow caster with its own MeshDepthMaterial variants (side = the caster's shadow side, instanced or not, a map / alphaMap copy for
  // alpha-tested casters), so on the 1.0.1 first frame 4 more programs compiled synchronously (~1.2 s cold on an Intel Iris Xe). This
  // builds a tiny scene with one stand-in per variant actually used, plus copies of the visible lights (the program key counts the lights
  // and their shadows), and no fog (the shadow pass renders with an empty scene); it is compiled with a render target bound (the shadow
  // pass renders into one: no tone mapping, linear output) - so the program keys are the shadow pass's own.
  function ent_depthScene() {
    const tiny = new Scene();
    const SS = { 0: 1, 1: 0, 2: 2 };   // WebGLShadowMap: FrontSide -> BackSide, BackSide -> FrontSide, DoubleSide -> DoubleSide
    const seen = new Set(), g = new BoxGeometry(1, 1, 1), lights = [];
    // FLY_HITCH_603: every caster, the hidden ones too (a layer that is switched on later, a demonstration) - at 6.0.2 only the visible
    // ones were here, and the others' depth variants were compiled in the middle of a flight; the lights - the visible ones only
    const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    scene.traverse((o) => {
      if (o.isLight) {
        if (shown(o)) lights.push(o);
        return;
      }
      if (!o.isMesh || !o.castShadow) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.visible === false) return;
      const side = m.shadowSide != null ? m.shadowSide : SS[m.side];
      const withMap = !!(m.map && m.alphaTest > 0), withAlpha = !!(m.alphaMap && m.alphaTest > 0);
      const clipN = m.clipShadows && m.clippingPlanes && m.clippingPlanes.length ? m.clippingPlanes.length + (m.clipIntersection ? "i" : "") : 0;   // FLY_HITCH_603: the shadow pass copies the caster's clipping (WebGLShadowMap) - another variant
      const iCol = !!(o.isInstancedMesh && o.instanceColor);   // FLY_HITCH_603: an instanced caster with its own colours - its own depth program
      const key = side + "|" + (o.isInstancedMesh ? (iCol ? 2 : 1) : 0) + "|" + (withMap ? 1 : 0) + "|" + (withAlpha ? 1 : 0) + "|" + (m.wireframe ? 1 : 0) + "|" + clipN;
      if (seen.has(key)) return;
      seen.add(key);
      // FLY_HITCH_603: three.js r187 draws the shadow pass with a plain MeshDepthMaterial (BasicDepthPacking, into a depth texture) - the
      // RGBA packing of the older three.js made other programs, so none of these was used, and the real ones compiled in the first frames
      // and again at night in the middle of a flight
      const dm = new MeshDepthMaterial();
      dm.side = side;
      dm.wireframe = !!m.wireframe;
      if (clipN) { dm.clippingPlanes = m.clippingPlanes; dm.clipIntersection = m.clipIntersection; dm.clipShadows = true; }
      if (withMap) {
        dm.map = m.map;
        dm.alphaTest = m.alphaTest;
      }
      if (withAlpha) {
        dm.alphaMap = m.alphaMap;
        dm.alphaTest = m.alphaTest;
      }
      const sm = o.isInstancedMesh ? new InstancedMesh(g, dm, 1) : new Mesh(g, dm);
      if (iCol) sm.setColorAt(0, new Color(1, 1, 1));
      tiny.add(sm);
    });
    for (const l of lights) {
      try { tiny.add(l.clone()); } catch (_) {}
    }
    return { tiny, variants: seen.size };
  }
  // UNIFORM_STONE_700 (יוני, 21.12.2026 01:54, על הפתח השני אל המסבה בלשכות: ״נוצרה אבן לא אחידה״; ״אגב זה כך גם בבית החליפות בב1״):
  // כותל שנבנה מכמה קופסאות - משני צדי פתח ומעליו, חלקים שנחתכו סביב חור, חלק שנוסף לכותל שלם - כל קופסה קיבלה את דוגמת האבנים מן
  // הפינה שלה (uvWorldBox), והנדבכים והחריצים קפצו בגבול שבין החלקים. כאן, אחרי בניית כל המודולים: בכל מישור אנכי ובכל מרקם חוזר,
  // פני קופסה (BoxGeometry שאינה משותפת לגוף אחר) שנוגעים בכותל שלם או בפני קופסה אחרת - מקבלים את מיפוי השכן, כך שהדוגמה נמשכת בלי
  // קפיצה. העוגנים - הכתלים השלמים (ExtrudeGeometry, קופסאות ממוזגות, וכל גאומטריה אחרת) - אינם משתנים לעולם; כל קופסה מקבלת את מיפוי
  // העוגן הקרוב אליה בשרשרת הנגיעות (ובשוויון - הגדול). רכיב של קופסאות בלבד - לפי הקופסה הגדולה שבו. רק מיפוי בקנה מידה של אמה (כפי
  // שהמודל בונה) מועבר הלאה; פני קופסה במיפוי אחר (מתוח) שנוגעים בכזה - מתוקנים גם הם. userData.noUniform - גוף שאין לגעת בו
  async function ent_uniformStone(root) {
    root.updateMatrixWorld();
    const use = new Map();
    root.traverse((o) => { if (o.isMesh && o.geometry) use.set(o.geometry, (use.get(o.geometry) || 0) + 1); });
    const meshes = [];
    root.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.geometry || (o.userData && o.userData.noUniform)) return;
      const mat = o.material;
      if (!mat || Array.isArray(mat) || !mat.map || mat.map.wrapS !== RepeatWrapping || mat.map.wrapT !== RepeatWrapping) return;
      const g = o.geometry, P = g.attributes.position, U = g.attributes.uv;
      if (!P || !U || U.itemSize !== 2 || U.isInterleavedBufferAttribute || P.isInterleavedBufferAttribute) return;
      const e = o.matrixWorld.elements;   // רק גוף שצירי העולם שלו ישרים (סיבוב ברבעים, בלי מתיחה)
      for (const c of [0, 4, 8]) {
        if (Math.abs(Math.hypot(e[c], e[c + 1], e[c + 2]) - 1) > 1e-3) return;
        let k = 0; for (let q = 0; q < 3; q++) if (Math.abs(e[c + q]) > 1e-3) k++;
        if (k !== 1) return;
      }
      meshes.push(o);
    });
    const buckets = new Map();
    const Q = new Vector3(), A = new Vector3(), B = new Vector3(), Cq = new Vector3(), N = new Vector3(), T1 = new Vector3(), T2 = new Vector3(), nm3 = new Matrix3();
    const unitOf = (cu, cv) => (Math.abs(Math.abs(cu[0]) - 1) < 1e-3 && Math.abs(cu[1]) < 1e-3 && Math.abs(cv[0]) < 1e-3 && Math.abs(Math.abs(cv[1]) - 1) < 1e-3) ||
      (Math.abs(cu[0]) < 1e-3 && Math.abs(Math.abs(cu[1]) - 1) < 1e-3 && Math.abs(Math.abs(cv[0]) - 1) < 1e-3 && Math.abs(cv[1]) < 1e-3);
    const frac = (x) => { const f = ((x % 1) + 1) % 1; return f > 0.9995 ? 0 : f; };
    // המיפוי (s, y) -> u, v של שלוש נקודות שאינן על קו אחד: [ממקדם s, ממקדם y, קבוע]
    const fit = (s0, t0, s1, t1, s2, t2, u0, u1, u2, v0, v1, v2) => {
      const det = s0 * (t1 - t2) - t0 * (s1 - s2) + (s1 * t2 - s2 * t1);
      if (Math.abs(det) < 1e-9) return null;
      const sv = (w0, w1, w2) => [(w0 * (t1 - t2) - t0 * (w1 - w2) + (w1 * t2 - w2 * t1)) / det, (s0 * (w1 - w2) - w0 * (s1 - s2) + (s1 * w2 - s2 * w1)) / det,
        (s0 * (t1 * w2 - t2 * w1) - t0 * (s1 * w2 - s2 * w1) + w0 * (s1 * t2 - s2 * t1)) / det];
      return { cu: sv(u0, u1, u2), cv: sv(v0, v1, v2), det };
    };
    const add = (n) => {
      const k = n.ax + ":" + n.sg + ":" + Math.round(n.pl * 50) + ":" + n.mp.uuid;
      let b = buckets.get(k);
      if (!b) buckets.set(k, (b = []));
      b.push(n);
    };
    // (מהירות: קודם פני הקופסאות, ורשימת המישורים שבהם יש קופסה; אחר כך העוגנים - רק משולשים שבמישור כזה, ורק גוף שמרקמו של קופסה)
    const keyOf = (ax, sg, pl, mp) => ax + (sg > 0 ? "+" : "-") + Math.round(pl * 50) + ":" + mp.uuid;
    const boxPlanes = new Set(), boxMaps = new Set(), fixed = [], planeAt = new Map();
    for (const o of meshes) {
      const g = o.geometry, P = g.attributes.position, U = g.attributes.uv, mp = o.material.map, Nn = g.attributes.normal;
      if (!(g.type === "BoxGeometry" && use.get(g) === 1 && Nn && g.index && g.groups && g.groups.length === 6)) { fixed.push(o); continue; }   // פני קופסה - ניתנים לשינוי
      nm3.getNormalMatrix(o.matrixWorld);
      const e = o.matrixWorld.elements, ix = g.index;
      for (const gr of g.groups) {
        const vs = [];
        for (let k = gr.start; k < gr.start + gr.count; k++) { const vi = ix.getX(k); if (vs.indexOf(vi) < 0) vs.push(vi); }
        if (vs.length < 3) continue;
        N.set(Nn.getX(vs[0]), Nn.getY(vs[0]), Nn.getZ(vs[0])).applyMatrix3(nm3).normalize();
        let ax;
        if (Math.abs(N.x) > 0.999) ax = 0; else if (Math.abs(N.z) > 0.999) ax = 2; else continue;
        const S = [], Y = [];
        let pl = 0;
        for (const vi of vs) {
          const x = P.getX(vi), y = P.getY(vi), z = P.getZ(vi);
          const wx = e[0] * x + e[4] * y + e[8] * z + e[12], wy = e[1] * x + e[5] * y + e[9] * z + e[13], wz = e[2] * x + e[6] * y + e[10] * z + e[14];
          S.push(ax === 0 ? wz : wx); Y.push(wy); pl = ax === 0 ? wx : wz;
        }
        let f = null;
        for (let j = 2; j < vs.length && !f; j++) f = fit(S[0], Y[0], S[1], Y[1], S[j], Y[j], U.getX(vs[0]), U.getX(vs[1]), U.getX(vs[j]), U.getY(vs[0]), U.getY(vs[1]), U.getY(vs[j]));
        if (!f) continue;
        let s0 = S[0], s1 = S[0], y0 = Y[0], y1 = Y[0];
        for (let k = 1; k < S.length; k++) { if (S[k] < s0) s0 = S[k]; if (S[k] > s1) s1 = S[k]; if (Y[k] < y0) y0 = Y[k]; if (Y[k] > y1) y1 = Y[k]; }
        const sg = (ax === 0 ? N.x : N.z) > 0 ? 1 : -1;
        boxPlanes.add(keyOf(ax, sg, pl, mp)); boxMaps.add(mp);
        { const k = mp.uuid + (ax === 0 ? "x" : "z"); let L = planeAt.get(k); if (!L) planeAt.set(k, (L = [])); L.push(pl); }
        add({ box: true, o, U, vs, S, Y, ax, sg, pl, mp, s0, s1, y0, y1, area: (s1 - s0) * (y1 - y0), cu: f.cu, cv: f.cv, unit: unitOf(f.cu, f.cv) });
      }
    }
    for (const L of planeAt.values()) L.sort((p, q) => p - q);
    const anyIn = (L, a, b) => { if (!L) return false; let lo = 0, hi = L.length; while (lo < hi) { const m = (lo + hi) >> 1; if (L[m] < a) lo = m + 1; else hi = m; } return lo < L.length && L[lo] <= b; };
    const wb = new Box3();
    for (const o of fixed) {   // עוגן: המשולשים האנכיים שבמישורי הקופסאות, לפי מישור ולפי מיפוי
      const g = o.geometry, P = g.attributes.position, U = g.attributes.uv, mp = o.material.map;
      if (!boxMaps.has(mp)) continue;
      const ix = g.index, nt = (ix ? ix.count : P.count) / 3;
      if (nt > 40000) continue;
      if (!g.boundingBox) g.computeBoundingBox();
      wb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);   // (גוף שאין בתחומו שום מישור של קופסה באותו מרקם - אין בו מה לעשות)
      if (!anyIn(planeAt.get(mp.uuid + "x"), wb.min.x - 0.02, wb.max.x + 0.02) && !anyIn(planeAt.get(mp.uuid + "z"), wb.min.z - 0.02, wb.max.z + 0.02)) continue;
      const yl = tm_yield(); if (yl) await yl;
      const local = new Map(), e = o.matrixWorld.elements;
      nm3.getNormalMatrix(o.matrixWorld);
      const n3 = nm3.elements;
      for (let t = 0; t < nt; t++) {
        const i0 = ix ? ix.getX(3 * t) : 3 * t, i1 = ix ? ix.getX(3 * t + 1) : 3 * t + 1, i2 = ix ? ix.getX(3 * t + 2) : 3 * t + 2;
        // (הנורמל - קודם במקום הגוף עצמו, וזול; רק משולש שפניו אל x או אל z בעולם עובר אל העולם)
        const ax0 = P.getX(i0), ay0 = P.getY(i0), az0 = P.getZ(i0), ux = P.getX(i1) - ax0, uy = P.getY(i1) - ay0, uz = P.getZ(i1) - az0, vx = P.getX(i2) - ax0, vy = P.getY(i2) - ay0, vz = P.getZ(i2) - az0;
        const lx = uy * vz - uz * vy, ly = uz * vx - ux * vz, lz = ux * vy - uy * vx;
        const wx = n3[0] * lx + n3[3] * ly + n3[6] * lz, wy = n3[1] * lx + n3[4] * ly + n3[7] * lz, wz = n3[2] * lx + n3[5] * ly + n3[8] * lz, wl = Math.hypot(wx, wy, wz);
        if (wl < 1e-12) continue;
        let ax;
        if (Math.abs(wx) > 0.9999 * wl) ax = 0; else if (Math.abs(wz) > 0.9999 * wl) ax = 2; else continue;
        A.fromBufferAttribute(P, i0).applyMatrix4(o.matrixWorld); B.fromBufferAttribute(P, i1).applyMatrix4(o.matrixWorld); Cq.fromBufferAttribute(P, i2).applyMatrix4(o.matrixWorld);
        N.set(wx / wl, wy / wl, wz / wl);
        const pl = ax === 0 ? A.x : A.z, sg = (ax === 0 ? N.x : N.z) > 0 ? 1 : -1;
        if (!boxPlanes.has(keyOf(ax, sg, pl, mp))) continue;
        const s0 = ax === 0 ? A.z : A.x, s1 = ax === 0 ? B.z : B.x, s2 = ax === 0 ? Cq.z : Cq.x;
        const f = fit(s0, A.y, s1, B.y, s2, Cq.y, U.getX(i0), U.getX(i1), U.getX(i2), U.getY(i0), U.getY(i1), U.getY(i2));
        if (!f) continue;
        const sig = ax + ":" + sg + ":" + Math.round(pl * 50) + ":" + [f.cu[0], f.cu[1], f.cv[0], f.cv[1]].map((x) => x.toFixed(3)).join(",") + ":" + frac(f.cu[2] * mp.repeat.x).toFixed(3) + "," + frac(f.cv[2] * mp.repeat.y).toFixed(3);
        let n = local.get(sig);
        if (!n) local.set(sig, (n = { box: false, ax, sg, pl, mp, s0: Infinity, s1: -Infinity, y0: Infinity, y1: -Infinity, area: 0, cu: f.cu, cv: f.cv, unit: unitOf(f.cu, f.cv) }));
        n.s0 = Math.min(n.s0, s0, s1, s2); n.s1 = Math.max(n.s1, s0, s1, s2); n.y0 = Math.min(n.y0, A.y, B.y, Cq.y); n.y1 = Math.max(n.y1, A.y, B.y, Cq.y);
        n.area += Math.abs(f.det) / 2;
      }
      for (const n of local.values()) add(n);
    }
    // נגיעות: שני פנים באותו מישור ובאותו מרקם, שנוגעים בצלע (לא בפינה בלבד) או חופפים; לפחות אחד מהם פני קופסה
    let nNodes = 0;
    const starts = [];
    for (const b of buckets.values()) {
      nNodes += b.length;
      if (b.length < 2 || !b.some((n) => n.box)) continue;
      b.sort((p, q) => p.s0 - q.s0);
      for (let i = 0; i < b.length; i++) {
        const a = b[i];
        for (let j = i + 1; j < b.length; j++) {
          const c = b[j];
          if (c.s0 > a.s1 + 0.02) break;
          if ((!a.box && !c.box) || c.y0 > a.y1 + 0.02 || a.y0 > c.y1 + 0.02) continue;
          if (Math.min(a.s1, c.s1) - Math.max(a.s0, c.s0) < 0.05 && Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0) < 0.05) continue;
          (a.nb || (a.nb = [])).push(c);
          (c.nb || (c.nb = [])).push(a);
        }
        if ((i & 255) === 255) { const yl = tm_yield(); if (yl) await yl; }
      }
      for (const n of b) if (n.nb && n.unit) starts.push(n);
    }
    // BFS מכל העוגנים יחד (הגדול קודם), ואחר כך מן הקופסה הגדולה בכל רכיב שנשאר
    // (בדיקה בפינות הפנים עצמן, במרקם שנשמר: אותו מספר שלם של חזרות בכל הפינות - אותה דוגמה; כך גם פנים דקים, שמקדמיהם המחושבים רועשים)
    const sameAt = (m, r) => {
      const rx = m.mp.repeat.x, ry = m.mp.repeat.y;
      let ku = null, kv = null;
      for (let k = 0; k < m.vs.length; k++) {
        const du = (m.U.getX(m.vs[k]) - (r.cu[0] * m.S[k] + r.cu[1] * m.Y[k] + r.cu[2])) * rx, dv = (m.U.getY(m.vs[k]) - (r.cv[0] * m.S[k] + r.cv[1] * m.Y[k] + r.cv[2])) * ry;
        if (ku === null) { ku = Math.round(du); kv = Math.round(dv); }
        if (Math.abs(du - ku) > 2e-3 || Math.abs(dv - kv) > 2e-3) return false;
      }
      return true;
    };
    const edited = new Set();
    let nFaces = 0, nComp = 0;
    const run = (seeds) => {
      const q = seeds.slice();
      for (const s of seeds) { s.vis = true; s.ref = s; }
      for (let h = 0; h < q.length; h++) {
        const n = q[h];
        for (const m of n.nb || []) {
          if (!m.box || m.vis) continue;
          m.vis = true;
          m.ref = n.ref;
          if (!sameAt(m, n.ref)) {   // פני הקופסה - במיפוי של השכן
            const r = n.ref;
            for (let k = 0; k < m.vs.length; k++) m.U.setXY(m.vs[k], r.cu[0] * m.S[k] + r.cu[1] * m.Y[k] + r.cu[2], r.cv[0] * m.S[k] + r.cv[1] * m.Y[k] + r.cv[2]);
            edited.add(m.U);
            nFaces++;
          }
          q.push(m);
        }
      }
    };
    const anchors = starts.filter((n) => !n.box).sort((p, q) => q.area - p.area);
    if (anchors.length) { nComp += anchors.length; run(anchors); }
    const yl = tm_yield(); if (yl) await yl;
    for (const s of starts.filter((n) => n.box).sort((p, q) => q.area - p.area)) if (!s.vis) { nComp++; run([s]); }
    for (const U of edited) U.needsUpdate = true;
    return { faces: nFaces, comps: nComp, nodes: nNodes, meshes: meshes.length };
  }
  // a yield that lets the browser paint the progress bar (one frame), never a fixed wait; a hidden tab gets no frames: no yield then
  function ent_yieldPaint() {
    if (document.hidden || typeof requestAnimationFrame !== "function") return Promise.resolve();
    return new Promise((resolve) => {
      let done = false;
      const go = () => {
        if (!done) {
          done = true;
          resolve();
        }
      };
      requestAnimationFrame(() => setTimeout(go, 0));   // after the frame's paint
      setTimeout(go, 100);                              // the tab was hidden meanwhile: do not wait for a frame
    });
  }
  let ent_clipWarmLater = null;   // CLIP_WARM_LATER_700
  async function initModules() {
    const MODULES = [
      //@@slot initModules
    ];
    const fill = document.getElementById("fill");
    const loadMsg = document.getElementById("loading-msg");
    const STAGES = [
      //@@slot initModules-2
      "טוען את הקישורים והצבעים",
      "מכין את המצגת"
    ];
    const N = MODULES.length;
    const bar = (frac) => {
      if (fill) fill.style.width = (Math.max(0, Math.min(1, frac)) * 100).toFixed(1) + "%";
    };
    let yieldMs = 0, earlyMs = 0, earlyN = 0;
    for (let i = 0; i < N; i++) {
      if (loadMsg) loadMsg.textContent = STAGES[i] + " (" + (i + 1) + "/" + N + ")";
      const ty = performance.now();
      await ent_yieldPaint();
      yieldMs += performance.now() - ty;
      const t = performance.now();
      try {
        await MODULES[i].build(ctx);
      } catch (e) {
        console.error("[module " + MODULES[i].name + "]", e, String(e && e.stack || e).slice(0, 400));
        showToast("שגיאה בטעינת " + MODULES[i].name + ": " + e.message, 5e3);
      }
      ent_mark("module " + MODULES[i].name, performance.now() - t);
      try { const te = performance.now(), ne = ent_warm.early(); earlyMs += performance.now() - te; earlyN += ne; } catch (e) { console.warn("[load] early compile:", e && e.message); }   // PERF_800
      bar((i + 1) / N * 0.85);
    }
    // UNIFORM_STONE_700: חלקי כותל אחד - בדוגמת אבנים אחת (ent_uniformStone, למעלה)
    { const tu = performance.now(); let r = null;
      try { r = await ent_uniformStone(scene); ctx.shared.uniformStone = r; ctx.shared.uniformStoneRun = ent_uniformStone; } catch (e) { console.warn("[load] uniform stone:", e && e.message); }
      if (r) r.ms = Math.round((performance.now() - tu) * 10) / 10;
      ent_mark("uniform stone", performance.now() - tu, r ? r.faces + " faces in " + r.comps + " groups (" + r.nodes + " nodes, " + r.meshes + " meshes)" : "failed"); }
    // the shaders of every material (the hidden layers too: no hitch when one is switched on), compiled together behind the overlay
    if (loadMsg) loadMsg.textContent = "מכין את התצוגה";
    const ty = performance.now();
    await ent_yieldPaint();
    yieldMs += performance.now() - ty;
    ent_mark("paint yields (progress bar)", yieldMs, N + 1 + " frames");
    const tc = performance.now();
    let how = "compile", variants = 0;
    ent_mark("early compile (while the modules were built)", earlyMs, earlyN + " programs");   // PERF_800
    try {
      // PERF_800: התוכניות של החומרים התחליפיים (שער התוכניות) - ראשונות, ולהן ממתינים תמיד
      if (ent_gate.ok) { const ts = performance.now(), sm = ent_gate.warmSubs(scene, camera); while (!ent_gate.matsReady(sm) && performance.now() - ts < 12e3) await new Promise((r) => setTimeout(r, 20)); ent_mark("substitute materials' programs", performance.now() - ts, ent_gate.sigs.size + " kinds"); }
      const ds = ent_depthScene();
      variants = ds.variants;
      const rt = new WebGLRenderTarget(4, 4);
      if (!document.hidden && typeof renderer.compileAsync === "function") {
        how = "compileAsync";
        const p1 = renderer.compileAsync(scene, camera);
        renderer.setRenderTarget(rt);   // the depth programs: keyed as in the shadow pass (see ent_depthScene)
        const p2 = renderer.compileAsync(ds.tiny, camera);
        const p3 = renderer.compileAsync(ent_hq.warmScene(ctx.shared.hq.giReady), camera);   // only exposed effects; GI warms on first use
        renderer.setRenderTarget(null);
        await Promise.race([Promise.all([p1, p2, p3]), new Promise((r) => setTimeout(r, 25e3))]);
        // FLY_HITCH_603 (דיווח משתמש על 6.0.2, 16.12.2026: ״אני לוחץ על לשונית 'המזבח'... זה מתקרב שלב אחרי שלב, והכל תקוע באמצע
        // ההתקרבות״): החיתוך המקומי (localClippingEnabled) נדלק רק בדרך - בלשכות, בפתח הלול, בעמודי הפרה - וכל חומר שיש לו מישורי
        // חיתוך קיבל אז תוכנית חדשה באמצע התעופה (במדידה: 13 תוכניות, עד כמה שניות בתמונה אחת במחשב חלש). כאן הן מוכנות מראש,
        // מאחורי המסך: אותו הידור, פעם נוספת כשהחיתוך המקומי דלוק. חומר בלי מישורי חיתוך - אותה תוכנית, ואינה מהודרת שוב
        // CLIP_WARM_LATER_700 (יוני, 19.12.2026: ״המהירות של טעינת המודל... מאוד איטית״ - ״מכין את התצוגה״ עומד הכי הרבה): ההידור
        // השני, עם החיתוך המקומי (FLY_HITCH_603), כפל את זמן ההכנה. כשיש הידור מקבילי (KHR_parallel_shader_compile - ההידור אינו
        // עוצר את הדף) - הוא נדחה לאחר הסרת מסך הטעינה, ונעשה ברקע כשהמצלמה אינה בתעופה (ent_clipWarmLater). בלי הידור מקבילי - כמו עד כאן
        let parC = false;
        try { parC = !!renderer.getContext().getExtension("KHR_parallel_shader_compile"); } catch (_) {}
        if (!renderer.localClippingEnabled && parC) ent_clipWarmLater = { ds, rt };
        else if (!renderer.localClippingEnabled) {
          renderer.localClippingEnabled = true;
          const q1 = renderer.compileAsync(scene, camera);
          renderer.setRenderTarget(rt);
          const q2 = renderer.compileAsync(ds.tiny, camera);
          renderer.setRenderTarget(null);
          renderer.localClippingEnabled = false;
          await Promise.race([Promise.all([q1, q2]), new Promise((r) => setTimeout(r, 15e3))]);
        }
      } else {
        renderer.compile(scene, camera);
        renderer.setRenderTarget(rt);
        renderer.compile(ds.tiny, camera);
        renderer.compile(ent_hq.warmScene(ctx.shared.hq.giReady), camera);   // only exposed effects
        if (!renderer.localClippingEnabled) { renderer.localClippingEnabled = true; renderer.compile(ds.tiny, camera); renderer.setRenderTarget(null); renderer.compile(scene, camera); renderer.localClippingEnabled = false; }   // FLY_HITCH_603
        renderer.setRenderTarget(null);
      }
    } catch (e) {
      try { renderer.setRenderTarget(null); } catch (_) {}
      console.warn("[load] shader compile:", e && e.message);
    }
    let par = false;
    try { par = !!renderer.getContext().getExtension("KHR_parallel_shader_compile"); } catch (_) {}
    try { const nn = ent_warm.syncNat(); if (nn) ent_mark("nature strengths set after an early compile", 0, nn + " materials"); } catch (_) {}   // PERF_800
    ent_mark("compile shaders", performance.now() - tc, how + ", " + ((renderer.info && renderer.info.programs) || []).length + " programs incl. " + variants + " shadow-depth variants" + (par ? ", parallel" : ""));
    bar(0.97);
    // LOAD_SLICE_R10 (issue #2 R10): the textures of what is seen uploaded first, in slices (the first frame was one long task with all of
    // them in it); the hidden layers' textures still go up when they are first shown, as before
    { const tt = performance.now(); let nTex = 0;
      try {
        const seen = new Set();
        scene.traverseVisible((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) for (const k in m) { const v = m[k]; if (v && v.isTexture && !v.isRenderTargetTexture && !v.isCubeTexture) seen.add(v); } });
        for (const tx of seen) { if (tx.image && typeof renderer.initTexture === "function") { renderer.initTexture(tx); nTex++; } const y = tm_yield(30); if (y) await y; }
      } catch (e) { console.warn("[load] textures:", e && e.message); }
      ent_mark("textures uploaded in slices", performance.now() - tt, nTex + " textures"); }
    // the first frame, still under the overlay: the texture uploads, the shadow map and the depth programs happen here, not in view
    const tf = performance.now();
    try {
      controls.update();
      renderer.render(scene, camera);
    } catch (e) {
      console.warn("[load] first frame:", e && e.message);
    }
    ent_mark("first frame (under the overlay)", performance.now() - tf, ((renderer.info && renderer.info.programs) || []).length + " programs after it");
    bar(1);
    ent_load.loading = false;
    // 1.0.2: the bar's buttons (the panel's, the presentation's) were hidden while the loading view was up (index.html: it no longer covers the bar)
    document.documentElement.classList.add("tm-ready");
    const loadEl = document.getElementById("loading");
    if (loadEl) {
      loadEl.style.pointerEvents = "none";   // 1.0.2: it fades out now (index.html), and the model takes the clicks at once
      loadEl.style.opacity = "0";
      setTimeout(() => loadEl.remove(), 700);
    }
    ent_mark("overlay removed (since navigation start)", performance.now(), "total");
    // NATURE_702 (70.8): עצי הזית שבמדרונות סביב - שתי שניות אחרי הטעינה, כשהדף גלוי ואין תעופה (nat_grove; המקומות: ent_natGrove של כל בית)
    if (typeof nat_grove === "function" && ctx.shared.terrainH) {
      const go = () => {
        if (document.hidden || (ctx.shared.isFlying && ctx.shared.isFlying())) { setTimeout(go, 900); return; }
        try { const tg = performance.now(), im = nat_grove(Object.assign({ scene, H: ctx.shared.terrainH, skip: (o) => o.name === "terrain" || o.name === "horizonRing" || o === sky || o.parent && o.parent.name === "tm-nightSky" }, ent_natGrove)); ctx.shared.oliveGrove = im; ent_mark("olive trees", performance.now() - tg, im.count + " trees"); if (typeof ctx.requestRender === "function") ctx.requestRender(); }
        catch (e) { console.warn("[load] olive trees:", e && e.message); }
      };
      setTimeout(go, 2000);
    }
    // PERF_800: עולם ההדגמות של הבית (ctx.shared.demoPrep; בבית שני - הדמויות והכלים של סדר העבודה, שגם עמדת הכלים והקרבנות משתמשים בהם) נבנה בזמן פנוי
    // אחרי הטעינה, במנות של 8 אלפיות כשהמצלמה נחה - כך שהלחיצה הראשונה על הדגמה או על כלי אינה בונה אותו בבת אחת. window.__tmNoIdlePrep = true - בלי
    // SLICED_800: ואחריו כל הבנאים שנבנים במנות (tm_sliced: שווקים, מעיין, שמחת בית השואבה...), לפי הסדר (pri)
    { let world = false; const idle = () => {
        if (window.__tmNoIdlePrep === true) return;
        const T = performance.now(), f = ctx.shared.demoPrep;
        if (document.hidden || T - ent_warm.movedAt < 400 || (ctx.shared.isFlying && ctx.shared.isFlying()) || (ctx.shared.renderHoldUntil && T < ctx.shared.renderHoldUntil)) { setTimeout(idle, 500); return; }
        const next = (what) => { ent_mark(what + " built in idle time", performance.now() - T0i, ""); try { ent_warm.all(ent_lp.TIERS[0], false); } catch (_) {} setTimeout(idle, 200); };   // (התוכניות של החומרים שלו - בתור הרקע, לא בבת אחת)
        if (!world) {
          let done = true; if (typeof f === "function") { try { done = f(8) !== false; } catch (_) { done = true; } }
          if (!done) { setTimeout(idle, 40); return; } world = true; if (typeof f === "function") { next("demonstrations' world"); return; }
        }
        const L = (tm_sliced.list || []).filter((g) => !g.done && g.pri >= 0).sort((p, q) => q.pri - p.pri)[0]; if (!L) return;
        if (L.step(8)) next(L.id); else setTimeout(idle, 40);
      }, T0i = performance.now();
      setTimeout(idle, 6000); }
    // CLIP_WARM_LATER_700: ההידור עם החיתוך המקומי - עכשיו, ברקע: כשהדף גלוי, ואין תעופה. אותן קריאות כמו בטעינה
    if (ent_clipWarmLater) {
      const W = ent_clipWarmLater;
      ent_clipWarmLater = null;
      const go = () => {
        if (document.hidden || (ctx.shared.isFlying && ctx.shared.isFlying()) || renderer.localClippingEnabled) { setTimeout(go, 700); return; }
        // PERF_800: בתור הרקע (ent_warm) - עד שתי תוכניות בכל רגע, ולא כולן בבת אחת; ואחריהן המדרגה הגבוהה של האורות (אורות הלילה וההדגמות)
        const tw = performance.now(), HI = ent_lp.TIERS[ent_lp.TIERS.length - 1];
        ent_warm.all(ent_lp.TIERS[0], true, () => ent_mark("clip variants (after the overlay)", performance.now() - tw, ((renderer.info && renderer.info.programs) || []).length + " programs"));
        if (HI !== ent_lp.TIERS[0]) { ent_warm.all(HI, false, () => ent_mark("high light tier (after the overlay)", performance.now() - tw, ((renderer.info && renderer.info.programs) || []).length + " programs")); ent_warm.all(HI, true); }
      };
      setTimeout(go, 1500);
    }
    // (the "model loaded - developer" toast was removed)
  }
  // the "[load]" table (once, after the first visible frame): console.table + window.__loadTimes (read by the headless tests)
  function ent_printLoad() {
    if (ent_load.printed) return;
    ent_load.printed = true;
    const rows = [];
    let resEnd = null;
    try {
      const b = performance.getEntriesByType("resource").find((x) => /bundle\.js/.test(x.name));
      if (b) resEnd = b.responseEnd;
    } catch (_) {}
    if (typeof core_t0 === "number") {
      rows.push({ step: "bundle.js downloaded (since navigation start)", ms: resEnd == null ? null : Math.round(resEnd), at: resEnd == null ? null : Math.round(resEnd), note: "" });
      rows.push({ step: "three.js evaluated (lib, until 10-core)", ms: resEnd == null ? null : Math.round(core_t0 - resEnd), at: Math.round(core_t0), note: "" });
    }
    if (typeof core_texMs === "number") rows.push({ step: "10-core textures (TEX)", ms: Math.round(core_texMs * 10) / 10, at: null, note: "" });
    for (const r of ent_load.rows) rows.push(r);
    rows.push({ step: "long tasks while loading", ms: Math.round(ent_long.max), at: null, note: ent_long.n + " tasks, " + Math.round(ent_long.sum) + " ms in all" });
    rows.push({ step: "first visible frame", ms: ent_load.firstVisibleMs == null ? null : Math.round(ent_load.firstVisibleMs * 10) / 10, at: Math.round(performance.now()), note: "" });
    window.__loadTimes = rows;
    try {
      console.log("[load] " + rows.map((r) => r.step + ": " + (r.ms == null ? "-" : r.ms + " ms") + (r.note ? " (" + r.note + ")" : "")).join(" | "));
      if (console.table) console.table(rows);
    } catch (_) {}
  }
  var ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  // 1.0.1-H: the camera guard - if any coordinate of the camera or the target is not finite (a drag while the canvas had no height, see
  // viewSize), restore the last good camera and rebuild the controls (their closure holds the NaN deltas); the fly animation is dropped.
  // 1.0.1-K: a pose closer than controls.minDistance (2) is never saved as "good" and is not accepted either: the camera goes back to the
  // last good pose (OrbitControls' update() clamps the radius itself; this catches a pose set from outside between two updates).
  // CAM_219 (3) (the audit; Gemini's report said "near 0.05" - everywhere that would make the depth 10 times coarser, and the far walls
  // of the mount's views would flicker): the near plane is a fifth of the distance to the target, between 0.04 and 0.5 - from 2.5 amot
  // out it is 0.5 as it always was (every fly view stands farther), and only an eye brought nearer (the + button and key, a pinch, a
  // middle-button drag: minDistance 0.3) gets a nearer plane, so the vessel it looks at is not cut
  var CAM_NEAR_MIN = 0.04, CAM_NEAR_MAX = 0.5;
  function cam_nearStep() {
    if (!controls) return;
    const d = camera.position.distanceTo(controls.target);
    const n = Number.isFinite(d) ? Math.max(CAM_NEAR_MIN, Math.min(CAM_NEAR_MAX, d * 0.2)) : CAM_NEAR_MAX;
    if (!camera.userData.planCut && Math.abs(n - camera.near) > camera.near * 0.05) {   // (planCut: מבט־על חתוך - המישור הקרוב הוא החתך; GATE_PLAN_702)
      camera.near = n;
      camera.updateProjectionMatrix();
    }
  }
  var lastGoodPos = camera.position.clone(), lastGoodTarget = controls.target.clone();
  function guardCamera() {
    const p = camera.position, q = controls.target;
    if (isFinite(p.x + p.y + p.z + q.x + q.y + q.z)) {
      ent_clampView();   // 1.0.1-L (L.87)
      // (1.0.1-L closed the polar limit here after looking up indoors, back to PI * 0.495; 1.0.2 (M): the limit is the floor's, ent_floorStep)
      // 1.2.0: the floor under the target and the ground - the only height limits (a lift, not a stop: the move goes on sideways)
      if (!flyAnim && !cam_drag && !ent_wm.on) {   // WALKER_470: in walk mode the walker keeps the eye himself
        //@@slot guardCamera.lo
        if (p.y < lo && !cam_floorOld(q)) p.y = lo;   // FLOOR_FRESH_701
        // 1.2.0 (the user: "לראות אותו מאחור... מתוך הבית"): "סיבוב בתוך הבית בלבד" - indoors the eye never leaves the room: when a
        // building surface (userData.tmPass) stands between the target and the eye, the eye is drawn back to the surface's inner side
        if (cam_inRoom() && cam.roofed && cam.mode === "orbit") cam_keepInside(p, q);   // MERGE_WALLS_480
      }
      const minD = Math.max(0, (controls.minDistance || 0) - 1e-3);
      if (p.distanceTo(q) >= minD) {
        lastGoodPos.copy(p);
        lastGoodTarget.copy(q);
        return;
      }
      if (lastGoodPos.distanceTo(lastGoodTarget) >= minD) {
        camera.position.copy(lastGoodPos);
        controls.target.copy(lastGoodTarget);
        controls.update();
      }
      return;
    }
    flyAnim = null;
    ent_zoom.pending = 0;
    cam_drag = null;
    camera.position.copy(lastGoodPos);
    makeControls(lastGoodTarget);
    controls.update();
  }
  // SAFETY (4.2.0): the background-render stop was OFF by default - the model kept drawing and the demonstrations kept advancing in a hidden
  // document (the 250ms interval below), because WebView2 inside Otzaria was not tested with it. BG_STOP_700 (below): it stops now, unless
  // input comes to the "hidden" document. The house bridge's own pause (__tmHouseVisible === false) stops it too; __tmBgRenderStop = true - always.
  function ent_isVisible() { return window.__tmHouseVisible !== false && !(window.__tmBgRenderStop === true && document.hidden); }
  // WALKER_470: the small picture - the walker's own eye, drawn into the corner under its frame (ent_walkerPip), after the frame itself
  function ent_walkerPipDraw() {
    // WALK_PAD_470: at phone width, while the menu is open, the small picture would lie over its title - not drawn, its frame hidden, until
    // the menu closes
    { const el = ent_wm.pipEl, pn = document.getElementById("tm-panel"), hideP = !!(pn && pn.style.display !== "none" && (window.innerWidth || 0) <= (typeof ui_PHONE_MAX === "number" ? ui_PHONE_MAX : 639));
      if (el && (el.style.display === "none") !== hideP) el.style.display = hideP ? "none" : "block";
      if (hideP) return; }
    const R = ent_walkerPipSize();
    if (!R) return;
    // PIP_RATE_800: במחשב שאינו עומד בקצב התמונה הקטנה מצוירת בכל תמונה שלישית, ובינתיים נשארת כמו שהייתה; במחשב מהיר - בכל תמונה, כמו עד כאן
    { const T = performance.now(), dt = ent_view.dt || 16, at = ent_wm.pipAt || 0; if (at && T > at && ent_wm.pipW === R.w && ent_wm.pipH === R.h && T - at < (dt < 24 ? 0 : Math.min(420, 2.4 * dt))) return; ent_wm.pipAt = T; ent_wm.pipW = R.w; ent_wm.pipH = R.h; }
    let pc = ent_wm.pipCam;
    if (!pc) pc = ent_wm.pipCam = new PerspectiveCamera(60, R.w / R.h, 0.2, camera.far || 4000);
    pc.aspect = R.w / R.h; pc.fov = 62; pc.far = camera.far || 4000; pc.updateProjectionMatrix();
    const f = ent_walkerDir(ent_wv.a, ent_wm.pitch);
    pc.position.set(ent_wm.x, ent_wm.ey, ent_wm.z);
    pc.lookAt(ent_wm.x + f.x * 10, ent_wm.ey + f.y * 10, ent_wm.z + f.z * 10);
    pc.updateMatrixWorld();
    const fig = ent_wm.fig, vis = fig ? fig.visible : false;
    if (fig) fig.visible = false;
    const pr = renderer.getPixelRatio(), old = renderer.autoClear;
    const x = R.x, y = R.H - R.y - R.h;
    renderer.setScissorTest(true);
    renderer.setScissor(x, y, R.w, R.h);
    renderer.setViewport(x, y, R.w, R.h);
    renderer.autoClear = false;
    renderer.clear(true, true, false);
    // WALK_FPS_472: the frame's own drawing has just brought the world's matrices and the sun's shadow up to date - the small picture
    // draws with them as they are (not the whole scene walked again for its matrices, and for the shadow's casters)
    const au = scene.matrixWorldAutoUpdate, sk = shc.skip, ao7 = ent_hq.U.tmHQOn.value;
    scene.matrixWorldAutoUpdate = false; ent_hq.U.tmHQOn.value = 0;   // AO_REUSE_800: הצללת הפינות היא של התמונה הגדולה, לא של החלונית
    shc.skip = true;
    const lD8 = ctx.shared.labelDepth; if (lD8) lD8(true);   // LABEL_SEEN_801: הכלל של תווית שלמה נבדק מן העין הגדולה; כאן, מעיני ההולך, כרטיס המסך בודק אותן בעומק, כמו בכל הגרסאות
    ent_occ.second(pc, R.h * pr); ent_gate.begin();   // PIP_CULL_800; ושער התוכניות גם כאן - חומר שנראה רק בחלונית לא יעצור את ההליכה
    try { renderer.render(scene, pc); } finally {
      ent_gate.end(); ent_occ.secondEnd(); shc.skip = sk; ent_hq.U.tmHQOn.value = ao7; if (lD8) lD8(false);
      scene.matrixWorldAutoUpdate = au;
      renderer.autoClear = old;
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, R.W, R.H);
      if (fig) fig.visible = vis;
    }
    { const cv = ent_wm.pipCv, b = 2, w = Math.max(1, Math.round((R.w - 2 * b) * pr)), h = Math.max(1, Math.round((R.h - 2 * b) * pr));   // (b - עובי המסגרת)
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const g = cv.getContext("2d", { alpha: false }); if (g) g.drawImage(renderer.domElement, Math.round((R.x + b) * pr), Math.round((R.y + b) * pr), w, h, 0, 0, w, h); }
  }
  // TAG_NEAR_702 (סריקת ההדגמות, C-026, C-042, C-046: כשהמצלמה מתקרבת, השלט שמעל הדמות גדל עמה, ומכסה את המעשה): בזמן הדגמה גובהו של שלט בתמונה הוא לכל היותר אחד מעשרים מגובה
  // התמונה (לשלט של שתי שורות - כפליים). מרחוק - כמו שהיה. גודל שהקוד של ההדגמה משנה בעצמו נשמר כמקור
  const ent_tagN = { at: -1e9, L: [], v: new Vector3() };
  const ent_tagNear = () => {
    const now = performance.now(), T = ent_tagN;
    if (Math.abs(now - T.at) > 800) { T.at = now; T.L.length = 0; let on = false; try { on = (ctx.shared.demoStops || []).some((d) => { try { return !!(d && typeof d.running === "function" && d.running()); } catch (_) { return false; } }) || !!(ctx.shared.tamid && ctx.shared.tamid.active); } catch (_) {}
      if (on) scene.traverse((o) => { if (o.isSprite && (o.renderOrder === 45 || o.renderOrder === 46) && o.material && o.material.sizeAttenuation !== false) T.L.push(o); }); }
    if (!T.L.length) return; const tn = 2 * Math.tan(camera.fov * Math.PI / 360) / (camera.zoom || 1);
    for (const o of T.L) {
      if (!o.visible || !(o.scale.y > 1e-6)) continue; const u = o.userData; if (u.tn7 !== o.scale.y) u.tn0 = o.scale.y;
      o.getWorldPosition(T.v); const cap = 0.05 * Math.max(1, u.tn0 / 0.62) * Math.max(0.5, T.v.distanceTo(camera.position)) * tn, s = Math.min(u.tn0, cap); if (Math.abs(s - o.scale.y) > 1e-5) { o.scale.x *= s / o.scale.y; o.scale.y = s; o.updateMatrixWorld(true); } u.tn7 = o.scale.y;
    }
  };
  var ent_matN = 0;
  function ent_renderFrame() {
    // DEMO_WARM_700: while a demonstration's programs compile (ctx.shared.renderHoldUntil, 55-tamid.js warmDemo) nothing is drawn - a
    // drawing would wait for each program in turn; the last picture stays on the screen. At most 30 s
    if (ctx.shared.renderHoldUntil && performance.now() < ctx.shared.renderHoldUntil) return;
    const autoWorld = scene.matrixWorldAutoUpdate;
    try {
      // Model animations have finished before this call. HQ only swaps materials,
      // so its normal/lit passes and the beauty pass can share one world update.
      // Camera updates remain the renderer's responsibility for every pass.
      if (autoWorld === true) {   // (מ־8.0.0 - תמיד: MATRIX_KEEP_800, מה שמוסתר מתעדכן אחת לארבע תמונות)
        const K8 = window.__tmMatKeep; if (K8) K8.n = window.__tmNoMatHide === true ? 0 : (ent_matN = (ent_matN & 0xffff) + 1); try { scene.updateMatrixWorld(); } finally { if (K8) K8.n = 0; }
        scene.matrixWorldAutoUpdate = false;
      }
      if (!ent_xr.on) ent_hq.frame();   // VR_470: the plain drawing in the headset
      if (ent_load.printed) {
        try { ent_tagNear(); } catch (_) {}   // TAG_NEAR_702
        ent_occ.begin();   // OCCLUDE_702
        ent_gate.begin();   // PERF_800: שער התוכניות
        try { renderer.render(scene, camera); } finally { ent_gate.end(); ent_occ.end(); }
        if (ent_wm.on && ent_wm.view === "third" && !ent_wm.tight && !ent_xr.on && !ent_wm.pipOff) ent_walkerPipDraw();   // WALKER_470: what the walker sees, in the corner
      } else {
        const t0 = performance.now();
        renderer.render(scene, camera);
        ent_load.firstVisibleMs = performance.now() - t0;
        ent_printLoad();
        setTimeout(() => { try { ent_batch.run(); } catch (e) { console.warn("[batch]", e && e.message); } }, 8000);   // BATCH_R15
      }
    } finally {
      scene.matrixWorldAutoUpdate = autoWorld;
    }
  }
  // BATCH_R15 (issue #2 R15): the small plain parts drawn one by one (about 1,800 in the Second House, most of them under 500 triangles)
  // are drawn in batches - under the same parent, of the same material and the same shadow settings, within 32 amot of each other, one
  // mesh. Only parts with nothing of their own: no name, no userData, no children, not a wall that fades, not see-through, not one of the
  // demonstrations' hidden groups (only what is seen 8 seconds after the load). The parts stay where they were (their place, their name
  // for the code, their visibility), moved to a layer that is not drawn and not hit by rays; the batch is drawn and hit instead, the same
  // triangles. Every frame the parts are compared with how they were: if one moved, turned, was hidden or shown, got another material
  // or geometry, was taken out or marked by some code - its whole batch is undone at once and for good, and the parts are drawn again by
  // themselves. ctx.shared.batch = { stats(), off() } (off - every batch undone).
  var ent_batch = (() => {
    const B = { batches: [], merged: 0, parts: 0, undone: 0, ran: false, timer: 0, partOf: new WeakMap() };   // CAP_ANY_502: partOf - האיחוד של כל חלק (בשביל מכסי החתך)
    const HIDE_LAYER = 31, CELL = 32;
    const BATCH_MAT_OK = { dnEnv0: 1, dnEm0: 1, copper: 1, tmFresh: 1, goldKind: 1, goldBase: 1, tmNat: 1 };   // BATCH_MARKS_701
    const sigOf = (g) => { if (g.morphAttributes && Object.keys(g.morphAttributes).some((k) => g.morphAttributes[k].length)) return null; const ks = Object.keys(g.attributes).sort(); if (!ks.includes("position")) return null; return (g.index ? "i" : "n") + ks.map((k) => { const a = g.attributes[k]; if (a.isInterleavedBufferAttribute || a.isGLBufferAttribute) return "X"; return k + a.itemSize + (a.normalized ? "n" : "") + a.array.constructor.name; }).join(","); };
    const snap = (o) => ({ px: o.position.x, py: o.position.y, pz: o.position.z, qx: o.quaternion.x, qy: o.quaternion.y, qz: o.quaternion.z, qw: o.quaternion.w, sx: o.scale.x, sy: o.scale.y, sz: o.scale.z, vis: o.visible, mat: o.material, geo: o.geometry, par: o.parent, ud: Object.keys(o.userData).length, ch: o.children.length, name: o.name });
    const same = (o, s) => o.position.x === s.px && o.position.y === s.py && o.position.z === s.pz && o.quaternion.x === s.qx && o.quaternion.y === s.qy && o.quaternion.z === s.qz && o.quaternion.w === s.qw && o.scale.x === s.sx && o.scale.y === s.sy && o.scale.z === s.sz && o.visible === s.vis && o.material === s.mat && o.geometry === s.geo && o.parent === s.par && Object.keys(o.userData).length === s.ud && o.children.length === s.ch && o.name === s.name;
    const undo = (b) => {
      if (b.done) return; b.done = true;
      try { if (b.mesh.parent) b.mesh.parent.remove(b.mesh); b.mesh.geometry.dispose(); } catch (_) {}
      for (const it of b.parts) { it.o.layers.mask = it.mask; delete it.o.clone; }
      B.undone++; B.merged -= b.parts.length; B.parts -= 0;
      try { if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); } catch (_) {}
    };
    const check = () => {
      for (const b of B.batches) { if (b.done) continue; for (const it of b.parts) if (!same(it.o, it.s)) { undo(b); break; } }
    };
    const run = () => {
      if (B.ran || window.__tmNoBatch === true) return; B.ran = true;   // (__tmNoBatch: the tests compare with and without)
      const t0 = performance.now();
      const occ = new Set(ctx && ctx.H && Array.isArray(ctx.H.OCC) ? ctx.H.OCC : []);
      scene.updateMatrixWorld(true);
      const groups = new Map(), visUp = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; }, box = new Box3(), c = new Vector3();
      scene.traverse((o) => {
        if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || o.name || o.children.length || occ.has(o)) return;
        // BATCH_MARKS_701 (דיווחים על איטיות, 21.12.2026): מאז שמצב ״יום ולילה״ רושם על כל חומר את ערכי היום שלו (dnEnv0, dnEm0), כמעט כל
        // חומר היה ״מסומן״, והאיחוד דילג על רוב החלקים - נמדד: 415 חלקים אוחדו בבית שני במקום כ־1,800. סימון שהוא של החומר עצמו (ערכי היום,
        // נחושת, סוג הזהב, גוון האבן) אינו מונע איחוד: האיחוד מצויר באותו חומר ממש. וכן חלק שכל סימונו ״לא ללחיצה״ (noPick) - האיחוד מסומן כמוהו
        const udk = Object.keys(o.userData), np = udk.length === 1 && o.userData.noPick === true;
        if (udk.length && !np) return;
        const m = o.material; if (!m || Array.isArray(m) || m.transparent || m.alphaTest > 0 || !m.visible) return;
        if (m.userData) { let bad = false; for (const k in m.userData) if (!BATCH_MAT_OK[k]) { bad = true; break; } if (bad) return; }
        if (o.layers.mask !== 1 || o.onBeforeRender !== Object3D.prototype.onBeforeRender || o.raycast !== Mesh.prototype.raycast || o.matrixAutoUpdate === false || !visUp(o)) return;
        const g = o.geometry, sg = g && sigOf(g); if (!sg || sg.includes("X")) return;
        const n = g.index ? g.index.count : g.attributes.position.count; if (n > 1500 * 3) return;   // only the small ones
        if (!g.boundingBox) g.computeBoundingBox(); box.copy(g.boundingBox).applyMatrix4(o.matrixWorld); box.getCenter(c);
        { const sz = box.getSize(new Vector3()); if (Math.max(sz.x, sz.y, sz.z) >= 6) return; }   // (6 amot or more: one of the large meshes the pills, the cloud and the roofs' test look at - left as it is)
        const det = o.matrixWorld.determinant(); if (!(Math.abs(det) > 1e-12)) return;
        o.updateMatrix(); if (!(o.matrix.determinant() > 1e-12)) return;   // (a mirrored part: baked, its faces would turn inside out)
        const k = [o.parent.uuid, m.uuid, sg, o.castShadow ? 1 : 0, o.receiveShadow ? 1 : 0, o.renderOrder, o.frustumCulled ? 1 : 0, det < 0 ? "m" : "p", Math.floor(c.x / CELL), Math.floor(c.y / CELL), Math.floor(c.z / CELL), np ? "n" : ""].join("|");
        let L = groups.get(k); if (!L) groups.set(k, L = []); L.push(o);
      });
      for (const L of groups.values()) {
        if (L.length < 4) continue;
        const o0 = L[0], par = o0.parent, geos = [];
        try {
          for (const o of L) { o.updateMatrix(); geos.push(o.geometry.clone().applyMatrix4(o.matrix)); }
          const mg = mergeGeometries(geos, false);
          for (const q of geos) q.dispose();
          if (!mg) continue;
          mg.computeBoundingSphere(); mg.computeBoundingBox();
          const mesh = new Mesh(mg, o0.material);
          mesh.castShadow = o0.castShadow; mesh.receiveShadow = o0.receiveShadow; mesh.renderOrder = o0.renderOrder; mesh.frustumCulled = o0.frustumCulled;
          mesh.name = "tmBatch"; mesh.userData.tmBatch = true; mesh.userData.noFade = true;   // (not a wall to fade or to hold the eye: its parts were none)
          if (o0.userData.noPick === true) mesh.userData.noPick = true;   // BATCH_MARKS_701
          // BATCH_NOWARP_603 (יוני, 14.12.2026, על הסורג: ״המסגרת ברחה״): בבית שני (58-warp.js) כל מה שנוסף לבית מוזז לפי מידות הרמב״ם
          // כשהוא נוסף. האיחוד בנוי מן החלקים כפי שהם כבר מצוירים - אחרי ההזזה - ולכן אסור להזיז אותו שוב. עד 6.0.2 הוא הוזז פעם
          // שנייה, וכל חלק קטן שאוחד צויר רחוק מן המקום שלו (קורות הסורג על הרצפה, שבע וחצי אמות ממזרח לסורג)
          mesh.userData.noWarp = true;
          par.add(mesh);
          const b = { mesh, parts: L.map((o) => ({ o, s: snap(o), mask: o.layers.mask })), done: false };
          // BATCH_CLONE_451 (the user 26.11.2026, the ark's demonstration: "הארון נחצה לשניים (חצי נעלם)"): a demonstration that copies the
          // model's pieces (58-ark.js: the ark's copy) copied their hidden layer too - the merged pieces of the copy were not drawn. A merged
          // part's copy gets the part's own layers back
          for (const it of b.parts) { it.o.layers.set(HIDE_LAYER); const m0 = it.mask; it.o.clone = function (rec) { const c = Object3D.prototype.clone.call(this, rec); c.layers.mask = m0; return c; }; }
          B.batches.push(b); B.merged += L.length;
          for (const it of b.parts) B.partOf.set(it.o, b);   // CAP_ANY_502
        } catch (e) { for (const q of geos) try { q.dispose(); } catch (_) {} console.warn("[batch] group:", e && e.message); }
      }
      B.ms = Math.round(performance.now() - t0);
      if (ctx && Array.isArray(ctx.animated)) ctx.animated.push(check); else B.timer = setInterval(check, 1000);   // every frame (about 500 parts compared: a few hundredths of a millisecond)
      try { if (ctx && typeof ctx.requestRender === "function") ctx.requestRender(); } catch (_) {}
    };
    return { run, B, check, undo, off: () => { for (const b of B.batches) undo(b); if (B.timer) clearInterval(B.timer); B.timer = 0; },
      stats: () => ({ batches: B.batches.filter((b) => !b.done).length, merged: B.merged, undone: B.undone, ms: B.ms || 0 }) };
  })();
  // IDLE_THROTTLE_441 (issue #2, R1 - "רינדור רק כשהמצב דורש אותו"; the user 25.11.2026: "תתחיל גם עם הR לפי הסדר"): when nothing has
  // moved or been asked for two seconds - the camera and its target still, no input, no flight, no walk, no demonstration and no
  // presentation running - the frame is drawn every other refresh (30 a second instead of 60); the fire's flicker, the water and the
  // figures go on, at half the rate. Any input, a move of the camera, or ctx.requestRender() (a module's change) - full rate at once.
  var ent_idle = { last: -1e9, p: new Vector3(1e9, 0, 0), q: new Quaternion(), tg: new Vector3(), n: 0, busyAt: -1e9, busy: false, skipped: 0 };
  function ent_idleMark() { ent_idle.last = performance.now(); }
  for (const ev of ["pointerdown", "pointermove", "pointerup", "wheel", "keydown", "keyup", "touchstart", "touchmove", "resize"]) {
    try { window.addEventListener(ev, ent_idleMark, { capture: true, passive: true }); } catch (_) {}
  }
  function ent_idleStride() {
    const I = ent_idle, now = performance.now();
    if (I.p.distanceToSquared(camera.position) > 1e-10 || I.tg.distanceToSquared(controls.target) > 1e-10 || Math.abs(I.q.dot(camera.quaternion)) < 1 - 1e-12) {
      I.p.copy(camera.position); I.tg.copy(controls.target); I.q.copy(camera.quaternion); I.last = now;
    }
    const W = ent_walk;
    if (flyAnim || cam_drag || W.v || W.vs || W.fwd || W.back || W.left || W.right) I.last = now;
    if (Math.abs(now - I.busyAt) > 400) {
      I.busyAt = now;
      I.busy = false;
      try {
        I.busy = (ctx.shared.demoStops || []).some((d) => { try { return !!(d && typeof d.running === "function" && d.running()); } catch (_) { return false; } });
        if (!I.busy) { const T = ctx.shared.tour; I.busy = !!(T && typeof T.state === "function" && T.state().running); }
      } catch (_) { I.busy = false; }
    }
    if (I.busy) {
      I.last = now;
      // DEMO_WALK_OFF_441 (the user 25.11.2026: "קרה שוב קפיצות של כל הבית באוויר" in the demonstrations): walk mode ends when a
      // demonstration or the presentation runs - its pointer lock turned the view with every move of the mouse, and its floor-following
      // moved the eye, against the demonstration's own camera
      if (ent_wm.on) { try { ent_walkModeSet(false); } catch (_) {} }
    }
    return now - I.last > 2000 ? 2 : 1;
  }
  // REPORT_TYPE_488 (a report of 8.12.2026 through the Otzaria library: "הכתיבה בדיווח איטית וזה כותב כל אות 2 שניות"): while a text
  // field of the interface has the focus - the report's form, the search - the model is drawn once a second. Every key woke the full
  // rate (IDLE_THROTTLE_441, the keydown above), and on a weak machine a frame of a large view took the time of a letter
  // (only while the keys come: 2.5 seconds after the last, the full rate again - a flight after a search's pick is drawn whole)
  var ent_typeT = -1e9, ent_typeKey = -1e9;
  function ent_typeField(a) { if (!a) return false; const tg = a.tagName; return tg === "TEXTAREA" || (tg === "INPUT" && /^(text|search|email|)$/i.test(a.type || "")) || !!a.isContentEditable; }
  try { window.addEventListener("keydown", (e) => { if (ent_typeField(e.target)) ent_typeKey = performance.now(); }, { capture: true, passive: true }); } catch (_) {}
  function ent_typing() { return performance.now() - ent_typeKey < 2500 && ent_typeField(document.activeElement); }
  renderer.setAnimationLoop((tRaf) => {
    // SKIP_FLY_441: the loop's moments in the plugin's own clock (tm_clock, 00-lib.js) - the clock the flights, the demonstrations and the
    // camera's decisions are set by (performance.now() inside the plugin). The browser's frame time (tRaf) is the real clock, which a
    // demonstration's "קדימה" / "אחורה" and its speed do not move: a flight started after a jump was the jump's length in the future (k far
    // below 0), and at another speed it ran at the wrong pace
    const t = performance.now();
    if (ent_load.loading || !ent_isVisible()) return;   // nothing is drawn behind the loading overlay or by a hidden house/tab
    if (ent_typing()) { if (t - ent_typeT < 1000) return; ent_typeT = t; }   // REPORT_TYPE_488
    if (ent_idleStride() > 1 && (++ent_idle.n & 1)) { ent_idle.skipped++; return; }   // IDLE_THROTTLE_441
    if (flyAnim) {
      // DEMO_PAUSE_FLY_420 (the scan of 4.2.0: the doors' demonstration paused while its camera was flying - the flight went on to its end):
      // while a demonstration is paused, the flight in progress holds where it is, and goes on from there with the demonstration
      try { if (ent_flyLastT != null && typeof ctx.shared.demoPaused === "function" && ctx.shared.demoPaused()) flyAnim.t0 += t - ent_flyLastT; } catch (_) {}
      ent_flyLastT = t;
      // SKIP_FLY_441 (the user's recording 26.11.2026, "שמחת בית השואבה" from the demonstrations' menu, "קדימה": the eye flew off into the dark,
      // into the walls, then black): the skip jumps the clock while the demonstration counts as paused, the hold above pushed t0 past now by the
      // whole jump, k went far below 0, and the ease of a negative k (2k^2) threw the eye thousands of amot away, further every frame. k from 0 to 1
      const k = Math.max(0, Math.min(1, (t - flyAnim.t0) / flyAnim.dur)), e = ease(k);
      camera.position.lerpVectors(flyAnim.p0, flyAnim.p1, e);
      controls.target.lerpVectors(flyAnim.c0, flyAnim.c1, e);
      if (k >= 1) {
        const lk = flyAnim.look;
        flyAnim = null;
        ent_flyLastT = null;
        ent_wm.wheeled = false;   // WALK_SEEN_484: the view's point is the flight's own
        cam_killInertia();   // CAM_219 (2): nothing of an input in the flight goes on after it
        if (lk) cam.lookForce = true;   // ULAM_PILL_470 (cam_decide's slot: "look" while it holds - until the next flight)
        cam_decide();   // 1.2.0
        if (ent_wm.resume) { ent_wm.resume = false; if (!ent_idle.busy) { try { ent_walkModeSet(true); } catch (e) { console.warn("[walk] again after the flight:", e && e.message); } } }   // WALK_PLACE_471 (not while a demonstration or the presentation runs - DEMO_WALK_OFF_441)
        // 1.0.4: a thing to orbit round only when the flight ends under a roof (the menorot, the ulam's tables); a view from outside (Yachin and Boaz from the
        // court, 15.9 amot, its target before the ulam) stays as it was
      }
    }
    if (ent_xr.on) ent_xrStep();   // VR_470: the headset holds the eye; the sticks walk the walker
    else {
    if (cam.decideAt && t >= cam.decideAt) cam_decide();   // 1.2.0: after a wheel burst or a lift
    ent_damp(t);   // 1.0.1-L (L.87)
    ent_zoomStep();
    ent_zbStep();   // ZOOM_EASE_NZR: the + / − buttons and keys
    ent_liftStep();   // 1.0.2 (M): the eye's height (the keys, Shift + wheel)
    if (ent_wm.on) { ent_intersect.hold(true); ent_solHold(true); try { ent_walkerStep(); } finally { ent_intersect.hold(false); ent_solHold(false); } }   // WALKER_470: walk mode - the walker sets the eye himself (no controls); BOUNDS_HOLD_483: nothing moves while he steps - the solids' boxes are taken once for all his rays
    else {
      ent_walkStep();   // 1.2.2: the arrows walk
      cam_update();   // 1.2.0: controls.update(), "סיבוב איטי" in place in mode "look"
    }
    guardCamera();
    }
    try { tm_waterTick(t, scene); } catch (_) {}   // WATER_420
    for (const fn of ctx.animated) {
      try {
        fn(t);
      } catch (_) {
      }
    }
    //@@slot after-guardCamera
    if (!ent_xr.on) cam_nearStep();   // CAM_219 (3): after every writer of the camera (ctx.animated too)
    // PILGRIM_LAG_603 (יוני, 16.12.2026: ״ההולך שלפני העין״ לא נראה בהליכת עולה הרגל): ההולך הוצב לפני שההליכה הזיזה את העין באותו
    // פריים (ההליכה היא אחת מ־ctx.animated), כלומר לפי מקום העין של הפריים הקודם. בהליכה מהירה ובמחשב איטי העין ״דרכה״ עליו: בעשרים
    // אמות לשנייה ובשלושה פריימים לשנייה הוא פיגר שש אמות, ובפריים איטי יותר נשאר אמה לפני העין, מתחת לתמונה. עכשיו הוא מוצב אחרי כל
    // מי שמזיז את העין, לפי העין של הפריים הזה (PILGRIM_FIG_488)
    if (ent_pw.on) { try { ent_pwStep(); } catch (_) {} }
    try { ent_res.step(); } catch (_) {}   // ADAPT_702
    ent_renderFrame();
  });
  // BG_STOP_700 (יוני, 20.12.2026: ״מה זו הבדיקה הישנה, ומדוע אתה לא מטפל בה?״): כשהמסמך מוסתר (לשונית אחרת באוצריא, חלון אחר, מזעור) המודל
  // אינו מצייר עוד - עד כאן צייר כאן ארבע פעמים בשנייה, תמיד (SAFETY 4.2.0 למעלה). נשארה רשת הביטחון שבשבילה נכתב: אם המסמך מסומן ״מוסתר״
  // אבל מגיעה אליו לחיצה, גלגלת, מקש או תנועת עכבר - הוא על המסך באמת (רכיב תצוגה שמדווח שלא כהלכה), והציור כאן ממשיך שלוש שניות אחרי
  // הקלט האחרון. החזרה אל המסמך (visibilitychange) מחזירה את הציור הרגיל מיד. window.__tmBgRenderKeep = true - ההתנהגות הישנה
  // ...and a demonstration that runs when the document goes to the background is paused, and goes on when it comes back - from where it
  // stood (until now it ran on at four frames a second, and on the return was further on). If input comes to the "hidden" document (above),
  // the paused demonstrations go on at once
  let ent_bgInputT = -1e9;
  const ent_bgPaused = [];
  const ent_bgResume = () => { for (const d of ent_bgPaused.splice(0)) { try { if (d && typeof d.resume === "function" && (typeof d.paused !== "function" || d.paused())) d.resume(); } catch (_) {} } };
  for (const ev of ["pointerdown", "pointermove", "wheel", "keydown", "touchstart"]) {
    try { window.addEventListener(ev, () => { if (document.hidden) { ent_bgInputT = performance.now(); ent_bgResume(); } }, { capture: true, passive: true }); } catch (_) {}
  }
  document.addEventListener("visibilitychange", () => {
    if (window.__tmBgRenderKeep === true) return;
    if (!document.hidden) { ent_bgResume(); return; }
    const L = (ctx.shared && Array.isArray(ctx.shared.demoStops)) ? ctx.shared.demoStops : [];
    for (const d of L) { try { if (d && typeof d.running === "function" && d.running() && typeof d.pause === "function" && !(typeof d.paused === "function" && d.paused())) { d.pause(); ent_bgPaused.push(d); } } catch (_) {} }
  });
  setInterval(() => {
    if (document.hidden && !ent_load.loading && window.__tmBgRenderStop !== true && window.__tmHouseVisible !== false && (window.__tmBgRenderKeep === true || performance.now() - ent_bgInputT < 3000)) {
      ent_damp(performance.now());   // 1.0.1-L (L.87)
      ent_zoomStep();
      cam_update();   // 1.2.0
      guardCamera();
      for (const fn of ctx.animated) {
        try {
          fn(performance.now());
        } catch (_) {
        }
      }
      cam_nearStep();   // CAM_219 (3)
      renderer.render(scene, camera);
    }
  }, 250);
  // the view follows the window: on "resize" and from a watchdog (a webview may show the tab without firing "resize"; see viewSize)
  var fitW = viewWH[0], fitH = viewWH[1];
  function fitToWindow() {
    if (!ent_isVisible()) return;
    guardCamera();   // recover a visible webview even if its animation loop has not resumed yet
    const wh = viewSize();
    if (wh[0] === fitW && wh[1] === fitH) return;
    fitW = wh[0];
    fitH = wh[1];
    camera.aspect = fitW / fitH;
    camera.updateProjectionMatrix();
    renderer.setSize(fitW, fitH);
    if (ent_pane) { const q = ent_pane; ent_pane = null; ctx.shared.viewPane(q[0], q[1]); }   // PANES_702
  }
  // PANES_702 (shared/frag/panes.js): התפריט והכרטיס כטורים קבועים בצדדים - מרכז התמונה באמצע מה שביניהם (l, r - הרוחב המכוסה משמאל ומימין; 0, 0 - כרגיל). viewWhole(f): מצייר בלי ההזזה (הדפסה, שמירת תמונה)
  var ent_pane = null;
  ctx.shared.viewPane = (l, r) => {
    l = Math.max(0, Math.min(l || 0, fitW * 0.45)); r = Math.max(0, Math.min(r || 0, fitW * 0.45)); const dx = (r - l) / 2, v = camera.view;
    if (!l && !r) { if (ent_pane) { ent_pane = null; camera.clearViewOffset(); if (ctx.requestRender) ctx.requestRender(); } return; }
    ent_pane = [l, r]; if (v && v.enabled && v.fullWidth === fitW && v.fullHeight === fitH && v.offsetX === dx && v.offsetY === 0) return;
    camera.setViewOffset(fitW, fitH, dx, 0, fitW, fitH); if (ctx.requestRender) ctx.requestRender();
  };
  ctx.shared.viewWhole = (f) => { const q = ent_pane; if (q) camera.clearViewOffset(); try { return f(); } finally { if (q) { ent_pane = null; ctx.shared.viewPane(q[0], q[1]); } } };
  window.addEventListener("resize", fitToWindow);
  document.addEventListener("visibilitychange", fitToWindow);
  setInterval(fitToWindow, 500);
  var isOtzaria = typeof window.Otzaria !== "undefined";
  if (isOtzaria) {
    window.Otzaria.on("plugin.boot", (payload) => {
      const ver = document.getElementById("version");
      if (ver && payload && payload.plugin && payload.plugin.version) ver.textContent = "v" + payload.plugin.version;
      applyTheme(payload.theme);
      initModules().catch((e) => {
        console.error(e);
        showToast("שגיאה: " + e.message, 5e3);
      });
    });
    window.Otzaria.on("theme.changed", applyTheme);
  } else {
    document.documentElement.style.setProperty("--bg", "#1c150f");
    document.documentElement.style.setProperty("--fg", "#e8e8e8");
    document.documentElement.style.setProperty("--primary", "#c9a84c");
    initModules().catch((e) => console.error(e));
  }
  ctx.requestRender = () => { ent_idleMark(); ent_sec.dirty = true; };   // IDLE_THROTTLE_441: a module that changed something asks for the full rate (and SECTION_DIRTY_441: the section looks at once)
  ctx.shared.sectionDirty = () => { ent_sec.dirty = true; };
  ctx.camReset = camResetImpl;   // CAM_RESET_N8: assigned once ctx exists (the arrow itself is defined earlier)
  window.__ctx = ctx;
  window.__ent360 = { idle: ent_idle, cam, decide: cam_decide, roofed: ent_roofed, solids: ent_solids, floorY: cam_floorY, lift: ent_lift, lookEnd: cam_lookEnd,
    wm: ent_wm, sol: ent_sol, walkerFloor: ent_walkerFloor, walkerStep: ent_walkerStep, view: ent_view };   // 1.2.0: for the headless tests (WALK_DOOR_480: the walker, his lists, his frame's step)
  window.__ent360.walkHop = () => ({ x: ent_wm.x, z: ent_wm.z, fy: ent_wm.fy, hop: !!ent_wm.hop, wallStop: !!ent_wm.wallStop });   // WALK_HOP_212: for the headless tests
  window.__ent360.walkOn = () => !!ent_wm.on;   // GAP_GUARD_603
  window.__ent360.walkSolid = () => !!(ent_wm.on && !ent_wm.rail && !ent_wr.on);   // WALK_SOLID_800: 70-ui.js, לולאת השקיפות
  window.__ent360.first = (r, l) => ent_intersect.first(r, l); window.__ent360.RC = Raycaster;   // CROSS_SCAN_800: לבדיקות - מי מן הדמויות עובר דרך כותל
  window.__ent360.walkProbeNew = ent_walkProbe; window.__ent360.walkProbeRun = ent_walkProbeRun; window.__ent360.walkProbeStep = ent_walkProbeStep; window.__ent360.walkNearSet = (B) => { ent_wb.list = ent_walkNear(ent_solidsAll("floor"), B); };
  window.__ent360.walkProbe = (x, z, y, far, all) => { const P = ent_walkProbe(x, z, y, far); while (P.open === undefined) ent_walkProbeRun(P, 1000); return all ? P : { open: P.open, n: P.n }; };   // WALK_EDGE_702: לבדיקות
  window.__ent360.walkSet = (on) => ent_walkModeSet(!!on); window.__ent360.walkKeys = ent_walk; window.__ent360.solReset = () => { ent_sol.t = -1e9; };   // WALK_DRIVE_503: לבדיקות - הליכה ממשית בדפדפן הבדיקה
  //@@include speed-test
  window.__renderer = renderer;
  window.__shp = shp;   // SHADOW_PROXY_701: QA
  window.__near = ent_near;   // NEAR_SHADOW_702: QA
  window.__occ = ent_occ;   // OCCLUDE_702: QA
  window.__shc = shc;   // SHADOW_CACHE_302: QA (frames walked, maps drawn)
  window.__hq = ent_hq;   // HQ_302: QA
  window.__camera = camera;
