    // ===== OMANIN_461 (the user 26.11.2026: "תעשה את ההדגמה תאמת מקורות עכשיו באוצריא"): THE CRAFTSMEN LOWERED INTO THE HOLY OF HOLIES IN
    // BOXES. The sources, checked in the user's library (seforim.db): Mishnah Middot 4:5 (book 89 line 32) "ולולין היו פתוחין בעליה לבית
    // קדש הקדשים, שבהן היו משלשלין את האמנים בתבות, כדי שלא יזונו עיניהן מבית קדשי הקדשים"; Pesachim 26a (106:774), Rashi there
    // (lines 4,1-4,3) "לול - ארובה שבעלייה היורדת לבית", "האומנין - כשיש בדק בחומת בית קדשי הקדשים", "יזונו - לשון הנאה"; Tosefta Kelim
    // Bava Kamma 1:9 (225:10) "מצוה בכהנים... מצוה בטהורים... מצוה בתמימין... מצוה שיכנסו בתיבות, אין שם תיבות נכנסין דרך פתחים", its
    // verse II Chr 29:16 (Hezekiah - the First Temple); the Rambam, Beit HaBechirah 4:13 and 7:23 (337:74, 133); the Ra'avyah in the
    // Tosafot Yom Tov (via Sha'arei Torat Bavel on Pesachim 26a): the boxes "פרוצות מרוח אחת" so that he works standing in the box.
    // The scene: the house cut along its axis (the south half off); in the room over the devir a lul opens in its floor; a box comes
    // down through it on two ropes along the north wall to the place of the breach; the craftsman - a priest (the Tosefta's first) -
    // works at the wall through the box's open side; the breach is mended; the box goes up. MODEL CHOICES: the lul's place (near the
    // east end of the north wall, clear of the cherubim's wings) and size, the box's size, wood and see-through walls (so the man in it
    // is seen), the ropes and the windlass, the breach, the timing and the eye. In a reading where the devir is thirty high the scene
    // is shown in Rashi's (twenty, the room above it) and the reading comes back at the end (the First Temple; OPT.devirHeight). Both houses
    // (shared/frag/omanin.js): OPT = { x, floor, fig(), devirHeight, lastCap, kit(G) }.
    // OMANIN_HANDS_702 (מעבר על כל ההדגמות, 29.12.2026): עד כאן ירדה התיבה לבדה - תוף הסתובב בעלייה ריקה, ואין מי שמשלשל (״משלשלין את האמנים״); והאומן הניע את ידיו לפני הכותל בלי כלי, והבדק היה
    // מלבן חום שנמוג. עכשיו שני כהנים עומדים ליד הלול, וכל אחד אוחז בחבל שלו בשתי ידיו: כשהתיבה יורדת הם נותנים לחבל לעלות אל התוף, יד אחר יד, והערמה שלרגליהם קטנה; וכשהיא עולה - מושכים.
    // האומן אוחז בימינו משפשף של עץ, ובשמאלו לוח ועליו הטיח; הוא נוטל מן הטיח ומורח, והבדק נסתם משוליו אל אמצעו. מספר המשלשלים, מקומם, הכלים (של עץ, ולא של ברזל) וצורת הבדק - בחירת מודל
  function omaninSetup(ctx, OPT) {
    {
      const OM = { built: false, run: false, saved: null };
      const og = new Group();
      og.name = "omaninDemo";
      og.visible = false;
      ctx.root.add(og);
      const XL = OPT.x, BW = 1.4, BD = 1.3;   // the lul's x (each house its own); the box: width (x), depth (z)
      let ZW = -9.8;                              // the north wall's face (measured at the start)   // the lul's x; the north wall's gold face; the box: width (x), depth (z)
      let ZB = ZW + BD / 2 + 0.06;
      const wood = new MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.85, transparent: true, opacity: 0.42, depthWrite: false, side: DoubleSide });
      const woodS = (ctx.M && ctx.M.cedar) || new MeshStandardMaterial({ color: 0x7a4c28, roughness: 0.85 });
      const dark = new MeshStandardMaterial({ color: 0x1c140c, roughness: 1 });
      const ropeT = tm_vkRopeTex(), RPU = 5.5;   // חבל שזור; RPU - כמה פיתולים באמה. לכל חבל מרקם משלו, שנע עם החבל
      const ropeMat = (len) => { const t = ropeT.clone(); t.repeat.set(1, len * RPU); t.needsUpdate = true; return new MeshStandardMaterial({ color: 0xffffff, map: t, bumpMap: t, bumpScale: 0.8, roughness: 0.95 }); };
      // הבדק: שקע ששוליו שבורים. האלפא יורדת מן האמצע אל השוליים, והסף (alphaTest) עולה עם העבודה - הבדק נסתם משוליו אל אמצעו
      const crackM = (() => {
        const W = 256, H = 200, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), im = c.createImageData(W, H), D = im.data;
        const h2 = (i, j) => { const q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); }, sm = (t) => t * t * (3 - 2 * t);
        const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j); return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v; };
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const u = (x / W - 0.5) * 2, v = (y / H - 0.5) * 2, a = Math.atan2(v, u), n = 0.55 * vn(x / 38 + 3, y / 38 + 7) + 0.3 * vn(x / 15, y / 15 + 5) + 0.15 * vn(x / 6, y / 6);
          const d = Math.hypot(u, v * 1.05) * (1 + 0.16 * Math.sin(a * 3 + 1) + 0.1 * Math.sin(a * 7)), f = Math.max(0, Math.min(1, 1.02 - d + (n - 0.5) * 0.9)), g = 0.5 + 0.5 * vn(x / 9 + 11, y / 9), k = y * W * 4 + x * 4, rim = f < 0.16 ? 1.7 - f * 4 : 1;
          D[k] = Math.min(255, (74 + 40 * g) * rim); D[k + 1] = Math.min(255, (62 + 34 * g) * rim); D[k + 2] = Math.min(255, (46 + 26 * g) * rim); D[k + 3] = Math.round(255 * f);
        }
        c.putImageData(im, 0, 0); const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace;
        return new MeshStandardMaterial({ map: t, roughness: 1, alphaTest: 0.03 });
      })();
      const ray = new Raycaster();
      const hitY = (x, y, z, up) => {   // the first visible mesh above / below a point in the house (not the scene's own)
        ray.set(new Vector3(x, y, z), new Vector3(0, up ? 1 : -1, 0));
        ray.camera = ctx.camera;
        const hs = ray.intersectObjects(ctx.root.children, true).filter((h) => { if (!h.object.isMesh || h.object.isInstancedMesh) return false; for (let p = h.object; p; p = p.parent) { if (p.visible === false || p === og) return false; } return true; });
        return hs.length ? hs[0].point.y : null;
      };
      const build = () => {
        if (OM.built) return;
        OM.built = true;
        const FH = 3.54;   // the scale figure's height (SCALE_FIG_A2)
        const BH = FH + 0.35;
        const box = OM.box = new Group();
        box.name = "omaninBoxHanging";   // HANGING_461: the scan's figure check takes it as hanging
        const wall = (w, h, d, x, y, z, m) => { const q = new Mesh(m ? tm_plank(w, h, d) : new BoxGeometry(w, h, d), m || wood); q.position.set(x, y, z); box.add(q); return q; };
        wall(BW, 0.1, BD, 0, 0.05, 0, woodS);                       // the floor
        wall(BW, 0.08, BD, 0, BH, 0, woodS);                        // the roof
        wall(BW, BH, 0.07, 0, BH / 2, BD / 2);                      // the back (south) - see-through (model choice)
        wall(0.07, BH, BD, -BW / 2, BH / 2, 0); wall(0.07, BH, BD, BW / 2, BH / 2, 0);   // the sides
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) wall(0.09, BH, 0.09, sx * (BW / 2 - 0.04), BH / 2, sz * (BD / 2 - 0.04), woodS);   // the corner posts
        // the open side is the north (against the wall) - "פרוצות מרוח אחת"
        // OMANIN_HANDS_702: הדמויות של ההדגמה - מערכת הדמויות של שני הבתים (fig-kit), עם מותניים וידיים שאוחזות. בלעדיה - האומן לבדו, כמו שהיה
        let FK = null; try { FK = OPT.kit ? OPT.kit(og) : null; } catch (_) { FK = null; }
        OM.FK = FK;
        if (FK) {
          OM.K = FK.kohen(7, "omaninMan", null, { waist: true });
          OM.hold = [-1, 1].map((s) => ({ s, K: FK.kohen(s < 0 ? 11 : 4, "omaninLower", null, { waist: true }) }));
          // המשפשף: לוח עץ, ובית יד לרוחבו מאחוריו. הלוח ב־z 0, פניו אל ‎-z
          const fl = OM.trowel = new Group(); og.add(fl);
          const put = (g, m, par, x, y, z) => { const q = new Mesh(g, m); q.position.set(x || 0, y || 0, z || 0); q.castShadow = true; q.userData.noPick = true; par.add(q); return q; };
          put(tm_plank(0.34, 0.15, 0.022), woodS, fl, 0, 0, 0.011);
          put(tm_vkLathe([[0.017, -0.12], [0.021, -0.1], [0.019, 0], [0.021, 0.1], [0.017, 0.12]], 12, { grain: true, top: true, bot: true }).rotateZ(Math.PI / 2), woodS, fl, 0, 0, 0.115);
          for (const x of [-0.1, 0.1]) put(tm_plank(0.03, 0.04, 0.1), woodS, fl, x, 0, 0.066);
          // הלוח שבשמאלו: בית היד יורד מאמצעו, ועליו ערמת טיח
          const hk = OM.hawk = new Group(); og.add(hk);
          put(tm_plank(0.36, 0.024, 0.36), woodS, hk, 0, 0.1, 0);
          put(tm_vkLathe([[0.018, -0.1], [0.022, -0.07], [0.019, 0], [0.023, 0.07], [0.03, 0.09]], 12, { grain: true, bot: true }), woodS, hk);
          OM.lime = put(tm_vkLathe([[0.14, 0], [0.132, 0.02], [0.105, 0.045], [0.07, 0.062], [0.03, 0.07], [0.001, 0.071]], 18), new MeshStandardMaterial({ color: 0xcfc4ae, roughness: 0.95 }), hk, 0, 0.112, 0);
        } else {
          const p = OM.man = OPT.fig();   // { g, work(on, t) } - the house's own priest
          p.g.rotation.y = Math.PI;   // facing north, the wall
          p.g.position.set(0, 0.1, 0.05);
          box.add(p.g);
        }
        og.add(box);
        // the ropes: from the roof's two ends up to the windlass in the room above
        OM.ropes = [-1, 1].map((s) => { const r = new Mesh(new CylinderGeometry(0.035, 0.035, 1, 8), ropeMat(1)); r.position.x = s * (BW / 2 - 0.15); og.add(r); return r; });
        // the lul: a dark square in the devir's ceiling and in the room's floor, with a wooden rim; the windlass over it
        OM.lul = new Group();
        const LS = BW + 0.5;
        for (const k of [0, 1]) {
          const d = new Mesh(new BoxGeometry(LS, 0.04, BD + 0.5), dark); d.userData.k = k; OM.lul.add(d);
        }
        const rimG = new Group(); OM.lul.add(rimG); OM.rim = rimG;
        for (const sz of [-1, 1]) { const r = new Mesh(tm_plank(LS + 0.3, 0.16, 0.15), woodS); r.position.z = sz * (BD + 0.5) / 2; rimG.add(r); }
        for (const sx of [-1, 1]) { const r = new Mesh(tm_plank(0.15, 0.16, BD + 0.5), woodS); r.position.x = sx * (LS / 2); rimG.add(r); }
        const wl = OM.windlass = new Group(), PX = LS / 2 + 0.25;
        for (const sx of [-1, 1]) {   // עמוד, ולו קורה על הרצפה ושני סמוכים
          const post = new Mesh(tm_vkPost(0.2, 5.0), woodS); post.position.set(sx * PX, 0, 0); wl.add(post);
          const sill = new Mesh(tm_plank(0.2, 0.18, 2.3), woodS); sill.position.set(sx * PX, 0.09, 0.45); wl.add(sill);
          const br = new Mesh(tm_plank(0.13, 1.75, 0.13), woodS); br.position.set(sx * PX, 0.78, 0.68); br.rotation.x = -0.67; wl.add(br);
        }
        const DL = LS / 2 + 0.3, DR = 0.16, drum = new Mesh(tm_vkLathe([[0.1, -DL], [0.1, -DL + 0.14], [DR, -DL + 0.16], [DR * 0.95, -0.3], [DR * 0.95, 0.3], [DR, DL - 0.16], [0.1, DL - 0.14], [0.1, DL]], 20, { grain: true, top: true, bot: true }), woodS);
        drum.rotation.z = Math.PI / 2; drum.position.y = 4.8; wl.add(drum); OM.drum = drum;
        // החבל של כל אחד מן השניים: עולה מן התיבה, עובר על התוף, יורד אל ידיו, ונופל אל הערמה שלרגליו. במידות של הכננת (y 0 - רצפת העלייה)
        if (FK) for (const H of OM.hold) {
          const xb = H.s * (BW / 2 - 0.15), xh = H.s * 0.68;
          H.B = [xh, 1.5, 1.42]; H.A = [lerp3(xb, xh, 0.05), 4.86, DR + 0.03];
          const L = Math.hypot(H.A[1] - H.B[1], H.A[2] - H.B[2], H.A[0] - H.B[0]); H.u = [(H.A[0] - H.B[0]) / L, (H.A[1] - H.B[1]) / L, (H.A[2] - H.B[2]) / L];
          const on = (q) => [H.B[0] + H.u[0] * L * q, H.B[1] + H.u[1] * L * q, H.B[2] + H.u[2] * L * q];
          const P = [[xb, 4.8, -DR - 0.03], [xb, 4.93, -DR * 0.72], [xb, 4.995, 0], [xb, 4.95, DR * 0.7], H.A, on(0.75), on(0.5), on(0.25), H.B, [xh + 0.03, 0.95, 1.47], [xh + 0.09, 0.4, 1.45], [xh + 0.15, 0.13, 1.36], [xh + 0.2, 0.08, 1.24]];
          const g = tm_vkTube(P, 0.035, { seg: 96, rad: 8 }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) { const a = uv.getX(i), b = uv.getY(i); uv.setXY(i, b / 0.3, a); }   // (לאורך החבל - v, כמו בגליל)
          H.M = ropeMat(1); H.M.map.repeat.set(1, RPU); const m = new Mesh(g, H.M); m.castShadow = true; wl.add(m);
          // הערמה: טבעות של אותו חבל זו על זו, ומספרן לפי מה שנשאר למטה
          H.coil = []; for (let k = 0; k < 9; k++) { const R = 0.27 - 0.075 * (k % 3) + 0.01 * Math.sin(k * 2.7), q = new TorusGeometry(R, 0.036, 7, 30); q.rotateX(Math.PI / 2); q.rotateZ(0.05 * Math.sin(k * 1.9)); const c = new Mesh(q, ropeMat(1)); c.material.map.rotation = Math.PI / 2; c.material.map.repeat.set(1, R * 6.283 * RPU); c.position.set(xh + 0.1 + 0.02 * Math.sin(k * 3.1), 0.04 + Math.floor(k / 3) * 0.066, 1.22 + 0.02 * Math.cos(k * 2.3)); c.castShadow = true; wl.add(c); H.coil.push(c); }
        }
        OM.lul.add(wl);
        og.add(OM.lul);
        // the breach in the wall, mended while he works
        OM.crack = new Mesh(new PlaneGeometry(1.0, 0.78), crackM);
        OM.crack.position.set(XL, 0, ZW + 0.025);
        og.add(OM.crack);
      };
      const lerp3 = (a, b, u) => a + (b - a) * u;
      const T = { down0: 4, down1: 15, work0: 16, work1: 30, up0: 31, up1: 41, end: 44 };
      const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
      const G = { floor: 12, ceil: 32, room: 42 };
      const geom = () => {   // the devir's floor, its ceiling and the room's ceiling at the lul (the slope and the reading of this moment)
        const F0 = OPT.floor;
        { ray.set(new Vector3(XL, F0 + 6, -3), new Vector3(0, 0, -1)); ray.camera = ctx.camera;   // the north wall's face
          const hs = ray.intersectObjects(ctx.root.children, true).filter((h) => { if (!h.object.isMesh || h.object.isInstancedMesh) return false; for (let p = h.object; p; p = p.parent) { if (p.visible === false || p === og) return false; } return true; });
          if (hs.length && hs[0].point.z < -6 && hs[0].point.z > -12) { ZW = hs[0].point.z; ZB = ZW + BD / 2 + 0.06; OM.crack && OM.crack.position.setZ(ZW + 0.025); } }
        const fl = hitY(XL, F0 + 4, ZB, false), ce = hitY(XL, F0 + 4, ZB, true);
        G.floor = fl != null ? fl : F0;
        G.ceil = ce != null && ce < G.floor + 48 ? ce : G.floor + 20;
        const rm = hitY(XL, G.ceil + 1.2, ZB, true);
        G.room = rm != null && rm < G.ceil + 14 ? rm : G.ceil + 10;
        const up = hitY(XL, G.ceil + 6, ZB, false);   // the room's floor over the devir's ceiling: the box stands on it
        G.upFloor = up != null && up > G.ceil - 0.05 && up < G.ceil + 6 ? up : G.ceil + 0.35;
      };
      const workY = () => G.floor + 3.2;   // the box's floor at the breach (model choice)
      const boxY = (t) => { const top = (G.upFloor || G.ceil + 0.35) + 0.01, low = workY(); return t < T.down0 ? top : t < T.down1 ? top + (low - top) * ease((t - T.down0) / (T.down1 - T.down0)) : t < T.up0 ? low : t < T.up1 ? low + (top - low) * ease((t - T.up0) / (T.up1 - T.up0)) : top; };
      const WZ = 0.19;   // התוף דרומה מן הלול, כדי שהחבל היורד מצדו הצפוני יהיה מעל אמצע התיבה
      const V = (x, y, z) => new Vector3(x, y, z);
      // יד של משלשל לאורך החבל שלו: אוחזת והולכת עם החבל שני שלישי אמה, מרפה, וחוזרת לאחוז; שתי הידיים לסירוגין, ולכן תמיד אחת מהן אוחזת. r - כמה חבל כבר ניתן
      const handOn = (H, second, r, mv) => {   // mv - 0 כשהחבל עומד: שתי הידיים על החבל
        const S = 0.66, f0 = r * 0.6 / S + (second ? 0.5 : 0) + (H.s < 0 ? 0.23 : 0), f = f0 - Math.floor(f0), grip = f < 0.6, q = grip ? f / 0.6 : 1 - ease((f - 0.6) / 0.4);
        const d = 0.25 + S * q, up = grip ? 0 : 0.1 * mv * Math.sin(Math.PI * (f - 0.6) / 0.4);
        return V(H.B[0] + H.u[0] * d, H.B[1] + H.u[1] * d, H.B[2] + H.u[2] * d + up);
      };
      const dirIn = (K, P, d) => OM.FK.toL(K, P.clone().add(d)).sub(OM.FK.toL(K, P));   // כיוון של העולם במסגרת הזרועות שלו
      const holdW = (K, sd, P, ax, wd) => OM.FK.holdAt(K, sd, OM.FK.toL(K, P), dirIn(K, P, ax), dirIn(K, P, wd), "grip", new Vector3());
      const people = (t, y, top, low) => {
        const FK = OM.FK, r = top - y, uf = (G.upFloor || G.ceil + 0.35);
        // שני המשלשלים: פניהם אל הלול, כפופים מעט, וידיהם על החבל
        for (const H of OM.hold) {
          const mv = Math.min(1, Math.abs(boxY(t + 0.05) - y) / 0.015);
          FK.stand(H.K, XL + H.B[0], uf, ZB + WZ + 2.03, Math.PI, 0); FK.stoop(H.K, 0.1 + 0.05 * mv * Math.sin(r * 5.7 + H.s), 0.02 + 0.02 * mv * (1 + Math.sin(r * 5.7 + H.s)));
          for (const sd of [FK.RH, FK.LH]) { const q = handOn(H, sd === FK.LH, r, mv); q.x += XL; q.y += uf; q.z += ZB + WZ; holdW(H.K, sd, q, V(H.u[0], H.u[1], H.u[2]), V(-sd * 0.35, -0.25, 1)); }
          H.M.map.offset.y = (r * RPU) % 1; const left = Math.round(9 * (0.12 + 0.88 * (1 - r / Math.max(0.1, top - low)))); H.coil.forEach((c, k) => { c.visible = k < left; });
        }
        // האומן: נוטל טיח מן הלוח שבשמאלו, ומורח בימינו
        const K = OM.K, gy = y + 0.1, w = ease((t - T.work0 + 0.8) / 0.8) * (1 - ease((t - T.work1) / 0.8)), tw = Math.max(0, Math.min(T.work1, t) - T.work0), pr = tw / (T.work1 - T.work0), mix = (a, b, u) => a + (b - a) * u;
        FK.stand(K, XL, gy, ZB + 0.1, Math.PI, 0); FK.stoop(K, 0.05 * w, 0);
        const hk = holdW(K, FK.LH, V(XL - mix(0.27, 0.31, w), gy + mix(1.5, 1.68, w), ZB + 0.1 - mix(0.42, 0.46, w)), V(0, 1, 0), V(-0.3, -0.25, 1)); OM.hawk.position.copy(hk); OM.lime.scale.setScalar(1 - 0.5 * pr);
        const c = (tw % 4.2) / 4.2, f = w * (tw > 0 && c < 0.26 ? Math.pow(Math.sin(Math.PI * c / 0.26), 2) : 0), a = tw * 2.4, cy = low + 2.6;
        const wall = [XL + 0.08 + 0.2 * Math.sin(a), cy + 0.15 * Math.sin(a * 0.53 + 0.6), ZW + 0.03], tray = [hk.x + 0.02, hk.y + 0.17, hk.z], stay = [XL + 0.3, gy + 1.45, ZB + 0.1 - 0.45];
        const P = [0, 1, 2].map((i) => mix(stay[i], mix(wall[i], tray[i], f), w)), th = Math.PI / 2 * f, n = V(0, Math.sin(th), Math.cos(th)).multiplyScalar(0.115);
        const q = holdW(K, FK.RH, V(P[0], P[1], P[2]).add(n), V(-1, 0, 0), V(0.15, -0.45 + 0.8 * f, 1)); OM.trowel.position.copy(q).sub(n); OM.trowel.rotation.x = -th;
        OM.crack.position.y = cy; OM.crack.material.alphaTest = 0.03 + 0.95 * pr; OM.crack.visible = pr < 0.985;
      };
      const apply = (t) => {
        if (!OM.built) return;
        const top = (G.upFloor || G.ceil + 0.35) + 0.01, low = workY(), y = boxY(t);
        OM.box.position.set(XL, y, ZB);
        const ry = OM.box.position.y + 3.93, wy = (G.upFloor || G.ceil + 0.35) + 4.8;
        OM.ropes.forEach((r, i) => { const L = Math.max(0.05, wy - ry); r.position.set(XL + (i ? 1 : -1) * (BW / 2 - 0.15), (ry + wy) / 2, ZB); r.scale.y = L; r.material.map.repeat.y = L * RPU; });
        OM.drum.rotation.x = -(top - y) / 0.16;   // כמידת החבל שעבר עליו
        OM.lul.position.set(XL, G.ceil, ZB);
        const uf = (G.upFloor || G.ceil + 0.35) - G.ceil;   // the room's floor over the ceiling (the slab between)
        OM.lul.children[0].position.y = -0.03; OM.lul.children[1].position.y = uf + 0.03;
        OM.rim.position.y = uf + 0.08;
        OM.windlass.position.set(0, uf, WZ);
        if (OM.FK) { people(t, y, top, low); return; }
        // the craftsman's arms: at the wall while he works
        OM.man.work(t > T.work0 && t < T.work1, t);
        // the breach: at his hands' height; mended through the work
        const pr = Math.max(0, Math.min(1, (t - T.work0) / (T.work1 - T.work0)));
        OM.crack.position.y = low + 2.6; OM.crack.material.alphaTest = 0.03 + 0.95 * pr; OM.crack.visible = pr < 0.985;
      };
      const caps = [
        [0, "״ולולין היו פתוחין בעליה לבית קדש הקדשים, שבהן היו משלשלין את האמנים בתבות״ (משנה מדות ד, ה). רש״י (פסחים כו.): ״לול — ארובה שבעלייה היורדת לבית״"],
        [T.down0, "״האומנין — כשיש בדק בחומת בית קדשי הקדשים״ (רש״י פסחים כו.)"],
        [T.work0 - 1, "״מצוה בכהנים... מצוה בטהורים... מצוה בתמימין; מצוה שיכנסו בתיבות, אין שם תיבות נכנסין דרך פתחים״ (תוספתא כלים בבא קמא א, ט; רמב״ם בית הבחירה ז, כג). והתיבה ״פרוצות מרוח אחת״, כדי שיעשה מלאכתו כשהוא עומד בה (ראבי״ה, הובא בתוספות יום טוב)"],
        [T.up0 - 1, "״כדי שלא יזונו עיניהן מבית קדשי הקדשים״ (משנה מדות ד, ה). רש״י: ״יזונו — לשון הנאה, כמזונות שמשביע עצמו ממראית נוי המלאכה ונהנה״"],
        [T.up1, OPT.lastCap]
      ];
      const keysNow = () => {
        const lw = workY(), UF = G.upFloor || G.ceil + 0.35;
        // OMANIN_CUT_503 (הסריקה 12.2026, ב2 44: ״המצלמה עוברת דרך התקרה״): מן העלייה אל קודש הקדשים ובחזרה עבר המבט דרך
        // לוח התקרה, וחצי התמונה לבן; עכשיו הוא מביט בלול מלמעלה בזמן שהתיבה יורדת, וקופץ למטה (בחלק עשרים של
        // שנייה) באמצע הירידה - ובעלייה קופץ חזרה למעלה
        const tc = T.down0 + (T.down1 - T.down0) * 0.45, tu = T.up0 + 3 + (T.up1 - T.up0 - 3) * 0.55;
        // OMANIN_GLIDE_700 (בדיקת ההדגמות, סבב 7.0.0, ממצא 2: בארבע השניות הראשונות ובשלוש האחרונות התיבה והמבט עמדו, ורק הכתובית
        // הוצגה): המבט מתקרב אל הלול בפתיחה, ומתרחק ממנו בסוף - אין שנייה שבה התמונה עומדת
        // OMANIN_HANDS_702: בעלייה - מן המערב, בגובה עיני אדם: שני המשלשלים, ידיהם על החבלים והתיבה; וכשהיא יורדת - מעל הלול, והם בשולי התמונה
        const FAR = [[XL - 8, UF + 4.4, ZB + 9.5], [XL, UF + 1.7, ZB + 0.7]], NEAR = [[XL - 5.2, UF + 3.2, ZB + 4.6], [XL, UF + 1.8, ZB + 0.9]], OVER = [[XL - 3.0, UF + 5.3, ZB + 1.5], [XL, UF - 2, ZB]];
        return [[0, ...FAR], [T.down0 - 0.5, ...NEAR], [T.down0 + 1.6, [XL - 4.6, UF + 3.6, ZB + 3.6], [XL, UF + 1.2, ZB + 0.8]],
          [tc - 0.1, ...OVER], [tc - 0.05, ...OVER],   // (כל צד של קפיצה כפול: העקומה לא ממשיכה דרך הלוח)
          // OMANIN_SEEN_702 (סריקת ההדגמות, M-069): אחרי הקפיצה למטה המבט היה על מקום העבודה, והתיבה עוד גבוה מעליו - כארבע שניות וחצי בלי התיבה; ובזמן העבודה הכתובית הארוכה כיסתה
          // את חציה. עכשיו הוא מלווה אותה בירידתה ובתחילת עלייתה, ובזמן העבודה היא מעל הכתובית
          [tc, [XL - 4, lw + 4, -1], [XL, boxY(tc) + 1.4, ZB]], [tc + 0.05, [XL - 4, lw + 4, -1], [XL, boxY(tc) + 1.4, ZB]], ...[0.6, 0.75, 0.88].map((u) => { const t9 = T.down0 + (T.down1 - T.down0) * u; return [t9, [XL - 4, lw + 4, -1], [XL, boxY(t9) + 1.2, ZB]]; }),
          [T.down1, [XL - 4, lw + 4, -1], [XL, lw + 1.1, ZB]], [T.work0 + 3, [XL - 3, lw + 2.45, -2.3], [XL, lw + 0.4, ZB]],   // OMANIN_HANDS_702: נמוך מעט, שהאומן, ידיו והבדק ייראו מעל הכתובית הארוכה
          [T.work1, [XL - 3, lw + 2.45, -2.3], [XL, lw + 0.4, ZB]], [T.up0 + 3, [XL - 6, lw + 6, 13], [XL, lw + 5, ZB]],
          [tu - 0.1, [XL - 6, lw + 6, 13], [XL, lw + 10.5, ZB]], [tu - 0.05, [XL - 6, lw + 6, 13], [XL, lw + 10.5, ZB]],
          [tu, ...OVER], [tu + 0.05, ...OVER], [T.up1 - 1.6, [XL - 4.6, UF + 3.6, ZB + 3.6], [XL, UF + 1.2, ZB + 0.8]],
          [T.up1, ...NEAR], [T.end, ...FAR]];   // OMANIN_GLIDE_700
      };
      const W = () => ctx.shared.walk;
      const leave = () => {
        if (!OM.saved) return;
        const s = OM.saved; OM.saved = null;
        og.visible = false;
        const DH = OPT.devirHeight ? ctx.shared.devirHeight : null;
        if (DH && s.dh && DH.mode !== s.dh) DH.set(s.dh);
        try { ctx.shared.sectionFor("z", 0, 1500); } catch (_) {}
        if (ctx.ui && typeof ctx.ui.setCloud === "function") ctx.ui.setCloud(s.cloud);
      };
      const finish = () => { OM.run = false; leave(); };
      const start = () => {
        const Wk = W();
        if (!Wk) return false;
        build();
        if (typeof ctx.shared.stopDemos === "function") ctx.shared.stopDemos("omaninDemo");
        if (!OM.saved) {
          const DH = OPT.devirHeight ? ctx.shared.devirHeight : null;
          OM.saved = { dh: DH ? DH.mode : null, cloud: !!(ctx.ui && typeof ctx.ui.cloudOn === "function" && ctx.ui.cloudOn()) };
          if (DH && DH.mode !== "rashi") DH.set("rashi");
        }
        if (ctx.ui && typeof ctx.ui.setCloud === "function") ctx.ui.setCloud(false);
        try { if (ctx.ui && typeof ctx.ui.setCutaway === "function") ctx.ui.setCutaway(false); } catch (_) {}   // FABLE_700 (9): setCutaway אינו מוגדר כאן - דרך ctx.ui
        try { ctx.shared.sectionFor("z", 0, (T.end + 6) * 1000 * (ctx.shared.demoSlow || 1.5)); } catch (_) {}
        geom();
        og.visible = true;
        OM.run = true;
        apply(0);
        Wk.run(keysNow(), caps, finish);
        return true;
      };
      const demo = () => {
        const U = ctx.ui;
        if (U && typeof U.cloudOn === "function" && U.cloudOn() && typeof U.askCloud === "function") { U.askCloud(() => start(), () => {}); return true; }
        return start();
      };
      const stop = () => { if (!OM.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
      ctx.animated.push(() => { if (!OM.run) return; const Wk = W(); const t = Wk && typeof Wk.now === "function" ? Wk.now() : 0; apply(Math.max(0, t)); });
      const walkEntry = () => (ctx.shared.demoStops || []).find((d) => d.id === "walk");
      (ctx.shared.demoStops || (ctx.shared.demoStops = [])).push({
        id: "omaninDemo", running: () => OM.run, stop,
        pause: () => { const w = walkEntry(); if (w) w.pause(); },
        resume: () => { const w = walkEntry(); if (w) w.resume(); },
        paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
        restart: () => { stop(); start(); }
      });
      ctx.shared.modelButtons = ctx.shared.modelButtons || [];
      ctx.shared.modelButtons.push({
        id: "omaninDemo", label: "הדגמה: הורדת האומנין בתיבות לקודש הקדשים", labelOn: "עצור את ההדגמה", maxDist: 60,
        title: "״ולולין היו פתוחין בעליה לבית קדש הקדשים, שבהן היו משלשלין את האמנים בתבות, כדי שלא יזונו עיניהן מבית קדשי הקדשים״ (משנה מדות ד, ה).",
        anchor: () => null,   // in the group "הדגמות" only (the user: no pill over the model)
        get: () => OM.run,
        set: (on) => { if (on) demo(); else stop(); }
      });
      ctx.shared.omaninDemo = { demo, stop, T, G, at: (t) => { build(); geom(); og.visible = true; apply(t); } };
    }
  }
