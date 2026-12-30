// HOUSES: rishon
  // ===== GOLD_FLOOR_801 (shared/frag/gold-floor.js) - רצפת הזהב של ההיכל וקודש הקדשים. יוני, 31.12.2026, 00:19: ״רצפת הזהב בבית ראשון גרועה ביותר. היא צריכה להיות זהבית ממש, הרי זה היה
  // מצופה זהב, זהב ממש. והיום זה נראה צבוע זהב״. מלכים א ו, ל: ״ואת קרקע הבית צפה זהב לפנימה ולחיצון״. עד כאן: צבע צהוב, חצי מתכת, שמשקף אולם זר (תמונת הסביבה של three) - ונראה כעץ בהיר.
  // עכשיו מתכת שלמה, ומשתקף בה החדר שלה: הכתלים, התקרה, הפרוכת, המנורות, השולחנות והמזבח, כפי שהם באותה שעה ובאותה שיטה. טסי הזהב על צלעות הברושים (ו, טו): כל טס נוטה מעט אחרת, ופניו
  // מרודדים בגלים קלים - ולכן ההשתקפות נשברת מטס לטס, ונמשכת כלפי הרואה.
  // איך: אין ציור שני של החדר בכל תמונה. אטלס אחד (RT) מחזיק את חמשת צדי החדר, ופרוסות שקופות של מה שעומד בו, לרוחב ולאורך; הוא מצויר כשנכנסים אל ליד הבית, פרוסות אחדות בכל תמונה, ומתחדש
  // רק כשמשהו בחדר השתנה (שיטה, שעה, הדגמה, הולך). כל נקודה ברצפה מוצאת בו את מה שקו ההשתקפות שלה פוגש. הצילום הוא באותן תוכניות של המסך (isXRRenderTarget - אותו קידוד צבע), ואין הידור נוסף.
  // o: { rooms: [{ b: [x0, x1, y0, y1, z0, z1], h: גובה הפרוסות, nx, nz: כמה פרוסות }], group: הקבוצה שהחדר בה, sig: () => מחרוזת שמשתנה עם מה שבחדר, busy: () => משהו זז בו }
  function tm_goldFloor(ctx2, mat, o) {
    const PX = 8, AW = 1024, cells = []; let cx = 0, cy = 0, row = 0;
    const cell = (w, h) => { const pw = Math.round(w * PX), ph = Math.round(h * PX); if (cx + pw > AW) { cx = 0; cy += row + 2; row = 0; } const c = { x: cx, y: cy, pw, ph, w, h }; cx += pw + 2; row = Math.max(row, ph); cells.push(c); return c; };
    const V = (x, y, z) => new Vector3(x, y, z), D = 1.4;
    o.rooms.forEach((R, ri) => { const [x0, x1, y0, y1, z0, z1] = R.b, W = x1 - x0, L = z1 - z0, H = y1 - y0, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, zm = (z0 + z1) / 2, S = R.h, ys = y0 + S / 2, dx = W / R.nx, dz = L / R.nz, up = V(0, 1, 0);
      const add = (c, eye, dir, far, u) => Object.assign(c, { ri, eye, dir, far, up: u || up, slab: false });
      R.N = add(cell(W, H), V(xm, ym, z0 + D), V(0, 0, -1), D + 0.7); R.S = add(cell(W, H), V(xm, ym, z1 - D), V(0, 0, 1), D + 0.7);
      R.E = add(cell(L, H), V(x1 - D, ym, zm), V(1, 0, 0), D + 0.7); R.Wt = add(cell(L, H), V(x0 + D, ym, zm), V(-1, 0, 0), D + 0.7);
      R.T = add(cell(W, L), V(xm, y1 - D, zm), V(0, 1, 0), D + 3, V(0, 0, 1));
      R.X = []; for (let i = 0; i < R.nx; i++) { const c = add(cell(L, S), V(x0 + (i + 1) * dx, ys, zm), V(-1, 0, 0), dx); c.slab = true; R.X.push(c); }
      R.Z = []; for (let i = 0; i < R.nz; i++) { const c = add(cell(W, S), V(xm, ys, z0 + (i + 1) * dz), V(0, 0, -1), dz); c.slab = true; R.Z.push(c); } });
    const AH = Math.ceil((cy + row + 2) / 64) * 64, f = (v) => { const s = String(+v.toFixed(4)); return /[.e]/.test(s) ? s : s + ".0"; }, v4 = (c) => `vec4(${f(c.x)},${f(c.y)},${f(c.pw)},${f(c.ph)})`;
    const U = { tmGT: { value: null }, tmGOn: { value: 0 }, tmGK: { value: 1 } }, RN = o.rooms.map((R) => R.N);
    // ---- ההצללה
    const room = (R, k) => { const [x0, x1, y0, y1, z0, z1] = R.b, dx = (x1 - x0) / R.nx, dz = (z1 - z0) / R.nz, stack = (L, nm) => `vec4 ${nm}${k}(int i, vec2 p, float l){ vec2 o = ${L.map((c, i) => `i==${i}?vec2(${f(c.x)},${f(c.y)}):`).join("")}vec2(0.); return tmGC(p, vec4(o,${f(L[0].pw)},${f(L[0].ph)}), l); }\n`;
      // tmGS - מה שעומד בחדר (הפרוסות); tmGW - הכתלים והתקרה. המרחק נמדד מן הנקודה שברצפה, וכל דבר מיטשטש לפי המרחק
      return stack(R.X, "tmGX") + stack(R.Z, "tmGZ") + `
vec4 tmGS${k}(vec3 P, vec3 r, float sp){
	float wx = smoothstep(.36, .64, abs(r.x) / (abs(r.x) + abs(r.z))); vec4 vx = vec4(0.), vz = vec4(0.);
	if (wx > .01) { int s = r.x > 0. ? 1 : -1; float f0 = (P.x - ${f(x0)}) / ${f(dx)}; int i = int(floor(f0)); for (int q = 0; q < ${R.nx + 1}; q++) { if (i < 0 || i >= ${R.nx}) break; float t = (${f(x0)} + (float(i) + .5) * ${f(dx)} - P.x) / r.x; if (t > 0.) { vec3 h = P + r * t; if (h.y - ${f(y0)} > ${f(R.h)} || vx.a > .97) break; if (h.z > ${f(z0)} && h.z < ${f(z1)}) { vec4 c = tmGX${k}(i, vec2(${f(z1)} - h.z, h.y - ${f(y0)}), sp * t); vx += (1. - vx.a) * c; } } i += s; } }
	if (wx < .99) { int s = r.z > 0. ? 1 : -1; float f0 = (P.z - ${f(z0)}) / ${f(dz)}; int i = int(floor(f0)); for (int q = 0; q < ${R.nz + 1}; q++) { if (i < 0 || i >= ${R.nz}) break; float t = (${f(z0)} + (float(i) + .5) * ${f(dz)} - P.z) / r.z; if (t > 0.) { vec3 h = P + r * t; if (h.y - ${f(y0)} > ${f(R.h)} || vz.a > .97) break; if (h.x > ${f(x0)} && h.x < ${f(x1)}) { vec4 c = tmGZ${k}(i, vec2(h.x - ${f(x0)}, h.y - ${f(y0)}), sp * t); vz += (1. - vz.a) * c; } } i += s; } }
	return mix(vz, vx, wx);
}
vec3 tmGW${k}(vec3 P, vec3 r, float sp){
	float tx = ((r.x > 0. ? ${f(x1)} : ${f(x0)}) - P.x) / r.x, tz = ((r.z > 0. ? ${f(z1)} : ${f(z0)}) - P.z) / r.z, ty = (${f(y1)} - P.y) / max(r.y, 1e-3), t; vec3 h, w; tx = max(tx, .01); tz = max(tz, .01); ty = max(ty, .01); t = min(tx, tz); float l = sp * t;
	if (ty < t) { h = P + r * ty; w = tmGC(vec2(h.x - ${f(x0)}, h.z - ${f(z0)}), ${v4(R.T)}, sp * ty).rgb; }
	else { h = P + r * t; float q = clamp(.5 + (tx - tz) / (.8 + .16 * t), 0., 1.); w = vec3(0.);   // q - כמה מן הכותל שלאורך (N, S)
		if (q > 0.) w += q * (r.z > 0. ? tmGC(vec2(${f(x1)} - h.x, h.y - ${f(y0)}), ${v4(R.S)}, l) : tmGC(vec2(h.x - ${f(x0)}, h.y - ${f(y0)}), ${v4(R.N)}, l)).rgb;
		if (q < 1.) w += (1. - q) * (r.x > 0. ? tmGC(vec2(h.z - ${f(z0)}, h.y - ${f(y0)}), ${v4(R.E)}, l) : tmGC(vec2(${f(z1)} - h.z, h.y - ${f(y0)}), ${v4(R.Wt)}, l)).rgb; }
	return w;
}
`; };
    const GL = `
uniform sampler2D tmGT; uniform float tmGOn, tmGK;
// c - התא באטלס (פיקסלים), p - המקום בו באמות, r - רדיוס הטשטוש באמות
vec4 tmGC(vec2 p, vec4 c, float r){ float px = max(1., r * ${f(PX * 2)}), l = clamp(log2(px), 0., 5.), m = .5 * exp2(l); vec2 q = clamp(p * ${f(PX)}, vec2(min(m, c.z * .5)), c.zw - vec2(min(m, c.z * .5), min(m, c.w * .5))); q.y = max(q.y, min(m, c.w * .5) * .35); vec4 t = textureLod(tmGT, (q + c.xy) / vec2(${f(AW)}, ${f(AH)}), l); t.rgb = pow(t.rgb, vec3(2.2)); return t; }
${o.rooms.map(room).join("")}
float tmGh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
//<gf>
// הטס: רוחבו אמה, ארכו שמונה, והקצוות מדורגים (כמו צלעות הברושים שתחתיו); הנטייה שלו, והגלים של הריקוע
vec3 tmGN(vec3 P, out float seam){ float b = floor(P.z), e = mod(b * 3., 8.), a = floor((P.x + e) / 8.); vec2 id = vec2(b, a), g = vec2(fract((P.x + e) / 8.) * 8., fract(P.z)); vec2 d = min(g, vec2(8., 1.) - g); float w = max(length(vec2(fwidth(P.x), fwidth(P.z))), 1e-4); seam = (1. - smoothstep(.003, .009 + w, min(d.x, d.y))) * clamp(.016 / w, .1, 1.);
	float k = clamp(.5 / w, 0., 1.); vec2 t = (vec2(tmGh(id), tmGh(id + 7.3)) - .5) * vec2(.012, .02); t.y += (g.y - .5) * .02 * (tmGh(id + 3.1) - .3);
	vec3 q = P * 1.7; t += k * .0055 * vec2(sin(q.x * 1.9 + 2.1 * sin(q.z * 1.3) + b * 1.7) + .6 * sin(q.x * 4.3 - q.z * 3.1), sin(q.z * 2.3 + 1.9 * sin(q.x * .9 + b)) + .6 * sin(q.z * 5.1 + q.x * 2.7));
	float bev = (1. - smoothstep(0., .035, d.y)) * (g.y < .5 ? -1. : 1.); t.y += bev * .04 * k; return vec3(t.x, 0., t.y); }
// ארבע קרני השתקפות לכתלים, ושתיים לכלים, פרושות כלפי הרואה - ולכן ההשתקפות נמשכת, כבמתכת. GOLD: בסיס זהב שאינו נעשה שחור גם מול התקרה (ההחזרות שבין זהב לזהב), ועליו בהירות הדבר המשתקף, ומעט מגוונו
vec3 tmGFloor(vec3 P, vec3 N, float rough){ vec3 V = normalize(cameraPosition - P), H = normalize(vec3(V.x, 0., V.z) + vec3(1e-4, 0., 0.)), s = vec3(0.); vec4 o = vec4(0.); float a = rough * rough, n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
	for (int k = 0; k < 4; k++) { float u = (float(k) + .3 + .4 * n) / 4., g = u * 2. - 1., d = sign(g) * a * .95 * sqrt(abs(g) / max(1. - abs(g), .12)); vec3 m = normalize(N + H * d), r = reflect(-V, m); r.y = max(r.y, .012); r.x = abs(r.x) < 1e-4 ? 1e-4 : r.x; r.z = abs(r.z) < 1e-4 ? 1e-4 : r.z; r = normalize(r);
		if (P.x < ${f(o.split)}) { s += tmGW1(P, r, a * .8); if (k == 1 || k == 2) o += tmGS1(P, r, a * 1.1); } else { s += tmGW0(P, r, a * .8); if (k == 1 || k == 2) o += tmGS0(P, r, a * 1.1); } }
	s *= .25; o *= .5; s = o.rgb + (1. - min(o.a, 1.)) * s; float L = dot(s, vec3(.2126, .7152, .0722));
	vec3 w = textureLod(tmGT, (P.x < ${f(o.split)} ? vec2(${f(RN[1].x + RN[1].pw / 2)}, ${f(RN[1].y + RN[1].ph * 0.4)}) : vec2(${f(RN[0].x + RN[0].pw / 2)}, ${f(RN[0].y + RN[0].ph * 0.4)})) / vec2(${f(AW)}, ${f(AH)}), 6.).rgb;   // בהירות החדר כולו באותה שעה
	float f = .36 * clamp(dot(pow(w, vec3(2.2)), vec3(.2126, .7152, .0722)) / .3, .05, 1.1) + .85 * L;   // הבסיס לפי בהירות החדר, ועליו הדבר המשתקף; וככל שכהה יותר - חם יותר (ענבר, ולא זית)
	return f * mix(vec3(1.26, 1., .42), vec3(1.1, 1., .55), smoothstep(.2, .7, f)) + .4 * (s - vec3(L)); }
//</gf>
`;
    const proto = MeshStandardMaterial.prototype;
    mat.metalness = 1; mat.emissiveIntensity = 0; mat.roughness = o.rough || 0.18; mat.envMapIntensity = 1; mat.color.setRGB(1.0, 0.65, 0.16);
    mat.onBeforeCompile = function (sh, r) {
      proto.onBeforeCompile.call(this, sh, r); Object.assign(sh.uniforms, U); const F = sh.fragmentShader; if (F.indexOf("vTmW") < 0) return;
      let q = F.replace("void main() {", GL + "\nvoid main() {");
      q = q.replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n\tfloat tmSeam; vec3 tmTilt = tmGN(vTmW, tmSeam); diffuseColor.rgb *= (1. - .4 * tmSeam) * (.95 + .1 * tmGh(vec2(floor(vTmW.z), floor((vTmW.x + mod(floor(vTmW.z) * 3., 8.)) / 8.)) + 11.)); roughnessFactor = mix(roughnessFactor, .4, tmSeam);");
      q = q.replace("#include <lights_fragment_maps>", "#include <lights_fragment_maps>\n\tif (tmGOn > 0.) { vec3 tmNw = normalize((vec4(normal, 0.) * viewMatrix).xyz + tmTilt); radiance = tmGFloor(vTmW, tmNw, material.roughness); } else radiance = vec3(.66, .5, .19) * tmGK * (1. + 6. * (tmTilt.x + tmTilt.z));");
      sh.fragmentShader = q;
    };
    mat.customProgramCacheKey = () => "goldFloor801"; mat.userData.tmGF = true;
    // שיבוט של החומר (הרקע השקוף של הקיר והרצפה כשהם מסתירים, החלק הנבחר) - עם אותה הצללה; three אינו מעתיק את onBeforeCompile
    mat.clone = function () { const c = proto.clone.call(this); c.onBeforeCompile = this.onBeforeCompile; c.customProgramCacheKey = this.customProgramCacheKey; c.clone = this.clone; return c; };
    let own = null; const floors = () => { if (!own) { own = []; ctx2.root.traverse((o) => { const m = o.isMesh && (Array.isArray(o.material) ? o.material[0] : o.material); if (m && m.userData && m.userData.tmGF) own.push(o); }); } return own; };
    // ---- הצילום
    const rt = new WebGLRenderTarget(AW, AH, { generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, depthBuffer: true, samples: 0 }); rt.texture.colorSpace = SRGBColorSpace; rt.isXRRenderTarget = true; rt.texture.name = "goldFloorRoom"; rt.scissorTest = true;
    const cam2 = new OrthographicCamera(-1, 1, 1, -1, 0, 1), vp = new Vector4(), sc = new Vector4(), cc = new Color(), cs = new Color(), tp = new Vector3();
    const st = { q: [], sig: "", t: -1e9, rot: 0, fr: 0, go: false, n: 0 };
    const shoot = (c) => {
      const R = ctx2.renderer, scene = ctx2.scene, was = R.getRenderTarget(), ac = R.autoClear, ca = R.getClearAlpha(), bg = scene.background, sh = R.shadowMap.autoUpdate, sn = R.shadowMap.needsUpdate, hid = []; R.getClearColor(cc);
      const root = ctx2.root; for (const k of scene.children) if (k !== root && k.visible && !k.isLight && !(k.children.length && k.children.some((q) => q.isLight))) { k.visible = false; hid.push(k); }   // השמים, הכוכבים וכדומה
      const L = scene.getObjectByName("labels"); if (L && L.visible) { L.visible = false; hid.push(L); }
      cam2.left = -c.w / 2; cam2.right = c.w / 2; cam2.top = c.h / 2; cam2.bottom = -c.h / 2; cam2.near = 0; cam2.far = c.far; cam2.updateProjectionMatrix(); cam2.position.copy(c.eye); cam2.up.copy(c.up); cam2.lookAt(tp.copy(c.eye).add(c.dir)); cam2.updateMatrixWorld(true);
      for (const m of floors().concat(o.hide ? o.hide() : [])) if (m && m.visible) { m.visible = false; hid.push(m); }   // מה שמתחת לרצפה
      scene.background = null; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = false; R.autoClear = true; if (c.slab) R.setClearColor(0x000000, 0); else R.setClearColor(o.sky ? o.sky(cs) : 0x000000, 1);
      rt.viewport.set(c.x, c.y, c.pw, c.ph); rt.scissor.set(c.x, c.y, c.pw, c.ph);
      const f0 = R.info.render.frame; let ok = false; try { R.setRenderTarget(rt); R.render(scene, cam2); ok = R.info.render.frame !== f0; } catch (e) { console.warn("[goldFloor]", e && e.message); }   // ok - צויר באמת (ולא בזמן שהציור כבוי, או שכרטיס המסך התאפס)
      R.setRenderTarget(was); R.setClearColor(cc, ca); R.autoClear = ac; R.shadowMap.autoUpdate = sh; R.shadowMap.needsUpdate = sn; scene.background = bg; for (const k of hid) k.visible = true; st.n++; return ok;
    };
    const all = (ri, slabs) => cells.filter((c) => c.ri === ri && (!slabs || c.slab));
    const tick = () => {
      const p = ctx2.camera.position, now = performance.now(); if (o.dark) U.tmGK.value = o.dark(); let ri = -1; o.rooms.forEach((R, i) => { const b = R.b, m = i ? 0.5 : 9; if (p.x > b[0] - (i ? 0.5 : 0) && p.x < b[1] + m && p.y > b[2] - 1 && p.y < b[3] + 2 && p.z > b[4] - 1 && p.z < b[5] + 1) ri = i; }); let far = false;
      // מבחוץ, מול הפתח (מן העזרה ומן האולם): מצלמים פעם אחת, ושוב רק כשהשעה או החדר השתנו. בפעם הראשונה - שני החדרים יחד (קודש הקדשים נראה מן ההיכל כשהפרוכת פתוחה)
      if (ri < 0) { const b = o.rooms[0].b; if (p.x > b[1] && p.x < b[1] + 75 && p.z > b[4] - 14 && p.z < b[5] + 14 && p.y > b[2] - 2 && p.y < b[2] + 45) { ri = 0; far = true; } else return; }
      if (!st.go) { st.go = true; st.q = all(0).concat(all(1)); st.sig = o.sig(); st.t = now; }
      else if (Math.abs(now - st.t) > 450) { st.t = now; const s = o.sig(); if (s !== st.sig) { st.sig = s; st.q = all(ri).concat(all(1 - ri)); } }
      // פרוסה אחת בכל תמונה כשהולכים או כשרצה הדגמה, ובכל תמונה שנייה בשאר הזמן (הכהנים שבהיכל הולכים תמיד)
      st.fr ^= 1; if (!st.q.length && !far && (st.fr || o.busy())) { const L = all(ri, true); st.q.push(L[st.rot++ % L.length]); }
      for (let i = 0; i < (far ? 1 : st.first ? 2 : 6) && st.q.length; i++) { const c = st.q.shift(); if (!shoot(c)) { if (!c.slab || !st.first) st.q.unshift(c); return; } }   // לא צויר - ממתינים, והרצפה נשארת זהב אחיד
      if (!st.first && !st.q.length) { st.first = true; U.tmGT.value = rt.texture; U.tmGOn.value = 1; }
    };
    try { ctx2.renderer.domElement.addEventListener("webglcontextrestored", () => { st.go = st.first = false; st.q = []; U.tmGOn.value = 0; }); } catch (_) {}   // כרטיס המסך התאושש: מצלמים מחדש
    return { tick, rt, st, cells, U, shoot, mat, redo: () => { st.go = false; } };
  }
  // ===== GOLD_FLOOR_801 END
