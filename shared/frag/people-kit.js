  // ===== PEOPLE_KIT_204 BEGIN - THE SANHEDRIN'S FIGURES (one text, the same in both houses' 30-courts.js; tools204/people_204.py).
  // The user, 12.11.2026 01:41: "תעשה סנהדרין בשתי הבתים, הגוף אותו גוף רק יושב, [כעין] שמלה שחורה כזאת וכיפה, זקן לבן לכולם, חוץ
  // מהשורה היותר חיצונית ... בעצם הזקנים הכי בפנים לבן, האמצעי אפור והעליון שחור חום"; 01:42: "אלו שמולם בלי זקן בכלל. אבל צורה
  // חרדית כזאת, אבל לא חרדית קלאסית. רק בנראות של הפרצוף." He was told (01:46): in the model the seventy-one sit in ONE row and
  // the three inner rows are the students (Sanhedrin 4:4), so the beards' colours go ALONG the judges' row by the nearness to the
  // Nasi - "ושאר השבעים יושבין לפניו כפי שניהם וכפי מעלתם" (the Rambam, Sanhedrin 1:3; qa/fs/LIB_1111.md) - white by him, grey
  // further, black-brown at the row's two ends; the students - no beard, a kippah and peyot; the two scribes stand, grey-bearded.
  // THE BODY is the lottery's priest's (the Second House's 55-payis.js, PAYIS_FIGURE4: the head, the face, the beard - one body -
  // and the robe's breadth at each height), sitting, in a black robe and a kippah, with far fewer faces: the figures are small
  // (seventy-one in one row in the hall) and many, so every part is one InstancedMesh, and from afar a plain figure stands in.
  // tm_people(ctx).crowd(parent, pts, o): pts [[x, z, yaw] ...] in the parent's frame (yaw 0: the face to +z); o = { y, s (the
  // scale: figure units to amot), pose "bench" | "ground" | "stand", seat (the bench's height, amot), kind "judge" | "student" |
  // "scribe", tone (i) => 0 white | 1 grey | 2 black-brown, big (the index of the one a little larger), fwd (amot forward, to the
  // bench's front edge), name, shadow }.
  // MODEL CHOICES: the figures' size, their faces, the robe, the scribes' tablets, the beards' colours and lengths.
  // PEOPLE_KIT_205 (12.11.2026 12:11, the user: "הכל נהיה איטי בטירוף"): measured against 2.0.3 - the 700 full figures were drawn
  // (and cast shadows) from 150 amot, under closed roofs too: +160,000 to +350,000 triangles in every view inside the courts.
  // Now THREE levels by the eye's distance from the crowd: full (within ~22 amot), plain (~300 triangles: the same robe, head, face,
  // beard and kippah - to ~120 amot), a peg beyond; no figure casts a shadow; the full figure itself has fewer faces.
  function tm_people(ctx) {
    if (ctx.__tmPeople) return ctx.__tmPeople;
    const TAU = Math.PI * 2;
    const rnd = (() => { let q = 20261113; return () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; }; })();   // a fixed sequence
    const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const spl = (tab, x) => {
      let i = 0;
      while (i < tab.length - 2 && x > tab[i + 1][0]) i++;
      const p0 = tab[Math.max(0, i - 1)], p1 = tab[i], p2 = tab[i + 1], p3 = tab[Math.min(tab.length - 1, i + 2)];
      const d = p2[0] - p1[0], t = Math.max(0, Math.min(1, (x - p1[0]) / d));
      const m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * d, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * d, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[1] + (t3 - t2) * m2;
    };
    // a surface P(u, v) - u goes round (`open`: a strip, not closed), v goes along - with uv, a shade per vertex (o.c) and smooth normals
    const surf = (nu, nv, fn, open) => {
      const pos = [], uv = [], col = [], idx = [], o = { x: 0, y: 0, z: 0, c: 1 };
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        o.c = 1;
        fn(i === nu && !open ? 0 : i / nu, j / nv, o);
        pos.push(o.x, o.y, o.z);
        uv.push(i / nu, j / nv);
        col.push(o.c, o.c, o.c);
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
      const q = new BufferGeometry();
      q.setAttribute("position", new Float32BufferAttribute(pos, 3));
      q.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      q.setAttribute("color", new Float32BufferAttribute(col, 3));
      q.setIndex(idx);
      q.computeVertexNormals();
      if (!open) {
        const n = q.attributes.normal;
        for (let j = 0; j <= nv; j++) {
          const a = j * (nu + 1), b = a + nu, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1;
          n.setXYZ(a, x / l, y / l, z / l);
          n.setXYZ(b, x / l, y / l, z / l);
        }
      }
      return q;
    };
    const shade = (q, c) => { q.setAttribute("color", new Float32BufferAttribute(new Float32Array(q.attributes.position.count * 3).fill(c), 3)); return q; };
    const tint = (q, c) => {
      const n = q.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
      q.setAttribute("color", new Float32BufferAttribute(a, 3));
      return q;
    };
    const sph = (sx, sy, sz, ws, hs, ps, pl, ts, tl) => {
      const q = new SphereGeometry(1, ws, hs, ps === undefined ? 0 : ps, pl === undefined ? TAU : pl, ts === undefined ? 0 : ts, tl === undefined ? Math.PI : tl);
      q.scale(sx, sy, sz);
      return q;
    };
    const at = (q, x, y, z) => { q.translate(x, y, z); return q; };
    const rot = (q, rx, ry, rz) => { if (rz) q.rotateZ(rz); if (rx) q.rotateX(rx); if (ry) q.rotateY(ry); return q; };
    const flatUV = (q, u, v) => { const a = q.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, u, v); return q; };
    // a tube from p0 (radius r0) to p1 (radius r1), its ends open
    const limb = (p0, p1, r0, r1, n) => {
      const d = new Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]), len = d.length();
      const q = new CylinderGeometry(r1, r0, len, n, 1, true);
      q.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
      q.translate((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2);
      return q;
    };
    // ---------- FACE_E (fix-e, 22.11.2026; the user's decision 169 b): the face of the near figures is the one construction of
    // shared/frag/face.js (tm_face - the same as the priests' kit): its skin's texture (the face drawn, the patches - plain skin for the
    // hands, parchment for the scribes' tablets), its head, eyes and hair. Until now here a texture of its own, a ball of a head with a
    // nose of two small balls, and the eyes drawn round
    const FACE = tm_face(), texFace = FACE.tex.skin;
    const mCloth = new MeshStandardMaterial({ color: 0x2f2f36, vertexColors: true, roughness: 0.9 });      // the black robe, the kippah
    const mShoe = new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.3, metalness: 0, envMapIntensity: 0.9 });   // FEET_484: polished black leather (the tone - the vertices')
    const mSkin = new MeshStandardMaterial({ color: 0xffffff, map: texFace, roughness: 0.8 });
    const mHair = new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.95, side: DoubleSide });
    // FACE_E: the near figures' hair - face.js's materials for it (the strands' texture, their ends single hairs - alphaTest); the balls
    // of the eyes (near)
    const mHairA = FACE.hairMats(mHair).lo, mHairHi = FACE.hairMats(mHair).hi;   // (the near ones' full face: a soft sheen along the strands)
    const mEyeP = new MeshStandardMaterial({ color: 0xffffff, map: FACE.tex.eye, roughness: 0.14 });
    const mFar = new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.9 });
    // BLOND_441 (the user 25.11.2026: "תעשה את הרוב בלונדינים חוץ מאלו שכבר זקנים"): the dark tones (2 - the judges' black-brown, 3 - the
    // young) mostly blond now, in several shades - golden, light, dark blond - and one dark among them; the white and the grey (0, 1) as before
    const TONES = [[0xf4f2ec, 0xe9e6de, 0xfbfaf6, 0xe2dfd6], [0xa8a49b, 0x8e8a82, 0xbab6ad, 0x9a9388], [0xc29a5b, 0xa98250, 0xd4b06e, 0x4c3727], [0xc9a062, 0xb48a4f, 0xdcb978, 0x3b2a1c, 0xa47a45],
      [0x2a1e16, 0x3b2a1c, 0x1c1612, 0x4a3322, 0x33261c]];   // GENTILE_503: 4 - שער כהה (הבהירים נראו מרחוק כראש קרח)
    const SKINS = [0xffffff, 0xf3e7dc, 0xfff3e6, 0xeedccd];
    // ---------- the head (its middle at the origin, the face to +z): an egg, narrower at the chin; the nose and the ears
    const HR = [0.128, 0.16, 0.14], HS = 1.045, YJ = -0.118, OFF = 0.96, HEAD_Y = 2.075;
    const headR = (ph, y) => {
      const yn = Math.max(-0.999, Math.min(0.999, y / HR[1])), j = yn < 0 ? yn * yn : 0;
      return Math.sqrt(1 - yn * yn) / Math.hypot(Math.sin(ph) / (HR[0] * (1 - 0.2 * j)), Math.cos(ph) / (HR[2] * (1 - 0.1 * j)));
    };
    const skinPart = (q) => shade(flatUV(q, FACE.UV_SKIN[0], FACE.UV_SKIN[1]), 1);   // FACE_E: the plain skin's patch of face.js
    // FACE_E: the head itself - face.js's ("lo" for the near figures; "hi", with the balls of the eyes, for the few nearest the eye -
    // crowd's `close`); a ball's texture coordinates laid as face.js's (the face before), for the plain figure's head (PEOPLE_KIT_205)
    const faceUV = (q) => { const P = q.attributes.position, U = q.attributes.uv; for (let i = 0; i < P.count; i++) { const t = FACE.uvOf(Math.atan2(P.getX(i), P.getZ(i)), P.getY(i)); U.setXY(i, t[0], t[1]); } return q; };
    // ---------- the hair. The beard is one body: from the cheeks before the ears and from the jaw, lying on the face, and under
    // the chin it hangs and comes forward to the chest, narrowing; its lower edge uneven
    const beard = (len, w2, nu, nv) => surf(nu || 14, nv || 6, (u, v, o) => {
      const PM = 1.4, a = u * 2 - 1, ph = a * PM, ya = Math.abs(a), sd = 1 - v;
      const yTop = -0.094 + 0.124 * Math.pow(ya, 1.3), yBot = -0.07 - len * (1 - Math.pow(ya, 5)) + 0.008 * Math.sin(6 * ph + w2) * (1 - ya);
      const y = yTop + sd * (yBot - yTop);
      const strand = Math.sin(9 * ph + 3 * sd + w2), th = (0.004 + 0.03 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, sd * 1.22))), 0.9) + 0.003 * strand) * (1 - Math.pow(ya, 5));
      if (y >= YJ) {
        const r = headR(ph, y) + th;
        o.x = Math.sin(ph) * r;
        o.z = Math.cos(ph) * r;
      } else {
        const k = Math.min(1, (YJ - y) / 0.2), r = headR(ph, YJ) + th + 0.028 * Math.sin(Math.PI * Math.min(1, k * 1.3)) * Math.abs(Math.sin(ph));
        o.x = Math.sin(ph) * r * (1 - 0.08 * k * k);
        o.z = Math.cos(ph) * r * (1 - 0.1 * k) + 0.05 * k * Math.max(0, Math.cos(ph));
      }
      o.y = y;
      o.c = 0.86 + 0.14 * (0.5 + 0.5 * strand) - 0.06 * sd;
    }, true);
    // PEOPLE_KIT_211C (the user, 15.11.2026 03:15: "יש בעיה עם שער שלהם הוא לא מקיף את כל הראש"): until now the hair was a crown
    // under the kippah and a band on the BACK half of the head only - the temples and the top of the forehead were bare. Now it
    // goes ROUND the whole head: a fringe under the kippah's front edge, down before the ears to the beard's upper edge (a young
    // man's: to where his peyot hang), over the ears, and behind them down to the nape. hairLow: the hair's lower edge at `a`
    // radians from the middle of the face; hairRing: the band itself, from y0 (under the kippah) down to that edge
    const hairLow = (a, young) => {
      const side = young ? 0.004 : -0.106 + 0.124 * Math.pow(Math.min(1, a / 1.4), 1.3);
      if (a < 1.05) return side + (0.09 - side) * (1 - sstep(0.68, 1.05, a));
      if (a < 1.6) return side + (0.036 - side) * sstep(1.4, 1.47, a);
      return 0.036 - 0.186 * sstep(1.74, 2.05, a);   // behind the ears: down into the neck
    };
    // the rows: from the lower edge up to just under the kippah's rim (yR: the rim is tilted, higher over the forehead), and `hid`
    // more rows, hidden, up under the kippah. At the rim and above it the hair is thin, close on the skin, so that it does not
    // come out through the kippah's few faces; the band's corners stand over the head's own (28 round over its 14; the plain
    // figure's 10, half a step aside, over its 10), so that no corner of the head comes out through the hair
    const hairRing = (young, nu, nv, hid) => surf(nu, nv, (u, v, o) => {
      const j = Math.round(v * nv), m = nv - hid, ph = (u * 2 - 1) * Math.PI + (hid ? 0 : Math.PI / nu), pw = ph > Math.PI ? ph - TAU : ph;
      const yL = hairLow(Math.abs(pw), young), yR = 0.0907 + 0.0178 * Math.cos(ph), w = 1 - Math.min(1, j / m);
      const y = j > m ? yR + (j - m) / hid * (0.128 - yR) : yL + (1 - w) * (yR - yL);
      const r = headR(ph, y) + (j > m ? 0.002 + 0.0015 * (j - m) : j === m ? (hid ? 0.002 : 0.004) : 0.0078 - 0.0118 * w * w * w * w);   // its lower edge sinks into the skin
      o.x = Math.sin(ph) * r;
      o.y = y;
      o.z = Math.cos(ph) * r;
      o.c = 0.9 + 0.05 * Math.sin(13 * ph + 2 * v);
    });
    const peyot = () => [-1, 1].flatMap((sd) => [shade(at(sph(0.013, 0.062, 0.016, 5, 4), sd * 0.122, -0.04, 0.05), 0.95), shade(at(sph(0.016, 0.016, 0.016, 5, 3), sd * 0.124, -0.102, 0.054), 1)]);
    // PEOPLE_KIT_211 (the user, 15.11.2026: "כל הפועלים הם כהנים בכל הלשכות"): kind "kohen" - the white robe (o.robe), the hat instead of
    // the kippah, and the sash in its three colours, its two ends hanging in front (the lottery's priest in fewer faces)
    // PEOPLE_KIT_211C: the hat is the lottery priests' migba'at (the Second House's 55-payis.js, PAYIS_FIGURE4D - the shape the
    // user settled there: "tall, a smooth egg rounded at its head", close on the head, down to just above the ears at the sides
    // and behind), in fewer faces, the bands of its cloth only a soft shade. Kind "levi" (the user, 03:16: "לווים לא היו בבגדי
    // כהונה"): the plain robe in the colour given (o.robe) and the plain cap - no hat, no sash
    // MIGBAAT_A2 (fix-a2, 22.11.2026; the user: "המגבעות — לשנות את כולן כמו בחוברת"): the priests' migba'at as the lotteries'
    // priest's now (priest-kit.js MIG) - a tall cone wound with bands, from the start of the hair up, the head's tefillin before it;
    // in fewer faces, and the mid level's without its bands. Until now the egg of PAYIS_FIGURE4D.
    // MIGBAAT_CHALAMISH_A2: as priest-kit.js now (the booklet's tall wound cylinder, set back and tilted, rising in front over the
    // tefillin) - the same measures
    const MIGP = { y0: 0.012, H: 0.41, rx: 0.122, rz: 0.132, top: 0.58, back: -0.014, bands: 5.5, starts: 2, lift: 0.06, tilt: 0.12 };
    const hatK = (ws, hs) => at(surf(ws || 32, hs || 30, (u, v, o) => {
      const P = MIGP, a = u * TAU + Math.PI, body = 0.86, k = v < body ? v / body : 1, fr = Math.pow(Math.max(0, Math.cos(a)), 2), bands = !ws;
      let R = 1 - (1 - P.top) * Math.pow(k, 0.95), y = P.y0 + P.lift * fr * Math.pow(1 - k, 1.4) + v * P.H;   // MIGBAAT_CONE_A2: a cone narrowing upward
      if (v > body) { const w = (v - body) / (1 - body); R = P.top * Math.sqrt(Math.max(0, 1 - w * w)); y = P.y0 + body * P.H + w * P.top * P.rz * 1.0; }
      const t = (((v / body) * P.bands + u * P.starts) % 1 + 1) % 1, on = bands ? (v < body ? sstep(0, 0.04, v) : 1 - sstep(body, 0.97, v)) : 0;
      const r = R * (1 + on * (0.045 * (1 - t) * (1 - t) - 0.01));
      const x = r * P.rx * Math.sin(a), z = r * P.rz * Math.cos(a) + P.back, c = Math.cos(P.tilt), sn = Math.sin(P.tilt);
      o.x = x; o.y = y * c + z * sn; o.z = -y * sn + z * c;
      o.c = 1 - on * (Math.exp(-t / 0.07) * 0.36 + 0.06 * Math.pow(t, 3));
    }), 0, 0.06, 0);
    // TEFILLIN_A2 (the user's decision 67): the head's tefillin on the priests and the Levites of a crowd (kind "kohen" / "levi") -
    // the box at the start of the hair, the strap round the head (priest-kit.js gTefR, in fewer faces); their own instanced mesh in
    // the near level, black, hidden by night or on a festival: the reasons in ctx.shared.tefOff, the High Priest's Yom Kippur and the
    // night of the water-drawing (tefOK). The Levite's cap is set back for it (kippahBack).
    const mTefP = new MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.92, envMapIntensity: 0.15 });   // TEF_MATTE_A2: black and matte (as priest-kit.js)
    // TEF_ENDS_CROWD_502 (יוני, 10.12.2026, תמונת כהן מאחור: ״אין רוצעות לתפילין, תבדוק שזו לא תקלה כללית״): the crowds' head tefillin had
    // no hanging ends (ends: false) - and so every figure of this kit: the crowds' priests and Levites, and the walker in his robe (90-entry.js
    // WALKER_KOHEN_501, the mesibah's and the lulim's walks). Now the two ends as the priests' (priest-kit.js tefOn), behind the neck, over
    // the shoulders and down before him; in the near level only, as the box
    const tefG = (HY) => tm_tefRosh({ HR, headR, TY: 0.1, TB: 0.04, ends: true, low: true }).translate(0, HY, 0);   // TEF_ROSH_A2: shared/frag/strap.js - the strap from behind the box
    const tefOK = () => { const S = ctx.shared || {}; return !(S.tefOff && S.tefOff.size) && !(S.ykEntry && S.ykEntry.on) && !(S.simchaShoeva && S.simchaShoeva.on); };
    // AVNET_305 (the user, 19.11.2026 23:36: "יש בעיה עם האבנט של הכהנים בשמחת בית השואבה הוא לא מה שיצרנו כבר"): the avnet of the
    // lottery's priest (55-payis.js AVNET_211) - one band at the elbows' height ("כנגד אצילי ידיו", Klei HaMikdash 10:1), three turns
    // "כרך על גבי כרך" (8:19), each rounded; its threads twined, their colours melting into one hue - tekhelet, argaman, tola'at shani
    // and white (8:1, 8:13) - or all white in "של בוץ" (Yoma 12b; the row "אבנטו של כהן הדיוט": ctx.shared.peopleAvnet.set). Its own
    // InstancedMesh, near and mid (none from afar). Until 3.0.4: three separate stripes at the waist and two ends hanging before him.
    const AVN = ctx.shared.peopleAvnet || (ctx.shared.peopleAvnet = (() => {
      const weave = (pal, seed) => {   // as the lottery's priest's: fine threads, twined - every row leans the other way
        const cv = document.createElement("canvas");
        cv.width = 256;
        cv.height = 48;
        const c = cv.getContext("2d");
        let q = seed >>> 0;
        const r = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
        c.fillStyle = pal[0][0];
        c.fillRect(0, 0, 256, 48);
        const rows = 12, rh = 48 / rows, tot = pal.reduce((t, x) => t + x[1], 0);
        const pick = () => { let x = r() * tot; for (const y of pal) { x -= y[1]; if (x <= 0) return y[0]; } return pal[0][0]; };
        c.lineCap = "round";
        c.lineWidth = 3.1;
        for (let k = 0; k < rows; k++) {
          const lean = (k % 2 ? 1 : -1) * rh * 0.9, y = k * rh;
          for (let x = -8; x < 264; x += 4) {
            c.strokeStyle = pick();
            c.globalAlpha = 0.8 + r() * 0.2;
            for (const dx of [0, 256, -256]) { c.beginPath(); c.moveTo(x + dx, y + 0.6); c.lineTo(x + dx + lean, y + rh - 0.6); c.stroke(); }
          }
        }
        c.globalAlpha = 1;
        const t = new CanvasTexture(cv);
        t.wrapS = t.wrapT = RepeatWrapping;
        t.colorSpace = SRGBColorSpace;
        t.repeat.set(5, 1);
        t.anisotropy = 4;
        return t;
      };
      const mat = (pal, seed) => new MeshStandardMaterial({ color: 0xffffff, map: weave(pal, seed), vertexColors: true, roughness: 0.88 });
      const D = mat([["#3d62ab", 4.2], ["#8e1f34", 3.1], ["#c5432b", 1.3], ["#e6e1d3", 1]], 20261119);
      const Wt = mat([["#f7f5ee", 4], ["#e0dbcc", 3], ["#ffffff", 2], ["#cfc9b7", 1]], 20261120);
      const P = {
        white: false, meshes: [],
        mat() { const Y = ctx.shared.payis; if (Y && Y.avnet) P.white = Y.avnet === "butz"; return P.white ? Wt : D; },
        set(m) { P.white = m === "butz"; const M = P.white ? Wt : D; for (const im of P.meshes) im.material = M; return P.white ? "butz" : "rambam"; }
      };
      return P;
    })());
    const AV0 = 1.312, AV1 = 1.462;   // the lottery's priest's band (SY0, SY1)
    const avnet = (yo, nu, nv) => surf(nu, nv, (u, v, o) => {
      const tv = (v * 3) % 1, e = Math.max(0, Math.sin(Math.PI * tv)) * (0.55 + 0.45 * Math.sin(Math.PI * v));
      const y = AV0 + v * (AV1 - AV0), a = u * TAU + Math.PI, th = 0.004 + 0.017 * Math.pow(e, 0.35);
      o.x = (spl(bX, y) + th) * Math.sin(a);
      o.y = y + yo;
      o.z = (spl(bZ, y) + th) * Math.cos(a);
      o.c = 0.88 + 0.12 * e;
    });
    const kippah = (ws, hs) => shade(at(rot(sph(HR[0] * 1.09, HR[1] * 1.09, HR[2] * 1.09, ws || 10, hs || 3, 0, TAU, 0, 0.99), -0.14), 0, 0.002, -0.004), 0.45);
    // HAKHEL_488 (the user, 8.12.2026 17:57: "את הנשים תעשה מרחוק כך שלא יוצג ממש / כמובן שהנשים יהיו צנועות ממש"; 18:08: "לא, אל תעשה רדיד"):
    // kind "woman" - the dress (the robe, to the feet) and its sleeves (the arms, to the wrists) in the crowd's colour, and a kerchief over all
    // the hair: the crown down to the forehead, and round the ears and down the back of the neck; no beard. For the Hakhel's crowd only,
    // seen from afar (57-hakhel.js keeps the eye away)
    const kerchief = (ws, hs) => mergeGeometries([
      shade(at(sph(HR[0] * 1.14, HR[1] * 1.12, HR[2] * 1.13, ws, hs, 0, TAU, 0, Math.PI * 0.41), 0, 0.004, -0.008), 0.72),
      shade(at(sph(HR[0] * 1.14, HR[1] * 1.12, HR[2] * 1.13, ws, hs, Math.PI * 0.8, Math.PI * 1.4, Math.PI * 0.4, Math.PI * 0.43), 0, 0.004, -0.008), 0.68)]);
    // KIPPAH_SMALL_603 (יוני, 15.12.2026: ״אין סיכוי בלי כיפה - מקס׳ תקטין אותה״): כיפה קטנה, נוטה לאחור, למצורע המגולח - כדי שהשמן
    // שנותנים על ראשו ייראה לפניה, על הקודקוד
    // KIPPAH_ON_700 (יוני, 19.12.2026: ״הכיפה לא מוצמדת״): הכיפה הרגילה גדולה מן הראש ב־9% - מקום לשער שתחתיה; על ראש מגולח נשאר שם רווח,
    // והיא ריחפה מעליו (נראה בצילום מקרוב). עכשיו 1.5% בלבד - צמודה לקודקוד - ומעט רחבה יותר, שתיראה ככיפה ולא כפס
    const kippahSmall = (ws, hs) => shade(at(rot(sph(HR[0] * 1.015, HR[1] * 1.015, HR[2] * 1.015, ws || 10, hs || 3, 0, TAU, 0, 0.66), -0.14), 0, 0.0, -0.001), 0.45);   // (כיפה רגילה - אותה נטייה ואותו מקום - רק קטנה: כשנטתה לאחור עמדה באוויר)
    const kippahBack = (ws, hs) => shade(at(rot(sph(HR[0] * 1.09, HR[1] * 1.09, HR[2] * 1.09, ws || 10, hs || 3, 0, TAU, 0, 0.9), -0.55), 0, 0.002, -0.006), 0.45);   // TEFILLIN_A2: the Levite's
    // ---------- the body: the robe's breadth and depth at each height of a standing man (the priest's table); a sitting man is
    // the table from OFF up, with the lap before it
    const BODY = [[0.1, 0.207, 0.166], [0.5, 0.205, 0.164], [1.0, 0.201, 0.16], [1.2, 0.199, 0.158], [1.33, 0.193, 0.15], [1.45, 0.197, 0.152], [1.58, 0.216, 0.158], [1.68, 0.244, 0.156], [1.745, 0.264, 0.146], [1.79, 0.242, 0.128], [1.83, 0.186, 0.11], [1.87, 0.116, 0.09], [1.9, 0.076, 0.076]];
    const bX = BODY.map((r) => [r[0], r[1]]), bZ = BODY.map((r) => [r[0], r[2]]);
    const robe = (ys, yo, folds, nu) => surf(nu || 12, ys.length - 1, (u, v, o) => {
      const y = ys[Math.round(v * (ys.length - 1))], a = u * TAU + Math.PI, k = folds ? Math.max(0, (1.3 - y) / 1.2) : 0;
      const fold = Math.sin(3 * a + 0.8) * 0.6 + Math.sin(5 * a + 2.1) * 0.4, m = 1 + 0.03 * k * fold;
      o.x = spl(bX, y) * m * Math.sin(a);
      o.y = y + yo;
      o.z = spl(bZ, y) * m * Math.cos(a);
      o.c = 1 - 0.16 * k * Math.max(0, -fold);
    });
    // ---------- TALLIT_REAL_603 (יוני, 16.12.2026: ״נראלי שלכל דיין צריך להיות טלית״; ״את הטליתות תעשה אמיתיות... גם על הראש - ברור״; ועם
    // תמונה של אדם עטוף: ״כך נראה אדם עטוף בטלית״; ואחר כך: לא ״עיטוף כמו שמיכה״ - הטלית מכסה רק כחצי הכתף, והזרוע כולה גלויה, בצבע
    // הבגד; ועטרה סביב הראש. שבת י. ״משיתעטפו הדיינין״; רמב״ם סנהדרין ג, ז ״צריכין הדינים לישב באימה ויראה ועטיפה״; שו״ע חו״מ ח, ב
    // ״בעטיפה״): הטלית על הראש (הפנים גלויות), יורדת מן הראש על חצי הכתף הפנימי; מאחור - רצועת הגב, בין הזרועות, עד המושב; מלפנים - שני
    // צדיה תלויים על החזה, בפנים הזרועות, ונחים על הירכיים בין הידיים. הבד: רשת נקודות אחת (מתחת לכתף היא נחלקת לשלוש: הגב ושני
    // הצדדים) פרושה על מרקם אחד שלם - בו הפסים השחורים (לרוחב שני הצדדים התלויים, בחלקם התחתון), צל הקפלים, גוון הצמר, והעטרה: פס
    // רקום כסף לאורך השפה שסביב הפנים, מעל המצח ועד החזה (מרקם שני - הברק שלה); הקפלים עצמם בגוף הקרוב; שפה מעובה סביב (עובי הבד);
    // אריג (מפת תבליט); ציצית - גדיל וענף של שמונה חוטים - שתיים לפנים (על הברכיים) ושתיים לאחור (על המושב).
    // בחירות מודל: צבע הטלית, מספר הפסים ורוחבם, דוגמת העטרה. לכל דיין (הסוג "judge") - היושב על ספסל, וגם העומד; שתי צורות - האחת תמונת
    // הראי של חברתה - לסירוגין, כדי שקפלי היושבים זה בצד זה לא יהיו שווים
    const TAL = (() => {
      let M = null;
      const cvs = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
      const HY = HEAD_Y, Y1 = 1.62, Y0 = 0.985, YSH = 1.795, VC = 0.2, TOPEN = 60, UF = 0.138, UB = 0.318;   // UF..UB (ומולם): הרצועה שבצד - מתחת לכתף אין בה בד (הזרוע גלויה)
      // המקום במרקם: u - סביב (0.5 באמצע הגב, 0 ו-1 שני צדי הפתח שלפנים); v - מן הקודקוד (0) אל השפה התחתונה (1)
      const vOfY = (y) => VC + (1 - VC) * (HY - y) / (HY - Y0), yOfV = (v) => HY - (v - VC) / (1 - VC) * (HY - Y0);
      const ampY = (y) => 0.004 * sstep(1.97, 1.84, y) + 0.016 * sstep(1.8, 1.5, y) + 0.011 * sstep(1.5, 1.0, y);   // עומק הקפלים: אין על הראש, מתחילים בכתף ומעמיקים למטה
      // הקפלים: גלים לאורך הבד - רחבים, ועליהם צרים; העמקים חדים מן הגבים (בד תלוי); אינם ישרים לגמרי ואינם שווים בכל מקום
      const fold = (u, v) => {
        const e = 0.62 + 0.38 * Math.sin(TAU * 2.2 * u + 1.7 + 2 * v), a = TAU * 14 * u + 0.9 + 0.4 * Math.sin(5 * v + 3 * u), b = TAU * 24.3 * u + 2.3 + 0.5 * Math.sin(8 * v + 1);
        const w = 0.62 * Math.sin(a) + 0.38 * Math.sin(b);
        return (w - 0.3 * (1 - w * w)) * e;
      };
      // חצי רוחב הפתח שבפנים, על הקודקוד (לפי הזווית מן הקודקוד): סגור עד TOPEN, ומשם נפתח בקשת מעל המצח
      const XET = [[TOPEN, 0], [66, 0.045], [73, 0.078], [81, 0.103], [90, 0.118]];
      const xeT = (t) => { if (t <= TOPEN) return 0; let i = 0; while (i < XET.length - 2 && t > XET[i + 1][0]) i++; const a = XET[i], b = XET[i + 1]; return a[1] + (b[1] - a[1]) * Math.min(1, (t - a[0]) / (b[0] - a[0])); };
      const sOf = (u, y) => sstep(0.45, 0.68, Math.abs(u - 0.5) * 2) * Math.max(0, Math.min(1, (YSH - y) / (YSH - Y0)));   // המקום לאורך הצד התלוי: 0 בכתף, 1 בקצה
      // הגב (יוני: ״תוסיף גם את עיצוב הטלית גם מאחורה״): בין שתי הכתפיים הבד תלוי בקשתות (קפלים רוחביים, שקועים באמצע), ומתחתיהן הוא
      // נופל בקפלים ישרים; בולט מעט על השכמות; ובשני צדי הגב - הפסים השחורים של קצות הטלית, לאורך (צר, רחב, צר)
      const swag = (A, y) => { const a = Math.min(1, A / (1 - 2 * UB)); return Math.sin(TAU * (y / 0.12 + 0.9 * a * a)) * sstep(1.85, 1.78, y) * sstep(1.42, 1.6, y) * (1 - a * a * a * a); };
      const BACKB = [[0.238, 0.246], [0.258, 0.296], [0.308, 0.316]];   // הפסים שבצדי הגב (לפי המרחק מאמצע הגב, ב-u כפול)
      const BANDS = [[0.50, 0.512], [0.53, 0.594], [0.612, 0.624], [0.642, 0.654], [0.672, 0.736], [0.754, 0.766]];   // הפסים: צר, רחב, צר; צר, רחב, צר
      const mat = () => {
        if (M) return M;
        let sd = 77123;
        const rn = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
        const lo = new Float32Array(32 * 32);
        for (let i = 0; i < lo.length; i++) lo[i] = rn();
        const soft = (fx, fy) => { const x0 = Math.floor(fx) & 31, y0 = Math.floor(fy) & 31, x1 = (x0 + 1) & 31, y1 = (y0 + 1) & 31, tx = fx - Math.floor(fx), ty = fy - Math.floor(fy);
          return (lo[y0 * 32 + x0] * (1 - tx) + lo[y0 * 32 + x1] * tx) * (1 - ty) + (lo[y1 * 32 + x0] * (1 - tx) + lo[y1 * 32 + x1] * tx) * ty; };
        // היריעה כולה: הצמר (שמנת, מעט לא אחיד), צל הקפלים, הקמט שבין הראש לכתף, והפסים
        const W = 1024, H = 1024, cs = cvs(W, H), c = cs.getContext("2d"), im = c.createImageData(W, H), D = im.data;
        // העטרה: פס רקום כסף, כ-5 ס״מ, לאורך השפה שסביב הפנים - מעל המצח (שם הפתח סגור: לפי המרחק מראש הקשת) ועד החזה.
        // המרקם השני (ORM): הברק שלה (ירוק - החספוס, כחול - המתכתיות); הצמר מחוספס ואינו מתכתי
        const BW = 0.05, VO = VC * TOPEN / 90, SVC = 0.19 * Math.PI / 2 / VC, WO = 512, co = cvs(WO, WO), cx2 = co.getContext("2d"), io = cx2.createImageData(WO, WO), O = io.data;
        for (let i = 0; i < O.length; i += 4) { O[i] = 255; O[i + 1] = 255; O[i + 2] = 0; O[i + 3] = 255; }
        const sPx = (1 - VC) > 0 ? ((HY - Y0) / (1 - VC) / H) / (YSH - Y0) : 0;   // כמה s בנקודת מרקם אחת (לרכות שולי הפס)
        for (let py = 0; py < H; py++) {
          const v = (py + 0.5) / H, y = v < VC ? HY : yOfV(v), E0 = Math.min(1, ampY(y) / 0.02), EH = v < VC ? 0 : 0.34 * sstep(2.07, 1.96, y), EHB = 0.2 * sstep(2.0, 1.9, y), row = 0.985 + 0.03 * rn();   // (EH: קמטים רכים בצדי הראש)
          const neck = Math.exp(-Math.pow((y - 1.878) / 0.022, 2));
          const th = v < VC ? v / VC * 90 : 90, rxv = v < VC ? 0.156 * Math.sin(th * Math.PI / 180) : spl(RX, y), xev = v < VC ? xeT(th) : spl(XE, y);
          const circ = 2 * (Math.PI - (xev > 0 ? Math.asin(Math.min(0.999, xev / Math.max(1e-6, rxv))) : 0)) * rxv, dyA = v < VO ? (VO - v) * SVC * 1.6 : 0, endA = sstep(1.7, 1.73, y);
          for (let px = 0; px < W; px++) {
            const u = (px + 0.5) / W, f = fold(u, v), A = Math.abs(u - 0.5) * 2, E = Math.max(E0, EH * sstep(0.2, 0.5, A), EHB);   // (EHB: וגם על העורף, מן הראש אל השכמות)
            let k = row * (0.95 + 0.1 * soft(u * 31, v * 31)) * (1 - 0.58 * Math.max(0, -f) * E + 0.04 * Math.max(0, f) * E);
            k *= (1 - 0.2 * neck * sstep(0.1, 0.4, A)) * (1 - 0.1 * sstep(1.9, 1.0, y));
            if (v > VC && A < 1 - 2 * UB) k *= 1 - 0.12 * Math.max(0, -swag(A, y)) + 0.03 * Math.max(0, swag(A, y));   // צל קפלי הקשת שבגב   // הקמט שבין הראש לכתף; ולמטה, בין היושבים, מעט פחות אור
            let r = 230 * k, g = 221 * k, b = 201 * k;
            if (v > VC && A < 1 - 2 * UB) {   // הפסים שבצדי הגב: מתחת לכתף ועד השפה
              const on = sstep(1.8, 1.74, y), aw = 0.0022, a2 = A + 0.004 * f * E;
              for (const [a, e] of BACKB) {
                const t = Math.min(1, Math.max(0, (a2 - a) / aw + 0.5)) * Math.min(1, Math.max(0, (e - a2) / aw + 0.5)) * on;
                if (t > 0) { const d = (26 + 8 * rn()) * (0.75 + 0.25 * k); r += (d - r) * t; g += (d - g) * t; b += (d + 4 - b) * t; }
              }
            }
            if (v > VC) {
              const s = sOf(u, y) + 0.003 * f * E, w = Math.max(1e-4, sPx * sstep(0.45, 0.68, A));   // (הפס עולה ויורד מעט עם הקפל - בד, לא לוח)
              for (const [a, e] of BANDS) {
                const t = Math.min(1, Math.max(0, (s - a) / w + 0.5)) * Math.min(1, Math.max(0, (e - s) / w + 0.5));
                if (t > 0) { const d = (26 + 8 * rn()) * (0.75 + 0.25 * k); r += (d - r) * t; g += (d - g) * t; b += (d + 4 - b) * t; }
              }
            }
            const dA = endA > 0 ? Math.hypot(Math.min(u, 1 - u) * circ, dyA) : 9;
            if (dA < BW) {
              const p1 = Math.min(u, 1 - u) * circ, p2 = v * 1.5, dm = Math.sin(TAU * (p1 + p2) / 0.013) * Math.sin(TAU * (p1 - p2) / 0.013), edge = dA > BW - 0.005 || dA < 0.004;
              const sv = edge ? 0.74 : dm > 0.25 ? 1.05 : dm < -0.55 ? 0.8 : 0.93, kk = Math.min(1.08, sv * (0.9 + 0.2 * rn())) * (0.8 + 0.2 * k) * endA + (1 - endA) * k;
              r = r * (1 - endA) + 232 * kk * endA; g = g * (1 - endA) + 232 * kk * endA; b = b * (1 - endA) + 230 * kk * endA;
              const ox = px >> 1, oy = py >> 1, oi = (oy * WO + ox) * 4; O[oi + 1] = edge ? 170 : dm > 0.25 ? 105 : 140; O[oi + 2] = edge ? 30 : dm > 0.25 ? 75 : 50;
            }
            const i = (py * W + px) * 4;
            D[i] = r; D[i + 1] = g; D[i + 2] = b; D[i + 3] = 255;
          }
        }
        c.putImageData(im, 0, 0);
        const tS = new CanvasTexture(cs);
        tS.colorSpace = SRGBColorSpace; tS.anisotropy = 8; tS.channel = 1;
        cx2.putImageData(io, 0, 0);
        const tO = new CanvasTexture(co);
        tO.anisotropy = 4; tO.channel = 1;
        // האריג: שתי וערב (תא של שני חוטים), ועליו אי-אחידות רכה של צמר
        const N = 128, cw = cvs(N, N), w = cw.getContext("2d"), iw = w.createImageData(N, N), E = iw.data;
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const uu = (x % 4) / 4, vv = (y % 4) / 4, over = ((x >> 2) + (y >> 2)) & 1;
          const th = over ? Math.sin(Math.PI * uu) : Math.sin(Math.PI * vv);   // החוט העליון בתא: קמור לרוחבו
          const h = 0.42 + 0.26 * th + 0.22 * (soft(x / 4, y / 4) - 0.5) + 0.1 * (rn() - 0.5), q = Math.max(0, Math.min(255, h * 255)), i = (y * N + x) * 4;
          E[i] = E[i + 1] = E[i + 2] = q; E[i + 3] = 255;
        }
        w.putImageData(iw, 0, 0);
        const tW = new CanvasTexture(cw);
        tW.wrapS = tW.wrapT = RepeatWrapping; tW.repeat.set(13, 13); tW.anisotropy = 4;
        M = new MeshStandardMaterial({ color: 0xffffff, map: tS, bumpMap: tW, bumpScale: 0.7, vertexColors: true, roughness: 0.97, metalness: 1, roughnessMap: tO, metalnessMap: tO, side: DoubleSide });
        // הצד הפנימי של הבד (סביב הפנים, ותחת השוליים) בצל
        M.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n\tif ( ! gl_FrontFacing ) diffuseColor.rgb *= 0.6;"); };
        return M;
      };
      // חתך היריעה בכל גובה (של אדם עומד; מן הנמוך אל הגבוה): חצי הרוחב (מן הראש ישר למטה אל הכתף, ומשם על הכתף החוצה), חצי העומק
      // מאחור ומלפנים, וחצי רוחב הפתח שבפנים
      const RX = [[0.985, 0.25], [1.72, 0.25], [1.765, 0.245], [1.795, 0.232], [1.815, 0.215], [1.832, 0.205], [1.85, 0.19], [1.87, 0.176], [1.9, 0.166], [1.94, 0.16], [1.985, 0.157], [2.03, 0.156], [2.075, 0.156]];
      const RZB = [[0.985, 0.24], [1.2, 0.226], [1.4, 0.213], [1.6, 0.203], [1.75, 0.192], [1.83, 0.176], [1.9, 0.166], [1.985, 0.17], [2.075, 0.172]];
      const RZF = [[0.985, 0.208], [1.2, 0.206], [1.4, 0.204], [1.6, 0.2], [1.75, 0.19], [1.83, 0.166], [1.9, 0.152], [1.985, 0.15], [2.075, 0.15]];
      const XE = [[0.985, 0.04], [1.4, 0.042], [1.62, 0.05], [1.69, 0.065], [1.75, 0.085], [1.795, 0.1], [1.825, 0.116], [1.86, 0.132], [1.9, 0.143], [1.94, 0.14], [1.985, 0.133], [2.03, 0.125], [2.075, 0.118]];
      // שני הצדדים שלפנים: יורדים על החזה ועל הבטן, בפנים הזרועות, עד הירכיים, ומשם מונחים על הירכיים לפנים, בין הידיים: הגובה,
      // ההזזה לפנים והרוחב (נאספים פנימה, שלא ייגעו בזרועות) לפי המקום בירידה (q)
      const YF = [[0, 1.62], [0.3, 1.43], [0.55, 1.27], [0.685, 1.185], [0.76, 1.164], [1, 1.16]], ZF = [[0, 0], [0.55, 0.005], [0.685, 0.02], [0.76, 0.05], [1, 0.15]], XF = [[0, 1], [0.25, 0.9], [0.5, 0.68], [0.685, 0.55], [1, 0.42]];
      // lv: 0 - הקרובה (קפלים, שפה מעובה, ציצית של שמונה חוטים); 1 - הפשוטה (צל הקפלים שבמרקם בלבד); 2 - הרחוקה (בלי מרקם: צבע בנקודות)
      // stand - אדם עומד (הזקן שקורא לפני הכהן הגדול; יוני: ״שים לב שהוא עומד״): אותה יריעה ואותו מרקם, ומן החזה ולמטה היא תלויה ישר -
      // שני הצדדים שלפנים עד הברכיים בערך (צרים מול הזרועות המושטות, ומאחוריהן), והגב עד מאחורי הברכיים; ארבע הציציות תלויות
      const YBS = 0.6, XS = [[0, 1], [0.1, 0.62], [0.3, 0.5], [0.45, 0.6], [1, 0.74]];
      const geo1 = (L, lv, stand) => {
        const yo = stand ? 0 : -OFF, yAct = (y) => (stand && y < Y1 ? Y1 - (Y1 - y) / (Y1 - Y0) * (Y1 - YBS) : y);
        const nu = lv === 0 ? 96 : lv === 1 ? 26 : 10, FA = lv === 0 ? 1 : 0, iF = Math.round(UF * nu), iB = Math.round(UB * nu);
        const TH = lv === 0 ? [0, 18, 36, 52, 60, 66, 73, 81, 90] : lv === 1 ? [0, 30, 60, 74, 90] : [0, 50, 90];
        const YS = lv === 0 ? [2.03, 1.985, 1.94, 1.9, 1.87, 1.85, 1.832, 1.815, 1.795, 1.765, 1.72, 1.66, 1.6, 1.54, 1.46, 1.38, 1.3, 1.24, 1.185, 1.14, 1.1, 1.06, 1.02, 0.985]
          : lv === 1 ? [1.985, 1.9, 1.85, 1.815, 1.765, 1.62, 1.46, 1.3, 1.185, 1.1, 0.985] : [1.9, 1.815, 1.6, 1.185, 0.985];
        const rows = [];
        for (const t of TH) { const a = t * Math.PI / 180, sn = Math.sin(a); rows.push({ y: HY + 0.19 * Math.cos(a), v: VC * t / 90, rx: 0.156 * sn, rzb: 0.172 * sn, rzf: 0.15 * sn, xe: xeT(t), q: 0, A: 0, k: 0 }); }
        for (const y of YS) rows.push({ y: yAct(y), yt: y, v: vOfY(y), rx: spl(RX, y), rzb: spl(RZB, y), rzf: spl(RZF, y), xe: spl(XE, y), q: Math.max(0, (Y1 - y) / (Y1 - Y0)), A: FA * ampY(y), k: sstep(1.815, 1.72, y) });   // (yt: הגובה שבמרקם - של היושב)
        const jc = rows.findIndex((R) => R.yt === 1.815);   // השורה השלמה האחרונה: על הכתף. מתחתיה - הגב ושני הצדדים שלפנים בלבד
        const NR = rows.length - 1, pos = [], uv = [], uv1 = [], col = [], idx = [], P = [0, 0, 0, 0];
        const pt = (R, u) => {
          const po = R.xe > 0 ? Math.asin(Math.min(0.999, R.xe / Math.max(1e-6, R.rx))) : 0, al = (u - 0.5) * 2 * (Math.PI - po), ph = Math.PI + al;
          const s = Math.sin(ph), c = Math.cos(ph), wf = R.q > 0 && c > 0 ? 1 : 0;
          const f = R.A ? fold(u, R.v) : 0, m = 1 + R.A * (1 + 0.5 * wf) * f / 0.25;
          const cz = Math.sign(c) * Math.pow(Math.abs(c), 1 - 0.4 * R.k);   // מתחת לכתף - שטוחה יותר על החזה ועל הגב (מחוץ לגוף גם בקצה)
          let x = R.rx * s * m, y = R.y, z = (c > 0 ? R.rzf : R.rzb) * cz * m - 0.006;
          if (wf > 0 && stand) { x *= spl(XS, R.q); z -= 0.022 * sstep(0, 0.12, R.q); }
          else if (wf > 0) {
            x *= spl(XF, R.q);
            y = spl(YF, R.q) + R.A * 0.5 * f * sstep(0.6, 0.8, R.q);   // הקפלים שעל הירכיים - בגובה
            z += spl(ZF, R.q);
          }
          if (c < 0 && R.k > 0) {   // הגב: קפלי הקשת שבין הכתפיים, והשכמות
            const A = Math.abs(u - 0.5) * 2;
            if (A < 1 - 2 * UB) z -= 0.007 * swag(A, R.yt) * FA + 0.012 * Math.exp(-Math.pow((Math.abs(x) - 0.1) / 0.07, 2) - Math.pow((R.yt - 1.66) / 0.1, 2));
          }
          if (R.q >= 1) y += 0.004 * Math.sin(8.3 * al + 1.1) * FA;   // השפה התחתונה אינה קו ישר
          P[0] = x; P[1] = y + yo; P[2] = z;
          P[3] = 1 - (stand ? 0 : 0.1 * sstep(0.5, 0.75, R.q) * wf);   // על הירכיים - מעט בצל הגוף
          return P;
        };
        let vl = 0;
        for (let j = 0; j <= NR; j++) {
          if (j) vl += Math.hypot(rows[j].y - rows[j - 1].y, rows[j].rx - rows[j - 1].rx);
          for (let i = 0; i <= nu; i++) {
            pt(rows[j], i / nu);
            pos.push(P[0], P[1], P[2]); uv.push(i / nu * 2.1, vl); uv1.push(i / nu, 1 - rows[j].v); col.push(P[3], P[3], P[3]);
          }
        }
        for (let j = 0; j < NR; j++) for (let i = 0; i < nu; i++) {
          if (j >= jc && ((i >= iF && i < iB) || (i >= nu - iB && i < nu - iF))) continue;   // הצד, מתחת לכתף: אין בד - הזרוע גלויה
          const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d);
        }
        const g = new BufferGeometry();
        g.setAttribute("position", new Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
        g.setAttribute("uv1", new Float32BufferAttribute(uv1, 2));
        g.setAttribute("color", new Float32BufferAttribute(col, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        const nA = g.attributes.normal;
        rows.forEach((R, j) => {   // בשורות הסגורות (על הקודקוד) שני הקצוות נפגשים מעל המצח - נורמל אחד
          if (R.xe > 0) return;
          const a = j * (nu + 1), b = a + nu, x = nA.getX(a) + nA.getX(b), y = nA.getY(a) + nA.getY(b), z = nA.getZ(a) + nA.getZ(b), l = Math.hypot(x, y, z) || 1;
          nA.setXYZ(a, x / l, y / l, z / l); nA.setXYZ(b, x / l, y / l, z / l);
        });
        const V = (j, i) => { const k = (j * (nu + 1) + i) * 3; return [pos[k], pos[k + 1], pos[k + 2]]; };
        const parts = [g];
        const plain = (q, c) => { tint(q, new Color(c, c, c)); const n = q.attributes.position.count, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = 0.5; a[i * 2 + 1] = 0.97; } q.setAttribute("uv1", new Float32BufferAttribute(a, 2)); return q; };   // (מקום חלק במרקם: הקודקוד)
        if (lv === 0) {
          // עובי הבד: שפה מעובה (גליל דק) לאורך כל שולי היריעה - צד הפתח, קצה הצד התלוי, שפתו החיצונה עד הכתף, השפה שעל הכתף,
          // צד הגב, השפה התחתונה של הגב - וכן בצד השני
          const j0 = rows.findIndex((R) => R.xe > 0) - 1, B = [];
          const run = (ja, ia, jb, ib) => { const n = Math.max(Math.abs(jb - ja), Math.abs(ib - ia)); for (let k = B.length ? 1 : 0; k <= n; k++) B.push([ja + Math.sign(jb - ja) * k, ia + Math.sign(ib - ia) * k]); };
          run(j0, 0, NR, 0); run(NR, 0, NR, iF); run(NR, iF, jc, iF); run(jc, iF, jc, iB); run(jc, iB, NR, iB); run(NR, iB, NR, nu - iB);
          run(NR, nu - iB, jc, nu - iB); run(jc, nu - iB, jc, nu - iF); run(jc, nu - iF, NR, nu - iF); run(NR, nu - iF, NR, nu); run(NR, nu, j0, nu);
          const NS = 4, RR = 0.0065, rp = [], rn = [], ru = [], r1 = [], rc = [], ri = [], T = new Vector3(), Nn = new Vector3(), Bn = new Vector3();
          B.forEach(([j, i], k) => {
            const p = V(j, i), a = V(...B[Math.max(0, k - 1)]), b = V(...B[Math.min(B.length - 1, k + 1)]), vi = j * (nu + 1) + i;
            T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
            Nn.set(nA.getX(vi), nA.getY(vi), nA.getZ(vi));
            Bn.crossVectors(T, Nn).normalize(); Nn.crossVectors(Bn, T).normalize();
            for (let e = 0; e <= NS; e++) {
              const t = e / NS * TAU, cx = Math.cos(t), sx = Math.sin(t), nx = Nn.x * cx + Bn.x * sx, ny = Nn.y * cx + Bn.y * sx, nz = Nn.z * cx + Bn.z * sx;
              rp.push(p[0] + nx * RR, p[1] + ny * RR, p[2] + nz * RR); rn.push(nx, ny, nz); ru.push(uv[vi * 2], uv[vi * 2 + 1]); r1.push(uv1[vi * 2], uv1[vi * 2 + 1]);
              const cc = col[vi * 3] * 0.97; rc.push(cc, cc, cc);
            }
          });
          for (let k = 0; k < B.length - 1; k++) for (let e = 0; e < NS; e++) { const a = k * (NS + 1) + e, b = a + 1, c = a + NS + 1, d = c + 1; ri.push(a, c, b, b, c, d); }
          { const a = ri[0] * 3, b = ri[1] * 3, c = ri[2] * 3, e1 = [rp[b] - rp[a], rp[b + 1] - rp[a + 1], rp[b + 2] - rp[a + 2]], e2 = [rp[c] - rp[a], rp[c + 1] - rp[a + 1], rp[c + 2] - rp[a + 2]];   // הפנים החוצה
            if ((e1[1] * e2[2] - e1[2] * e2[1]) * rn[a] + (e1[2] * e2[0] - e1[0] * e2[2]) * rn[a + 1] + (e1[0] * e2[1] - e1[1] * e2[0]) * rn[a + 2] < 0) for (let k = 0; k < ri.length; k += 3) { const t = ri[k + 1]; ri[k + 1] = ri[k + 2]; ri[k + 2] = t; } }
          const rg = new BufferGeometry();
          rg.setAttribute("position", new Float32BufferAttribute(rp, 3)); rg.setAttribute("normal", new Float32BufferAttribute(rn, 3));
          rg.setAttribute("uv", new Float32BufferAttribute(ru, 2)); rg.setAttribute("uv1", new Float32BufferAttribute(r1, 2)); rg.setAttribute("color", new Float32BufferAttribute(rc, 3));
          rg.setIndex(ri);
          parts.push(rg);
        }
        if (lv < 2) {
          // הציצית: בכל כנף גדיל (השליש העליון, כרוך וקשור) וענף - שמונה חוטים. שתי הכנפות שלפנים: מן השפה שעל הירך, על הברך ולמטה
          // לפני השוק (לא בין הרגליים); שתי האחרונות: בשפה שמאחורי הזרועות
          const cord = (pts, r, n, c) => { for (let k = 0; k < pts.length - 1; k++) parts.push(plain(limb(pts[k], pts[k + 1], r, r, n), c)); };
          const knot = (p) => { if (lv === 0) parts.push(plain(at(sph(0.0095, 0.0085, 0.0095, 5, 3), p[0], p[1], p[2]), 0.95)); };
          const strands = (p, q, e, spread, flat) => {   // מ-p דרך q אל e: שמונה חוטים (בדמות הפשוטה: רצועה אחת); flat - מונחים: אורכם שונה לאורך, לא בגובה
            if (lv) { cord([p, q, e], 0.011, 3, 1); return; }
            for (let k = 0; k < 8; k++) { const o = (k - 3.5) * (0.75 + 0.5 * (((k * 5) % 8) / 7)), dz = ((k * 5) % 8 - 3.5) * 0.0022, dl = ((k * 3) % 8) * 0.007;
              cord([p, [q[0] + o * spread[0] * 0.5, q[1], q[2] + dz + o * spread[1] * 0.5], [e[0] + o * spread[0], e[1] + (flat ? 0 : dl), e[2] + (flat ? -dl : dz * 1.6) + o * spread[1]]], 0.0033, 3, 1 - 0.04 * (k & 1)); }
          };
          const yEnd = Math.max(-0.26, -L + 0.06);
          if (stand) for (const i of [Math.round(iF * 0.7), nu - Math.round(iF * 0.7), iB, nu - iB]) {   // העומד: ארבע הכנפות תלויות
            const c = V(NR, i), sd = c[0] < 0 ? -1 : 1, g1 = [c[0], c[1] - 0.13, c[2] + (c[2] > 0 ? 0.004 : -0.004)];
            cord([c, g1], 0.0062, 5, 0.97); knot(c); knot([c[0], c[1] - 0.065, c[2]]); knot(g1);
            strands(g1, [g1[0], g1[1] - 0.12, g1[2]], [g1[0], g1[1] - 0.27, g1[2]], [sd * 0.005, 0.002]);
          }
          else for (const i of [Math.round(iF * 0.7), nu - Math.round(iF * 0.7)]) {   // שתי הכנפות שלפנים
            const c = V(NR, i), sd = c[0] < 0 ? -1 : 1;
            const x = Math.abs(c[0]) + 0.02, rT = 0.088 * Math.pow(Math.max(0.05, Math.sqrt(Math.max(0, 1 - (x / 0.2) * (x / 0.2)))), 0.6) * (1 - 0.3 * Math.exp(-(x / 0.06) * (x / 0.06)));
            const Rr = 0.085 + rT + 0.009, K = (t) => [sd * (x + 0.012 * Math.sin(t)), 0.015 + Rr * Math.cos(t), 0.3 + Rr * Math.sin(t)];
            const g0 = [c[0], c[1] - 0.004, c[2] + 0.004], g1 = K(0.62), g2 = K(0.98);
            cord([g0, g1, g2], 0.0062, 5, 0.97); knot(g0); knot(g1); knot(g2);
            const k3 = K(1.52);
            strands(g2, k3, [k3[0], yEnd, k3[2] + 0.012], [sd * 0.0062, 0]);
          }
          if (!stand) for (const i of [iB, nu - iB]) {   // שתי הכנפות שלאחור - מונחות על המושב, לצד הירך ולפנים (לא לאחור: בבית ראשון יש לכיסא משענת)
            const c = V(NR, i), sd = c[0] < 0 ? -1 : 1, yS = 0.012;
            const g1 = [sd * 0.238, yS, c[2] + 0.1];
            cord([c, [c[0] + sd * 0.01, yS, c[2] + 0.03], g1], 0.0062, 5, 0.97); knot(c); knot(g1);
            strands(g1, [sd * 0.243, yS, g1[2] + 0.1], [sd * 0.246, yS, g1[2] + 0.21], [0.0035, 0], true);
          }
        }
        const out = mergeGeometries(parts);
        if (lv === 2) { out.deleteAttribute("uv1"); tint(out, new Color(0xe6e1d4)); }
        return out;
      };
      // שתי הצורות: היריעה, ותמונת הראי שלה (המרקם מתהפך עמה)
      const geo = (pose, L, lv) => {
        const a = geo1(L, lv, pose === "stand");
        if (lv === 2) return [a];
        const b = a.clone(), ix = b.index.array;
        b.scale(-1, 1, 1);
        for (let k = 0; k < ix.length; k += 3) { const t = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = t; }
        b.index.needsUpdate = true;
        return [a, b];
      };
      return { mat, geo, on: (kind, pose) => kind === "judge" && (pose === "bench" || pose === "stand") };   // (יוני: לכל הדיינים, בשני הבתים; וגם הזקן העומד)
    })();
    // MUMIN_W (agent W, the user's decision 214: "אתה חייב לעשות מום, כמו שתום עין, שבור רגל וכד'"): ONE LEG STRETCHED FORWARD, of a man
    // on a bench (o.mum.legOut: +1 his left, at +x; -1 his right) - from the hip's axis straight down to the heel on the floor (legLine);
    // the robe over it ends a little past the knee, gathered onto the leg, and between the two legs it hangs from the one to the other
    const legLine = (L) => {
      const yT = 0.1, len = 0.9, FR = 0.047, ga = Math.asin(Math.min(0.95, (yT - (-L + FR + 0.004)) / len));   // FR: the heel's radius under the ankle
      return { x: 0.105, ga, len, yT, at: (d) => [yT - d * Math.sin(ga), d * Math.cos(ga)], dir: [-Math.sin(ga), Math.cos(ga)], up: [Math.cos(ga), Math.sin(ga)] };
    };
    // the robe over the thighs, round the knees and down to the shoes (a man on a bench; L: the bench's height in the figure's units)
    const lapBench = (L, out) => {
      const yT = 0.1, zK = 0.3, RK = 0.085, l1 = zK, l2 = RK * Math.PI / 2, l3 = (yT - RK) - (-L + 0.05), tot = l1 + l2 + l3;
      const D = out ? [0, l1 * 0.25, l1 * 0.5, l1 * 0.75, l1, l1 + l2 / 3, l1 + 2 * l2 / 3, l1 + l2, l1 + l2 + l3 * 0.2, l1 + l2 + l3 * 0.4, l1 + l2 + l3 * 0.6, l1 + l2 + l3 * 0.8, tot]
        : [0, l1 * 0.5, l1, l1 + l2 / 3, l1 + 2 * l2 / 3, l1 + l2, l1 + l2 + l3 * 0.4, l1 + l2 + l3 * 0.75, tot];
      const LL = out ? legLine(L) : null, dHem = 0.44;
      return surf(out ? 24 : 12, D.length - 1, (u, v, o) => {
        const d = D[Math.round(v * (D.length - 1))], ph = -u * TAU;
        let pz, py, nz, ny;
        if (d <= l1) { pz = d; py = yT; nz = 0; ny = 1; }
        else if (d <= l1 + l2 + 1e-9) { const th = (d - l1) / RK; pz = zK + RK * Math.sin(th); py = yT - RK + RK * Math.cos(th); nz = Math.sin(th); ny = Math.cos(th); }
        else { pz = zK + RK; py = yT - RK - (d - l1 - l2); nz = 1; ny = 0; }
        const k3 = sstep(l1 + l2, tot, d);
        const a = 0.212 - 0.012 * sstep(0, l1 + l2, d) + 0.02 * k3 * k3, b = 0.1 - 0.012 * sstep(l1 * 0.5, l1 + l2, d) + 0.012 * k3 * k3;
        const sx = Math.sin(ph), cx = Math.cos(ph), x = a * sx, g = Math.exp(-(x / 0.06) * (x / 0.06)), fold = Math.sin(5 * ph + 1.3) * k3;
        const r = b * (cx > 0 ? Math.pow(cx, 0.6) * (1 - 0.3 * g) : cx) * (1 + 0.04 * fold);
        o.x = x * (1 + 0.03 * fold);
        o.y = py + ny * r;
        o.z = pz + nz * r;
        o.c = (cx > 0 ? 1 - 0.3 * g : 0.8) - 0.1 * Math.max(0, fold);
        if (LL) {   // MUMIN_W: the stretched leg's side - along its line, to dHem, gathered at the hem
          const w = sstep(-0.03, 0.11, x * out);
          if (w > 0) {
            const t = d / tot, dd = t * dHem, q = LL.at(dd), gth = sstep(0.62, 1, t), r1 = (cx > 0 ? b * Math.pow(cx, 0.6) * (1 - 0.3 * g) : b * cx) * (1 - 0.42 * gth);
            const xc = out * LL.x, x1 = x + (xc + (x - xc) * 0.5 - x) * gth;
            o.x += (x1 - o.x) * w;
            o.y += (q[0] + LL.up[0] * r1 - o.y) * w;
            o.z += (q[1] + LL.up[1] * r1 - o.z) * w;
            o.c = o.c * (1 - w) + w * ((cx > 0 ? 1 - 0.3 * g : 0.8) - 0.08 * gth);
          }
        }
      });
    };
    // CLOTH_702: הגוף של הקרובים אל העין: אותה צורה, 48 סביב, בקפלים של cloth-kit; השרוול - צינור אחד מן הכתף ועד פס היד, מתעקל במרפק ובו קמטים
    const robeHi = (seated) => { const y0 = seated ? 0.98 : 0.1, n = seated ? 26 : 44, yo = seated ? -OFF : 0; return surf(48, n, (u, v, o) => { const y = y0 + (1.9 - y0) * v, a = u * TAU + Math.PI, F = tm_clothF(a, y); o.x = spl(bX, y) * F[0] * Math.sin(a); o.y = y + yo; o.z = spl(bZ, y) * F[0] * Math.cos(a); o.c = F[1]; o.tv = (y - 0.1) / 1.8; }); };
    const armHi = (S, E, W) => {
      const m = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], l1 = Math.hypot(E[0] - S[0], E[1] - S[1], E[2] - S[2]), l2 = Math.hypot(W[0] - E[0], W[1] - E[1], W[2] - E[2]), ue = l1 / (l1 + l2);
      const q = tm_vkTube([S, m(S, E, 0.5), m(S, E, 0.86), m(E, W, 0.14), m(E, W, 0.55), W], (u) => { const d = (u - ue) * (l1 + l2), t = u < ue ? 0.071 - 0.011 * (u / ue) : 0.06 - 0.012 * ((u - ue) / (1 - ue)); return t + 0.0034 * Math.exp(-Math.pow(d / 0.085, 2)) * Math.cos(d * 150) + (u > 0.985 ? 0.0015 : 0); }, { seg: 34, rad: 14 });
      const uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.3, uv.getY(i) * 0.36);
      return [shade(at(sph(0.0725, 0.0725, 0.0725, 24, 16), S[0], S[1], S[2]), 1), shade(q, 0.985)];
    };
    // SHOULDER_702 (29.12.2026): הכתף - הגוף והשרוול נפגשים בעיקול רך (עד כאן ראו כדור על מפרק הכתף): כל נקודה של האחד שקרובה אל האחר יוצאת מעט החוצה, והנורמל שלה בין שניהם
    const bodyHi = (seated, AR) => {
      const K = 0.115, yo = seated ? -OFF : 0, B = robeHi(seated), R = 0.0725, dX = (y) => (spl(bX, y + 0.004) - spl(bX, y - 0.004)) / 0.008, dZ = (y) => (spl(bZ, y + 0.004) - spl(bZ, y - 0.004)) / 0.008;
      const cap = (S, E, x, y, z, o) => { const ex = E[0] - S[0], ey = E[1] - S[1], ez = E[2] - S[2], t = Math.max(0, Math.min(1, ((x - S[0]) * ex + (y - S[1]) * ey + (z - S[2]) * ez) / (ex * ex + ey * ey + ez * ez))), X = x - S[0] - ex * t, Y = y - S[1] - ey * t, Z = z - S[2] - ez * t, l = Math.hypot(X, Y, Z) || 1e-6; o[0] = X / l; o[1] = Y / l; o[2] = Z / l; return l - (R - 0.011 * t); };
      const tor = (x, y0, z, o) => { const y = Math.max(0.9, Math.min(1.895, y0 - yo)), bx = spl(bX, y), bz = spl(bZ, y), q = Math.hypot(x / bx, z / bz) || 1e-6; let X = x / (bx * bx * q), Z = z / (bz * bz * q), Y = -(x * x * dX(y) / (bx * bx * bx) + z * z * dZ(y) / (bz * bz * bz)) / q; const l = Math.hypot(X, Y, Z) || 1e-6; o[0] = X / l; o[1] = Y / l; o[2] = Z / l; return (q - 1) / l; };
      const soft = (g, dist, on) => { const P = g.attributes.position, N = g.attributes.normal, o = [0, 0, 0]; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); const f = on(x, y); if (f <= 0) continue; const b = Math.max(0, dist(x, y, z, o)); if (b >= K) continue; const w = (K - b) / K * Math.min(1, f), d = K * w * w / 4, m = 0.5 * w, nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i); P.setXYZ(i, x + nx * d, y + ny * d, z + nz * d); const X = nx * (1 - m) + o[0] * m, Y = ny * (1 - m) + o[1] * m, Z = nz * (1 - m) + o[2] * m, l = Math.hypot(X, Y, Z) || 1; N.setXYZ(i, X / l, Y / l, Z / l); } return g; };
      const arms = AR.map((q) => armHi(...q));
      AR.forEach(([S, E], j) => { const lo = S[1] - 0.24; soft(B, (x, y, z, o) => cap(S, E, x, y, z, o), (x, y) => x * S[0] > 0 ? (y - lo) / 0.14 : 0); for (const g of arms[j]) soft(g, tor, (x, y) => (y - lo) / 0.14); });
      return [B].concat(...arms);
    };
    const armLo = (S, E, W) => [shade(at(sph(0.074, 0.074, 0.074, 6, 4), S[0], S[1], S[2]), 1), shade(limb(S, E, 0.072, 0.06, 6), 0.95), shade(at(sph(0.06, 0.06, 0.06, 6, 3), E[0], E[1], E[2]), 0.95), shade(limb(E, W, 0.058, 0.048, 6), 0.9)];
    // a hand lying flat: the palm, the fingers a little bent, the thumb at the inner side (sd: the arm's side; dir: its way, from +z).
    // HAND_A2 (the user: "הידיים נראות מזעזע"): the hand of shared/frag/hand.js (tm_hand, in fewer faces) - from the wrist along +z,
    // the palm down; until now three balls
    const handFlat = (sd) => { const q = tm_hand({ sd, pose: "rest", low: true }).geo.clone(); q.rotateX(-Math.PI / 2); return q; };
    const hand = (sd, H, dir) => {
      const q = handFlat(sd);
      q.rotateY(dir);
      q.translate(H[0], H[1], H[2]);
      return skinPart(q);
    };
    // MUMIN_W: the hand on the stretched leg's thigh (its top at zH along the leg's line), the wrist a little above and behind it
    const handOnLeg = (L, sd) => {
      const LL = legLine(L), zH = 0.29, top = 0.097, dd = (zH - LL.up[1] * top) / LL.dir[1], yH = LL.yT + LL.dir[0] * dd + LL.up[0] * top + 0.004;
      const q = handFlat(sd);
      q.rotateX(LL.ga * 0.85);
      q.rotateY(-sd * 0.12);
      q.translate(sd * 0.125, yH, zH);
      return { W: [sd * 0.145, yH + 0.04, zH - 0.012], hand: skinPart(q) };
    };
    // MUMIN_W: a hand where the caller puts it - h = { H (its wrist's end of the palm), W (the wrist, the arm's end), rx, ry }
    const handAt = (sd, h) => { const q = handFlat(sd); if (h.rx) q.rotateX(h.rx); if (h.ry) q.rotateY(h.ry); q.translate(h.H[0], h.H[1], h.H[2]); return { W: h.W, hand: skinPart(q) }; };
    // ---------- FEET_484 (the user, 5.12.2026 18:50: "יכול להיות שיש מישהו עם נעליים בביהמ"ק? במודל שלי"; 19:04, decision 106: "ב רק
    // תשפר את הנעליים ותתאים אותן לנעליים אלגנטיות של היום. תוסיף גם את ג'"): until 4.8.3 every figure of this kit had two dark balls for
    // shoes (in the robe's own cloth), in the Temple too - against the model's own card "דיני כניסה לבית המקדש והר הבית" (Berakhot 9:5: "לא יכנס להר
    // הבית במקלו ובמנעלו"; the Rambam, Beit HaBechirah 7:2). Now each figure has BARE FEET inside the Temple Mount and SHOES outside it:
    // footBare - the heel, the arch, the ball, five toes, the ankle up into the robe (the skin's patch, the figure's own skin tone);
    // footShoe - a plain black leather shoe of today, as the user asked: an almond toe with a toe cap, a welted sole, a low heel, a dark
    // sock up into the robe. Both in the figure's units, the ankle over the origin, the floor at y 0, the toes to +z; sd: +1 the left
    // foot (at +x). MODEL CHOICES: the feet's and the shoe's form and measures.
    const bumpF = (a, b, x) => { const t = (x - a) / (b - a); return t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t); };
    const rowsOf = (T) => (v) => T[Math.round(v * (T.length - 1))];
    const FB_T = [0, 0.02, 0.07, 0.16, 0.3, 0.45, 0.6, 0.75, 0.88, 0.96, 1], FB_W = [[0, 0.026], [0.2, 0.03], [0.45, 0.0305], [0.75, 0.042], [1, 0.04]], FB_H = [[0, 0.04], [0.2, 0.06], [0.4, 0.05], [0.7, 0.03], [1, 0.02]];
    const footBare = (sd) => {
      const ZB = -0.062, LEN = 0.222, tv = rowsOf(FB_T), parts = [];   // from the heel's back to the toes' roots
      parts.push(surf(8, FB_T.length - 1, (u, v, o) => {
        const t = tv(v), a = u * TAU, cs = Math.cos(a), sn = Math.sin(a);
        const cap = t < 0.16 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - t / 0.16, 2))) : t > 0.9 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.9) / 0.1, 2))) : 1;
        o.x = spl(FB_W, t) * cap * Math.sign(cs) * Math.pow(Math.abs(cs), 0.8) + sd * 0.004 * bumpF(0.5, 1, t);
        o.y = 0.002 + (sn > 0 ? spl(FB_H, t) * (0.4 + 0.6 * cap) * Math.pow(sn, 0.85) : 0);
        o.z = ZB + t * LEN;
      }));
      for (let i = 0; i < 5; i++) {   // the toes, the great one at the inner side
        const rx = [0.0125, 0.0088, 0.0082, 0.0076, 0.007][i], rz = [0.022, 0.0175, 0.016, 0.0145, 0.013][i];
        parts.push(at(sph(rx, rx * 0.86, rz, 5, 4), sd * (-0.0265 + i * 0.0157), rx * 0.86 + 0.001, ZB + LEN - 0.01 + [0.013, 0.012, 0.008, 0.003, -0.003][i]));
      }
      parts.push(at(new CylinderGeometry(0.031, 0.035, 0.14, 8, 1, true), 0, 0.105, -0.012));   // the ankle, up under the hem
      return mergeGeometries(parts.map(skinPart));
    };
    const SH_T = [0, 0.012, 0.04, 0.085, 0.15, 0.23, 0.295, 0.305, 0.4, 0.5, 0.6, 0.69, 0.752, 0.76, 0.82, 0.88, 0.93, 0.965, 0.988, 1];
    const SH_W = [[0, 0.025], [0.15, 0.0325], [0.35, 0.034], [0.55, 0.04], [0.7, 0.0445], [0.82, 0.042], [0.92, 0.033], [1, 0.02]];
    const SH_H = [[0, 0.05], [0.08, 0.06], [0.3, 0.062], [0.42, 0.055], [0.6, 0.042], [0.8, 0.034], [0.93, 0.028], [1, 0.016]];
    const footShoe = (sd) => {
      const ZB = -0.078, LEN = 0.285, LEATHER = 0.026, SOLE = 0.012, tv = rowsOf(SH_T);
      const capW = (t) => (t < 0.085 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - t / 0.085, 2))) : t > 0.88 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.88) / 0.12, 2))) : 1);
      const ys = (t) => 0.022 - 0.01 * sstep(0.3, 0.52, t);                                                  // the sole's top: higher over the heel
      const lean = (t) => -sd * 0.006 * sstep(0.55, 1, t) + sd * 0.003 * bumpF(0.5, 0.9, t);                  // the toe a little to the inner side, the ball out
      const upper = surf(10, SH_T.length - 1, (u, v, o) => {
        const t = tv(v), a = u * TAU, cs = Math.cos(a), sn = Math.sin(a), k = capW(t), capOn = t >= 0.76 ? 0.0013 : 0;   // (the toe cap lies over the vamp)
        o.x = (spl(SH_W, t) * k + capOn) * Math.sign(cs) * Math.pow(Math.abs(cs), 0.75) + lean(t);
        o.y = ys(t) + (sn > 0 ? (spl(SH_H, t) * (t > 0.88 ? 0.35 + 0.65 * k : 1) + capOn) * Math.pow(sn, 0.85) : 0);
        o.z = ZB + t * LEN;
        o.c = LEATHER * (t === 0.752 && sn > 0 ? 0.45 : 1);                                                   // the cap's seam
      });
      const sole = surf(10, SH_T.length - 1, (u, v, o) => {
        const t = tv(v), a = u * TAU, cs = Math.cos(a), sn = Math.sin(a);
        o.x = (spl(SH_W, t) + 0.0045) * capW(t) * Math.sign(cs) * Math.pow(Math.abs(cs), 0.5) + lean(t);
        o.y = sn > 0 ? ys(t) + 0.001 : (t < 0.3 || t > 0.6 ? 0 : 0.009 * (1 - sstep(0.46, 0.6, t)));           // the heel's breast, the waist raised
        o.z = ZB - 0.004 + t * (LEN + 0.008);
        o.c = SOLE;
      });
      const sock = shade(at(new CylinderGeometry(0.03, 0.034, 0.15, 8, 1, true), 0, 0.12, -0.012), 0.016);
      return mergeGeometries([upper, sole, sock]);
    };
    const cache = {};
    // PEOPLE_KIT_211: `robe` - the robe's own colour (the cap and the far figure go with it); a standing figure holds the tablet
    // and the pen only when it is a scribe (kind "worker": the same body, its two hands before it)
    const clothOf = {};
    const clothMat = (robe) => (robe == null ? mCloth : clothOf[robe] || (clothOf[robe] = (() => { const m = mCloth.clone(); m.color.setHex(robe); return m; })()));
    const HIM = new Map(), clothHi = (m0) => { if (!HIM.has(m0)) { const m = m0.clone(); m.map = tm_clothTex(); HIM.set(m0, m); } return HIM.get(m0); };   // CLOTH_702: אותו הצבע, ועליו האריג - לקרובים אל העין
    // MUMIN_W: `mum` - { key, legOut (above), warp(v, part) - every point of the figure, [x, y, z] in its own units, moved (a bent back) }
    const warpGeo = (q, f, part) => {   // the points moved, the normals turned by the move's own Jacobian (no seam where a body was joined)
      if (!q) return q;
      const P = q.attributes.position, N = q.attributes.normal, e = 1e-3, v = [0, 0, 0], a = [0, 0, 0], b = [0, 0, 0], c = [0, 0, 0];
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        v[0] = x; v[1] = y; v[2] = z; f(v, part);
        if (N) {
          a[0] = x + e; a[1] = y; a[2] = z; f(a, part); b[0] = x; b[1] = y + e; b[2] = z; f(b, part); c[0] = x; c[1] = y; c[2] = z + e; f(c, part);
          for (let k = 0; k < 3; k++) { a[k] -= v[k]; b[k] -= v[k]; c[k] -= v[k]; }
          const nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i);
          const X = nx * (b[1] * c[2] - b[2] * c[1]) + ny * (c[1] * a[2] - c[2] * a[1]) + nz * (a[1] * b[2] - a[2] * b[1]);
          const Y = nx * (b[2] * c[0] - b[0] * c[2]) + ny * (c[2] * a[0] - c[0] * a[2]) + nz * (a[2] * b[0] - a[0] * b[2]);
          const Z = nx * (b[0] * c[1] - b[1] * c[0]) + ny * (c[0] * a[1] - c[1] * a[0]) + nz * (a[0] * b[1] - a[1] * b[0]);
          const l = Math.hypot(X, Y, Z) || 1;
          N.setXYZ(i, X / l, Y / l, Z / l);
        }
        P.setXYZ(i, v[0], v[1], v[2]);
      }
      P.needsUpdate = true;
      if (N) N.needsUpdate = true;
      q.computeBoundingSphere();
      q.computeBoundingBox();
      return q;
    };
    // TEF_YAD_701 (דיווח משתמש, 23.12.2026: ״הישראלים יכולים להניח גם תפילין של יד״): למי שאינו כהן - הלויים, וישראל שמביא קרבן (o.tef) - גם
    // תפילין של יד: בליטה קטנה תחת שרוול שמאל, והרצועה על כף היד ועל האצבע האמצעית (strap.js tm_tefYad). כאן היד השמאלית כפי שהיא בכל תנוחה
    const yadStrap = (pose, down) => {
      const q = tm_tefYad({ sd: 1, pose: "rest", w: 0.0086, t: 0.0016, low: true });
      if (pose === "stand" && down) { q.rotateY(-1.35); q.translate(0.31, 1.1, 0.05); return q; }
      const [H, d] = pose === "bench" ? [[0.13, 0.2, 0.27], -0.25] : pose === "ground" ? [[0.25, 0.195, 0.17], 0.1] : [[0.1, 1.395, 0.26], -0.3];
      q.rotateX(-Math.PI / 2); q.rotateY(d); q.translate(H[0], H[1], H[2]); return q;
    };
    const build = (pose, L, kind, robeCol, young, noArms, mum, down, bare, tefI) => {   // BARE_HEAD_603: bare - כיפה קטנה לאחור (המצורע המגולח: השמן ניתן על ראשו; KIPPAH_SMALL_603)
        // ARMS_DOWN_603: down - הידיים לצדי הגוף   // YOUNG_300: young - a short beard (the young priests of the water-drawing); MUSICIANS_305: noArms
      const key = pose + "|" + L.toFixed(3) + "|" + kind + "|" + (robeCol == null ? "" : robeCol) + (young ? "|young" : "") + (noArms ? "|na" : "") + (down ? "|dn" : "") + (bare ? "|bare" : "") + (tefI ? "|tef" : "") + (mum ? "|mum:" + mum.key : "");
      const yad = (kind === "levi" || !!tefI) && !noArms && !mum;   // TEF_YAD_701
      const legOut = mum && pose === "bench" ? mum.legOut || 0 : 0;   // MUMIN_W
      if (cache[key]) return cache[key];
      const seated = pose !== "stand", HY = HEAD_Y - (seated ? OFF : 0), SY = 1.728 - (seated ? OFF : 0), cloth = [], skin = [];
      const headT = (q) => at(q, 0, HY, 0);
      const wrap = TAL.on(kind, pose);   // TALLIT_REAL_603: דיין עטוף - בלי כיפה (הטלית על ראשו), בכל הרמות
      if (seated) cloth.push(robe([0.98, 1.13, 1.28, 1.43, 1.58, 1.644, 1.708, 1.772, 1.836, 1.9], -OFF, false));
      else cloth.push(robe([0.1, 0.4, 0.7, 1.0, 1.3, 1.45, 1.58, 1.644, 1.708, 1.772, 1.836, 1.9], 0, true));
      // CLOTH_702: לששת הקרובים אל העין (crowd: close) - גם הגוף שלם: קפלים, כתפיים ושרוולים (robeHi, armHi); ARH - קווי הזרועות, LOW - מה שהם מחליפים
      const ARH = [], LOW = new Set([cloth[0]]), arm = (S, E, W) => { ARH.push([S, E, W]); const q = armLo(S, E, W); for (const g of q) LOW.add(g); return q; };
      for (const sd of [-1, 1]) {
        if (pose === "bench") {
          const HO = sd === legOut ? handOnLeg(L, sd) : mum && mum.hand && mum.hand[sd] ? handAt(sd, mum.hand[sd]) : null;   // MUMIN_W: the hand of the stretched leg's side lies on its thigh, along its slope; or where the caller puts it
          if (!noArms) for (const q of arm([sd * 0.245, SY - 0.01, 0], [sd * 0.27, 0.43, 0.03], HO ? HO.W : [sd * 0.15, 0.225, 0.26])) cloth.push(q);   // (EAT_B2: noArms - the arms are the caller's)
          if (!noArms) skin.push(HO ? HO.hand : hand(sd, [sd * 0.13, 0.2, 0.27], -sd * 0.25));
        } else if (pose === "ground") {
          if (!noArms) for (const q of arm([sd * 0.245, SY - 0.01, 0], [sd * 0.285, 0.44, -0.02], [sd * 0.262, 0.225, 0.15])) cloth.push(q);   // NOARMS_GROUND_503 (יוני: ״נהיו לו ידיים כפולות״): איש שעל הקרקע שמר את ידיו שלו גם עם o.arms === false - שני זוגות
          if (!noArms) skin.push(hand(sd, [sd * 0.25, 0.195, 0.17], sd * 0.1));
          cloth.push(shade(at(sph(0.115, 0.095, 0.14, 6, 4), sd * 0.255, 0.085, 0.2), 1));                           // the knees under the robe
        } else {
          // ARMS_DOWN_603 (יוני, 14.12.2026: ״בשווקים האנשים עם ידיים מוטות קדימה במקום ידיים לצדי הגוף״): o.armsDown - הזרועות יורדות
          // לצדי הגוף, המרפק מעט לאחור והיד מעט לפנים, כמו אדם שעומד בלי לאחוז דבר
          if (down) {
            if (!noArms) for (const q of arm([sd * 0.25, SY - 0.01, 0], [sd * 0.3, 1.4, -0.03], [sd * 0.31, 1.1, 0.05])) cloth.push(q);
            if (!noArms) { const q = tm_hand({ sd, pose: "rest", low: true }).geo.clone(); q.rotateY(-sd * 1.35); q.translate(sd * 0.31, 1.1, 0.05); skin.push(skinPart(q)); }   // (יד תלויה: האצבעות למטה, כף היד אל הירך)
            continue;
          }
          // (a man facing +z: his left is at +x) the left hand under the tablet, the right hand on it with the pen
          const W = sd > 0 ? [0.11, 1.4, 0.25] : [-0.1, 1.46, 0.27];
          if (!noArms) for (const q of arm([sd * 0.25, SY - 0.01, 0], [sd * 0.275, 1.4, 0.02], W)) cloth.push(q);   // MUSICIANS_305
          if (!noArms) skin.push(hand(sd, sd > 0 ? [0.1, 1.395, 0.26] : [-0.09, 1.475, 0.27], -sd * 0.3));
        }
      }
      if (yad) cloth.push(shade(at(sph(0.026, 0.034, 0.026, 8, 6), 0.215, SY - 0.17, 0.052), 1));   // TEF_YAD_701: הקציצה תחת השרוול, בזרוע שמאל, נוטה אל הגוף
      if (pose === "bench") cloth.push(lapBench(L, legOut));
      else if (pose === "ground") cloth.push(shade(at(sph(0.3, 0.115, 0.24, 10, 4), 0, 0.075, 0.17), 0.8));         // the robe over the crossed legs
      else if (kind === "scribe") {
        skin.push(shade(flatUV(at(rot(new BoxGeometry(0.21, 0.016, 0.27), -0.5), 0.01, 1.455, 0.37), 0.92, 0.86), 1));   // the scribe's tablet ("וכותבין", Sanhedrin 4:3)
        cloth.push(shade(limb([-0.07, 1.5, 0.36], [-0.11, 1.6, 0.33], 0.006, 0.004, 5), 0.5));                          // and his pen
      }
      // FEET_484: the two feet - bare, and in shoes (a man on the ground: his feet under the robe - none; MUMIN_W: the stretched leg's
      // foot is the caller's): the near level's, each its own InstancedMesh (crowd)
      const feet = pose === "ground" ? null : (() => {
        const y0 = pose === "bench" ? -L : 0, z0 = pose === "bench" ? 0.355 : 0, bare = [], shoe = [];
        for (const sd of [-1, 1]) {
          if (pose === "bench" && sd === legOut) continue;
          bare.push(at(rot(footBare(sd), 0, sd * 0.2, 0), sd * 0.1, y0, z0));
          shoe.push(at(rot(footShoe(sd), 0, sd * 0.13, 0), sd * 0.1, y0, z0 + 0.006));
        }
        return { bare: mergeGeometries(bare), shoe: mergeGeometries(shoe) };
      })();
      // GENTILE_503 (יוני, 14.12.2026: ״אם הם כובסים נוכרים הם צריכים להיראות נוכרים! דהינו עם שער ונראות רגילה רק בגדים יותר פרועים וללא
      // כיפה״): הסוג "gentile" - בלי כיפה; השער על כל הראש (כיפת שער על הקודקוד, והסרט סביבה)
      const capHair = (ws, hs) => { const q = sph(HR[0] * 1.075, HR[1] * 1.075, HR[2] * 1.075, ws, hs, 0, TAU, 0, 1.05), P = q.attributes.position;   // פרוע: כל נקודה מעט פנימה או החוצה (לא קסדה חלקה)
        for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), f = 1 + 0.035 * Math.sin(x * 61 + z * 37) * Math.cos(y * 43 + x * 19); P.setXYZ(i, x * f, y * f, z * f); }
        q.computeVertexNormals(); return shade(at(q, 0, 0.006, -0.012), 0.9); };
      if (kind !== "gentile" && !wrap) cloth.push(headT(bare ? kippahSmall(14, 3) : kind === "kohen" ? hatK() : kind === "levi" || tefI ? kippahBack(14, 3) : kind === "woman" ? kerchief(16, 7) : kippah(14, 3)));
      else if (kind === "gentile") cloth.push(headT(shade(at(sph(HR[0] * 1.055, HR[1] * 1.055, HR[2] * 1.055, 16, 6, 0, TAU, 0, 1.1), 0, 0.005, -0.011), 0.3)));   // GENTILE_503 (יוני: ״עדיין בלי שער״): תחת כיפת השער - כיפה כהה מבד הגלימה: מרקם הקווצות חותך את הכיפה (alphaTest) כשהיא קטנה במרחק, והראש נראה קרח
      const avG = kind === "kohen" ? avnet(seated ? -OFF : 0, 40, 12) : null;   // AVNET_305
      // FACE_E: the head with its neck, and its hair - face.js's: "lo" for every near figure; "hi" (and the balls of the eyes) for the few
      // nearest the eye (crowd: `close`). The beards as until now: the young a short one; the students none, their peyot; the others
      // three lengths (their ends where they were: face.js's length is from the chin)
      const F2 = (g) => headT(g.clone());
      const beards = kind === "student" || kind === "woman" ? [["none", 0, 0]] : young ? [["short", 0, 2.0]] : [["full", 0.167, 1.1], ["full", 0.107, 3.3], ["full", 0.057, 5.2]];
      const rgba = (q) => { const c = q.attributes.color, a = new Float32Array(c.count * 4); for (let i = 0; i < c.count; i++) { a[i * 4] = c.getX(i); a[i * 4 + 1] = c.getY(i); a[i * 4 + 2] = c.getZ(i); a[i * 4 + 3] = 1; } q.setAttribute("color", new Float32BufferAttribute(a, 4)); return q; };   // (face.js's hair has an alpha)
      const hairOf = (d) => beards.map(([b, len, w2]) => mergeGeometries([F2(FACE.hair({ d, len, w2, beard: b }))].concat(kind === "student" ? peyot().map((q) => rgba(headT(q))) : kind === "gentile" ? [rgba(headT(capHair(16, 6)))] : [])));
      let closeG = null;   // (the full face is made only when one of the crowd first comes near the eye)
      const head = F2(FACE.head("lo")), hair = hairOf("lo"), close = { HY, geo: () => closeG || (closeG = { head: F2(FACE.head("hi")), eyes: F2(FACE.eyes()), hair: hairOf("hi"), cloth: mergeGeometries(bodyHi(seated, ARH).concat(cloth.filter((g) => !LOW.has(g)))) }) };
      // PEOPLE_KIT_205 - the plain figure (from ~22 amot): the same body in a few faces - the robe, the lap, the arms, the kippah; the
      // head with its painted face; the beard (or a young man's hair and peyot) in its own colour
      const mc = [], ms = [], mh = [];
      mc.push(robe(seated ? [0.98, 1.3, 1.58, 1.745, 1.9] : [0.1, 0.7, 1.3, 1.58, 1.745, 1.9], seated ? -OFF : 0, false, 8));
      if (pose === "bench") {
        mc.push(shade(at(new BoxGeometry(0.4, 0.19, 0.46), 0, 0.105, 0.2), 0.95));
        if (!legOut) mc.push(shade(at(new BoxGeometry(0.38, L, 0.17), 0, -L / 2 + 0.06, 0.385), 0.88));
        else {   // MUMIN_W: the bent leg alone, and the stretched one along its line to the hem
          mc.push(shade(at(new BoxGeometry(0.19, L, 0.17), -legOut * 0.1, -L / 2 + 0.06, 0.385), 0.88));
          const LL = legLine(L), q = LL.at(0.22), bx = new BoxGeometry(0.19, 0.17, 0.44);
          bx.rotateX(LL.ga);
          mc.push(shade(at(bx, legOut * LL.x, q[0], q[1]), 0.92));
        }
      } else if (pose === "ground") mc.push(shade(at(sph(0.36, 0.115, 0.26, 8, 3), 0, 0.075, 0.17), 0.85));
      for (const sd of [-1, 1]) {
        const E = pose === "bench" ? [sd * 0.27, 0.43, 0.03] : pose === "ground" ? [sd * 0.285, 0.44, -0.02] : [sd * 0.275, 1.4, 0.02];
        const W = pose === "bench" ? (sd === legOut ? handOnLeg(L, sd).W : mum && mum.hand && mum.hand[sd] ? mum.hand[sd].W : [sd * 0.15, 0.225, 0.26]) : pose === "ground" ? [sd * 0.262, 0.225, 0.15] : (sd > 0 ? [0.11, 1.4, 0.25] : [-0.1, 1.46, 0.27]);   // MUMIN_W
        if (!noArms) mc.push(shade(limb([sd * 0.245, SY - 0.01, 0], E, 0.074, 0.06, 5), 0.95));
        if (!noArms) mc.push(shade(limb(E, W, 0.058, 0.048, 5), 0.9));
        if (!noArms) ms.push(skinPart(at(sph(0.04, 0.017, 0.1, 4, 3), W[0] - sd * 0.02, W[1] - 0.02, W[2] + 0.1)));   // HAND_A2: as long as the near one
      }
      if (pose === "stand" && kind === "scribe") ms.push(shade(flatUV(at(rot(new BoxGeometry(0.21, 0.016, 0.27), -0.5), 0.01, 1.455, 0.37), 0.92, 0.86), 1));
      if (kind !== "gentile" && !wrap) mc.push(headT(bare ? kippahSmall(10, 2) : kind === "kohen" ? hatK(8, 6) : kind === "levi" || tefI ? kippahBack(10, 2) : kind === "woman" ? kerchief(10, 4) : kippah(10, 2)));
      else if (kind === "gentile") mh.push(headT(capHair(10, 3)));   // GENTILE_503
      const avM = kind === "kohen" ? avnet(seated ? -OFF : 0, 16, 9) : null;   // AVNET_305
      {
        const k = new SphereGeometry(1, 10, 6), p = k.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), j = y < 0 ? y * y : 0; p.setXYZ(i, x * HR[0] * (1 - 0.2 * j), y * HR[1], z * HR[2] * (1 - 0.1 * j)); }
        k.computeVertexNormals();
        ms.push(headT(shade(faceUV(k), 1)));   // FACE_E: the face drawn before
      }
      mh.push(headT(hairRing(kind === "student", 10, 3, 0)));   // PEOPLE_KIT_211C: the hair round the head, in a few faces
      if ((kind === "levi" || tefI) && !wrap) mh.push(headT(shade(at(rot(sph(HR[0] * 1.035, HR[1] * 1.03, HR[2] * 1.035, 10, 3, 0, TAU, 0, 1.02), 0.1), 0, 0.001, 0), 0.9)));   // CROWN_HAIR_702 (דיווח, 27.12.2026: ״הישראלים קרחים״): שיער גם על הקודקוד, מלפני הכיפה שנוטה לאחור
      if (kind === "student") {
        mh.push(headT(shade(sph(HR[0] * HS, HR[1] * HS, HR[2] * HS, 8, 2, 0, TAU, 0, 0.8), 0.92)));
        for (const sd of [-1, 1]) mh.push(headT(shade(at(sph(0.015, 0.07, 0.018, 4, 3), sd * 0.123, -0.05, 0.05), 0.95)));
      } else if (kind !== "woman") mh.push(headT(beard(young ? 0.05 : 0.2, 2.2, 8, 3)));
      const mid = { cloth: mergeGeometries(mc), skin: mergeGeometries(ms), hair: mergeGeometries(mh), avnet: avM, tal: wrap ? TAL.geo(pose, L, 1) : null };   // TALLIT_REAL_603
      // from afar: the robe, the head and the kippah, plain
      const cR = robeCol == null ? new Color(0x26262c) : new Color(robeCol).multiplyScalar(0.9), cS = new Color(0xcfa07a), cK = robeCol == null ? new Color(0x121215) : new Color(robeCol).multiplyScalar(0.97), far = [];
      if (!seated) far.push(tint(at(new CylinderGeometry(0.17, 0.21, 1.8, 6), 0, 1.0, 0), cR));
      else {
        far.push(tint(at(new CylinderGeometry(0.16, 0.2, 0.9, 6), 0, 0.45, 0), cR));
        if (pose === "bench") {
          far.push(tint(at(new BoxGeometry(0.42, 0.2, 0.5), 0, 0.1, 0.22), cR));
          far.push(tint(at(new BoxGeometry(0.4, L, 0.19), 0, -L / 2 + 0.05, 0.39), cR));
        } else far.push(tint(at(sph(0.36, 0.12, 0.27, 6, 3), 0, 0.07, 0.17), cR));
      }
      far.push(tint(at(sph(HR[0], HR[1], HR[2], 6, 4), 0, HY, 0), cS));
      if (wrap) far.push(TAL.geo(pose, L, 2)[0]);   // TALLIT_REAL_603: מרחוק - דמות עטופה לבנה (בלי כיפה: הטלית מכסה אותה)
      else if (kind === "gentile") far.push(tint(at(sph(HR[0] * 1.08, HR[1] * 1.08, HR[2] * 1.08, 6, 2, 0, TAU, 0, 1.0), 0, HY, -0.006), new Color(0x3b2a1c)));   // GENTILE_503: השער
      else far.push(kind === "woman" ? tint(at(sph(HR[0] * 1.14, HR[1] * 1.12, HR[2] * 1.13, 6, 3, 0, TAU, 0, Math.PI * 0.62), 0, HY, -0.008), cR) : tint(at(sph(HR[0] * 1.09, HR[1] * 1.09, HR[2] * 1.09, 6, 2, 0, TAU, 0, 0.92), 0, HY, -0.004), cK));
      const R0 = { cloth: mergeGeometries(cloth), skin: skin.length ? mergeGeometries(skin) : null, head, hair, close, mid, far: mergeGeometries(far), avnet: avG, tef: kind === "kohen" || kind === "levi" || tefI ? (yad ? mergeGeometries([tefG(HY), yadStrap(pose, down)]) : tefG(HY)) : null, feet, tal: wrap ? TAL.geo(pose, L, 0) : null };   /* TALLIT_REAL_603 */   // TEFILLIN_A2; FACE_E: head, close; FEET_484: feet
      if (mum && mum.warp) {   // MUMIN_W: every part of the figure moved alike - near, mid and far, and the full face when it is made
        const f = mum.warp;
        for (const k of ["cloth", "skin", "head", "far", "avnet", "tef"]) warpGeo(R0[k], f, k);
        if (R0.tal) { for (const q of R0.tal) warpGeo(q, f, "cloth"); for (const q of mid.tal) warpGeo(q, f, "mid-cloth"); }   // TALLIT_REAL_603
        if (feet) { warpGeo(feet.bare, f, "cloth"); warpGeo(feet.shoe, f, "cloth"); }   // FEET_484 (as the old shoes, which were of the cloth)
        R0.hair.forEach((q) => warpGeo(q, f, "hair"));
        for (const k of ["cloth", "skin", "hair", "avnet"]) warpGeo(mid[k], f, "mid-" + k);
        const g0 = close.geo;
        let gW = null;
        close.geo = () => gW || (gW = (() => { const C = g0(); warpGeo(C.head, f, "head"); warpGeo(C.eyes, f, "eyes"); C.hair.forEach((q) => warpGeo(q, f, "hair")); warpGeo(C.cloth, f, "cloth"); return C; })());
      }
      return (cache[key] = R0);
    };
    let closeWarm = false;   // FLY_HITCH_603
    const LOD = [], m4 = new Matrix4(), qt = new Quaternion(), sc = new Vector3(), ps = new Vector3(), up = new Vector3(0, 1, 0), c3 = new Color(), wp = new Vector3();
    const crowd = (parent, pts, o) => {
      // ARMS_DOWN_702 (יוני, 28.12.2026, 09:10, על אנשים ברחובות עיר דוד: ״למה הידיים שלו לא צמודות לגוף? זה נראה לי משותף לכל האנשים ההולכים״): מי שעומד או הולך ואינו אוחז
      // דבר - זרועותיו לצדי גופו. עד כאן זו הייתה בחירה של כל מקום (o.armsDown), וברירת המחדל - ידיים מושטות לפנים. מי שאוחז או עושה (ספר, לפיד, מוט, סל) - armsDown: false במקומו
      const dnA = o.armsDown != null ? !!o.armsDown : o.arms !== false && (o.kind === "worker" || o.kind === "student" || o.kind === "woman" || o.kind === "gentile");
      const n = pts.length, L = o.pose === "bench" ? o.seat / o.s : 0, G = build(o.pose, L, o.kind, o.robe, !!o.young, o.arms === false, o.mum, dnA && o.pose === "stand" && o.kind !== "scribe", !!o.shaved, o.tef === true && o.kind !== "kohen" && o.kind !== "levi"), mCl0 = o.mum && o.mum.legOut ? (() => { const m = clothMat(o.robe).clone(); m.side = DoubleSide; return m; })() : clothMat(o.robe);   // MUMIN_W: the raised hem - its inner side seen
      const near = new Group(), mid = new Group(), far = new Group(), anchor = new Group();
      const mk = (g, m, c) => { const im = new InstancedMesh(g, m, c || n); im.castShadow = false; im.receiveShadow = true; im.userData.noPick = true; if (o.name) im.name = o.name; return im; };   // (PEOPLE_KIT_205: no figure casts a shadow)
      const cloth = mk(G.cloth, mCl0), skin = G.skin ? mk(G.skin, mSkin) : null, head = mk(G.head, mSkin), hairs = G.hair.map((g) => mk(g, mHairA)), cnt = hairs.map(() => 0), fm = mk(G.far, mFar);   // FACE_E: head (and the hair's texture)
      // CLOTH_TINT_702 (סריקת ההדגמות, C-049: ״כל שורה בצבע בגד אחד - נראה כמו מסדר ולא כמו קהל״): o.tint(i) - צבע הבגד של הדמות ה־i (כפל הצבע שבחומר); o.vary - כמה הגבהים שונים זה מזה
      const tC = typeof o.tint === "function" ? (() => { const b = new Color(o.robe); return pts.map((_, i) => { const a = new Color(o.tint(i)); return new Color(a.r / Math.max(b.r, 0.004), a.g / Math.max(b.g, 0.004), a.b / Math.max(b.b, 0.004)); }); })() : null;
      const mCl = mk(G.mid.cloth, mCl0), mSk = mk(G.mid.skin, mSkin), mHr = mk(G.mid.hair, mHair);
      // SHAVED_603 (יוני: ״המצורעים תוסיף מצורע מגולח״; ״יגלח את־כל־שערו את־ראשו ואת־זקנו ואת גבת עיניו״, ויקרא יד, ט): o.shaved - בלי
      // שיער הראש, הזקן והגבות (כל השיער של הדמות הוא גוף אחד, והוא אינו מוצג)
      if (o.shaved) { for (const h of hairs) h.visible = false; mHr.visible = false; }
      // (o.avnet === false - priestly garments without the avnet: the young priests on the ladders, the user's decision 68 (1), agent B2)
      const noAv = o.avnet === false, avN = G.avnet && !noAv ? mk(G.avnet, AVN.mat()) : null, avD = G.mid.avnet && !noAv ? mk(G.mid.avnet, AVN.mat()) : null;   // AVNET_305
      const tef = G.tef ? mk(G.tef, mTefP) : null;   // TEFILLIN_A2
      // TALLIT_REAL_603: הטלית - גוף משלה בכל רמה, באותו מקום של הדמות; שתי צורות (ראי) לסירוגין: talAt[i] - הצורה של דמות i ומקומה בה
      const talN = G.tal ? G.tal.map((q) => mk(q, TAL.mat())) : null, talM = talN ? G.mid.tal.map((q) => mk(q, TAL.mat())) : null, talAll = talN ? talN.concat(talM) : [], talAt = [], talC = [0, 0];
      if (avN) AVN.meshes.push(avN, avD);
      // FEET_484: o.feet "bare" | "shoe" - as said; else by the figure's place: bare inside the Temple Mount (ctx.shared.harHabayitHas(x, z),
      // each house's 20-mount.js - the square of its walls), in shoes outside it. A figure that walks in through a gate of the Mount
      // (the walker of walk mode, the processions from the Shiloach) is barefoot from the gate, and in shoes again when it goes out
      const feetMode = o.feet === "bare" || o.feet === "shoe" ? o.feet : "auto";
      const ftB = G.feet ? mk(G.feet.bare, mSkin) : null, ftS = G.feet ? mk(G.feet.shoe, mShoe) : null, SHOD = [], ftAt = [];
      let ax = 0, az = 0;
      for (const p of pts) { ax += p[0] / n; az += p[1] / n; }
      let R = 0;
      const slots = [];   // MUSICIANS_305: each figure's hair - its mesh and place there
      const M = [], SC = [], CS = [], CH = [];   // FACE_E: each figure's matrix, scale, skin's and hair's colours
      pts.forEach(([x, z, yaw, py], i) => {   // (ROUTE_CROWD_B2: an optional 4th - the figure's own height, for a crowd on sloping ground)
        const big = o.big === i, j0 = big ? 0 : rnd(), s = o.s * (big ? 1.08 : o.exact ? 1 : o.vary ? 1 - o.vary + j0 * o.vary * 1.4 : 0.97 + j0 * 0.06), fw = o.fwd || 0;   // NAZIR_LOCKS_211: o.exact - the size and the turn as given
        const jy = (rnd() - 0.5) * (o.pose === "bench" ? 0.16 : 0.3);
        qt.setFromAxisAngle(up, yaw + (o.exact ? 0 : jy));
        m4.compose(ps.set(x + Math.sin(yaw) * fw, py != null ? py : o.y, z + Math.cos(yaw) * fw), qt, sc.set(s, s, s));
        for (const im of [cloth, skin, head, fm, mCl, mSk, mHr]) if (im) im.setMatrixAt(i, m4);
        if (tC) for (const im of [cloth, mCl, fm]) im.setColorAt(i, tC[i]);   // CLOTH_TINT_702
        M[i] = m4.clone(); SC[i] = s;   // FACE_E: each figure's place, for `close`
        if (avN) { avN.setMatrixAt(i, m4); avD.setMatrixAt(i, m4); }   // AVNET_305
        if (tef) tef.setMatrixAt(i, m4);   // TEFILLIN_A2
        if (talN) { const t = i & 1, k = talC[t]++; talAt[i] = [t, k]; talN[t].setMatrixAt(k, m4); talM[t].setMatrixAt(k, m4); }   // TALLIT_REAL_603
        c3.setHex(SKINS[(i * 5 + 1) % SKINS.length]);
        if (skin) skin.setColorAt(i, c3);
        head.setColorAt(i, c3);
        mSk.setColorAt(i, c3);
        CS[i] = c3.clone();
        const pal = TONES[o.kind === "student" || o.young ? 3 : (o.tone ? o.tone(i) : 1)], k = big ? 0 : (i * 7 + 3) % hairs.length;
        c3.setHex(big ? TONES[0][2] : pal[Math.floor(rnd() * pal.length)]);
        hairs[k].setMatrixAt(cnt[k], m4);
        hairs[k].setColorAt(cnt[k], c3);
        mHr.setColorAt(i, c3);
        CH[i] = c3.clone();
        slots[i] = [k, cnt[k]];
        cnt[k]++;
        R = Math.max(R, Math.hypot(x - ax, z - az));
      });
      hairs.forEach((h, k) => { h.count = cnt[k]; });
      if (talN) for (const t of [0, 1]) talN[t].count = talM[t].count = talC[t];   // TALLIT_REAL_603
      for (const im of [cloth, skin, head, fm, mCl, mSk, mHr].concat(hairs, avN ? [avN, avD] : [], tef ? [tef] : [], talAll).filter(Boolean)) {   // AVNET_305, TEFILLIN_A2; FACE_E: head
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        if (im.count > 0) (im === fm ? far : im === mCl || im === mSk || im === mHr || im === avD || (talM && talM.includes(im)) ? mid : near).add(im);   // TALLIT_REAL_603
      }
      // FEET_484: each of the two meshes holds only its own figures, packed (ftAt[i]: figure i's place in its mesh), so that a crowd all
      // barefoot draws no shoe at all; laid again when a figure's state changes. Not culled (their instances change)
      const feetLay = () => {
        let b = 0, sN = 0;
        for (let i = 0; i < n; i++) {
          if (SHOD[i]) { ftS.setMatrixAt(sN, M[i]); ftAt[i] = sN++; }
          else { ftB.setMatrixAt(b, M[i]); ftB.setColorAt(b, CS[i]); ftAt[i] = b++; }
        }
        ftB.count = b; ftS.count = sN; ftB.visible = b > 0; ftS.visible = sN > 0;
        ftB.instanceMatrix.needsUpdate = ftS.instanceMatrix.needsUpdate = true;
        if (ftB.instanceColor) ftB.instanceColor.needsUpdate = true;
      };
      if (ftB) {
        for (let i = 0; i < n; i++) SHOD[i] = feetMode === "shoe";
        for (const im of [ftB, ftS]) { im.frustumCulled = false; near.add(im); }
        feetLay();
      }
      near.visible = false;
      far.visible = false;
      anchor.position.set(ax, o.y, az);
      for (const q of [near, mid, far, anchor]) parent.add(q);
      // FACE_E: THE NEAREST FIGURES' FULL FACE - of a crowd seen near (its near level), the figures nearest the eye (up to CLOSE_N; nearer
      // than CLOSE_K amot for each amah of the figure's scale - as the priests' kit's LOD_FAR, 9 amot for its 1.4) have face.js's "hi"
      // head, eyes and hair; their own "lo" ones are folded away meanwhile. Chosen again as the eye moves (only when the set changes)
      const CLOSE_N = Math.min(n, 6), CLOSE_K = 6.4, Z0 = new Matrix4().makeScale(0, 0, 0);
      let CL = null, clAll = [];
      const makeCL = () => {
        const C = G.close.geo();
        CL = { head: mk(C.head, mSkin, CLOSE_N), eyes: mk(C.eyes, mEyeP, CLOSE_N), cloth: mk(C.cloth, clothHi(mCl0), CLOSE_N), hair: C.hair.map((g) => mk(g, mHairHi, CLOSE_N)) };   // CLOTH_702: cloth
        clAll = [CL.head, CL.eyes, CL.cloth].concat(CL.hair);
        for (const im of clAll) { im.count = 0; im.visible = false; im.frustumCulled = false; near.add(im); im.updateMatrixWorld(true); }
        if (o.shaved) { for (const im of CL.hair) im.visible = false; clAll = [CL.head, CL.eyes, CL.cloth]; }   // SHAVED_603: גם בפנים הקרובות - בלי שיער, זקן וגבות   // (made during a frame: placed at once)
      };
      // FLY_HITCH_603: הקהל הראשון של הערכה בונה את הפנים הקרובות מיד (מוסתרות, בלי אף דמות) - ובהן צבע לכל מופע, כמו בשימוש - כדי
      // שההידור שבטעינה יכין את התוכניות שלהן. עד כאן הן נבנו רק כשהעין התקרבה, וההידור עצר את התעופה באמצע (״לשונית המזבח״)
      if (!closeWarm && !o.noClose) {
        closeWarm = true;
        try { makeCL(); const wc = new Color(1, 1, 1); CL.head.setColorAt(0, wc); for (const im of CL.hair) im.setColorAt(0, wc); } catch (e) { console.warn("[people] close faces warm:", e && e.message); }
      }
      const sel = new Map(), wInv = new Matrix4(), cL = new Vector3(), hp = new Vector3();
      const lastCamera = new Vector3(), lastParent = new Matrix4();
      let selKey = "", poseVersion = 0, lastPose = -1, lastFactor = 0;
      // FEET_484: the state by the place, when the crowd is seen near - only when a figure or the crowd's parent has moved
      const ftP = new Vector3(), ftParent = new Matrix4();
      let ftPose = -1;
      const feet = !ftB || feetMode !== "auto" ? null : {
        update() {
          const has = ctx.shared && ctx.shared.harHabayitHas;
          if (typeof has !== "function") return;
          parent.updateWorldMatrix(true, false);
          if (ftPose === poseVersion && ftParent.equals(parent.matrixWorld)) return;
          ftPose = poseVersion; ftParent.copy(parent.matrixWorld);
          let ch = false;
          for (let i = 0; i < n; i++) { ftP.setFromMatrixPosition(M[i]).applyMatrix4(parent.matrixWorld); const sh = !has(ftP.x, ftP.z); if (sh !== SHOD[i]) { SHOD[i] = sh; ch = true; } }
          if (ch) feetLay();
        }
      };
      const putClose = (i, j) => {   // figure i as the j-th of the near ones
        const sl = slots[i], hk = CL.hair[sl[0]], hj = hk.count++;
        CL.head.setMatrixAt(j, M[i]); CL.head.setColorAt(j, CS[i]); CL.eyes.setMatrixAt(j, M[i]);
        hk.setMatrixAt(hj, M[i]); hk.setColorAt(hj, CH[i]);
        sel.set(i, [j, sl[0], hj]);
        head.setMatrixAt(i, Z0); hairs[sl[0]].setMatrixAt(sl[1], Z0);
        CL.cloth.setMatrixAt(j, M[i]); cloth.setMatrixAt(i, Z0); if (tC) CL.cloth.setColorAt(j, tC[i]);   // CLOTH_702, CLOTH_TINT_702
      };
      const flagAll = () => { for (const im of clAll.concat([head, cloth], hairs)) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; } };
      const close = {
        update(cam, f) {
          // Selecting the same six faces does not need a per-figure distance scan, sort and temporary arrays every frame.
          // Test the parent's full matrix as well as the eye/lens: a moving crowd still updates while the camera stands still.
          if (lastPose === poseVersion && lastFactor === f && lastCamera.equals(cam.position) && lastParent.equals(parent.matrixWorld)) return;
          lastPose = poseVersion; lastFactor = f;
          lastCamera.copy(cam.position); lastParent.copy(parent.matrixWorld);
          wInv.copy(parent.matrixWorld).invert();
          cL.copy(cam.position).applyMatrix4(wInv);
          const cand = [];
          for (let i = 0; i < n; i++) { hp.set(0, G.close.HY, 0).applyMatrix4(M[i]); const d = hp.distanceTo(cL) * f; if (d < CLOSE_K * SC[i]) cand.push([d, i]); }
          cand.sort((a, b) => a[0] - b[0]);
          if (cand.length > CLOSE_N) cand.length = CLOSE_N;
          const key = cand.map((c) => c[1]).sort((a, b) => a - b).join(",");
          if (key === selKey) return;
          selKey = key;
          if (!CL) makeCL();
          // CROWD_SPHERE_702: מידת הקהל (לפיה יודעים אם הוא בשדה הראייה) נמדדת לפני שמקפלים ממנו דמות. עד כאן היא נמדדה אחרי הקיפול, בלי הדמות המקופלת, וכשהעין עברה אל דמות
          // אחרת - גופה וראשה של הראשונה לא צוירו, ונשארו ממנה רק הידיים (בלשכת הנזירים: האיש שמצפון לדוד)
          for (const im of [head, cloth].concat(hairs)) if (!im.boundingSphere && im.count > 0) im.computeBoundingSphere();
          for (const i of sel.keys()) { head.setMatrixAt(i, M[i]); cloth.setMatrixAt(i, M[i]); const sl = slots[i]; hairs[sl[0]].setMatrixAt(sl[1], M[i]); }
          sel.clear();
          for (const im of CL.hair) im.count = 0;
          cand.forEach(([, i], j) => putClose(i, j));
          CL.head.count = CL.eyes.count = CL.cloth.count = cand.length;
          for (const im of clAll) im.visible = im.count > 0;
          flagAll();
        }
      };
      LOD.push({ near, mid, far, anchor, parent, R: R * 1.0, lv: 1, k: o.lodK > 0 ? o.lodK : 1, min: o.minLv | 0, max: o.maxLv >= 0 ? o.maxLv : 2, tef, close, feet });   // DRESS_501: maxLv - קהל שתמיד בדמות המלאה (0)   // PEOPLE_LOD_304: lodK, minLv (this house's copy); TEFILLIN_A2; FACE_E: close; FEET_484: feet
      // MUSICIANS_305: the crowd's handle - its level of detail, and a figure moved (its matrix: place, turn, scale)
      const lodE = LOD[LOD.length - 1], allIm = [cloth, skin, fm, mCl, mSk, mHr].concat(avN ? [avN, avD] : [], tef ? [tef] : []).filter(Boolean);   // AVNET_305, TEFILLIN_A2
      let disposed = false;
      near.userData.crowd = {
        lod: lodE, at: (i) => M[i], n,   // CLOTH_TINT_702: מקומה של דמות (להליכה של כל אחד לעצמו)
        // Removing scene children alone leaves their LOD entry (and sash-material subscription) alive. Release only this
        // crowd's instance buffers: its geometry, face textures and ordinary materials belong to the shared people cache.
        dispose() {
          if (disposed) return;
          disposed = true;
          const i = LOD.indexOf(lodE);
          if (i >= 0) LOD.splice(i, 1);
          for (const im of avN ? [avN, avD] : []) {
            const j = AVN.meshes.indexOf(im);
            if (j >= 0) AVN.meshes.splice(j, 1);
          }
          for (const im of allIm.concat([head], hairs, clAll, ftB ? [ftB, ftS] : [], talAll)) im.dispose();   // TALLIT_REAL_603: talAll
          if (o.mum && o.mum.legOut) mCl0.dispose();   // this crowd's private double-sided clone
          for (const g of [near, mid, far, anchor]) { g.removeFromParent(); g.clear(); }
        },
        pose(i, m) {
          if (disposed) return;
          for (const im of allIm) im.setMatrixAt(i, m);
          if (talN) { const t = talAt[i]; talN[t[0]].setMatrixAt(t[1], m); talM[t[0]].setMatrixAt(t[1], m); }   // TALLIT_REAL_603
          M[i].copy(m);
          if (ftB) (SHOD[i] ? ftS : ftB).setMatrixAt(ftAt[i], m);   // FEET_484
          poseVersion++;
          const c = sel.get(i), sl = slots[i];
          if (c) { CL.head.setMatrixAt(c[0], m); CL.eyes.setMatrixAt(c[0], m); CL.cloth.setMatrixAt(c[0], m); cloth.setMatrixAt(i, Z0); CL.hair[c[1]].setMatrixAt(c[2], m); }   // FACE_E: a near one - its full face moves
          else { head.setMatrixAt(i, m); if (sl) hairs[sl[0]].setMatrixAt(sl[1], m); }
        },
        done() { if (!disposed) for (const im of allIm.concat([head], hairs, clAll, ftB ? [ftB, ftS] : [], talAll)) im.instanceMatrix.needsUpdate = true; },   // TALLIT_REAL_603: talAll
        feet: feet ? () => feet.update() : null   // FEET_484: the feet's state set now (a figure drawn outside the model's own frames)
      };
      return near;
    };
    // MUSICIANS_305 (the user, 19.11.2026 21:08: "צריך גם לעשות את הלוויים מנגנים... אם הם מנגנים, לא יכולים לעמוד כמו פסלים"; 21:10:
    // "ידיים של הכוהנים תופסות את החצוצרה, אי אפשר בלי"): ARMS THAT MOVE, for the figures of a crowd built with o.arms === false (their
    // own arms are left out, near and mid). rig(parent, n, o) - o = { robe (the sleeves' colour), skin(i) (the hand's tint, as the
    // crowd's SKINS index) } -> { g, arm(i, side, M, S, E, W), done() }: the arm `side` (+1 the left, at +x; -1 the right) of figure
    // i; M its matrix (place, turn, scale, in the parent's frame); S, E, W - the shoulder, the elbow and the wrist in the figure's own
    // units (its face to +z). The upper arm and the forearm are tubes from joint to joint, the joints round, the hand along the
    // forearm, its thumb inward. Every part one InstancedMesh; no shadows; not culled (the matrices change every frame).
    // This house's copy only.
    const rig = (parent, n, o) => {
      const g = new Group();
      g.name = "peopleRig";
      const mk = (geo, m, c) => { const im = new InstancedMesh(geo, m, c); im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; im.userData.noPick = true; g.add(im); return im; };
      const tube = (r0, r1) => shade(new CylinderGeometry(r1, r0, 1, 6, 1, true).translate(0, 0.5, 0), 0.93);
      const mC = clothMat(o.robe);
      const uA = mk(tube(0.072, 0.06), mC, 2 * n), fA = mk(tube(0.058, 0.048), mC, 2 * n), jA = mk(shade(new SphereGeometry(1, 7, 5), 0.95), mC, 4 * n);
      const handG = (sd) => skinPart(handFlat(sd));   // HAND_A2: tm_hand (fewer faces), along the forearm
      const hA = { 1: mk(handG(1), mSkin, n), "-1": mk(handG(-1), mSkin, n) };
      const cH = new Color();
      for (let i = 0; i < n; i++) {
        cH.setHex(SKINS[((o.skin ? o.skin(i) : i) * 5 + 1) % SKINS.length]);
        hA[1].setColorAt(i, cH);
        hA[-1].setColorAt(i, cH);
      }
      for (const k of [1, -1]) if (hA[k].instanceColor) hA[k].instanceColor.needsUpdate = true;
      const Z0 = new Matrix4().makeScale(0, 0, 0), mL = new Matrix4(), mW = new Matrix4(), qA = new Quaternion(), qI = new Quaternion(), vA = new Vector3(), vS = new Vector3();
      const YV = new Vector3(0, 1, 0), ZV = new Vector3(0, 0, 1);
      for (const im of [uA, fA]) for (let j = 0; j < 2 * n; j++) im.setMatrixAt(j, Z0);   // until a figure's arm is set, it is not drawn
      for (let j = 0; j < 4 * n; j++) jA.setMatrixAt(j, Z0);
      for (let j = 0; j < n; j++) { hA[1].setMatrixAt(j, Z0); hA[-1].setMatrixAt(j, Z0); }
      const put = (im, j, P, Q, sx, sy, sz, M) => { mL.compose(P, Q, vS.set(sx, sy, sz)); mW.multiplyMatrices(M, mL); im.setMatrixAt(j, mW); };
      parent.add(g);
      return {
        g,
        arm(i, side, M, S, E, W) {
          const j = 2 * i + (side > 0 ? 1 : 0);
          vA.subVectors(E, S);
          const lu = vA.length() || 1e-6;
          qA.setFromUnitVectors(YV, vA.multiplyScalar(1 / lu));
          put(uA, j, S, qA, 1, lu, 1, M);
          vA.subVectors(W, E);
          const lf = vA.length() || 1e-6;
          vA.multiplyScalar(1 / lf);
          qA.setFromUnitVectors(YV, vA);
          put(fA, j, E, qA, 1, lf, 1, M);
          put(jA, 2 * j, S, qI, 0.074, 0.074, 0.074, M);
          put(jA, 2 * j + 1, E, qI, 0.06, 0.06, 0.06, M);
          qA.setFromUnitVectors(ZV, vA);
          put(hA[side > 0 ? 1 : -1], i, W, qA, 1, 1, 1, M);
        },
        done() { for (const im of [uA, fA, jA, hA[1], hA[-1]]) im.instanceMatrix.needsUpdate = true; }
      };
    };
    // PEOPLE_KIT_205: the level by the eye's distance from the crowd's edge (as it would be at a 45-degree lens); a tenth of slack
    // both ways, so that a level does not flicker at its border
    if (Array.isArray(ctx.animated)) ctx.animated.push(() => {
      const cam = ctx.camera;
      if (!cam) return;
      const f = cam.isPerspectiveCamera ? Math.tan(cam.fov * Math.PI / 360) / 0.4142 / (cam.zoom || 1) : 1;
      for (const e of LOD) {
        // These groups also belong to disabled layers and demonstrations. They cannot contribute a pixel while an ancestor
        // is hidden; resume their normal distance/pose checks immediately when that ancestor is shown again.
        let visible = true;
        for (let p = e.parent; p; p = p.parent) if (p.visible === false) { visible = false; break; }
        if (!visible) continue;
        e.anchor.getWorldPosition(wp);
        const d = Math.max(0, wp.distanceTo(cam.position) - e.R) * f * e.k;
        let lv = e.lv;
        if (lv === 0) lv = d > 24 ? (d > 132 ? 2 : 1) : 0;
        else if (lv === 1) lv = d < 20 ? 0 : d > 132 ? 2 : 1;
        else lv = d < 20 ? 0 : d < 110 ? 1 : 2;
        if (lv < e.min) lv = e.min;   // PEOPLE_LOD_304: a crowd that never takes the full figure (minLv 1)
        if (lv > e.max) lv = e.max;   // DRESS_501 (יוני: ״יש להם קוד לבוש״): קהל קטן של כהנים קרוב לעין - תמיד בבגדי כהונה, לא בדמות הפשוטה
        if (lv !== e.lv || e.near.visible !== (lv === 0) || e.mid.visible !== (lv === 1)) { e.lv = lv; e.near.visible = lv === 0; e.mid.visible = lv === 1; e.far.visible = lv === 2; }
        if (e.tef && lv === 0) e.tef.visible = tefOK();   // TEFILLIN_A2
        if (e.close && lv === 0) e.close.update(cam, f);   // FACE_E: the nearest figures' full face
        if (e.feet && lv === 0) e.feet.update();   // FEET_484: bare inside the Mount, in shoes outside it
      }
    });
    // pts [[x, z] ...] along a row round the centre c: every one's face to the row's inner side (`away`: to its outer side)
    const facing = (pts, c, away) => pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let nx = -(b[1] - a[1]), nz = b[0] - a[0];
      if (nx * (c[0] - p[0]) + nz * (c[1] - p[1]) < 0) { nx = -nx; nz = -nz; }
      if (away) { nx = -nx; nz = -nz; }
      return [p[0], p[1], Math.atan2(nx, nz)];
    });
    // the beards along a row of n judges: white by the one in the middle, grey further, black-brown at the two ends
    const age = (n) => (i) => { const d = Math.abs(i - (n - 1) / 2) / ((n - 1) / 2); return d < 0.34 ? 0 : d < 0.67 ? 1 : 2; };
    return (ctx.__tmPeople = { crowd, facing, age, rig, legLine, foot: (sd, shod) => (shod ? footShoe(sd) : footBare(sd)), mats: { skin: mSkin, shoe: mShoe }, SKINS });   // MUMIN_W: legLine; FEET_484: foot, mats, SKINS (a foot the caller draws)
  }
  // ===== PEOPLE_KIT_204 END
