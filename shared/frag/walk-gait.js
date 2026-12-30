  // HOUSES: rishon, sheni
  // ===== WALK_GAIT_800 (יוני, 30.12.2026, 17:06: ״איך להגדיר במצב הליכה שהרגליים שלו יזוזו... כי היום הוא נוסע כמו איזה קורקינט. שהרגליים יזוזו כמו הליכה״). ההולך היה דמות עומדת שמחליקה.
  // עכשיו הרגליים פוסעות זו אחר זו: הרגל שמאחור מתרוממת, עוברת קדימה ונוחתת, והכתונת נמשכת עם הברך ועם שוליה. הנקודות של הבגד ושל כפות הרגליים זזות בעותק משלהן (הצורות משותפות לכל הדמויות
  // של הערכה), והבגד מחולק שם לשורות צפופות יותר, כדי שיתקפל ולא יישבר. הזרועות - לצדי הגוף, בתנועה קטנה כנגד הרגליים (17ב: ״ידיו צמודות לגופו, גם בהליכה״). השיעורים - בחירת מודל
  //   tm_walkGait([קבוצות של tm_people.crowd]) → { set(ph, a, k) }   ph - שלב הצעד (פסיעה בכל חצי מחזור); a - 0 עומד, 1 הולך; k - 0 הליכה, 1 ריצה
  function tm_walkGait(groups) {
    const L = [], ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // חלוקת המשולשים שמתחת לגובה y1 - כל צלע לשניים, ובשכנים אותה נקודה
    const split = (g, y1) => {
      if (!g.index) return g; const I = Array.from(g.index.array), N = Object.keys(g.attributes), A = N.map((k) => Array.from(g.attributes[k].array)), S = N.map((k) => g.attributes[k].itemSize), P = A[N.indexOf("position")], M = new Map(), out = []; let n = g.attributes.position.count;
      const mid = (a, b) => { const k = a < b ? a + "_" + b : b + "_" + a; let q = M.get(k); if (q == null) { q = n++; for (let j = 0; j < N.length; j++) for (let c = 0; c < S[j]; c++) A[j].push((A[j][a * S[j] + c] + A[j][b * S[j] + c]) / 2); M.set(k, q); } return q; };
      for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]]; if (Math.min(P[a * 3 + 1], P[b * 3 + 1], P[c * 3 + 1]) >= y1) { out.push(a, b, c); continue; } const x = mid(a, b), y = mid(b, c), z = mid(c, a); out.push(a, x, z, x, b, y, z, y, c, x, y, z); }
      const q = new BufferGeometry(); N.forEach((k, j) => q.setAttribute(k, new BufferAttribute(g.attributes[k].array instanceof Float32Array ? new Float32Array(A[j]) : g.attributes[k].array.constructor.from(A[j]), S[j], g.attributes[k].normalized))); q.setIndex(out); return q;
    };
    // קציצת היד שתחת השרוול (TEF_YAD_701, people-kit.js) - הולכת עם הזרוע. עד כאן נשארה במקומה, והשרוול שנע חשף אותה
    const yadOf = (B) => { const L = [], Y = (typeof tm_yadDown !== "undefined" && tm_yadDown) || [0.2452, 1.558, 0.0209]; for (let i = 0; i < B.length; i += 3) { const a = (B[i] - Y[0]) / 0.03, b = (B[i + 1] - Y[1]) / 0.042, c = (B[i + 2] - Y[2]) / 0.03; if (Math.abs(a * a + b * b + c * c - 1) < 0.02) L.push(i); } return L.length > 30 && L.length < 200 ? L : null; };
    for (const G of groups) { const near = G && G.children[0]; if (!near) continue;
      const DN = (m) => m.isMesh && m.geometry && m.geometry.attributes.position.count > 1500, big = (m) => { if (!DN(m)) return false; m.geometry.computeBoundingBox(); return m.geometry.boundingBox.min.y < 0.3; }, hi8 = near.children.some(big);   // WALKER_CLOTH_800: יש בגד מפורט - הפשוט מקופל ואינו מחושב
      for (const m of near.children) { if (!m.isMesh || !m.geometry) continue; const g0 = m.geometry; g0.computeBoundingBox(); const b = g0.boundingBox, foot = b.max.y < 0.3, cloth = !foot && b.min.y < 0.3, hand = !foot && !cloth && b.min.y > 0.7 && b.max.y < 1.3 && b.max.x > 0.3;
        if (!foot && !cloth && !hand || cloth && hi8 && !big(m)) continue; const g = cloth && !hi8 ? split(split(g0, 1.15), 1.15) : g0.clone(); g.attributes.position.setUsage(DynamicDrawUsage); g.computeBoundingSphere(); g.boundingSphere.radius += 0.6; m.geometry = g;
        L.push({ m, g, G, mv: false, foot, cloth, B: Float32Array.from(g.attributes.position.array), Nb: cloth && g.attributes.normal ? Float32Array.from(g.attributes.normal.array) : null, yd: cloth ? yadOf(g.attributes.position.array) : null }); } }
    // GAIT_HIDDEN_800 (סריקה, E-011): הדמות המוסתרת (הלוי או האיש - הקבוצה שלה כבויה) אינה מחושבת; כשהוא עומד - כל חלק שזז חוזר פעם אחת לצורתו, גם של המוסתרת
    const set = (ph, a, k) => {
      const rest = !(a > 0.004);
      if (rest) { for (const e of L) { if (!e.mv) continue; e.mv = false; e.g.attributes.position.array.set(e.B); e.g.attributes.position.needsUpdate = true; if (e.Nb) { e.g.attributes.normal.array.set(e.Nb); e.g.attributes.normal.needsUpdate = true; } } return; }
      const s0 = Math.sin(ph), c0 = Math.cos(ph), A = (0.40 + 0.12 * k) * a, up = (0.13 + 0.015 * k) * a, arm = 0.075 * a * s0;
      for (const e of L) { if (!e.m.parent || !e.m.visible || !e.G.visible) continue; e.mv = true; const P = e.g.attributes.position.array, B = e.B, n = B.length;
        if (e.foot) for (let i = 0; i < n; i += 3) {
          const x = B[i], y = B[i + 1], z = B[i + 2], s = x > 0 ? 1 : -1, sn = s * s0, cs = s * c0, th = a * ((0.62 - 0.2 * k) * Math.max(0, -sn) * (0.35 + 0.65 * Math.max(0, cs)) - 0.3 * Math.max(0, sn) * Math.max(0, cs)), c = Math.cos(th), q = Math.sin(th);   // הרגל שמאחור עומדת על הבהונות, והנוחתת - על העקב
          P[i] = x; P[i + 1] = 0.06 + (y - 0.06) * c - (z - 0.1) * q + up * Math.max(0, cs) + (th > 0 ? 0 : 0.02 * -th); P[i + 2] = 0.1 + (z - 0.1) * c + (y - 0.06) * q + A * sn;
        } else if (e.cloth) { const N = e.Nb && e.g.attributes.normal.array;
          const dz = (x, y, z) => { let d = 0; if (y < 1.15) { const w = Math.min(1, (1.15 - y) / 1.05), l = ss(-0.11, 0.11, x), kb = 0.15 * ss(1.1, 0.62, y) * ss(0.12, 0.5, y); for (let s = 1; s >= -1; s -= 2) { const r = s * A * s0 * w * (s * s0 < 0 ? 0.86 + 0.14 * k : 0.86) + kb * a * Math.max(0, s * c0), f = r > 0 ? 0.22 + 0.78 * ss(-0.12, 0.1, z) : 0.22 + 0.78 * ss(-0.12, 0.1, -z); d += (s > 0 ? l : 1 - l) * r * f; } } const ax = Math.abs(x); if (y > 0.8 && y < 1.68 && ax > 0.22) d -= (x > 0 ? 1 : -1) * arm * (1.68 - y) / 0.8 * ss(0.22, 0.29, ax); return d; };
          for (let i = 0; i < n; i += 3) { const x = B[i], y = B[i + 1], z = B[i + 2]; if (y > 1.71 || y > 1.18 && x < 0.19 && x > -0.19) continue;   // (החזה והכתפיים אינם זזים)
            const d = dz(x, y, z); P[i] = x; P[i + 1] = y + (y < 1.15 ? 0.3 * d * d * Math.min(1, (1.15 - y) / 1.05) : 0); P[i + 2] = z + d;
            if (N) { const h = 0.02, fx = (dz(x + h, y, z) - d) / h, fy = (dz(x, y + h, z) - d) / h, fz = (dz(x, y, z + h) - d) / h, nz = e.Nb[i + 2] / Math.max(0.3, 1 + fz), nx = e.Nb[i] - fx * nz, ny = e.Nb[i + 1] - fy * nz, l = Math.hypot(nx, ny, nz) || 1; N[i] = nx / l; N[i + 1] = ny / l; N[i + 2] = nz / l; } }
          if (e.yd) for (const i of e.yd) { P[i] = B[i]; P[i + 1] = B[i + 1]; P[i + 2] = B[i + 2] - arm * (1.68 - B[i + 1]) / 0.8; }
          if (N) e.g.attributes.normal.needsUpdate = true;
        } else for (let i = 0; i < n; i += 3) { P[i + 2] = B[i + 2] - (B[i] > 0 ? 1 : -1) * arm * (1.68 - B[i + 1]) / 0.8; }
        e.g.attributes.position.needsUpdate = true; }
    };
    return { set, parts: L };
  }
  // ===== WALK_GAIT_800 END
