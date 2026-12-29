  function tm_trumpetG(L) {   // TRUMPET_REAL_441: along +y, from the mouthpiece (0) to the bell's rim (L)
    const P = [], at = (r, y) => P.push(new Vector2(r, y * L));
    at(0.004, 0); at(0.028, 0.0); at(0.03, 0.012); at(0.018, 0.03); at(0.012, 0.045);   // the mouthpiece's cup and throat
    for (const k of [0.33, 0.6]) { at(0.012, k - 0.02); at(0.024, k - 0.01); at(0.026, k); at(0.024, k + 0.01); at(0.012, k + 0.02); }   // the two knobs
    for (let i = 0; i <= 10; i++) { const u = i / 10, y = 0.78 + u * 0.22; at(0.013 + 0.1 * Math.pow(u, 3.2), y); }   // the bell, flaring at the end
    return new LatheGeometry(P, 18);
  }
  // ===== MUSIC_KIT_702: ערכת המנגנים - קטע אחד לשני הבתים (עד כאן בתוך שמחת בית השואבה של בית שני, 57-add208.js MUSICIANS_305). tm_musicKit(ctx, wood, silver).set(parent, figs, robe):
  // figs - [{ x, y, z, yaw, kind (lyre, harp, cym, tru, koh, flute), cw - הידית של הקהל שנבנה בלי זרועות (o.arms: false), ci - מקומו בו, skin, k - גודל הכלי (רשות) }];
  // play(e8, v) - בכל פריים: e8 - שמינית המוזיקה, v - 0 במנוחה, 1 מנגן. הכלי ביד, והאצבעות על המיתרים ועל הנקבים
  function tm_musicKit(ctx2, wood, silver) {
    const UA = 0.32, FA = 0.29, HL = 0.075;   // the upper arm, the forearm (to the wrist), the wrist to the middle of the fingers
    const SHL = new Vector3(0.25, 1.718, 0), SHR = new Vector3(-0.25, 1.718, 0);
    // the lyre (כנור): a sound-box below, two arms out and up, the yoke across them, seven strings - in its own plane (x, y) (fix-b2,
    // 22.11.2026: seven, "כנור של מקדש של שבעה נימין היה" - Arachin 13b; five until now)
    const G = tm_musicKit.G || (tm_musicKit.G = {
      lyre: (() => { const K7 = tm_kinor(), f = (g) => g.clone().scale(0.51, 0.54, 0.6); return [f(K7.wood), f(K7.str)]; })(),   // SHIR_702: אותם כלי שיר שעל הדוכן, בגודלם כאן (עד כאן תיבות וגלילים)
      // the harp (נבל): its pillar, the neck over it, the sound-box along its foot, ten strings (fix-b2, 22.11.2026 - the user's
      // decision 66: "בנבל עשור" (Psalms 33:2), ten in every place; seven until now)
      harp: (() => { const K7 = tm_nevel(0.56, 0.33, 0, 10); return [K7.wood, K7.str]; })(),
      cym: [tm_vkLathe([[0.002, 0.034], [0.026, 0.032], [0.04, 0.02], [0.05, 0.01], [0.1, 0.006], [0.128, 0], [0.131, -0.002], [0.128, -0.005], [0.1, 0], [0.05, 0.004], [0.036, 0.015], [0.002, 0.026]], 22).rotateZ(Math.PI / 2)],   // a cymbal: its face across x (the two meet)
      // a trumpet (חצוצרה): from the mouthpiece (the origin) forward along +z, the bell at its end
      tru: [tm_vkLathe([[0.006, 0.002], [0.019, 0], [0.022, 0.008], [0.013, 0.05], [0.0145, 0.4], [0.021, 0.402], [0.021, 0.418], [0.0155, 0.42], [0.018, 0.74], [0.026, 0.87], [0.045, 0.97], [0.074, 1.03], [0.1, 1.058], [0.101, 1.062], [0.094, 1.056], [0.06, 1.0], [0.03, 0.9], [0.012, 0.8]], 18).rotateX(Math.PI / 2)],
      flute: [tm_vkLathe([[0.005, 0], [0.011, 0.002], [0.013, 0.045], [0.02, 0.05], [0.02, 0.066], [0.016, 0.071], [0.0175, 0.36], [0.022, 0.363], [0.022, 0.378], [0.018, 0.381], [0.02, 0.62], [0.027, 0.672], [0.028, 0.68], [0.02, 0.678]], 14).rotateX(Math.PI / 2)]   // the flute (חליל): from the mouth forward
    });
    G.koh = G.tru;
    const strM = new MeshStandardMaterial({ color: 0xe9dfc6, roughness: 0.55 });
    const bronzeM = new MeshStandardMaterial({ color: 0xc8963e, metalness: 0.75, roughness: 0.32 });   // (M2.bronze is dark in the night)
    const MAT = { lyre: [wood, strM], harp: [wood, strM], cym: [bronzeM], tru: [silver], koh: [silver], flute: [wood] };
    const ss01 = (x) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
    const lerp = (a, b, u) => a + (b - a) * u;
    const V = new Vector3(), Q = new Quaternion(), E3 = new Euler(), ONE = new Vector3(1, 1, 1);
    const P1 = new Vector3(), P2 = new Vector3(), T1 = new Vector3(), T2 = new Vector3();
    const vK = new Vector3();
    const place = (out, x, y, z, rx, ry, rz) => out.compose(V.set(x, y, z), Q.setFromEuler(E3.set(rx, ry, rz, "YXZ")), ONE);
    const pt = (m, x, y, z, out) => out.set(x, y, z).applyMatrix4(m);
    const wristTo = (S, P, out) => { T1.subVectors(P, S); const d = T1.length() || 1e-6; out.copy(P).addScaledVector(T1, -HL / d); };   // the fingers at P
    // the elbow of the arm from the shoulder S to the wrist W (W is pulled in when it is beyond the arm's length): down, out and back
    const elbow = (S, W, side, out) => {
      T1.subVectors(W, S);
      let d = T1.length();
      T1.multiplyScalar(1 / (d || 1e-6));
      if (d > UA + FA - 1e-3) { d = UA + FA - 1e-3; W.copy(S).addScaledVector(T1, d); }
      const ca = Math.max(-1, Math.min(1, (UA * UA + d * d - FA * FA) / (2 * UA * Math.max(d, 1e-4)))), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
      T2.set(side * 0.55, -1, -0.3);
      T2.addScaledVector(T1, -T2.dot(T1)).normalize();
      out.copy(S).addScaledVector(T1, UA * ca).addScaledVector(T2, UA * sa);
    };
    // every instrument at a moment: e8 - the music's eighth (fractional), v - 0 at rest .. 1 playing; sets f.IM (and f.IM2), f.WL, f.WR
    const HANDS = {
      lyre(f, e8, v) {   // before the chest, a little to the left, its top out and to the left; the left hand on its left arm, the right across the strings
        place(f.IM, 0.07, 1.2, 0.3, 0.28, 0.12, -0.22); if (f.k) f.IM.scale(vK.set(f.k, f.k, f.k));
        pt(f.IM, 0.155, 0.2, -0.02, P1);
        const sw = v * 0.075 * Math.sin(Math.PI * e8 + f.ph);   // a stroke every eighth
        pt(f.IM, sw - 0.02 * (1 - v), 0.19, 0.045 + 0.035 * (1 - v), P2);
        wristTo(SHL, P1, f.WL); wristTo(SHR, P2, f.WR);
      },
      harp(f, e8, v) {   // at the hip before him, its pillar to his right; both hands on the strings, by turns
        place(f.IM, -0.17, 0.98, 0.3, 0.12, 0.25, 0.05);
        const a = v * Math.sin(Math.PI * e8 * 0.5 + f.ph), b = v * Math.sin(Math.PI * e8 * 0.5 + f.ph + Math.PI);
        pt(f.IM, 0.23 + 0.03 * a, 0.3 + 0.05 * a, 0.04 + 0.03 * (1 - v), P1);
        pt(f.IM, 0.09 + 0.03 * b, 0.36 + 0.05 * b, 0.04 + 0.03 * (1 - v), P2);
        wristTo(SHL, P1, f.WL); wristTo(SHR, P2, f.WR);
      },
      cym(f, e8, v) {   // a cymbal in each hand; they meet at the head of every phrase (the loop's clash, 92-sounds)
        const u = ((e8 / 16) % 1 + 1) % 1;
        let gap = 0.15;
        if (u > 0.86) gap = 0.035 + 0.115 * (1 - ss01((u - 0.86) / 0.14));
        else if (u < 0.22) gap = 0.035 + 0.115 * ss01((u - 0.04) / 0.18);
        gap = 0.15 + (gap - 0.15) * v;
        const y = 1.3 + 0.14 * v, z = 0.28 + 0.04 * v;
        place(f.IM, gap, y, z, 0, 0, 0);
        place(f.IM2, -gap, y, z, 0, 0, 0);
        P1.set(gap + 0.03, y - 0.01, z - 0.01); P2.set(-gap - 0.03, y - 0.01, z - 0.01);
        wristTo(SHL, P1, f.WL); wristTo(SHR, P2, f.WR);
      },
      tru(f, e8, v) {   // across the chest at rest; at the call (the loop's trumpets: the head of the first and the third phrase) to the mouth
        const u = ((e8 % 32) + 32) % 32;
        let up = 0;
        if (u >= 29.5) up = ss01((u - 29.5) / 2.5); else if (u < 4.2) up = 1; else if (u < 6) up = 1 - ss01((u - 4.2) / 1.8);
        HANDS.koh(f, up * v);
      },
      koh(f, up) {   // the trumpet in both hands: the right by the mouthpiece, the left further; up 0 - before him, a little down; 1 - at the mouth, its bell a little up
        place(f.IM, lerp(-0.08, 0, up), lerp(1.36, 1.985, up), lerp(0.24, 0.135, up), lerp(0.38, -0.14, up), lerp(0.32, 0, up), 0);
        pt(f.IM, 0, -0.03, 0.2, P2); pt(f.IM, 0, -0.03, 0.34, P1);
        wristTo(SHR, P2, f.WR); wristTo(SHL, P1, f.WL);
      },
      flute(f, e8, v) {   // at the mouth, down and forward; the left hand above, the right below it, the fingers at work
        const b = v * 0.012 * Math.sin(Math.PI * e8 * 0.5 + f.ph);
        place(f.IM, lerp(0.02, 0, v), lerp(1.4, 1.98, v), lerp(0.22, 0.13, v), lerp(1.15, 0.55, v), lerp(-0.2, 0, v), 0);
        pt(f.IM, 0, -0.025 + b, 0.2, P1); pt(f.IM, 0, -0.025 - b, 0.42, P2);
        wristTo(SHL, P1, f.WL); wristTo(SHR, P2, f.WR);
      }
    };
    const qB = new Quaternion(), eB = new Euler(), vB = new Vector3(), vS = new Vector3(), mW = new Matrix4();
    // a set: figs [{ x, y, z, yaw, kind, cw (the crowd's handle), ci (its index there), skin }] in `parent`, their sleeves `robe`
    const set = (parent, figs, robe) => {
      const PP = tm_people(ctx2);
      const rig = PP.rig(parent, figs.length, { robe, skin: (i) => figs[i].skin });
      const count = {}, inst = {}, all = [];
      figs.forEach((f, i) => {
        f.ri = i; f.ii = count[f.kind] = (count[f.kind] || 0);
        count[f.kind]++;
        f.IM = new Matrix4(); f.IM2 = new Matrix4(); f.M = new Matrix4();
        f.WL = new Vector3(); f.WR = new Vector3(); f.EL = new Vector3(); f.ER = new Vector3();
        f.ph = ((i * 0.618) % 1) * 0.9; f.up = 0;
      });
      for (const k in count) {
        const n = count[k] * (k === "cym" ? 2 : 1);
        inst[k] = G[k].map((geo, j) => {
          const im = new InstancedMesh(geo, MAT[k][j], n);
          im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; im.userData.noPick = true; im.name = "simchaInstr";
          parent.add(im); all.push(im);
          return im;
        });
      }
      const crowds = [...new Set(figs.map((f) => f.cw).filter(Boolean))];
      return {
        g: parent, figs,
        // e8 - the music's eighth; v - how much they play (0 .. 1); the body's sway and the hands at their work. Every frame, near
        // or far (a few tens of thousands of triangles in all): a pause, or a flight to them in it, finds them set
        play(e8, v) {
          for (const f of figs) {
            const sw = v * Math.sin(Math.PI * 2 * e8 / 16 + f.ph * 7), nd = v * Math.sin(Math.PI * 2 * e8 / 8 + f.ph * 9);
            qB.setFromEuler(eB.set(0.03 * nd, f.yaw + 0.05 * sw, 0.025 * sw, "YXZ"));
            f.M.compose(vB.set(f.x, f.y, f.z), qB, vS.set(1.4, 1.4, 1.4));
            if (f.cw) f.cw.pose(f.ci, f.M);
            if (f.kind === "koh") HANDS.koh(f, f.up); else HANDS[f.kind](f, e8, v);
            elbow(SHL, f.WL, 1, f.EL);
            elbow(SHR, f.WR, -1, f.ER);
            rig.arm(f.ri, 1, f.M, SHL, f.EL, f.WL);
            rig.arm(f.ri, -1, f.M, SHR, f.ER, f.WR);
            const two = f.kind === "cym";
            mW.multiplyMatrices(f.M, f.IM);
            for (const im of inst[f.kind]) im.setMatrixAt(two ? 2 * f.ii : f.ii, mW);
            if (two) { mW.multiplyMatrices(f.M, f.IM2); for (const im of inst[f.kind]) im.setMatrixAt(2 * f.ii + 1, mW); }
          }
          for (const c of crowds) c.done();
          rig.done();
          for (const im of all) im.instanceMatrix.needsUpdate = true;
        }
      };
    };
    return { set };
  }
  // ===== TRUMPET_PAIR_702: שני כהנים עומדים, ובידי כל אחד חצוצרה של כסף (במדבר י, ב). at([[x, y, z, yaw], ...]) - מקומם; up(u) - 0 החצוצרה לפני החזה, 1 בפה
  function tm_trumpetPair(ctx2, parent, name) {
    const PP = tm_people(ctx2), kit = tm_musicKit(ctx2, new MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.6 }), tm_silver());
    const F = [0, 1].map((i) => {
      const G = new Group(); G.name = name; parent.add(G);
      const near = PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => 1 + i, exact: true, arms: false, maxLv: 0, name });
      const cw = near && near.userData ? near.userData.crowd : null;
      return { G, set: kit.set(G, [{ x: 0, y: 0, z: 0, yaw: 0, kind: "koh", cw, ci: 0, skin: i }], 0xf1ede2) };
    });
    let u = -1;
    return { F,
      at(L) { F.forEach((f, i) => { f.G.position.set(L[i][0], L[i][1], L[i][2]); f.G.rotation.y = L[i][3]; }); },
      up(v) { if (Math.abs(v - u) < 1e-4) return; u = v; for (const f of F) { f.set.figs[0].up = v; f.set.play(0, 0); } } };
  }
  // ARAVAH_TRUMPETS_702: מתי תוקעים בהקפת המזבח. per - אורך ההקפה בשניות, t - הזמן; -> [כמה החצוצרה בפה, האם התקיעה מתחילה עכשיו (מספר ההקפה), או 1-]
  function tm_aravahBlow(t, per) {
    const e = (a, b, x) => { const q = Math.max(0, Math.min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
    if (!(per > 0)) return [0, -1];
    const b = (((t % per) + per) % per) - 0.34 * per;   // הכתובית ״תקעו והריעו ותקעו״ עולה ב־0.34
    return [e(0.7, 1.15, b) * (1 - e(6.4, 7, b)), b >= 1.2 && b < 2 ? Math.floor(t / per) : -1];   // הקול: תקיעה, תרועה ותקיעה, 5.15 שניות
  }
