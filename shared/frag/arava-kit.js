  // ===== ARAVA_SEE_702 (הסריקה האחרונה, D-014, 29.12.2026: בהדגמת מצות ערבה נראה כהן אחד, הזוקפים והתוקעים לא נראו, ובמבט הרחב לא נראה אף מקיף) - לשני הבתים =====
  // ארבעה שלבים לפי לשון המשנה (סוכה ד, ה): ״ובאין וזוקפין אותן בצדי המזבח״ - כהנים זוקפים את הערבות בצפון, זה אחר זה; ״תקעו והריעו ותקעו״ - שני התוקעים מקרוב; ״בכל יום מקיפין״ - טור של
  // מקיפים, מלפניו; ״שבע פעמים״ - המזבח כולו, והמקיפים סביבו. הזקיפה - רק כשההדגמה נפתחת מן התפריט (AR.story); בשיטות ובמצגת הערבות זקופות, והמקיפים מהלכים כל הזמן
  const TM_ARAVA_U = [0.34, 0.405, 0.67];
  const TM_ARAVA_CAPS = [
    [0, "״מצות ערבה כיצד, מקום היה למטה מירושלים, ונקרא מוצא... ובאין וזוקפין אותן בצדי המזבח, וראשיהן כפופין על גבי המזבח״ (סוכה ד, ה)"],
    [0.34, "״תקעו והריעו ותקעו״ (סוכה ד, ה)"],
    [0.405, "״בכל יום מקיפין את המזבח פעם אחת, ואומרים, אנא ה׳ הושיעה נא, אנא ה׳ הצליחה נא״ (סוכה ד, ה)"],
    [0.67, "״ואותו היום מקיפין את המזבח שבע פעמים״ (סוכה ד, ה)"]];
  // הגזעים והעלים של ערבות -> קבוצה; o - הרגל: הגאומטריה ביחס אליה (לערבה שנזקפת לבדה)
  function tm_willowMesh(parent, trunks, leaves, trunkM, leafIM, o) {
    const [ox, oy, oz] = o || [0, 0, 0], tg = mergeGeometries(trunks); if (o) tg.translate(-ox, -oy, -oz);
    const tm = new Mesh(tg, trunkM); tm.castShadow = true; tm.userData.noPick = true; parent.add(tm);
    const im = new InstancedMesh(new PlaneGeometry(0.075, 0.46).translate(0, -0.23, 0), leafIM, leaves.length);   // a narrow leaf, hanging from its stalk
    const mm = new Matrix4(), qq = new Quaternion(), e = new Euler(), vp = new Vector3(), vs = new Vector3(1, 1, 1), col = new Color();
    leaves.forEach(([x, y, z, a, t, c], i) => {
      qq.setFromEuler(e.set(t, a, 0, "YXZ")); mm.compose(vp.set(x - ox, y - oy, z - oz), qq, vs); im.setMatrixAt(i, mm);
      im.setColorAt(i, col.setHSL(0.23 + c * 0.06, 0.34 + c * 0.16, 0.24 + c * 0.12));   // willow's grey-green, lighter and darker leaves
    });
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = true; im.instanceMatrix.needsUpdate = true; im.userData.noPick = true; parent.add(im);
  }
  // הזוקפים. L: [{ g - ערבה שרגלה בראשית הצירים, במקומה על היסוד; H - גובהה; sw - נטייתה הצדה }], כולן בצד צפון (פנימה: ‎+z); fig(i) - דמות של כהן בלי זרועות, פניה אל ‎+z; F - הרצפה
  // הערבה נטויה כלפי חוץ, והכהן עומד לצדה וידיו עליה; כשהיא נזקפת הוא מהלך עמה אל המזבח ופונה אליו, ובסוף מניח את ידיו ונסוג. מספרם, מקומם וצורת הזקיפה - בחירת מודל
  function tm_aravaRaise(AK, fig, mat, L, F) {
    const A0 = 0.94, T0 = 1.4, DUR = 4.6, HM = 2.36, cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, V = (x, y, z) => new Vector3(x, y, z);
    const sds = [1, -1], pole = {}, wd = {}, rW = {}, rQ = {};
    for (const s of sds) { pole[s] = V(0.6 * s, -1, -0.3).normalize(); wd[s] = V(0.35 * s, 0, -0.94); rW[s] = V(s * (AK.sx + 0.07), AK.sy - (AK.up + AK.fo) * 0.985, 0.1); rQ[s] = AK.handQ(s, V(0, -1, 0.1), V(-s, 0, 0)); }
    const P = L.map((w, i) => { const G = fig(i), arm = {}; for (const s of sds) arm[s] = AK.arm(G, s, mat, false); G.visible = false; return { w, G, arm }; });
    const C = V(0, 0, 0), ax = V(0, 1, 0);
    return {
      set(t, dur) {   // t - שניות מתחילת השלב, מתוך dur; null - הערבות זקופות, ואין זוקפים
        P.forEach((p, i) => {
          const w = p.w, G = p.G, on = t != null; if (G.visible !== on) G.visible = on;
          if (!on) { if (w.g.rotation.x) w.g.rotation.x = 0; return; }
          const t0 = T0 + i * (dur - T0 - DUR - 2.4) / Math.max(1, P.length - 1), q = (t - t0) / DUR, k = sm(q), th = A0 * (1 - k);
          const rl = sm((t - t0 - DUR - 0.3) / 0.7), bk = sm((t - t0 - DUR - 0.8) / 1.5), c = Math.cos(th), s = Math.sin(th), f = w.g.position;
          w.g.rotation.x = -th;
          const hy = f.y - F, lm = (HM - hy) / c, a = [-w.sw / w.H, c, -s], at = (l) => [f.x + a[0] * l, f.y + a[1] * l, f.z + a[2] * l + 0.1 * l / w.H];
          const M = at(lm), e = sm(th / A0), y0 = 1.42 * e, d = 0.62 + 0.32 * (1 - e) + 1.8 * bk, cy = Math.cos(y0), sy = Math.sin(y0), mv = (q > 0 && q < 1) || (bk > 0 && bk < 1);
          G.position.set(M[0] - d * sy, F + (mv ? Math.abs(Math.sin(t * 4.4)) * 0.045 : 0), M[2] - d * cy); G.rotation.y = y0;
          ax.set(a[0] * cy - a[2] * sy, a[1], a[0] * sy + a[2] * cy).normalize();
          for (const sd of sds) {
            const p0 = at(lm + sd * 0.29), dx = p0[0] - G.position.x, dz = p0[2] - G.position.z; C.set(dx * cy - dz * sy, p0[1] - G.position.y, dx * sy + dz * cy);
            if (rl >= 1) { AK.setArm(p.arm[sd], rW[sd], rQ[sd], "rest", pole[sd]); continue; }
            const h = AK.ringHold(sd, "gripW", C, ax, wd[sd]); if (rl > 0) { h.W.lerp(rW[sd], rl); h.q.slerp(rQ[sd], rl); }
            AK.setArm(p.arm[sd], h.W, h.q, rl < 0.35 ? "gripW" : "rest", pole[sd]);
          }
        });
      }
    };
  }
  // המבט של ההדגמה, לפי חלק ההקפה u. C: F - הרצפה; cx, cz - אמצע המזבח; dz - הזזת מקומו (at, zN, tr - בלעדיה); zN - שפת היסוד בצפון; xs - [מ, עד] של הערבות הנזקפות; tr - אמצע שני התוקעים [x, z];
  // at(s), len - הדרך; n - מספר המקיפים; sp - מהירותם; t - הזמן; pz - היכן, בצד מזרח, עומד בתחילת השלב השלישי המקיף שהעין הולכת לפניו; R - [x, z, גובה] של המבט הרחב, A - הזוויות שלו; st - מצב נשמר ({ i, u, gap })
  function tm_aravaEye(u, C) {
    const e7 = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, { F, dz, st, at } = C, [U1, U2, U3] = TM_ARAVA_U; let P, Q;
    if (u < U1) { const x = C.xs[0] - 1.5 + (C.xs[1] - C.xs[0]) * e7(u / U1); P = [x + 3, F + 6.8, C.zN + dz - 20.4]; Q = [x + 1, F + 3.7, C.zN + dz - 1]; }
    else if (u < U2) { const [x, z] = C.tr, k = e7((u - U1) / (U2 - U1)); P = [x + 9.4, F + 4.8, z + dz - 5.4 + 1.4 * k]; Q = [x, F + 2.7, z + dz]; }
    else if (u < U3) {
      if (st.i < 0 || st.u > u) { st.gap = C.len / C.n; let b = 1e9; st.i = 0; for (let i = 0; i < C.n; i++) { const q = at(-C.t * C.sp + i * st.gap), d = Math.abs(q[1] - C.pz) + (q[0] > C.cx + 6 ? 0 : 500); if (d < b) { b = d; st.i = i; } } }
      const sOf = (t) => -t * C.sp + st.i * st.gap, q0 = at(sOf(C.t)); let nx = 0, nz = 0, fx = 0, fz = 0;
      for (let j = -7; j <= 7; j++) { const a = at(sOf(C.t + j * 0.45)), b = at(sOf(C.t + j * 0.45 + 0.1)), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / L, dq = (b[1] - a[1]) / L; fx += dx; fz += dq; nx -= dq; nz += dx; }
      const sg = (q0[0] - C.cx) * nx + (q0[1] + dz - C.cz) * nz < 0 ? -1 : 1, L = Math.hypot(nx, nz) || 1, M = Math.hypot(fx, fz) || 1; nx *= sg / L; nz *= sg / L; fx /= M; fz /= M;
      P = [q0[0] + nx * 7.4 + fx * 8.6, F + 5.2, q0[1] + dz + nz * 7.4 + fz * 8.6]; Q = [q0[0] - nx * 0.8 - fx * 5.5, F + 2.5, q0[1] + dz - nz * 0.8 - fz * 5.5];   // מלפני הטור ומחוצה לו: המקיף, ואחריו הבאים
    } else { const k = e7((u - U3) / (1 - U3)), A = C.A || [-0.62, -1.04], a = A[0] + (A[1] - A[0]) * k; P = [C.cx + C.R[0] * Math.cos(a), F + C.R[2], C.cz + C.R[1] * Math.sin(a)]; Q = [C.cx + 1, F - 1.5, C.cz - 2]; st.i = -1; }
    st.u = u; return [P, Q];
  }
  // ===== ARAVA_SEE_702 END
