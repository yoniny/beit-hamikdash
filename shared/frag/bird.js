    // HOUSES: sheni
    // ===== BIRD_702: עוף הקרבן - תור. גוף חלק מן הזנב ועד הצוואר, ראש, מקור, עיניים ורגליים, ונוצות ממש בכנפיים ובזנב.
    // המראה: תור גדול - ״משיזהיבו - שיהא כנפי גופן גדולים ואדומים ומזהיבים כזהב״ (רש״י חולין כב:; 2184:1121). הצורה, המידות והגוונים - בחירת מודל,
    // לפי תור מצוי: 28 ס״מ, נוצות הכנף זהובות־אדמדמות ובמרכזן כתם כהה, פסים שחורים ולבנים בצד הצוואר, רגליים אדומות.
    // המידות בס״מ של העוף, סביב מרכז גופו: +z אל הראש, +y אל הגב, +x לשמאלו.
    //   tm_bird(o) -> { g, neck(P, k, open), up, skull, wing: {1: שמאל, -1: ימין}, arm, leg: {1, -1}, tail, blink(u) }
    //   neck(P, k, open): P - נקודות הציר מן החזה ועד בסיס הראש [x, y, z, רוחב, גובה]; k - מקום המליקה (מספר נקודה, אפשר שבר); open - כמה נפתח החתך (רדיאנים).
    //   מה שמעבר לחתך - קבוצה לעצמה (up), שצירה בצד הגרון: בחטאת הראש נשאר מחובר שם ונפתח רק מצד העורף; בעולה (״ומבדיל״) הקבוצה כולה נפרדת
    const tm_bird = (() => {
      const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
      const lin = (h) => { const c = new Color(h); return [c.r, c.g, c.b]; }, mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
      const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
      const C = { back: lin(0x9a8674), rump: lin(0x868a93), breast: lin(0xc49c94), belly: lin(0xeae2dc), neck: lin(0xb39c9a), head: lin(0x9aa3b1), crown: lin(0x8b96a8), black: lin(0x17161a), white: lin(0xf1eeea),
        rufous: lin(0xc07a40), gold: lin(0xdba862), core: lin(0x3a271c), prim: lin(0x54493f), primE: lin(0xa08c78), tail: lin(0x56504e), tailD: lin(0x26242a), blood: lin(0x5a0a08) };
      const M = 22, SEG = 5;
      const spline = (P) => {   // קטמול־רום, SEG דגימות לכל קטע
        const out = [], N = P.length - 1;
        for (let i = 0; i <= N * SEG; i++) {
          const k = Math.min(N - 1, Math.floor(i / SEG)), u = i / SEG - k, a = P[Math.max(0, k - 1)], b = P[k], c = P[k + 1], d = P[Math.min(N, k + 2)], r = [];
          for (let q = 0; q < 6; q++) r.push(0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u * u * u));
          out.push(r);
        }
        return out;
      };
      const frames = (Q) => {   // לכל טבעת: מקום, כיוון, ״למעלה״ - מועבר לאורך הציר בלי פיתול
        const F = []; let up = new Vector3(0, 1, 0);
        for (let i = 0; i < Q.length; i++) {
          const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], t = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
          up = up.clone().addScaledVector(t, -up.dot(t)).normalize();
          F.push({ p: new Vector3(Q[i][0], Q[i][1], Q[i][2]), t, up, sd: new Vector3().crossVectors(up, t), w: Q[i][3], hu: Q[i][4], hd: Q[i][5] });
        }
        return F;
      };
      // משטח סביב הטבעות F[a..b]; org - ראשית; colFn - הצבע
      const loft = (geo, F, a, b, colFn, org) => {
        const n = b - a + 1; let P = geo.attributes.position;
        if (!P || P.count !== n * M) {
          for (const k of ["position", "color", "normal"]) geo.setAttribute(k, new Float32BufferAttribute(new Float32Array(n * M * 3), 3));
          const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const q = i * M + j, r = i * M + (j + 1) % M; ix.push(q, r, q + M, r, r + M, q + M); }
          geo.setIndex(ix); P = geo.attributes.position; geo.userData.col = false;
        }
        const col = geo.attributes.color, v = new Vector3();
        for (let i = 0; i < n; i++) {
          const f = F[a + i];
          for (let j = 0; j < M; j++) {
            const an = (j / M) * Math.PI * 2, x = Math.cos(an), y = Math.sin(an);
            v.copy(f.p).addScaledVector(f.sd, x * f.w).addScaledVector(f.up, y * (y > 0 ? f.hu : f.hd));
            if (org) v.sub(org);
            P.setXYZ(i * M + j, v.x, v.y, v.z);
            if (!geo.userData.col) { const c = colFn(a + i, x, y, v, j), k = 0.91 + 0.18 * hash(a + i, j * 3.1); col.setXYZ(i * M + j, c[0] * k, c[1] * k, c[2] * k); }
          }
        }
        if (!geo.userData.col) { geo.userData.col = true; col.needsUpdate = true; }
        P.needsUpdate = true; geo.computeVertexNormals(); geo.attributes.normal.needsUpdate = true; geo.computeBoundingSphere();
      };
      // ---------- נוצה: עלה דק וקמור, קצהו עגול; המרכז בצבע אחד (c0), השפה בצבע שני (c1) והקצה בשלישי (c2). b - הבסיס, d - הכיוון, n - פניה
      const US = [0, 0.3, 0.58, 0.76, 0.88, 0.96, 1], XS = [-1, -0.56, -0.44, 0, 0.44, 0.56, 1];
      const feather = (B, b, d, n0, len, w, c0, c1, c2, curl) => {
        d = d.clone().normalize(); const n = n0.clone().addScaledVector(d, -n0.dot(d)).normalize(), s = new Vector3().crossVectors(n, d), i0 = B.p.length / 3, k = 0.88 + 0.24 * hash(i0, len), W = XS.length;
        US.forEach((u) => {
          const ww = w * (u < 0.6 ? lerp(0.5, 1, ss(0, 0.5, u)) : Math.sqrt(Math.max(0.0004, 1 - ((u - 0.6) / 0.4) ** 2.4))), cu = (curl || 0.02) * u * u;
          for (const j of XS) {
            const x = j * ww, y = -0.18 * ww * j * j - cu * len;
            B.p.push(b.x + d.x * u * len + s.x * x + n.x * y, b.y + d.y * u * len + s.y * x + n.y * y, b.z + d.z * u * len + s.z * x + n.z * y);
            const nn = n.clone().addScaledVector(s, 0.36 * j).addScaledVector(d, 0.12 + 2 * cu).normalize(); B.n.push(nn.x, nn.y, nn.z);
            const c = mix(mix(c0, c1, Math.abs(j) > 0.5 ? 1 : 0), c2, ss(0.66, 0.78, u)); B.c.push(c[0] * k, c[1] * k, c[2] * k);
          }
        });
        for (let i = 0; i < US.length - 1; i++) for (let j = 0; j < W - 1; j++) { const a = i0 + i * W + j; B.i.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
      };
      const bag = () => ({ p: [], n: [], c: [], i: [] });
      const done = (B) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new Float32BufferAttribute(B.n, 3)); g.setAttribute("color", new Float32BufferAttribute(B.c, 3)); g.setIndex(B.i); return g; };
      const flip = (g0) => { const g = g0.clone(), p = g.attributes.position, n = g.attributes.normal, ix = g.index.array; for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); } for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } return g; };
      // ---------- כנף מקופלת, במסגרת שלה: קצה הכתף ב־0, אורכה אל -z, פניה החיצוניים אל +x (לכנף השמאלית), שפתה העליונה אל +y
      const wingG = {};
      const wingGeo = (sd) => {
        if (wingG[sd]) return wingG[sd];
        if (sd < 0) return (wingG[sd] = flip(wingGeo(1)));
        const B = bag(), X = (y, z) => 0.62 - 0.12 * y * y * (y > 0 ? 1 : 0.55) * ss(-12, -1, z) - 0.5 * ss(-0.9, 0.9, z), nr = (y, z) => new Vector3(1, 0.34 * y, 0.5 * ss(-1.4, 0.8, z)).normalize();
        const put = (y, z, dy, len, w, lift, c0, c1, c2) => feather(B, new Vector3(X(y, z) + lift, y, z), new Vector3(-0.02, dy, -1), nr(y, z), len, w, c0, c1, c2, 0.015);
        for (let i = 0; i < 9; i++) { const u = i / 8; put(lerp(-1.35, 0.35, u), lerp(-3.4, -4.8, u), lerp(0.06, 0.03, u), lerp(7.0, 11.4, u), 0.6, -0.46 + 0.03 * i, C.prim, C.primE, C.prim); }   // האברות הארוכות
        for (let i = 0; i < 8; i++) { const u = i / 7; put(lerp(-1.75, 1.25, u), lerp(-2.4, -3.2, u), 0.05, lerp(5.0, 7.0, u), 0.78, -0.2 + 0.028 * i, C.prim, mix(C.primE, C.rufous, 0.5), C.primE); }
        // שורות הכיסוי - זהובות־אדמדמות, ובמרכז כל נוצה כתם כהה
        [[-3.0, 8, 3.2, 0.84, 0.05], [-1.9, 8, 2.7, 0.78, 0.13], [-0.95, 7, 2.2, 0.7, 0.2], [-0.15, 6, 1.75, 0.62, 0.25], [0.5, 5, 1.35, 0.54, 0.27]].forEach(([z, n, len, w, lift], r) => {
          for (let i = 0; i < n; i++) { const u = i / (n - 1); put(lerp(-1.8 + 0.18 * r, 1.65 - 0.22 * r, u), z - 0.55 * Math.abs(u - 0.5) - 0.3 * hash(r, i), 0.12 * (0.5 - u), len * (0.92 + 0.16 * hash(i, r)), w, lift + 0.01 * i, mix(C.core, C.rufous, 0.12 * r), mix(C.gold, C.rufous, 0.35 * hash(i + 3, r)), C.gold); }
        });
        for (let i = 0; i < 7; i++) { const u = i / 6; put(lerp(0.9, 1.75, u), lerp(-0.1, -3.4, u), -0.02, lerp(2.0, 3.4, u), 0.66, 0.31 - 0.028 * i, mix(C.core, C.rufous, 0.35), C.gold, C.gold); }   // נוצות הכתף
        // שורש הכנף: גוש קטן מתחת לנוצות, שהכנף לא תיראה חלולה מלפנים
        const s = new SphereGeometry(1, 12, 8).scale(0.42, 1.35, 1.7).translate(0.12, -0.05, -1.3), i0 = B.p.length / 3, sp = s.attributes.position, sn = s.attributes.normal;
        for (let i = 0; i < sp.count; i++) { B.p.push(sp.getX(i), sp.getY(i), sp.getZ(i)); B.n.push(sn.getX(i), sn.getY(i), sn.getZ(i)); const c = mix(C.gold, C.rufous, 0.5); B.c.push(c[0], c[1], c[2]); } for (const q of s.index.array) B.i.push(i0 + q);
        return (wingG[sd] = done(B));
      };
      const CACHE = {};
      const tailGeo = () => { const B = bag(); for (let q = 0; q < 12; q++) { const s = q % 2 ? 1 : -1, k = Math.floor(q / 2), a = s * (0.015 + 0.04 * k); feather(B, new Vector3(s * 0.13 * k, 0.5 - 0.07 * k, -5.0), new Vector3(Math.sin(a), -0.04, -Math.cos(a)), new Vector3(0, 1, 0), 10.2 - 0.18 * k, 0.76, k ? C.tailD : C.tail, k ? C.tailD : C.tail, k ? C.white : C.tail, 0.025); } return done(B); };
      // רצועת הכנף שבין הכתף ליד (הזרוע של הכנף), כשהכנף נמשכת הצדה: שלוש שורות של נוצות קצרות לאורך +x
      const armGeo = () => { const B = bag(); for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const a = lerp(2.75, 0.45, i / 6), rx = 2.66 + 0.05 * r - 0.012 * i, ry = 2.36 + 0.05 * r - 0.012 * i; feather(B, new Vector3(rx * Math.cos(a), ry * Math.sin(a), 0.7 - 0.62 * r), new Vector3(rx * Math.sin(a), -ry * Math.cos(a), -0.9), new Vector3(Math.cos(a) / rx, Math.sin(a) / ry, 0.05), 1.65, 0.6, mix(C.core, C.rufous, 0.25), C.gold, C.gold, 0.1); } return done(B); };
      const legG = () => {   // מן העקב (הנוצות) אל כף הרגל: שלוש אצבעות לפנים ואחת לאחור
        const P = [], T = (a, b, r0, r1) => { const d = new Vector3().subVectors(b, a), l = d.length(); P.push(new CylinderGeometry(r1, r0, l, 8, 1).translate(0, l / 2, 0).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize())).translate(a.x, a.y, a.z)); };
        const A = new Vector3(0, -2.5, 0); T(new Vector3(0, 0.6, 0), A, 0.22, 0.16); P.push(new SphereGeometry(0.2, 8, 6).translate(A.x, A.y, A.z));
        for (const [an, l] of [[-0.42, 1.5], [0, 1.85], [0.42, 1.5], [Math.PI, 1.0]]) { const d = new Vector3(Math.sin(an), 0, Math.cos(an)), B1 = A.clone().addScaledVector(d, l * 0.55).add(new Vector3(0, -0.12, 0)), C1 = A.clone().addScaledVector(d, l * 0.95).add(new Vector3(0, -0.5, 0)); T(A, B1, 0.14, 0.12); T(B1, C1, 0.12, 0.08); T(C1, C1.clone().addScaledVector(d, 0.2).add(new Vector3(0, -0.22, 0)), 0.07, 0.012); }
        return mergeGeometries(P);
      };
      // הראש: במסגרת שלו - בסיס הראש ב־0, המקור אל +z, קדקודו אל +y
      const SK = [[0, 0, -0.35, 0.86, 0.84], [0, 0.02, 0.15, 0.98, 0.98], [0, 0.04, 0.75, 1.06, 1.08], [0, 0.02, 1.35, 0.97, 1.02], [0, -0.06, 1.85, 0.7, 0.76], [0, -0.16, 2.2, 0.36, 0.4], [0, -0.2, 2.36, 0.1, 0.1]].map((q) => q.concat(q[4]));
      // ---------- האחיזות (57-chatat.js): C, f, u - מקום מרכז הגוף, כיוון הראש וכיוון הגב במסגרת של כף היד (shared/frag/hand.js: האצבעות אל -y, הכף אל -z,
      // האגודל ביד ימין אל +x); neck - הצוואר המתוח, rest - הצוואר לפני שנמתח; wing, leg, arm - הכנפיים, הרגליים ורצועת הכנף שעל הגב
      const HOLD = {
        // הלשון הראשונה - רש״י זבחים סד: (2191:3108): ״גוף העוף על כפו מבפנים, ומכניס שני רגליה בין אצבע קטנה זרת לקמיצה, ושני גפיה בין אמה לאצבע״;
        // (2191:3109): ״שמכניס הצואר בין אצבע לגודל, נמצא הגרון לצד גודלו, ומותחו על גודלו, והעורף מלמעלה, ומולק״. יד ימין לבדה
        in: { sd: -1, C: [-0.012, -0.08, -0.052], f: [1, 0, 0], u: [0, 0, -1], cut: 2.4,
          neck: [[0.12, -0.05, 3.85, 1.6, 1.4], [0.3, -0.62, 4.85, 1.08, 1.0], [0.42, -1.2, 5.7, 0.88, 0.84], [0.46, -1.62, 6.55, 0.82, 0.78], [0.46, -2.45, 7.35, 0.82, 0.78], [0.46, -3.35, 7.75, 0.86, 0.82]], nod: 0.12,
          rest: [[0.12, 0.45, 3.9, 1.7, 1.6], [0.2, 1.35, 4.8, 1.3, 1.3], [0.25, 2.4, 5.3, 1.05, 1.05], [0.25, 3.3, 5.5, 0.92, 0.92], [0.25, 3.85, 5.55, 0.9, 0.88], [0.25, 4.3, 5.6, 0.88, 0.86]], nodR: 1.0,
          wing: { 1: { p: [2.7, -0.1, 3.4], L: [0.9, 0.42, -0.1], N: [-0.1, 0.25, 0.95] }, "-1": { p: [2.6, 0.5, 2.85], L: [0.86, 0.52, -0.05], N: [0.1, 0.2, -0.95] } },
          leg: { 1: { p: [1.0, -2.1, -1.0], D: [1, -0.22, 0], T: [0, -0.5, 0.4] }, "-1": { p: [0.6, -2.2, -1.45], D: [1, -0.3, 0], T: [0.1, -0.5, -0.3] } }, arm: [0, 0.02, 2.25] },
        // הלשון השנייה, ״ציפרא מלבר״ - רמב״ם פירוש המשנה זבחים ו, ד (579:73): ״מידו השמאלית והכנפים בין שתי האצבעות האחרות והעוף על גב ידו לא שיהיה בפנים על הכף״;
        // ברטנורא (639:237): ״ופניו של עוף לצד גב ידו שיהיה הערף למעלה, ומותח צוארו הגרון על רחב של שתי אצבעותיו אצבע ואמה״. וציפורן האצבע של ימין מולקת
        out: { sd: 1, C: [0.036, -0.12, 0.0395], f: [-1, 0, 0], u: [0, 0, 1], cut: 2.4,
          neck: [[0, -0.1, 3.8, 1.6, 1.4], [0, -0.75, 4.6, 1.08, 1.05], [0, -1.2, 5.4, 0.88, 0.84], [0, -1.4, 6.3, 0.82, 0.78], [0, -1.95, 7.25, 0.82, 0.78], [0, -2.95, 7.85, 0.86, 0.82]], nod: 0.12,
          rest: [[0, 0.45, 3.9, 1.7, 1.6], [0, 1.35, 4.8, 1.3, 1.3], [0, 2.4, 5.3, 1.05, 1.05], [0, 3.3, 5.5, 0.92, 0.92], [0, 3.85, 5.55, 0.9, 0.88], [0, 4.3, 5.6, 0.88, 0.86]], nodR: 1.0,
          wing: { 1: { p: [1.7, -1.3, 4.9], L: [0.85, -0.45, -0.05], N: [0.05, 0.25, 0.95] }, "-1": { p: [1.7, -0.8, 4.35], L: [0.88, -0.35, -0.02], N: [0.05, 0.2, -0.95] } },
          leg: { 1: { p: [0.9, -2.0, 0.3], D: [0.75, -0.65, 0.2], T: [0.3, -0.5, 0.4] }, "-1": { p: [0.3, -2.0, 0.0], D: [0.8, -0.6, 0.25], T: [0.3, -0.5, -0.4] } }, arm: [0, 0.02, 2.25] },
        // אחרי המליקה, בעולת העוף: הגוף מונח בכף שמאל, צוארו לפנים
        cup: { sd: 1, C: [0.002, -0.088, -0.052], f: [0.12, -1, 0], u: [0, 0, -1], cut: 2.4,
          neck: [[0, 0.05, 3.8, 1.6, 1.45], [0, 0.0, 4.7, 1.08, 1.05], [0, -0.1, 5.5, 0.88, 0.84], [0, -0.25, 6.2, 0.82, 0.78], [0, -0.6, 6.9, 0.82, 0.78], [0, -1.2, 7.4, 0.86, 0.82]], nod: 0.3,
          wing: { 1: { p: [2.5, 0.5, 2.35], L: [0.05, -0.02, -1], N: [1, 0.15, 0] }, "-1": { p: [-2.5, 0.5, 2.35], L: [-0.05, -0.02, -1], N: [-1, 0.15, 0] } },
          leg: { 1: { p: [0.9, -1.9, -1.6], D: [0.2, -0.3, -1], T: [0, -1, 0.2] }, "-1": { p: [-0.9, -1.9, -1.6], D: [-0.2, -0.3, -1], T: [0, -1, 0.2] } } }
      };
      // על גבו בכף שמאל - כשמוציאים את המוראה מחזהו
      HOLD.cupB = Object.assign({}, HOLD.cup, { C: [0.002, -0.088, -0.05], u: [0, 0, 1], leg: { 1: { p: [0.9, -1.9, -1.6], D: [0.15, -0.1, -1], T: [0, -1, -0.3] }, "-1": { p: [-0.9, -1.9, -1.6], D: [-0.15, -0.1, -1], T: [0, -1, -0.3] } } });
      const TR = [[0, 0.6, -6.0, 0.7, 0.3, 0.36], [0, 0.45, -5.1, 1.5, 0.75, 0.95], [0, 0.2, -3.9, 2.15, 1.5, 1.6], [0, 0.02, -2.3, 2.65, 2.15, 2.2], [0, 0, -0.5, 2.85, 2.45, 2.4], [0, 0.03, 1.2, 2.8, 2.45, 2.35], [0, 0.1, 2.7, 2.35, 2.1, 2.05]], IT = (TR.length - 1) * SEG;
      const make = (o = {}) => {
        if (!CACHE.mV) {
          const S = (c, r) => new MeshStandardMaterial({ color: c, roughness: r });
          Object.assign(CACHE, { mV: new MeshStandardMaterial({ vertexColors: true, roughness: 0.84, side: DoubleSide }), mS: new MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), mE: S(0xd9742a, 0.22), mP: S(0x08080a, 0.1), mR: S(0xa8504a, 0.6), mB: S(0x514a4c, 0.42), mL: S(0xa8483e, 0.55), mBl: S(0x5a0c0a, 0.26),
            leg: legG(), tail: tailGeo(), arm: armGeo(), eye: new SphereGeometry(0.2, 14, 10), ring: new TorusGeometry(0.215, 0.05, 6, 18), pup: new SphereGeometry(0.125, 12, 8), cap: new CircleGeometry(1, 20), join: new SphereGeometry(0.84, 16, 12).translate(0, 0, -0.06), mJ: S(0x9f9aa4, 0.82),
            beak: mergeGeometries([new ConeGeometry(0.19, 1.5, 10).rotateX(Math.PI / 2 + 0.06).translate(0, -0.2, 2.75), new SphereGeometry(1, 10, 8).scale(0.19, 0.13, 0.3).translate(0, -0.08, 2.25), new SphereGeometry(1, 10, 8).scale(0.2, 0.16, 0.3).translate(0, -0.22, 2.2)]) });
          const g = new BufferGeometry(), F = frames(spline(SK)); loft(g, F, 0, F.length - 1, (i, x, y) => { const u = i / (F.length - 1); let c = mix(C.head, C.crown, ss(0.3, 0.9, y)); c = mix(c, C.breast, 0.55 * ss(0.1, -0.5, y)); return mix(c, C.belly, 0.5 * ss(0.5, 0.75, u) * ss(-0.2, -0.7, y)); }); CACHE.skull = g;
        }
        const K = CACHE, mk = (geo, m, par) => { const q = new Mesh(geo, m); q.castShadow = true; q.receiveShadow = true; q.userData.noPick = true; par.add(q); return q; };
        const g = new Group(), up = new Group(), skull = new Group(); g.name = "bird"; g.add(up); up.add(skull);
        const gB = new BufferGeometry(), gU = new BufferGeometry(), mBl = o.blood || K.mBl;
        const api = { g, up, skull, body: mk(gB, K.mS, g), nape: mk(gU, K.mS, up), tail: mk(K.tail, K.mV, g), capB: mk(K.cap, mBl, g), capU: mk(K.cap, mBl, up), wing: {}, leg: {}, arm: mk(K.arm, K.mV, g), open: 0 };
        api.capB.visible = api.capU.visible = false; api.arm.visible = false;
        mk(K.skull, K.mS, skull); mk(K.beak, K.mB, skull); mk(K.join, K.mJ, skull);
        for (const s of [1, -1]) {
          const e = new Group(); e.position.set(s * 0.93, 0.24, 1.12); e.rotation.y = s * 1.3; mk(K.eye, K.mE, e); mk(K.ring, K.mR, e).position.z = 0.09; mk(K.pup, K.mP, e).position.z = 0.098; skull.add(e);
          const w = new Group(); mk(wingGeo(s), K.mV, w); g.add(w); api.wing[s] = w;
          const l = new Group(); mk(K.leg, K.mL, l); g.add(l); api.leg[s] = l;
        }
        // הצבע: הגב חום, העכוז כחלחל, החזה ורדרד, הבטן בהירה, הצוואר ורדרד־אפור; ובצד הצוואר - פסים שחורים ולבנים
        const colOf = (ic, n) => (i, x, y) => {
          const q = i / SEG, zz = q < 6 ? lerp(TR[Math.floor(q)][2], TR[Math.min(6, Math.floor(q) + 1)][2], q % 1) : 3;
          let c = mix(C.rump, C.back, ss(-4.6, -2.0, zz)); c = mix(c, mix(C.belly, C.breast, ss(-2.4, 1.6, zz)), ss(0.3, -0.3, y));
          if (i > IT) { c = mix(c, mix(y > 0 ? mix(C.neck, C.head, 0.5 * y) : C.breast, C.breast, 0.15), ss(IT, IT + 5, i)); const e = ic - i; if (e > 1 && e < 8 && Math.abs(x) > 0.62 && y > -0.42) c = e % 2 ? C.black : C.white; else c = mix(c, mix(C.head, C.breast, 0.55 * ss(0.1, -0.5, y)), ss(8, 0, n - i)); }
          return c;
        };
        const PV = new Vector3(), m4 = new Matrix4(); let last = "";
        api.neck = (P, k, open, nod, look) => {
          const key = P.map((q) => q.map((v) => v.toFixed(3)).join()).join("|") + "|" + k + "|" + (nod || 0);
          if (key !== last) {
            last = key; const N = P.map((q) => (q.length > 5 ? q : q.concat(q[4]))), F = frames(spline(TR.concat(N))), n = F.length - 1, ic = Math.round((TR.length + k) * SEG), f = F[ic], e = F[n];
            PV.copy(f.p).addScaledVector(f.up, -f.hd);   // הציר - בצד הגרון
            loft(gB, F, 0, ic, colOf(ic, n)); loft(gU, F, ic, n, colOf(ic, n), PV); up.position.copy(PV);
            m4.makeBasis(e.sd, e.up, e.t); skull.quaternion.setFromRotationMatrix(m4); if (nod) skull.rotateX(nod); api.sq = skull.quaternion.clone(); api.look = null; skull.position.copy(e.p).sub(PV);
            m4.makeBasis(f.sd, f.up, f.t); api.capB.quaternion.setFromRotationMatrix(m4); api.capB.position.copy(f.p).addScaledVector(f.t, 0.004); api.capB.scale.set(f.w * 0.97, (f.hu + f.hd) * 0.485, 1);
            m4.makeBasis(f.sd.clone().negate(), f.up, f.t.clone().negate()); api.capU.quaternion.setFromRotationMatrix(m4); api.capU.position.copy(f.p).sub(PV).addScaledVector(f.t, -0.004); api.capU.scale.copy(api.capB.scale);
            api.cut = { p: f.p.clone(), t: f.t.clone(), up: f.up.clone(), sd: f.sd.clone(), w: f.w, h: f.hu, hd: f.hd }; api.ax = f.sd.clone(); api.PV = PV.clone();
          }
          if (look !== api.look) { api.look = look; skull.rotation.set(0, 0, 0); skull.quaternion.copy(api.sq); if (look) skull.rotateY(look); }
          api.open = open || 0; up.quaternion.setFromAxisAngle(api.ax, api.open); api.capB.visible = api.capU.visible = api.open > 0.02;
        };
        // כנף: p - שורשה, L - כיוונה מן השורש אל הקצה, N - פניה החיצוניים. רגל: p - שורשה, D - כיוונה אל כף הרגל, T - כיוון האצבעות
        const _l = new Vector3(), _n = new Vector3(), _x = new Vector3(), _y = new Vector3(), _z = new Vector3();
        api.wingTo = (s, p, Lv, Nv) => { _l.set(...Lv).normalize(); _n.set(...Nv); _n.addScaledVector(_l, -_n.dot(_l)).normalize(); _x.copy(_n).multiplyScalar(s); _z.copy(_l).negate(); _y.crossVectors(_z, _x); api.wing[s].position.set(...p); api.wing[s].quaternion.setFromRotationMatrix(m4.makeBasis(_x, _y, _z)); };
        api.legTo = (s, p, Dv, Tv) => { _y.set(...Dv).normalize().negate(); _z.set(...Tv); _z.addScaledVector(_y, -_z.dot(_y)).normalize(); _x.crossVectors(_y, _z); api.leg[s].position.set(...p); api.leg[s].quaternion.setFromRotationMatrix(m4.makeBasis(_x, _y, _z)); };
        api.folded = () => { for (const s of [1, -1]) { api.wing[s].position.set(s * 2.5, 0.5, 2.35); api.wing[s].rotation.set(0.03, s * 0.1, s * 0.14); api.leg[s].position.set(s, -2.1, -0.6); api.leg[s].rotation.set(0, 0, 0); } api.arm.visible = false; };
        api.blink = (u) => { for (const e of skull.children) if (e.isGroup) e.scale.y = Math.max(0.12, 1 - u); };
        // העוף ביד: המטריצה של העוף במסגרת של פרק היד (KK.handWr), והכנפיים, הרגליים והרצועה כבאחיזה h (0..1 - מן הכנפיים המקופלות אל האחיזה)
        api.scale = 0.0125 * (o.FS || 1);
        api.grip = (H, out) => { const f = new Vector3(...H.f).normalize(), u = new Vector3(...H.u); u.addScaledVector(f, -u.dot(f)).normalize(); const x = new Vector3().crossVectors(u, f), k = 0.0125, FS = o.FS || 1;
          const m = (out || new Matrix4()).makeBasis(x, u, f); m.scale(new Vector3(k, k, k)); m.setPosition(H.C[0], H.C[1], H.C[2]); return m.premultiply(new Matrix4().makeRotationY(H.sd * 0.95)).premultiply(new Matrix4().makeScale(FS, FS, FS)); };
        api.limbs = (H) => { for (const s of [1, -1]) { const w = H.wing[s], l = H.leg[s]; api.wingTo(s, w.p, w.L, w.N); api.legTo(s, l.p, l.D, l.T); } api.arm.visible = !!H.arm; if (H.arm) api.arm.position.set(...H.arm); };
        api.limbsMix = (A, B, u) => { const e = u * u * (3 - 2 * u), m = (a, b) => a.map((v, i) => lerp(v, b[i], e)); for (const s of [1, -1]) { const a = A.wing[s], b = B.wing[s], c = A.leg[s], d = B.leg[s]; api.wingTo(s, m(a.p, b.p), m(a.L, b.L), m(a.N, b.N)); api.legTo(s, m(c.p, d.p), m(c.D, d.D), m(c.T, d.T)); } const h = e < 0.5 ? A : B; api.arm.visible = !!h.arm; if (h.arm) api.arm.position.set(...h.arm); };
        // הצוואר: u - בין המנוחה (0) למתיחה (1); e - בין האחיזה A לאחיזה B; open - פתיחת החתך; lk - מבט הראש לצדדים כשהעוף חי
        api.pose = (A, B, e, u, open, lk) => {
          const w = u * u * (3 - 2 * u), at = (H, i, j) => lerp((H.rest || H.neck)[i][j], H.neck[i][j], w), nd = (H) => lerp(H.nodR != null ? H.nodR : H.nod, H.nod, w), k = e > 0 ? e * e * (3 - 2 * e) : 0;
          api.neck(A.neck.map((q, i) => q.map((_, j) => (k ? lerp(at(A, i, j), at(B, i, j), k) : at(A, i, j)))), A.cut, open || 0, k ? lerp(nd(A), nd(B), k) : nd(A), (lk || 0) * (1 - w));
        };
        return api;
      };
      make.HOLD = HOLD;
      // BIRD_STILL_702: עוף של רקע, שאינו זז (הגוזלות שמאחורי סלי הביכורים): כל חלקיו גוף אחד בחומר אחד. b - עוף שכבר הועמד; מחזירה { geo, mat }, במידות ובמסגרת של העוף (ס״מ)
      make.still = (b) => {
        b.g.updateMatrixWorld(true); const inv = b.g.matrixWorld.clone().invert(), out = [];
        b.g.traverse((q) => {
          if (!q.isMesh) return; for (let p = q; p && p !== b.g; p = p.parent) if (!p.visible) return;
          const g = q.geometry.index ? q.geometry.toNonIndexed() : q.geometry.clone(), n = g.attributes.position.count, k = q.material.color, src = q.material.vertexColors ? g.attributes.color : null, c = new Float32Array(n * 3), h = new BufferGeometry();
          g.applyMatrix4(new Matrix4().multiplyMatrices(inv, q.matrixWorld));
          for (let i = 0; i < n; i++) { c[i * 3] = k.r * (src ? src.getX(i) : 1); c[i * 3 + 1] = k.g * (src ? src.getY(i) : 1); c[i * 3 + 2] = k.b * (src ? src.getZ(i) : 1); }
          h.setAttribute("position", g.attributes.position); h.setAttribute("normal", g.attributes.normal); h.setAttribute("color", new Float32BufferAttribute(c, 3)); out.push(h);
        });
        return { geo: mergeGeometries(out), mat: CACHE.mV };
      };
      return make;
    })();
