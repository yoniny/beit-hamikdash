  //@@include light188
//@@include lights-loop
  // plugin/js/core.js
  //@@include terrain-raycast
  // webgpu round: THE ENVIRONMENT LIGHT AS IN THREE.JS 160 - 160 applied a material's envMapIntensity to the scene's environment map too;
  // since 163 only to the material's own envMap (else scene.environmentIntensity, 1). The materials here tune it (stone and paving 0.5-0.7,
  // gold and bronze 1.1-1.3): a standard material without an envMap of its own whose envMapIntensity is not 1 reports the scene's current
  // environment map as its envMap, so its envMapIntensity counts again (scene.environment stays the switch: null at night)
  Object.defineProperty(Material.prototype, "envMap", { configurable: true,
    get() { if (this._tmEnvMap) return this._tmEnvMap; return this.isMeshStandardMaterial && this.envMapIntensity !== 1 && typeof scene !== "undefined" && scene ? scene.environment : null; },
    set(v) { this._tmEnvMap = v && !(typeof scene !== "undefined" && scene && v === scene.environment) ? v : null; } });
  var LV = { HAR: 0, EZN: 6, AZ: 13.5, KOH: 16, HEI: 22 };
  // 1.9.3 (the user, of the kuntres "בגדרי ודיני צורת הבית", point 24 and its author's first note: "חובה לשנות", "בשניהם"): THE HOUSE'S
  // FLOOR SLOPES - Rashi Menachot 99a "כתלמיד היושב לפני רבו - נמוך הימנו, כך אותם של שלמה נמוכין משל משה, דבית המקדש היה משופע ולצד מערב
  // מגביה יותר" (2186, line 4703). From the heichal's door (x -4.5) to the west wall of the Holy of Holies (x -65.5). How much is not
  // stated: 4 amot on the 61 (the user, 20:12: "שיפוע 4 אמות מספיק"; 1.5 was hardly seen) - a model choice. houseRise(x) = the floor's rise at x.
  // SLOPE2_D (fix-d, 22.11.2026 - the user's decision 145 א): the floor is LEVEL by default in this house - the Rambam, Beit HaBechirah 6:4
  // "והאולם וההיכל כלו בשוה" - and slopes only in the reading of Rashi (the row "רצפת ההיכל — משופעת או שטוחה"; 50-heichal.js, the end
  // of build4). HOUSE_SLOPE.on: houseRise(x) is 0 while it is off; what stands on the floor is built level and is lifted by a shear
  // (50-heichal.js) when the reading is chosen, and what walks (the figures, the walk) asks houseRise at its moment.
  var HOUSE_SLOPE = { x0: -4.5, x1: -65.5, rise: 4, on: false };
  var houseRise = function (x) { if (!HOUSE_SLOPE.on) return 0; return HOUSE_SLOPE.rise * Math.max(0, Math.min(1, (HOUSE_SLOPE.x0 - x) / (HOUSE_SLOPE.x0 - HOUSE_SLOPE.x1))); };
  var CO = {
    azE: 93.5,
    azW: -93.5,
    azN: -67.5,
    azS: 67.5,
    AZ_L: 187,
    AZ_W: 135,
    eznW: 93.5,
    eznE: 228.5,
    EZN: 135,
    harW: -147,
    harE: 353,
    harN: -167.5,
    harS: 332.5,
    HAR: 500,
    // GAZIT_FULL_603 (יוני, 16.12.2026, על השאלה ״לשכת הגזית: אין מקום ל־1.4״: ״להגדיל ולהרחיב גם את מקום הסורג״): פניה הצפוניים של לשכת
    // הגזית מבחוץ (‎-94.6 עד עכשיו, GAZIT_NORTH_503). הלשכה ארוכה עוד חמש עשרה אמות לצפון - חמישים ושתיים מבפנים - כדי שהדיינים, הסופרים
    // והתלמידים יהיו בגודל של כל הדמויות (1.4), באותה צפיפות שהייתה לדיינים בגודל 1.0. המספר כאן, כי הסורג (20-mount.js) נבנה לפני הלשכה (30-courts.js)
    // GAZIT_GAP_603 (יוני, 16.12.2026, על השאלה ״שורות יד רמה בגודל 1.4״: ״ב״ - להאריך את הלשכה עוד כארבע אמות, כדי שיהיה רווח בין
    // התלמידים בשורות הפשוטות): עוד ארבע אמות לצפון, חמישים ושש מבפנים (‎-109.6 עד עכשיו)
    gazitN: -113.6,
    // SOUTH_SMALL_430 (the user 25.11.2026 - a note sent to him: the chambers of the south touch the ramp's foot; "א מצוין רק שלא יפגע בתכולתן
    // ב: מעולה ג: V"): the three gates of the south - the Delek in the west as before; the Water Gate opposite the altar's EAST end, a little
    // west of לשכת המדיחין (Tiferet Yisrael, Tzurat Beit HaMikdash 33: "במרחק מעט מלשכת המדיחין לצד מערב היה בחומת העזרה שער המים מול
    // המזבח"; Yachin: "לעומת המזבח"); the Bechorot gate a little west of it ("במרחק מעט לצד מערב משער המים"). Until now 30 and 44
    // DALK_TYT_440 (the user 25.11.2026, after the respondent's answer - "סמוכין למערב" is the gates' order, not the wall's western end):
    // the Delek gate too as Tiferet Yisrael, 36 (6029 line 83): "במרחק מעט לצד מערב משער הבכורות, היה שער הדלק" - twelve amot, as the
    // Bechorot from the Water Gate (until now -78, in the west); the Upper gate (37: "למעלה ממנו לצד מערב") - stays at -88
    // GATES_APART_440 (the user 25.11.2026: "לא הגיוני שהשערים היו ממש מחוברים... עם הפרדה בולטת ממש של אבן ביניהם"; then "23"): between
    // opening and opening 23 amot of wall - the centres 33 apart (each opening 10). Tiferet Yisrael gives no measure ("במרחק מעט"), so the
    // number is the user's choice. The Water Gate stays opposite the altar's east end; the Bechorot between the ulam and the altar; the
    // Delek opposite the ulam (until now 42, 54 - twelve apart, the lintels touching)
    gS: { dalk: 0, bech: 33, water: 66 },
    xIsraelW: 82.5,
    xKohanimW: 71.5,
    xAltarE: 71.5,
    xAltarW: 39.5,
    xUlamE: 17.5,
    xHeiW: -82.5,
    xDevirE: -45.5,    // 1.2.0: the east face of the Holy of Holies (Middot 4:7: 40 kodesh + the amah traksin west of x -4.5)
    xKodeshE: -4.5,
    xKodeshW: -44.5,
    zHouseS: 35,
    HOUSE_W: 70
  };
  // WARP_487 (the user, 7.12.2026 23:35, "309 ודאי ש ב'" - reply 309 ב: "להרחיק את כל ארבעת כותלי העזרה החוצה, 2.5 אמות כל אחד. כך 187 על
  // 135 יהיו פנויים מכותל לכותל"; 23:54, "327. כמו ישראל" - reply 327 א: עזרת נשים too, 135 x 135 from wall to wall): THE COURTS MEASURED
  // BETWEEN THE WALLS, as the Rambam, Beit HaBechirah 5:12 (337:87): "ארך העזרה מן המזרח למערב קפ"ז... מכתל מערבי של עזרה עד כתל ההיכל אחת
  // עשרה אמה... מקום דריסת רגלי ישראל... אחת עשרה אמה" (and Boaz on Middot 5:1, 1329:25, on the Bartenura's "לחלל עם עובי הכותל": "לא זכיתי
  // להולמו"). Until 4.8.6 the 187 x 135 (and the women's court's 135 x 135) ran between the walls' centre lines (the walls 5 thick), so
  // half a wall stood inside every measure - Ezrat Yisrael 8.5 amot of floor (the user, 7.12.2026 23:27: "האחת עשרה אמה של עזרת ישראל הם
  // כולל הכותל המזרחי"). The model is still BUILT on those numbers (CO and every module's figures: what stands inside a court keeps its
  // place, measured from the old centre lines = the new inner faces), and is SHOWN moved: 58-warp.js moves what stands from a wall's old
  // inner face outwards - the wall, its gates, what lies beyond it - by WARP.d at the point: the court's walls 2.5 amot out each; the
  // women's court's east wall and all east of it 7.5 (2.5 + its own 5); the far ground of the Mount takes it back before the porticoes
  // (they stay). The step from 0 to 2.5 is a strip of an amah and a half, an amah and a half inside the old inner face (so a wall's coping
  // and cornice, which reach out over the court up to an amah, move with it; floors there stretch over the strip). ROOMS: what
  // stands against a wall and reaches into the court (בית המוקד, the north row, the south row, פנחס המלביש and עושי חביתין, the women's
  // court's four corner chambers) moves whole with that wall (dx / dz: the move on that axis; null - the strip's), with what is in it.
  // WARP.d(x, z, out, soft, noRooms): out = [dx, dz] at the point as built (soft: a moving figure - a room's move fades over 2.5 amot
  // outside it, so he does not jump at its door; noRooms: the strips alone - a floor across a room's edge); WARP.p([x, y, z]) -> the shown point; WARP.v(v) moves a Vector3 in place. WARP.on false: as before.
  var WARP = (function () {
    const KX = [[-113.5, 0], [-107, -2.5], [-89.5, -2.5], [-88, 0], [88, 0], [89.5, 2.5], [223, 2.5], [224.5, 7.5], [262, 7.5], [305, 0]];
    const KZ = [[-132, 0], [-112, -2.5], [-63.5, -2.5], [-62, 0], [62, 0], [63.5, 2.5], [112, 2.5], [280, 0]];
    const ROOMS = [
      { n: "בית המוקד", x0: -34.5, x1: -1.5, z0: -81, z1: -53, dx: null, dz: -2.5 },
      { n: "העץ, הגולה והגזית", x0: 69.5, x1: 92, z0: -81, z1: -50, dx: null, dz: -2.5 },
      { n: "הפרוה, המדיחין והמלח", x0: 70, x1: 92, z0: 48.5, z1: 67, dx: null, dz: 2.5 },   // CHAMBERS_3_503: עד 48.5 - גם חדר המסיבה (z 48.9..55) זז עם הלשכות (עד כאן נשאר במקומו, ובינו ובין המדיחין נפער רווח של 2.5)
      { n: "לשכת חשאים", x0: -16.5, x1: -7.5, z0: 56.5, z1: 66.5, dx: null, dz: 2.5 },
      { n: "פנחס המלביש", x0: 85.5, x1: 92.5, z0: -30, z1: -16, dx: 2.5, dz: null },   // (with the way before its door: the officer stands there)
      { n: "עושי חביתין", x0: 85.5, x1: 92.5, z0: 16, z1: 30, dx: 2.5, dz: null },
      { n: "לשכת המצורעים", x0: 95.5, x1: 136.5, z0: -66.5, z1: -24.5, dx: 2.5, dz: -2.5 },
      { n: "לשכת השמנים", x0: 95.5, x1: 136.5, z0: 24.5, z1: 66.5, dx: 2.5, dz: 2.5 },
      { n: "לשכת העצים", x0: 185.5, x1: 226.5, z0: -66.5, z1: -24.5, dx: 7.5, dz: -2.5 },
      { n: "לשכת הנזירים", x0: 185.5, x1: 226.5, z0: 24.5, z1: 66.5, dx: 7.5, dz: 2.5 }
    ];
    const SOFT = 2.5;
    const lin = (K, v) => {
      if (v <= K[0][0] || v >= K[K.length - 1][0]) return 0;
      for (let i = 1; i < K.length; i++) if (v <= K[i][0]) { const a = K[i - 1], b = K[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); }
      return 0;
    };
    const W = {
      on: true, KX, KZ, ROOMS, SOFT,
      d(x, z, out, soft, noRooms) {
        out = out || [0, 0];
        if (!W.on) { out[0] = 0; out[1] = 0; return out; }
        let dx = lin(KX, x), dz = lin(KZ, z);
        if (!noRooms) for (const R of ROOMS) {
          const ex = Math.max(R.x0 - x, 0, x - R.x1), ez = Math.max(R.z0 - z, 0, z - R.z1);
          const w = ex === 0 && ez === 0 ? 1 : soft ? Math.max(0, 1 - Math.hypot(ex, ez) / SOFT) : 0;
          if (w > 0) { if (R.dx != null) dx += (R.dx - dx) * w; if (R.dz != null) dz += (R.dz - dz) * w; break; }
        }
        out[0] = dx; out[1] = dz;
        return out;
      },
      p(a) { const o = W.d(a[0], a[2]); return [a[0] + o[0], a[1], a[2] + o[1]]; },
      // WARP_FLOOR_487 (the wall check of 8.12.2026: the Bikkurim's bringer walked on the Mount's ground between the beasts' ramp's two runs - his
      // floor was asked at his own numbers, and the ramp is shown 2.5 amot south of them): the plan point (x, z) of the house's numbers where it
      // is SHOWN - as a moving figure is drawn (soft) - for a ray asked about the model as shown; [x, z] as they are until the warp is applied
      // (WARP.shown, 58-warp.js: everything built before it stands at its own numbers)
      shown: false,
      h(x, z) { if (!W.on || !W.shown) return [x, z]; const o = W.d(x, z, null, true); return [x + o[0], z + o[1]]; },
      v(v) { const o = W.d(v.x, v.z); v.x += o[0]; v.z += o[1]; return v; }
    };
    return W;
  })();
  function hash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function hex2rgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [n >> 16, n >> 8 & 255, n & 255];
  }
  function mix(c1, c2, t) {
    return c1.map((v, i) => v + (c2[i] - v) * t);
  }
  function css(c) {
    return `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  }
  function makeTex(size, draw, { bump = null } = {}) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = size;
    draw(cv.getContext("2d"), size);
    const t = new CanvasTexture(cv);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    let b = null;
    if (bump) {
      const bc = document.createElement("canvas");
      bc.width = bc.height = size;
      bump(bc.getContext("2d"), size);
      b = new CanvasTexture(bc);
      b.wrapS = b.wrapT = RepeatWrapping;
      b.anisotropy = 4;
    }
    return { map: t, bumpMap: b };
  }
  function ashlarDraw(base, joint, rows, drafted) {
    const cb = hex2rgb(base), cj = hex2rgb(joint);
    return (ctx2, s) => {
      ctx2.fillStyle = css(cj);
      ctx2.fillRect(0, 0, s, s);
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        const cols = 2 + r % 2;
        const cw = s / cols, off = r % 2 ? cw / 2 : 0;
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off, y = r * rh;
          const tone = (hash(r * 37.7 + i * 11.3) - 0.5) * 0.18;
          const blockC = mix(cb, [255, 250, 235], tone > 0 ? tone : 0);
          const blockD = mix(cb, [60, 48, 30], tone < 0 ? -tone : 0);
          const c = tone > 0 ? blockC : blockD;
          const j = 2;
          ctx2.fillStyle = css(mix(c, [70, 58, 40], 0.28));
          ctx2.fillRect(x + j, y + j, cw - 2 * j, rh - 2 * j);
          const m = drafted ? Math.max(3, s / 110) : j + 1;
          const g = ctx2.createLinearGradient(x, y + m, x, y + rh - m);
          g.addColorStop(0, css(mix(c, [255, 252, 240], 0.13)));
          g.addColorStop(1, css(mix(c, [90, 75, 50], 0.13)));
          ctx2.fillStyle = g;
          ctx2.fillRect(x + m, y + m, cw - 2 * m, rh - 2 * m);
          for (let k = 0; k < 26; k++) {
            const px2 = x + m + hash(r * 51 + i * 13 + k) * (cw - 2 * m);
            const py2 = y + m + hash(r * 29 + i * 7 + k * 3) * (rh - 2 * m);
            const a = 0.04 + hash(k * 3.3 + i + r) * 0.09;
            ctx2.fillStyle = hash(k + r * i) > 0.5 ? `rgba(110,92,60,${a})` : `rgba(250,246,230,${a})`;
            ctx2.beginPath();
            ctx2.arc(px2, py2, 0.6 + hash(k * 7 + r) * 2.2, 0, 7);
            ctx2.fill();
          }
        }
      }
    };
  }
  function ashlarBump(rows, drafted) {
    return (ctx2, s) => {
      ctx2.fillStyle = "#404040";
      ctx2.fillRect(0, 0, s, s);
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        const cols = 2 + r % 2;
        const cw = s / cols, off = r % 2 ? cw / 2 : 0;
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off, y = r * rh;
          const j = 2;
          ctx2.fillStyle = "#888888";
          ctx2.fillRect(x + j, y + j, cw - 2 * j, rh - 2 * j);
          const m = drafted ? Math.max(3, s / 110) : j + 1;
          ctx2.fillStyle = "#e8e8e8";
          ctx2.fillRect(x + m, y + m, cw - 2 * m, rh - 2 * m);
          for (let k = 0; k < 20; k++) {
            const px2 = x + m + hash(r * 5 + i * 3 + k) * (cw - 2 * m);
            const py2 = y + m + hash(r * 9 + i * 5 + k) * (rh - 2 * m);
            ctx2.fillStyle = `rgba(60,60,60,${0.1 + hash(k) * 0.15})`;
            ctx2.beginPath();
            ctx2.arc(px2, py2, 0.6 + hash(k * 3) * 2, 0, 7);
            ctx2.fill();
          }
        }
      }
    };
  }
  function marbleDraw(ctx2, s) {
    ctx2.fillStyle = "#faf8f1";
    ctx2.fillRect(0, 0, s, s);
    for (let i = 0; i < 70; i++) {
      const grey = 150 + hash(i) * 60;
      ctx2.strokeStyle = `rgba(${grey | 0},${grey - 8 | 0},${grey - 18 | 0},${0.07 + hash(i * 5) * 0.13})`;
      ctx2.lineWidth = 0.5 + hash(i * 11) * 2.2;
      ctx2.beginPath();
      let x = hash(i * 13) * s, y = -10;
      ctx2.moveTo(x, y);
      while (y < s + 10) {
        y += 5 + hash(i + y) * 15;
        x += (hash(i * 3.1 + y) - 0.5) * 34;
        ctx2.lineTo(x, y);
      }
      ctx2.stroke();
    }
    for (let i = 0; i < 300; i++) {
      ctx2.fillStyle = `rgba(200,196,184,${hash(i * 7) * 0.1})`;
      ctx2.fillRect(hash(i * 3) * s, hash(i * 5) * s, 1 + hash(i) * 2, 1 + hash(i * 2) * 2);
    }
  }
  function goldDraw(ctx2, s) {
    const g = ctx2.createLinearGradient(0, 0, s, s * 0.8);
    g.addColorStop(0, "#f8dd82");
    g.addColorStop(0.35, "#e0b23a");
    g.addColorStop(0.6, "#f3d068");
    g.addColorStop(1, "#d6a52f");
    ctx2.fillStyle = g;
    ctx2.fillRect(0, 0, s, s);
    ctx2.strokeStyle = "rgba(140,100,20,0.35)";
    ctx2.lineWidth = 2;
    const n = 5;
    for (let i = 1; i < n; i++) {
      ctx2.beginPath();
      ctx2.moveTo(i * s / n, 0);
      ctx2.lineTo(i * s / n, s);
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(0, i * s / n);
      ctx2.lineTo(s, i * s / n);
      ctx2.stroke();
    }
    for (let i = 0; i < 500; i++) {
      ctx2.fillStyle = `rgba(255,244,190,${hash(i) * 0.18})`;
      ctx2.fillRect(hash(i * 3) * s, hash(i * 7) * s, 1 + hash(i) * 2.5, 1 + hash(i * 2) * 2.5);
    }
  }
  // GOLD_ONE_701 (יוני, 23.12.2026, על הארון: ״הכבש לא נראה אחיד, אותו דבר בארון״): הזהב של הכתלים מצויר בלוחות, וביניהם קו בכל 1.6 אמה - ובכלי קטן נראה קו אחד במקום
  // מקרי, שנשבר בין חלק לחלק. לכלים (הארון והכפורת, השולחנות, המזבח) - אותו זהב חלק, בלי קווים ובלי מעבר גוון בין החלקים
  function goldSmoothDraw(ctx2, s) {
    ctx2.fillStyle = "#f1cf6c"; ctx2.fillRect(0, 0, s, s);
    for (let i = 0; i < 700; i++) { ctx2.fillStyle = `rgba(255,244,190,${hash(i) * 0.12})`; ctx2.fillRect(hash(i * 3) * s, hash(i * 7) * s, 1 + hash(i) * 2, 1 + hash(i * 2) * 2); }
  }
  function paveDraw(scale) {
    return (ctx2, s) => {
      ctx2.fillStyle = "#dccfb0";
      ctx2.fillRect(0, 0, s, s);
      const n = scale, c = s / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const t = (hash(i * 13.1 + j * 7.7) - 0.5) * 0.16;
        const base = mix(hex2rgb("#dccfb0"), t > 0 ? [255, 250, 235] : [80, 66, 44], Math.abs(t));
        const g = ctx2.createLinearGradient(i * c, j * c, i * c + c, j * c + c);
        g.addColorStop(0, css(mix(base, [255, 252, 240], 0.06)));
        g.addColorStop(1, css(mix(base, [90, 75, 50], 0.08)));
        ctx2.fillStyle = g;
        ctx2.fillRect(i * c + 1.2, j * c + 1.2, c - 2.4, c - 2.4);
        for (let k = 0; k < 8; k++) {
          ctx2.fillStyle = `rgba(105,90,60,${0.05 + hash(i + j + k) * 0.07})`;
          ctx2.beginPath();
          ctx2.arc(i * c + hash(i * j + k) * c, j * c + hash(i + j * k + 1) * c, 0.5 + hash(k) * 1.8, 0, 7);
          ctx2.fill();
        }
      }
      ctx2.strokeStyle = "rgba(120,105,75,0.9)";
      ctx2.lineWidth = 1.6;
      for (let i = 0; i <= n; i++) {
        ctx2.beginPath();
        ctx2.moveTo(i * c, 0);
        ctx2.lineTo(i * c, s);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(0, i * c);
        ctx2.lineTo(s, i * c);
        ctx2.stroke();
      }
    };
  }
  // ALTAR_WHITE_487 (the user, 7.12.2026: "המזבח צריך להיות לבן, כי כך מפורש במשנה במידות שהיו מלבנים אותו בסיד"): the altar's and the
  // ramp's stones whitewashed - Middot 3:4 (89:22): "אחד אבני הכבש ואחד אבני המזבח... ומלבנים אותן פעמים בשנה, אחת בפסח ואחת בחג";
  // Bartenura (643:140): "ומלבנים אותן. בסיד, פעמים בשנה"; the Rambam, Beit HaBechirah 1:16 (337:18): "ומלבנין את המזבח פעמים בשנה בפסח
  // ובחג". A lime white with the stones' faint patches under it (until 4.8.6 the field stone "#9d8d6d"); everything of M2.altarStone - the
  // body, the yesod, the sovev, the horns, the ramp and the small ramps
  function altarDraw(ctx2, s) {
    ctx2.fillStyle = "#ebe6d8";
    ctx2.fillRect(0, 0, s, s);
    const cb = hex2rgb("#ebe6d8");
    for (let i = 0; i < 320; i++) {
      const t = (hash(i * 3.7) - 0.5) * 0.2;
      ctx2.fillStyle = css(mix(cb, t > 0 ? [252, 250, 244] : [176, 168, 150], Math.abs(t)));
      const x = hash(i * 13) * s, y = hash(i * 29) * s, r = 4 + hash(i) * 16;
      ctx2.beginPath();
      for (let a = 0; a < 8; a++) {
        const ang = a / 8 * Math.PI * 2, rr = r * (0.55 + hash(i + a) * 0.7);
        a ? ctx2.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr) : ctx2.moveTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr);
      }
      ctx2.fill();
    }
    for (let i = 0; i < 90; i++) {
      ctx2.fillStyle = `rgba(240,235,220,${0.05 + hash(i * 9) * 0.1})`;
      ctx2.fillRect(hash(i * 3) * s, hash(i * 5) * s, 3 + hash(i) * 20, 2 + hash(i * 2) * 6);
    }
  }
  function groundDraw(ctx2, s) {
    ctx2.fillStyle = "#b8b08f";
    ctx2.fillRect(0, 0, s, s);
    const cb = hex2rgb("#b8b08f");
    for (let i = 0; i < 900; i++) {
      const t = (hash(i * 1.7) - 0.5) * 0.3;
      ctx2.fillStyle = css(mix(cb, t > 0 ? [225, 212, 180] : [70, 58, 38], Math.abs(t)));
      ctx2.beginPath();
      ctx2.arc(hash(i * 3) * s, hash(i * 7) * s, 1 + hash(i) * 6, 0, 7);
      ctx2.fill();
    }
    for (let i = 0; i < 40; i++) {
      ctx2.fillStyle = `rgba(110,115,60,${0.1 + hash(i * 13) * 0.14})`;
      ctx2.beginPath();
      ctx2.arc(hash(i * 31) * s, hash(i * 17) * s, 4 + hash(i) * 14, 0, 7);
      ctx2.fill();
    }
  }
  function parochetDraw(ctx2, s) {
    const g = ctx2.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#4a1d5e");
    g.addColorStop(0.5, "#5c2470");
    g.addColorStop(1, "#43195a");
    ctx2.fillStyle = g;
    ctx2.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 4) {
      ctx2.fillStyle = `rgba(20,8,30,${0.12 + hash(y) * 0.08})`;
      ctx2.fillRect(0, y, s, 1.4);
    }
    ctx2.fillStyle = "rgba(160,30,40,0.55)";
    ctx2.fillRect(0, s * 0.12, s, s * 0.06);
    ctx2.fillRect(0, s * 0.82, s, s * 0.06);
    ctx2.fillStyle = "rgba(212,164,40,0.7)";
    ctx2.fillRect(0, s * 0.2, s, s * 0.025);
    ctx2.fillRect(0, s * 0.78, s, s * 0.025);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const cx = (i + 0.5) * s / 4, cy = s * 0.32 + j * s * 0.16;
      ctx2.strokeStyle = "rgba(220,175,60,0.65)";
      ctx2.lineWidth = 2.5;
      ctx2.beginPath();
      ctx2.moveTo(cx, cy - 14);
      ctx2.lineTo(cx + 11, cy);
      ctx2.lineTo(cx, cy + 14);
      ctx2.lineTo(cx - 11, cy);
      ctx2.closePath();
      ctx2.stroke();
    }
  }
  function latticeDraw(ctx2, s) {
    ctx2.fillStyle = "rgba(122,102,66,1)";
    ctx2.fillRect(0, 0, s, s);
    ctx2.strokeStyle = "#584828";
    ctx2.lineWidth = 7;
    for (let i = -s; i < s * 2; i += 26) {
      ctx2.beginPath();
      ctx2.moveTo(i, 0);
      ctx2.lineTo(i + s, s);
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(i + s, 0);
      ctx2.lineTo(i, s);
      ctx2.stroke();
    }
    ctx2.strokeStyle = "rgba(200,180,130,0.25)";
    ctx2.lineWidth = 2;
    for (let i = -s; i < s * 2; i += 26) {
      ctx2.beginPath();
      ctx2.moveTo(i + 2, 0);
      ctx2.lineTo(i + s + 2, s);
      ctx2.stroke();
    }
  }
  function plasterDraw(ctx2, s) {
    ctx2.fillStyle = "#e9e2d0";
    ctx2.fillRect(0, 0, s, s);
    for (let i = 0; i < 500; i++) {
      ctx2.fillStyle = `rgba(${170 + hash(i) * 60 | 0},${160 + hash(i * 2) * 55 | 0},${135 + hash(i * 3) * 50 | 0},${0.06 + hash(i * 5) * 0.09})`;
      ctx2.beginPath();
      ctx2.arc(hash(i * 3) * s, hash(i * 7) * s, 1 + hash(i) * 5, 0, 7);
      ctx2.fill();
    }
  }
  // KOTEL_STONES_603 (בדיקת 6.0.2, 64: ״הכותל המערבי — האבנים כפי שהן היום״): אבני הכותל כמו שהן נראות היום - נדבכים בגובה כשתי
  // אמות, אבנים באורכים שונים (מאמתיים עד שמונה), שוליים מסותתים סביב כל אבן ופנים שטוחים ובולטים מעט, וגוון אבן מיושנת: אפור־שמנת,
  // כתמים כהים ופסי נזילה. הצבע, המידות וההבלטה - בחירת מודל לפי מראה הכותל היום. אריח של 24 על 24 אמות, 11 נדבכים
  function kotelLayout(s) {
    const rows = [], N = 11, rh = s / N;
    for (let r = 0; r < N; r++) {
      const y = r * rh, h = rh, st = [];
      let x = -hash(r * 7.1) * s * 0.2;
      let k = 0;
      while (x < s) { const w = s * (0.09 + 0.24 * hash(r * 13.7 + k * 3.1)); st.push([x, w, k]); x += w; k++; }
      rows.push({ y, h, st, r });
    }
    return rows;
  }
  // STONE_WHOLE_702 (יוני, 27.12.2026 20:38, על השאלה על נקודות הבלאי ופסי הנזילה שבאבנים: ״א״ - להסיר מחומות העזרה וההיכל, ולהשאיר בחומת הר הבית): ״אבני היכל
  // ועזרות שנפגמו או שנגממו פסולין״ (רמב״ם בית הבחירה א, טו). worn - רק לחומת הר הבית (TEX.kotel, M.kotel); M.stone ו־M.stoneLight - אבנים שלמות ונקיות
  function kotelDraw(ctx2, s) { return kotelDrawL(ctx2, s, 0); }
  function kotelWorn(ctx2, s) { return kotelDrawL(ctx2, s, 0, true); }
  function kotelDrawL(ctx2, s, light, worn) {   // light: 0 - the outer walls; 1 - the courts' walls, a lighter and fresher stone
    ctx2.fillStyle = "#b29c78"; ctx2.fillRect(0, 0, s, s);
    const m = s / 95;   // the drafted margin
    for (const R of kotelLayout(s)) for (const [x, w, k] of R.st) {
      for (const dx of [0, s]) {   // (wrap the course across the tile's edge)
        const X = x - dx < -w ? x + s : x;
        const t = hash(R.r * 31.3 + k * 17.9), dark = hash(R.r * 5.5 + k * 41.1);
        const base = mix(mix([246, 230, 194], [250, 242, 222], light * 0.6), mix([222, 204, 168], [236, 226, 204], light * 0.6), dark * (0.75 - 0.3 * light) + (R.r > 7 ? 0.12 * (1 - light) : 0));   // (אבן ירושלמית מיושנת; הנדבכים התחתונים כהים מעט)
        ctx2.fillStyle = css(mix(base, [130, 110, 80], 0.22)); ctx2.fillRect(X + 1, R.y + 1, w - 2, R.h - 2);   // the margin, sunk and darker
        const g = ctx2.createLinearGradient(X, R.y, X + w * 0.3, R.y + R.h);
        g.addColorStop(0, css(mix(base, [245, 238, 220], 0.18 + 0.1 * t))); g.addColorStop(1, css(mix(base, [110, 100, 85], 0.12)));
        ctx2.fillStyle = g; ctx2.fillRect(X + m, R.y + m, w - 2 * m, R.h - 2 * m);   // the boss
        for (let q = 0; worn && q < 40; q++) {   // weathering: pits and dark stains
          const px2 = X + m + hash(R.r * 3 + k * 7 + q) * (w - 2 * m), py2 = R.y + m + hash(R.r * 11 + k + q * 5) * (R.h - 2 * m);
          ctx2.fillStyle = hash(q + k) > 0.6 ? `rgba(90,82,68,${0.05 + 0.08 * hash(q * 2.7)})` : `rgba(245,240,225,${0.06 * hash(q)})`;
          ctx2.beginPath(); ctx2.arc(px2, py2, 0.8 + 3 * hash(q * 9.1 + k), 0, 7); ctx2.fill();
        }
        if (worn && hash(R.r * 2.3 + k * 9.7) > 0.55) {   // a streak of runoff down the stone
          const sx = X + m + hash(k * 4.4 + R.r) * (w - 2 * m), gg = ctx2.createLinearGradient(0, R.y, 0, R.y + R.h);
          gg.addColorStop(0, "rgba(70,64,52,0.22)"); gg.addColorStop(1, "rgba(70,64,52,0)");
          ctx2.fillStyle = gg; ctx2.fillRect(sx, R.y + m, 3 + 6 * hash(k), R.h - 2 * m);
        }
      }
    }
  }
  function kotelBump(ctx2, s) {
    ctx2.fillStyle = "#303030"; ctx2.fillRect(0, 0, s, s);
    const m = s / 95;
    for (const R of kotelLayout(s)) for (const [x, w] of R.st) for (const dx of [0, s]) {
      const X = x - dx < -w ? x + s : x;
      ctx2.fillStyle = "#7a7a7a"; ctx2.fillRect(X + 1, R.y + 1, w - 2, R.h - 2);
      ctx2.fillStyle = "#e0e0e0"; ctx2.fillRect(X + m, R.y + m, w - 2 * m, R.h - 2 * m);
    }
  }
  function worldTex(texObj, tileAmot) {
    const r = 1 / tileAmot;
    texObj.map.repeat.set(r, r);
    if (texObj.bumpMap) texObj.bumpMap.repeat.set(r, r);
    return texObj;
  }
  //@@include nature
  var NAT_PAL = ["#dccfb0", "#e2d6bb", "#d5c6a4", "#dcd2bc", "#d9c8a8", "#cfc3aa", "#e0d0b2"];   // NATURE_702: גוני הרצפה - סביב הגוון שהיה (#dccfb0)
  var TEX = {
    // KOTEL_STONES_603 (יוני, 15.12.2026, על גיליון 46: ״תחליף את כל אבני החומה בכל הבית - יצא נהדר!״): אבן החומות בכל בית שני - כאבני הכותל
    stone: worldTex(makeTex(1024, kotelDraw, { bump: kotelBump }), 24),
    kotel: worldTex(makeTex(1024, kotelWorn, { bump: kotelBump }), 24),   // KOTEL_STONES_603; STONE_WHOLE_702: חומת הר הבית
    stoneLight: worldTex(makeTex(1024, (c, n) => kotelDrawL(c, n, 1), { bump: kotelBump }), 24),   // KOTEL_STONES_603: חומות העזרות - אותן אבנים, בהירות יותר
    stoneSmooth: worldTex(makeTex(512, ashlarDraw("#f2ead6", "#c4b692", 8, false), { bump: ashlarBump(8, false) }), 6),
    marble: worldTex(makeTex(1024, marbleDraw), 20),   // (לא נגעו בו ב־NATURE_702: ״ומלבנים אותן... וההיכל, פעם אחת, בפסח״ - מידות ג, ד; ההיכל לבן)
    gold: worldTex(makeTex(512, goldDraw), 8),
    goldSmooth: worldTex(makeTex(512, goldSmoothDraw), 8),   // GOLD_ONE_701
    pave: worldTex(makeTex(1024, nat_paveDraw(9, 3, NAT_PAL, "#a89878"), { bump: nat_paveBump(9, 3) }), 28),   // NATURE_702 (עד כאן רשת של אריחים שווים, paveDraw)
    paveFine: worldTex(makeTex(1024, nat_paveDraw(10, 57, NAT_PAL, "#a89878"), { bump: nat_paveBump(10, 57) }), 22),
    altar: worldTex(makeTex(1024, altarDraw), 12),   // (יוני, 27.12.2026 20:18: ״לא לגעת במזבח״ - נשאר כמו ב־7.0.1)
    ground: worldTex(makeTex(1024, nat_groundDraw), 46),   // NATURE_702 (עד כאן groundDraw)
    cedar: worldTex(makeTex(1024, tm_cedarDraw), 8),   // WOOD_GRAIN_702
    parochet: worldTex(makeTex(1024, parochetDraw), 40),
    lattice: worldTex(makeTex(256, latticeDraw), 3),
    plaster: worldTex(makeTex(512, plasterDraw), 10)
  };
  function std(tex, opts = {}) {
    return new MeshStandardMaterial(Object.assign(
      { map: tex.map, bumpMap: tex.bumpMap || null, bumpScale: tex.bumpMap ? 1.2 : 0, roughness: 0.92, metalness: 0 },
      opts
    ));
  }
  var TM_HOUSE1 = "s";   // ENGLISH_702: אות הבית (תקצירי הכרטיסים באנגלית)
  //@@include en-dict
  //@@include english
  //@@include panes
  //@@include menorah-kit
  //@@include pit-kit
  //@@include copper
  //@@include vessel-kit
  //@@include music-kit
  //@@include arava-kit
  //@@include cloth-kit
  //@@include kine
  //@@include city-kit
  //@@include house-open
  //@@include walk-hull
  //@@include walk-gait
  //@@include walk-parochet
  //@@include rock-kit
  //@@include fall-kit
  //@@include chest-kit
  //@@include door-kit
  //@@include timber-kit
  //@@include nikanor
  //@@include furn-kit
  //@@include bread-kit
  //@@include column-kit
  //@@include goods-kit
  //@@include window-chest
  //@@include props-kit
  //@@include sleeper-kit
  //@@include vine-kit
  //@@include inn-house
  //@@include ir-sheni
  //@@include amah-open
  //@@include amah-court
  //@@include carcass
  //@@include fruit-kit
  //@@include char-log
  //@@include ash-heap
  //@@include water
  //@@include jet-kit
  //@@include ember
  //@@include prop-kit
  //@@include chamber-kit
  // GATE_PANELS_603: מפת בליטה של זהב מרוקע (ציפוי של טסי זהב על העץ) - שקעים קטנים של פטיש, אריח של שתי אמות
  function hammeredTex() {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
    x.fillStyle = "#808080"; x.fillRect(0, 0, 256, 256); let q = 6031; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 900; i++) { const px = r() * 256, py = r() * 256, rr = 3 + r() * 7, g = x.createRadialGradient(px, py, 0, px, py, rr);
      g.addColorStop(0, "rgba(40,40,40,0.35)"); g.addColorStop(0.7, "rgba(128,128,128,0.08)"); g.addColorStop(1, "rgba(200,200,200,0)");
      for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) { x.save(); x.translate(ox, oy); x.fillStyle = g; x.beginPath(); x.arc(px, py, rr, 0, 6.2832); x.fill(); x.restore(); } }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(0.5, 0.5); return t;
  }
  var M = {
    stone: std(TEX.stone, { roughness: 0.75, envMapIntensity: 0.55, bumpScale: 0.8 }),   // (KOTEL_STONES_603: כאבן הכותל)
    kotel: std(TEX.kotel, { roughness: 0.75, envMapIntensity: 0.55, bumpScale: 0.8 }),   // KOTEL_STONES_603
    stoneWorn: std(TEX.kotel, { roughness: 0.75, envMapIntensity: 0.55, bumpScale: 0.8 }),   // STONE_WHOLE_702: חומת הר הבית (צפון, מזרח ודרום), בגוון כל החומות
    stoneLight: std(TEX.stoneLight, { roughness: 0.66, envMapIntensity: 0.6, bumpScale: 0.6 }),
    stoneSmooth: std(TEX.stoneSmooth, { roughness: 0.55, envMapIntensity: 0.7, bumpScale: 0.4 }),
    marble: std(TEX.marble, { roughness: 0.22, metalness: 0.06, bumpScale: 0, envMapIntensity: 1.1 }),
    gold: std(TEX.gold, { color: 0xFFF1C8, metalness: 0.5, roughness: 0.32, envMapIntensity: 1.3, emissive: 0x5a400f, emissiveIntensity: 0.45 }),   // 1.3.0: the First Temple's gold recipe (1.0.1-K: cream, not brown in the shade)
    bronze: tm_copper(0xa2702e, 0.34, { glow: 0.35 }),   // COPPER_C (fix-c, 22.11.2026): the book's copper, one for both houses (shared/frag/copper.js); until now 0xa2702e, metalness .95
    // 1.5.0: the gates' doors - gold (Middot 2:3 "כל השערים שהיו שם נשתנו להיות של זהב"), and Nikanor's bronze "שנחשתן מצהיב" - a bronze
    // that yellows like gold (Yoma 38a), a little darker and warmer than the gold
    gateGold: new MeshStandardMaterial({ color: 0xF2D27A, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.3, emissive: 0x4a3608, emissiveIntensity: 0.3, bumpMap: hammeredTex(), bumpScale: 0.12 }),   // GATE_PANELS_603: זהב מרוקע ביד - גלים קלים
    // NIKANOR_702 (יוני, 28.12.2026: ״נחושת (!) שדומה במקצת לזהב״): נחושת מוצהבת וממורטת; והפיתוחים שעליה - בהירים יותר (עד כאן 0xE7BA5C - כמעט זהב)
    nikanorBronze: new MeshStandardMaterial({ color: 0xE2914A, metalness: 0.9, roughness: 0.26, envMapIntensity: 1.65, emissive: 0x5a2c10, emissiveIntensity: 0.42, bumpMap: hammeredTex(), bumpScale: 0.1 }),
    nikanorTrim: new MeshStandardMaterial({ color: 0xEDA85C, metalness: 0.92, roughness: 0.21, envMapIntensity: 1.7, emissive: 0x5a3210, emissiveIntensity: 0.36 }),   // 1.8.0 (the user: "יותר דומה לזהב אבל עדיין נחושת"): nearer the gates' gold (0xF2D27A), still a deeper, warmer bronze
    cedar: std(TEX.cedar, { roughness: 0.8 }),
    pave: std(TEX.pave, { roughness: 0.6, envMapIntensity: 0.55, bumpScale: 0.35 }),
    paveFine: std(TEX.paveFine, { roughness: 0.6, envMapIntensity: 0.55, bumpScale: 0.35 }),
    altarStone: std(TEX.altar, { roughness: 1 }),
    ground: std(TEX.ground, { roughness: 1 }),
    plaster: std(TEX.plaster, { roughness: 0.9 }),
    parochet: std(TEX.parochet, { roughness: 0.95, side: DoubleSide }),
    lattice: std(TEX.lattice, { roughness: 0.9 })
  };
  nat_tune(M);   // NATURE_702
  M.kotel.userData.tmFresh = true;   // הכותל המערבי נשאר בגוון שלו (״גוון אבן עתיקה״ - 70-ui.js - אינו נוגע בו), אף שהמרקם שלו משותף לו ול־stoneWorn
  // RAMP13_420: the almug of the gates' ramps and their railings - the colour of the king's ascent (60-palace.js), a reddish wood (a model choice)
  M.cedar.userData.wood = true;   // WOOD_GRAIN_702: הסיבים לאורך הקורש (H2.box, H2.cyl)
  M.almug = M.cedar.clone();
  M.almug.color.set(0x9a4a32);
  function uvWorldBox(geo, w, h, d) {
    const uv = geo.attributes.uv, pos = geo.attributes.position;
    const nrm = geo.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i)), nz = Math.abs(nrm.getZ(i));
      let su = 1, sv = 1;
      if (nx > 0.5) {
        su = d;
        sv = h;
      } else if (ny > 0.5) {
        su = w;
        sv = d;
      } else {
        su = w;
        sv = h;
      }
      uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
    }
    uv.needsUpdate = true;
    return geo;
  }
  function uvWorld(geo, sx, sy) {
    const uv = geo.attributes.uv;
    if (!uv) return geo;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy);
    uv.needsUpdate = true;
    return geo;
  }
  function box(parent, w, h, d, mat, x = 0, y = 0, z = 0) {
    const geo = uvWorldBox(new BoxGeometry(w, h, d), w, h, d);
    if (mat && mat.userData && mat.userData.wood) tm_woodUV(geo, w, h, d);   // WOOD_GRAIN_702
    const m = new Mesh(geo, mat);
    m.position.set(x, y + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // 1.9.2 (the user: "מאז האיחוד יש איטיות" - measured: 1.9.1 drew half again as many pieces as 1.9.0): many plain copies of one box or
  // cylinder (the same size and material, directly in `group`, no fading or picking role) become ONE InstancedMesh - one draw instead of
  // dozens. Only for groups built here whose pieces are never reached one by one (railings, furnishings); `min` copies at least
  function instancify(group, min = 3) {
    const by = new Map();
    for (const o of group.children) {
      if (!o.isMesh || o.isInstancedMesh || !o.visible || o.name || Object.keys(o.userData).length) continue;
      const g = o.geometry, P = g && g.parameters;
      if (!P || !(g.type === "BoxGeometry" || g.type === "CylinderGeometry")) continue;
      const k = g.type + ":" + Object.values(P).map((v) => (typeof v === "number" ? v.toFixed(4) : String(v))).join(",") + ":" + o.material.uuid + ":" + o.castShadow + o.receiveShadow;
      if (!by.has(k)) by.set(k, []);
      by.get(k).push(o);
    }
    for (const list of by.values()) {
      if (list.length < min) continue;
      const im = new InstancedMesh(list[0].geometry, list[0].material, list.length);
      list.forEach((o, i) => { o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
      im.castShadow = list[0].castShadow;
      im.receiveShadow = list[0].receiveShadow;
      im.computeBoundingSphere();
      for (const o of list) group.remove(o);
      group.add(im);
    }
    return group;
  }
  function cyl(parent, rT, rB, h, mat, x = 0, y = 0, z = 0, seg = 24) {
    const geo = uvWorld(new CylinderGeometry(rT, rB, h, seg), 2 * Math.PI * Math.max(rT, rB), h);
    if (mat && mat.userData && mat.userData.wood) tm_woodUV(geo, 1, 9, 1);   // WOOD_GRAIN_702: סיבי עמוד של עץ - לאורכו
    const m = new Mesh(geo, mat);
    m.position.set(x, y + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // 1.5.0 (the user: "שער ניקנור למה לא מצויר?" / the gates' doors): two door leaves in a gate's opening, hinged at the jambs and swung
  // into the court by `open` radians. axis "x": the wall runs along x and inward is +z when inward = 1; axis "z": the wall runs along z and
  // inward is +x when inward = 1. (cx, cz) the opening's centre, y its threshold, width x height the opening, thick the leaf, mat its material
  function doors(parent, { axis = "x", cx = 0, cz = 0, y = 0, width = 10, height = 20, inward = 1, mat, open = 1.0, thick = 0.4, inset = 0, dress = null, trimMat = null }) {
    const grp = new Group();
    grp.userData.tmDoors = { inward, open };   // DOORS_TAG_195: the lotteries' night (55-payis.js) shuts every gate and gives it back
    grp.userData.walkDoor = true;   // WALK_DOOR_480: the leaves (and what rides on them) are no wall for the walker (90-entry.js ent_solids)
    // DOORS_SHUT_702 (יוני, 28.12.2026, 17:10 - ״שהדלתות לא סוגרות את כל הפתח״): שתי הכנפות נפגשות (עד כאן נשאר ביניהן רווח של חמישית אמה, בכל השערים), ופס כיסוי של אותה מתכת על קו המפגש
    const lw = width / 2 - 0.012;
    for (const s of [-1, 1]) {
      let trim = null, geo = uvWorldBox(new BoxGeometry(lw, height - 0.3, thick), lw, height - 0.3, thick);
      geo.translate(lw / 2, (height - 0.3) / 2, 0);                         // the hinge at the leaf's own x 0
      // GATE_PANELS_603 (חלק ד, מראה מציאותי): כנף של שער אינה לוח חלק - מסגרת בולטת (שני עמודים, וארבעה שלבים לרוחב, והפס של הנחושת באמצע) בשני צדי הכנף,
      // באותו זהב, וביניהם לוחות שקועים. צורת המסגרת ומידותיה - בחירת מודל (צורת הדלתות אינה מתוארת במקורות)
      { const H = height - 0.3, st = Math.min(0.85, lw * 0.17), rl = Math.min(0.8, H * 0.045), rz = 0.16, parts = [geo];
        const bar = (w, h, x, yy) => { for (const sd of [-1, 1]) { const b = uvWorldBox(new BoxGeometry(w, h, rz), w, h, rz); b.translate(x, yy, sd * (thick / 2 + rz / 2)); parts.push(b); } };
        bar(st, H, st / 2, H / 2); bar(st, H, lw - st / 2, H / 2);
        for (const f of H < 7 && !dress ? [0, 0.46, 1] : [0, 0.27, 0.73, 1]) bar(lw - 2 * st, rl, lw / 2, Math.min(H - rl / 2, Math.max(rl / 2, f * H)));   // (דלת נמוכה - שני לוחות, לא שלושה)
        if (s < 0) for (const sd of [-1, 1]) { const b = uvWorldBox(new BoxGeometry(0.24, H, 0.1), 0.24, H, 0.1); b.translate(lw - 0.02, H / 2, sd * (thick / 2 + rz + 0.05)); parts.push(b); }   // DOORS_SHUT_702: פס הכיסוי
        const DR = dress ? dress(lw, H, thick) : tm_doorDress(lw, H, thick, "metal"); if (DR.body) parts.push(DR.body); trim = DR.trim;   // TIMBER_702 (shared/frag/timber-kit.js): טסים, מסמרים וטבעות
        const mg = mergeGeometries(parts, false); if (mg) { for (const q of parts) q.dispose(); geo = mg; } }
      const leaf = new Mesh(geo, mat);
      leaf.position.set(s * width / 2, 0.06, inset * inward);
      leaf.rotation.y = s < 0 ? -open * inward : Math.PI + open * inward;   // the left leaf swings one way, the right the other, both inward
      leaf.castShadow = leaf.receiveShadow = true;
      tm_walkLeaf(leaf, s < 0 ? 0 : Math.PI, s < 0 ? -1.5 * inward : Math.PI + 1.5 * inward);   // WALK_DOORS_800
      if (dress && trim) { const tr = new Mesh(trim, trimMat || mat); tr.castShadow = tr.receiveShadow = true; leaf.add(tr); }   // NIKANOR_702: פיתוחים מחומר משלהם. (פס הנחושת השטוח שהיה באמצע כל כנף ירד: מאז TIMBER_702 הלוחות המורמים כיסו אותו, ומה שנשאר ממנו נראה כפסים אדומים)
      grp.add(leaf);
    }
    if (axis === "z") grp.rotation.y = Math.PI / 2;
    grp.position.set(cx, y, cz);
    parent.add(grp);
    return grp;
  }
  function lathe(parent, pts, mat, x = 0, y = 0, z = 0, segs = 40) {   // 40 (היו 24): קו המתאר של כלי עגול חלק גם מקרוב (SPIN_702)
    const v = pts.map((p) => new Vector2(p[0], p[1]));
    const geo = new LatheGeometry(v, segs);
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // MEASURE_CUPS_603: מדה של לח - כלי נחושת חלול, שפה מתרחבת מעט ושפך קטן, ושמן בתוכו עד סמוך לשפה. r - חצי הרוחב, h - הגובה
  let MEAS_OIL = null;
  function measureCup(parent, r, h, x = 0, y = 0, z = 0) {
    const t = Math.max(0.012, r * 0.08), segs = 30;
    const prof = [[0.001, 0], [r * 0.92, 0], [r, h * 0.12], [r, h * 0.82], [r * 1.06, h], [r * 1.06 - t, h], [r - t, h * 0.82], [r - t, h * 0.12], [r * 0.9 - t, t], [0.001, t]];
    const cup = new Mesh(new LatheGeometry(prof.map((p) => new Vector2(p[0], p[1])), segs), M.bronze);
    cup.position.set(x, y, z);
    cup.castShadow = cup.receiveShadow = true;
    parent.add(cup);
    const lip = new Mesh(new ConeGeometry(t * 2.2, r * 0.45, 6, 1, true).rotateZ(-Math.PI / 2).translate(r * 1.12, h * 0.97, 0), M.bronze);   // השפך
    cup.add(lip);
    if (!MEAS_OIL) MEAS_OIL = new MeshStandardMaterial({ color: 0xb98d1a, roughness: 0.12, metalness: 0.05, emissive: 0x2a1c00 });
    const oil = new Mesh(new CircleGeometry(r - t * 1.05, segs).rotateX(-Math.PI / 2).translate(0, h * 0.86, 0), MEAS_OIL);
    cup.add(oil);
    return cup;
  }
  function ring(parent, r, tube, mat, x = 0, y = 0, z = 0, rotX = Math.PI / 2) {
    const m = new Mesh(new TorusGeometry(r, tube, 10, 28), mat);
    m.rotation.x = rotX;
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  }
  var OCC = [];
  function occ(m) {
    m.material = m.material.clone();
    m.userData.fade = { cur: 1, tgt: 1 };
    OCC.push(m);
    return m;
  }
  function wall(parent, { axis = "x", length, height, thickness = 4, mat = M.stone, cx = 0, cz = 0, y = 0, openings = [], occlude = true, joint = "" }) {
    const shape = new Shape();
    // WALL_NOTCH_420: a plain opening is a notch in the outline, not a hole whose bottom lies on the wall's bottom - such a hole left a face of
    // no thickness across the opening at the wall's foot (seen from below as a sheet, and found by the walkers' rays as a floor: in Tiferet
    // Yisrael's reading of the chel the steps go up under the court's gates)
    const notch = openings.filter((o) => !o.gable && !o.arched && !(o.y0 > 0) && o.width > 0).sort((p, q) => (p.center || 0) - (q.center || 0));
    shape.moveTo(-length / 2, 0);
    for (const o of notch) { const c0 = (o.center || 0) - o.width / 2, c1 = (o.center || 0) + o.width / 2; shape.lineTo(c0, 0); shape.lineTo(c0, o.height); shape.lineTo(c1, o.height); shape.lineTo(c1, 0); }
    shape.lineTo(length / 2, 0);
    shape.lineTo(length / 2, height);
    shape.lineTo(-length / 2, height);
    shape.closePath();
    for (const o of openings) {
      if (notch.includes(o)) continue;
      const w2 = o.width / 2, hc = o.center || 0, hh = o.height;
      const p = new Path();
      if (o.gable) {
        // 1.0.19: pentagon opening (rectangle + triangular top of height o.gable) - used for the Tadi gate (Middot 2:3)
        p.moveTo(hc - w2, 0);
        p.lineTo(hc + w2, 0);
        p.lineTo(hc + w2, hh);
        p.lineTo(hc, hh + o.gable);
        p.lineTo(hc - w2, hh);
        p.closePath();
      } else if (o.arched) {
        const straight = Math.max(hh - w2, 1e-3);
        p.moveTo(hc - w2, 0);
        p.lineTo(hc + w2, 0);
        p.lineTo(hc + w2, straight);
        p.absarc(hc, straight, w2, 0, Math.PI, false);
        p.lineTo(hc - w2, 0);
      } else {   // (YACHIN_WIN_501: o.y0 - a raised opening, its bottom o.y0 over the wall's foot - a window)
        const b0 = o.y0 > 0 ? o.y0 : 0;
        p.moveTo(hc - w2, b0);
        p.lineTo(hc + w2, b0);
        p.lineTo(hc + w2, b0 + hh);
        p.lineTo(hc - w2, b0 + hh);
        p.closePath();
      }
      shape.holes.push(p);
    }
    const geo = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 24 });
    geo.translate(0, 0, -thickness / 2);
    // WALL_END_800 (30.12.2026, נראה בבדיקת ההבהוב בפינות החומה): בקצות הכותל ובמזוזות הפתחים עמדו האבנים על צידן, כי ExtrudeGeometry מותח בהן את המרקם לגובה. הנדבכים ממשיכים מעבר לפינה, באותו גובה
    { const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, h = thickness / 2; for (let i = 0; i < P.count; i++) { const n = N.getX(i); if (Math.abs(n) > 0.9) U.setXY(i, n > 0 ? P.getX(i) + h - P.getZ(i) : P.getX(i) - h + P.getZ(i), P.getY(i)); }
      // ומרקם אחד לכל הכתלים, לפי מקומם בעולם: שני כתלים שממשיכים זה את זה (כותל העזרה וכותל עזרת הנשים) - אותם נדבכים, בלי תפר
      const du = axis === "z" ? -cz : cx; for (let i = 0; i < P.count; i++) U.setXY(i, U.getX(i) + du, U.getY(i) + (Math.abs(N.getY(i)) > 0.9 ? 0 : y)); }
    // CORNER_CUT_800: joint - הקצה (l - במינוס, r - בפלוס) שצמוד לכותל אחר: בלי פאה בקצה (שפתה נראתה כקו בהיר על פני הפינה), ונכנס אל תוכו שתי מאיות האמה, שלא ייראה ביניהם חריץ
    if (joint) {
      const h = length / 2, K = [], P0 = geo.attributes.position, at = (i) => { const x = P0.getX(i); return x < -h + 1e-4 ? (joint.includes("l") ? -1 : 0) : x > h - 1e-4 && joint.includes("r") ? 1 : 0; };
      for (let i = 0; i < P0.count; i += 3) { const a = at(i); if (!(a && at(i + 1) === a && at(i + 2) === a)) K.push(i, i + 1, i + 2); }
      for (const k of Object.keys(geo.attributes)) { const A = geo.attributes[k], n = A.itemSize, B = new Float32Array(K.length * n); for (let i = 0; i < K.length; i++) for (let q = 0; q < n; q++) B[i * n + q] = A.array[K[i] * n + q] + (k === "position" && q === 0 ? 0.02 * at(K[i]) : 0); geo.setAttribute(k, new Float32BufferAttribute(B, n)); } geo.clearGroups();
    }
    const m = new Mesh(geo, mat);
    if (axis === "z") m.rotation.y = Math.PI / 2;
    m.position.set(cx, y, cz);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    if (occlude) occ(m);
    return m;
  }
  function stairs(parent, { width, totalRise, steps, dir = "W", x = 0, y = 0, z = 0, mat = M.stoneSmooth, tread = 0.75, ramp = false }) {
    const rise = totalRise / steps;
    const g = new Group();
    const geos = [];
    if (ramp) {
      // 4.2.0 (the user: "כל המדרגות בכל השערים צריכים לעוף ובמקומם כבשים"): a ramp (כבש) in place of the flight - the same run, the same rise
      const sh = new Shape();
      sh.moveTo(0, 0); sh.lineTo(steps * tread, 0); sh.lineTo(steps * tread, totalRise); sh.closePath();
      const rg = new ExtrudeGeometry(sh, { depth: width, bevelEnabled: false });
      rg.translate(0, 0, -width / 2);
      geos.push(rg);
    } else
    for (let i = 0; i < steps; i++) {
      const h = (i + 1) * rise;
      const bg = new BoxGeometry(tread, h, width);
      uvWorldBox(bg, tread, h, width);
      bg.translate(i * tread + tread / 2, h / 2, 0);
      geos.push(bg);
    }
    const merged = ramp ? geos[0] : mergeGeometries(geos);
    const mesh = new Mesh(merged, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
    const rotY = { W: Math.PI, E: 0, N: Math.PI / 2, S: -Math.PI / 2 }[dir];
    g.rotation.y = rotY;
    g.position.set(x, y, z);
    g.userData.stairs = { run: steps * tread, rise: totalRise, width };   // (לבדיקת מצב ההליכה בכל המדרגות, 14.12.2026)
    parent.add(g);
    return g;
  }
  // RAMP13_420 (the user, 24.11.2026, of the ramps that took the steps' place - an amah in an amah: "ב" - "להאריך ולהוסיף מעקה - אבל זה לא
  // היה מאבן! היה מאלמוגים! גם המעקות"; "כל המעקות והכבשים היו מאלמוגים!"): a ramp (כבש) before a gate, from its head at the sill down at
  // one amah in `slope` (three), on a solid body, with a railing on both its sides - posts every two amot and a sloped handrail, as the
  // king's ascent of almug (60-palace.js; the Ralbag on I Kings 10:12 "כדמות מעקה מעצי האלמוגים שיסמך האדם בהם"). (x, y, z) - the middle of
  // its head; dir - the way DOWN ("N" -z, "S" +z, "E" +x, "W" -x); rise - how far down; base - how far its body goes on under its foot
  // (where the ground dips). Returns { g, run, body, rail }. The slope's measure, the railing's measures - model choices.
  function ramp(parent, { x = 0, y = 0, z = 0, dir = "E", width, rise, slope = 3, mat = M.stoneSmooth, railMat = null, base = 0.3, rail = true, railH = 1.6, name = "gateRamp" }) {
    const run = rise * slope, g = new Group();
    g.name = name;
    const sh = new Shape();
    sh.moveTo(0, 0); sh.lineTo(run, -rise); sh.lineTo(run, -rise - base); sh.lineTo(0, -rise - base); sh.closePath();
    const geo = new ExtrudeGeometry(sh, { depth: width, bevelEnabled: false });
    geo.translate(0, 0, -width / 2);
    const body = new Mesh(geo, mat);
    body.castShadow = body.receiveShadow = true;
    g.add(body);
    let rm = null;
    if (rail) {
      const parts = [], P = 0.2, ang = Math.atan2(rise, run), len = Math.hypot(run, rise);
      for (const s of [-1, 1]) {
        const zz = s * (width / 2 - 0.2);
        const n = Math.max(1, Math.round((run - 0.4) / 2));
        for (let i = 0; i <= n; i++) {
          const d = 0.2 + (run - 0.4) * i / n, b = new BoxGeometry(P, railH, P);
          b.translate(d, -rise * d / run + railH / 2, zz);
          parts.push(b);
        }
        const hr = new BoxGeometry(len, 0.18, 0.22);
        hr.rotateZ(-ang);
        hr.translate(run / 2, -rise / 2 + railH, zz);
        parts.push(hr);
      }
      const wd = mat && mat.userData && mat.userData.wood && !railMat;   // TIMBER_702: כבש של עץ (shared/frag/timber-kit.js)
      rm = new Mesh(wd ? tm_rampRail({ run, rise, width, railH }) : mergeGeometries(parts), railMat || mat);
      rm.castShadow = true;
      rm.name = name + "Rail";
      rm.userData.walkBarrier = true;   // SCAN_702 (A-044): במצב הליכה המעקה הוא גדר ולא מדרגה - מי שהחליק לאורכו בגשר שאל פתח העלייה עלה על מוט המעקה ונתקע עליו
      g.add(rm);
    }
    if (mat && mat.userData && mat.userData.wood) tm_rampDress(g, { run, rise, width, mat, name });
    g.rotation.y = { E: 0, W: Math.PI, N: Math.PI / 2, S: -Math.PI / 2 }[dir];
    g.position.set(x, y, z);
    g.userData.ramp = { run, rise, width };   // (לבדיקת מצב ההליכה בכל הכבשים, 14.12.2026)
    parent.add(g);
    return { g, run, body, rail: rm };
  }
  function columnGeo({ height = 25, rShaft = 1, style = "doric" } = {}) {
    const parts = [];
    const baseH = rShaft * 0.55;
    const b1 = new CylinderGeometry(rShaft * 1.45, rShaft * 1.55, baseH * 0.5, 20);
    b1.translate(0, baseH * 0.25, 0);
    parts.push(b1);
    const b2 = new TorusGeometry(rShaft * 1.18, rShaft * 0.22, 10, 22);
    b2.rotateX(Math.PI / 2);
    b2.translate(0, baseH * 0.68, 0);
    parts.push(b2);
    const shaftH = height - baseH - rShaft * 1.5;
    const sh = new CylinderGeometry(rShaft * 0.82, rShaft, shaftH, 20);
    sh.translate(0, baseH + shaftH / 2, 0);
    parts.push(sh);
    const capY = baseH + shaftH;
    if (style === "corinthian") {
      const bell = new CylinderGeometry(rShaft * 1.25, rShaft * 0.8, rShaft * 1.1, 20);
      bell.translate(0, capY + rShaft * 0.55, 0);
      parts.push(bell);
      const ab = new BoxGeometry(rShaft * 2.7, rShaft * 0.4, rShaft * 2.7);
      ab.translate(0, capY + rShaft * 1.3, 0);
      parts.push(ab);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const v = new SphereGeometry(rShaft * 0.28, 8, 8);
        v.translate(sx * rShaft * 1.05, capY + rShaft * 1, sz * rShaft * 1.05);
        parts.push(v);
      }
    } else {
      const ech = new CylinderGeometry(rShaft * 1.3, rShaft * 0.85, rShaft * 0.6, 20);
      ech.translate(0, capY + rShaft * 0.3, 0);
      parts.push(ech);
      const ab = new BoxGeometry(rShaft * 2.5, rShaft * 0.45, rShaft * 2.5);
      ab.translate(0, capY + rShaft * 0.85, 0);
      parts.push(ab);
    }
    const merged = mergeGeometries(parts);
    uvWorld(merged, 1, 1);
    return merged;
  }
  function colonnade(parent, positions, { height = 25, rShaft = 1, mat = null, style = "corinthian" } = {}) {
    const geo = tm_columnFar({ height, rShaft, style });   // PERF_702
    const material = mat || M.marble;
    const inst = new InstancedMesh(geo, material, positions.length);
    const m42 = new Matrix4();
    positions.forEach((p, i) => {
      m42.makeTranslation(p.x, p.y || 0, p.z);
      inst.setMatrixAt(i, m42);
    });
    inst.castShadow = inst.receiveShadow = true; inst.__sg = tm_columnFar({ height, rShaft, style }, true);
    parent.add(inst); tm_nearColumns(inst, positions, { height, rShaft, style }, material);   // COLUMN_702
    return inst;
  }
  function crenellate(parent, { x1, z1, x2, z2, y, mat = M.stoneLight, h = 1.5, w = 1.5, gap = 1.4, depth = 0.9 }) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const n = Math.max(1, Math.floor(len / (w + gap)));
    const geo = uvWorldBox(new BoxGeometry(w, h, depth), w, h, depth);
    const inst = new InstancedMesh(geo, mat, n);
    const m42 = new Matrix4();
    const ang = Math.atan2(dx, dz) + Math.PI / 2;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      m42.makeRotationY(ang);
      m42.setPosition(x1 + dx * t, y + h / 2, z1 + dz * t);
      inst.setMatrixAt(i, m42);
    }
    inst.castShadow = true;
    parent.add(inst);
    occ(inst);
    return inst;
  }
  // LAMB_211 (the user, 14.11.2026: "את הטלאים עשית ציוריים מדי, אני רוצה אותם ממש אמיתיים - השוה לתמונות שתמצא באינטרנט"): ONE LAMB for
  // the lambs' chamber (30-courts.js) and for the morning's service (55-tamid.js), built as the animal is: a deep trunk under a lumpy
  // fleece, a neck that rises forward, a long head that narrows to the muzzle - eyes on its sides, ears out and a little down, nostrils -
  // four legs with their joints (the knee and the fetlock in front, the hock behind), short-haired from the fleece down, on dark
  // hooves, and a hanging woolly tail. Every part is a lofted tube (rings along a line); the fleece's lumps are a smooth noise pushed
  // outwards, its hollows a little darker (the vertex colours); one material, its bump - small curls - only where the fleece has UVs.
  // Measures at scale 1 (amot): the back at 1.1, the trunk 1.1 long, the head 0.43 - a lamb of about half a metre at the back.
  // lambKit() -> { mat, pose(name) -> geometry ("stand" | "look" | "graze" | "lie"), build() -> { g, body, head, legs } (articulated) }
  var LAMB_KIT = null;
  function lambKit() {
    if (LAMB_KIT) return LAMB_KIT;
    const h3 = (x, y, z) => { const q = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return q - Math.floor(q); };
    const sm = (t) => t * t * (3 - 2 * t), lp = (p, q, t) => p + (q - p) * t;
    const vn = (x, y, z) => {
      const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
      return lp(lp(lp(h3(xi, yi, zi), h3(xi + 1, yi, zi), xf), lp(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), xf), yf),
        lp(lp(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), xf), lp(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), xf), yf), zf);
    };
    const WOOL = 0xf0e9da, FACE = 0xebe1d3, MUZ = 0xe2c7b9, NOSE = 0xb58a83, EARC = 0xe6d2c5, LEG = 0xe8decd, HOOF = 0x3b322c, EYE = 0x16110d, HORN = 0xc9b99c;
    // a tube through rings [x, y, z, rx, ry, colour, wool?]; rx lies along `ux` (the side), ry across it and the tube's line
    const loft = (rings, o = {}) => {
      const seg = o.seg || 14, ux = o.ux || [1, 0, 0], amp = o.amp == null ? 0.052 : o.amp, n = rings.length;
      const pos = [], col = [], uv = [], rad = [], wl = [], idx = [];
      const C = new Color(), T = new Vector3(), U = new Vector3(ux[0], ux[1], ux[2]), V = new Vector3();
      let len = 0;
      for (let i = 0; i < n; i++) {
        const a = rings[Math.max(0, i - 1)], b = rings[Math.min(n - 1, i + 1)], r = rings[i];
        T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
        V.crossVectors(T, U).normalize();
        if (i) len += Math.hypot(r[0] - rings[i - 1][0], r[1] - rings[i - 1][1], r[2] - rings[i - 1][2]);
        C.set(r[5]);
        const w = r[6] ? 1 : 0;
        for (let j = 0; j <= seg; j++) {
          const an = j / seg * Math.PI * 2, ca = Math.cos(an), sa = Math.sin(an);
          pos.push(r[0] + U.x * r[3] * ca + V.x * r[4] * sa, r[1] + U.y * r[3] * ca + V.y * r[4] * sa, r[2] + U.z * r[3] * ca + V.z * r[4] * sa);
          rad.push(U.x * ca + V.x * sa, U.y * ca + V.y * sa, U.z * ca + V.z * sa);
          col.push(C.r, C.g, C.b);
          wl.push(w);
          if (w) uv.push(j / seg * 5, len * 7); else uv.push(0.5, 0.5);
        }
      }
      const S1 = seg + 1;
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
        const A = i * S1 + j, B = A + 1, Cc = A + S1, D = Cc + 1;
        idx.push(A, B, Cc, B, D, Cc);
      }
      // the fleece: pushed outwards by a smooth noise of two sizes; the hollows a little darker
      for (let k = 0; k < wl.length; k++) {
        if (!wl[k]) continue;
        const x = pos[k * 3], y = pos[k * 3 + 1], z = pos[k * 3 + 2];
        const nz = 0.5 * vn(x * 8 + 3.1, y * 8 + 7.7, z * 8 + 1.3) + 0.32 * vn(x * 19 + 9.2, y * 19 + 4.4, z * 19 + 6.6) + 0.18 * vn(x * 41 + 2.2, y * 41 + 8.4, z * 41 + 5.6);
        const d = amp * (nz - 0.35);
        pos[k * 3] += rad[k * 3] * d; pos[k * 3 + 1] += rad[k * 3 + 1] * d; pos[k * 3 + 2] += rad[k * 3 + 2] * d;
        const sh = 0.8 + 0.26 * nz;
        col[k * 3] *= sh; col[k * 3 + 1] *= sh; col[k * 3 + 2] *= sh * 0.985;
      }
      // the two ends, closed by fans
      for (const [ri, flip] of [[0, true], [n - 1, false]]) {
        const r = rings[ri], c0 = pos.length / 3;
        C.set(r[5]);
        pos.push(r[0], r[1], r[2]); col.push(C.r, C.g, C.b); uv.push(0.5, 0.5);
        for (let j = 0; j < seg; j++) { const A = ri * S1 + j, B = A + 1; if (flip) idx.push(c0, B, A); else idx.push(c0, A, B); }
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new Float32BufferAttribute(col, 3));
      g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const nr = g.attributes.normal;   // the seam of every ring: one normal for the two copies of its first vertex
      for (let i = 0; i < n; i++) {
        const a = i * S1, b = a + seg, x = nr.getX(a) + nr.getX(b), y = nr.getY(a) + nr.getY(b), z = nr.getZ(a) + nr.getZ(b), l = Math.hypot(x, y, z) || 1;
        nr.setXYZ(a, x / l, y / l, z / l); nr.setXYZ(b, x / l, y / l, z / l);
      }
      return g;
    };
    // a small round body of one colour (the eyes, the nostrils, the wool of the poll)
    const blob = (colr, sx, sy, sz, x, y, z, wool) => {
      const g0 = new IcosahedronGeometry(1, wool ? 2 : 1), pa = g0.attributes.position, n = pa.count, cc = new Float32Array(n * 3), uvA = new Float32Array(n * 2), C = new Color(colr);
      for (let i = 0; i < n; i++) {
        let k = 1, sh = 1;
        if (wool) { const nz = vn(pa.getX(i) * 2.6 + 5, pa.getY(i) * 2.6 + 2, pa.getZ(i) * 2.6 + 8); k = 1 + 0.16 * (nz - 0.4); sh = 0.82 + 0.24 * nz; }
        pa.setXYZ(i, pa.getX(i) * sx * k + x, pa.getY(i) * sy * k + y, pa.getZ(i) * sz * k + z);
        cc[i * 3] = C.r * sh; cc[i * 3 + 1] = C.g * sh; cc[i * 3 + 2] = C.b * sh;
        uvA[i * 2] = wool ? pa.getX(i) * 9 : 0.5; uvA[i * 2 + 1] = wool ? pa.getY(i) * 9 + pa.getZ(i) * 9 : 0.5;
      }
      g0.setAttribute("color", new BufferAttribute(cc, 3));
      g0.setAttribute("uv", new BufferAttribute(uvA, 2));
      const gi = mergeVerts(g0);
      gi.computeVertexNormals();
      return gi;
    };
    // (the icosahedron comes unindexed: an index is made for it by its vertices' places, so that it merges with the tubes and shades smooth)
    function mergeVerts(g0) {
      const pa = g0.attributes.position, ca = g0.attributes.color, ua = g0.attributes.uv, map = new Map(), pos = [], col = [], uv = [], idx = [];
      for (let i = 0; i < pa.count; i++) {
        const k = Math.round(pa.getX(i) * 4000) + "," + Math.round(pa.getY(i) * 4000) + "," + Math.round(pa.getZ(i) * 4000);
        let q = map.get(k);
        if (q === undefined) { q = pos.length / 3; map.set(k, q); pos.push(pa.getX(i), pa.getY(i), pa.getZ(i)); col.push(ca.getX(i), ca.getY(i), ca.getZ(i)); uv.push(ua.getX(i), ua.getY(i)); }
        idx.push(q);
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new Float32BufferAttribute(col, 3));
      g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      return g;
    }
    const xf = (g, px, py, pz, rx = 0, ry = 0, rz = 0) => { const q = g.clone(); q.applyMatrix4(new Matrix4().compose(new Vector3(px, py, pz), new Quaternion().setFromEuler(new Euler(rx, ry, rz, "YXZ")), new Vector3(1, 1, 1))); return q; };
    // ---- the parts
    // LAMB_BODY_488 (the user, 8.12.2026 20:24: "כל הטלה לא נראה אמיתי, המבנה של הגוף שלו. תנסה לסדר את זה"): until now the trunk was a
    // round sausage - as deep above as below, pointed at both ends - and the legs came out of its bottom as sticks. Now the animal's
    // build: a straight back (a little higher at the withers), a deep chest and brisket that the belly rises from toward the flank, a
    // broad blunt rump; the shoulders and the haunches - the thigh, "the leg" - as masses of their own on the trunk's sides, down to the
    // elbow and the stifle, the legs coming out of them; a thick short neck that sinks into the shoulders; a tail that hangs to the hocks.
    // Each ring: [z, the top over cy, the bottom under it, the half breadth] (the measures - model choices, by a lamb's build)
    const TRUNK_P = [[-0.63, -0.02, -0.1, 0.04], [-0.6, 0.08, -0.2, 0.15], [-0.55, 0.17, -0.25, 0.21], [-0.47, 0.24, -0.27, 0.245], [-0.36, 0.27, -0.27, 0.255],
      [-0.2, 0.28, -0.25, 0.265], [-0.02, 0.28, -0.28, 0.27], [0.16, 0.285, -0.31, 0.26], [0.3, 0.29, -0.32, 0.235], [0.42, 0.28, -0.29, 0.2],
      [0.5, 0.26, -0.23, 0.16], [0.56, 0.22, -0.12, 0.1], [0.6, 0.17, -0.02, 0.04]];
    const trunk = (cy, flat) => loft(TRUNK_P.map(([z, t, b, hw]) => [0, cy + (t + b) / 2 * flat, z, hw, (t - b) / 2 * flat, WOOL, 1]), { seg: 28 });
    // the shoulders and the haunches (k: how high they stand - 1 standing, less lying)
    const quarters = (cy, k) => {
      const P = [];
      for (const s1 of [-1, 1]) {
        P.push(blob(WOOL, 0.11, 0.21 * k, 0.15, s1 * 0.14, cy - 0.12 * k, 0.3, true));    // the shoulder, from the withers' side down to the elbow
        P.push(blob(WOOL, 0.13, 0.23 * k, 0.19, s1 * 0.13, cy - 0.14 * k, -0.4, true));   // the haunch - the thigh, down to the stifle
      }
      return mergeGeometries(P);
    };
    const neck = (pts) => loft(pts.map(([y, z, rx, ry]) => [0, y, z, rx, ry, WOOL, 1]), { seg: 18, amp: 0.038 });
    // LAMB_TAIL_488 (the user, 8.12.2026): the fat tail - the ALYAH - broad and heavy, hanging from the rump toward the hocks, rounded below
    // (Tamid 4:3, 88:25: "בא לו לעקץ, חותכו ונתנו למי שזכה בו, והאליה ואצבע הכבד ושתי כליות עמו... העקץ בימינו, והאליה מדלדלת בין
    // אצבעותיו"). Until now a thin woolly tail. Its breadth, length and form - model choices, by the fat-tailed sheep of the land.
    // k: how far it hangs (1 standing; lying, it is shorter and rests behind on the floor)
    const tail = (cy, k = 1) => loft([[0, cy + 0.14, -0.585, 0.1, 0.05], [0, cy + 0.06, -0.625, 0.135, 0.06], [0, cy - 0.06 * k, -0.64 - 0.05 * (1 - k), 0.155, 0.064],
      [0, cy - 0.18 * k, -0.64 - 0.12 * (1 - k), 0.165, 0.066], [0, cy - 0.28 * k, -0.63 - 0.2 * (1 - k), 0.15, 0.06], [0, cy - 0.34 * k, -0.615 - 0.25 * (1 - k), 0.11, 0.048],
      [0, cy - 0.37 * k, -0.6 - 0.27 * (1 - k), 0.04, 0.02]].map((r) => [...r, WOOL, 1]), { seg: 18, amp: 0.022 });
    const headGeo = (() => {
      const P = [];
      P.push(loft([[0, 0, -0.07, 0.03, 0.03, FACE], [0, 0.005, -0.03, 0.082, 0.088, FACE], [0, 0.008, 0.03, 0.098, 0.103, FACE], [0, 0.002, 0.1, 0.094, 0.098, FACE],
        [0, -0.012, 0.17, 0.078, 0.086, FACE], [0, -0.024, 0.24, 0.062, 0.072, FACE], [0, -0.032, 0.3, 0.054, 0.06, MUZ], [0, -0.036, 0.34, 0.044, 0.048, MUZ],
        [0, -0.038, 0.362, 0.02, 0.022, NOSE]], { seg: 14 }));
      P.push(blob(WOOL, 0.09, 0.052, 0.098, 0, 0.074, 0.004, true));                                  // the wool of the poll
      for (const s1 of [-1, 1]) {
        // an ear: a broad leaf out to the side and hanging down along the cheek (LAMB_BODY_488: until now straight out, like a horn); its
        // breadth along the head
        P.push(loft([[s1 * 0.072, 0.048, -0.014, 0.018, 0.014, EARC], [s1 * 0.108, 0.034, -0.016, 0.036, 0.013, EARC], [s1 * 0.142, 0.002, -0.01, 0.046, 0.012, EARC],
          [s1 * 0.162, -0.048, 0.0, 0.044, 0.011, EARC], [s1 * 0.17, -0.092, 0.01, 0.03, 0.009, EARC], [s1 * 0.172, -0.118, 0.016, 0.008, 0.005, EARC]], { seg: 8, ux: [0, 0, 1] }));
        // LAMB_HORNS_488: a young ram's small horns, from the poll back and out and down a little (Tamid 4:3, 88:25: "הראש בימינו, וחוטמו
        // כלפי זרועו, וקרניו בין אצבעותיו" - the head has horns; their size and turn - model choices)
        P.push(loft([[s1 * 0.042, 0.072, 0.025, 0.024, 0.022, HORN], [s1 * 0.07, 0.094, 0.002, 0.021, 0.019, HORN], [s1 * 0.1, 0.092, -0.026, 0.017, 0.016, HORN],
          [s1 * 0.122, 0.07, -0.036, 0.014, 0.013, HORN], [s1 * 0.13, 0.044, -0.024, 0.011, 0.01, HORN], [s1 * 0.126, 0.028, -0.002, 0.007, 0.007, HORN], [s1 * 0.118, 0.026, 0.014, 0.003, 0.003, HORN]], { seg: 8, ux: [0, 1, 0] }));
        P.push(blob(EYE, 0.0165, 0.0175, 0.0165, s1 * 0.084, 0.022, 0.104, false));                  // the eye
        P.push(blob(EYE, 0.007, 0.0055, 0.006, s1 * 0.017, -0.03, 0.358, false));                    // the nostril
      }
      return mergeGeometries(P);
    })();
    const legF = loft([[0, 0.04, 0, 0.1, 0.11, WOOL, 1], [0, -0.08, 0.004, 0.09, 0.098, WOOL, 1], [0, -0.17, 0.008, 0.074, 0.08, WOOL, 1], [0, -0.235, 0.01, 0.058, 0.062, WOOL, 1], [0, -0.27, 0.011, 0.045, 0.048, LEG], [0, -0.3, 0.012, 0.04, 0.044, LEG],
      [0, -0.335, 0.018, 0.044, 0.05, LEG], [0, -0.37, 0.012, 0.034, 0.038, LEG], [0, -0.5, 0.005, 0.03, 0.034, LEG], [0, -0.545, 0, 0.038, 0.042, LEG],
      [0, -0.57, 0.012, 0.033, 0.038, LEG], [0, -0.585, 0.02, 0.042, 0.05, HOOF], [0, -0.62, 0.028, 0.046, 0.056, HOOF]], { seg: 10, amp: 0.018 });
    const legH = loft([[0, 0.04, 0, 0.11, 0.14, WOOL, 1], [0, -0.1, 0.004, 0.1, 0.128, WOOL, 1], [0, -0.2, -0.026, 0.082, 0.1, WOOL, 1], [0, -0.265, -0.05, 0.062, 0.072, WOOL, 1], [0, -0.3, -0.064, 0.048, 0.054, LEG], [0, -0.33, -0.075, 0.04, 0.048, LEG],
      [0, -0.37, -0.085, 0.042, 0.05, LEG], [0, -0.41, -0.07, 0.033, 0.038, LEG], [0, -0.54, -0.045, 0.03, 0.034, LEG], [0, -0.585, -0.04, 0.038, 0.042, LEG],
      [0, -0.61, -0.028, 0.033, 0.038, LEG], [0, -0.625, -0.02, 0.042, 0.05, HOOF], [0, -0.66, -0.012, 0.046, 0.056, HOOF]], { seg: 10, amp: 0.02 });
    const FX = 0.13, FY = 0.62, FZ = 0.3, HX = 0.14, HY = 0.66, HZ = -0.33, CY = 0.83;
    const NECK_UP = [[CY + 0.0, 0.34, 0.18, 0.23], [CY + 0.12, 0.47, 0.155, 0.19], [CY + 0.23, 0.57, 0.13, 0.155], [CY + 0.32, 0.64, 0.11, 0.125]];   // LAMB_BODY_488: thicker, from the shoulders
    const HEAD_UP = [0, CY + 0.36, 0.68];
    // ---- the whole lamb in one pose, as one geometry (for the chamber's many)
    const poses = {};
    // BEAST_702 (סעיף 51; יוני, 27.12.2026: ״א״א למה לא?״): הכבש - צמר אחד רצוף על גוף שלם (שכמות, ירכיים, צוואר, אליה), ראש של ממש ורגליים עם מפרקים ופרסות סדוקות (shared/frag/kine.js).
    // עד כאן: גליל, ושני כדורים לכתפיים ולירכיים שהודבקו עליו, וצוואר כצינור (״איש שלג״). המידות, המפרקים וראש הצוואר (מקום השחיטה) - כמו שהיו. poseFar - הצורה הקודמת, הקלה: רק לעדר שנראה מרחוק
    const J9 = { FX, FY, FZ, HX, HY, HZ, CY, HEAD: HEAD_UP };
    const pose = (name, goat, q9) => tm_beast.sheepPose(name, J9, goat ? tm_beast.GOAT : null, q9 || 1.35);
    const poseFar = (name) => {
      if (poses[name]) return poses[name];
      const P = [];
      if (name === "lie") {
        const cy = 0.34;
        P.push(trunk(cy, 0.93), tail(cy - 0.02, 0.5), quarters(cy, 0.62));
        P.push(neck([[cy + 0.07, 0.36, 0.17, 0.2], [cy + 0.19, 0.48, 0.14, 0.165], [cy + 0.3, 0.57, 0.115, 0.135], [cy + 0.38, 0.62, 0.1, 0.112]]));
        P.push(xf(headGeo, 0, cy + 0.41, 0.64, 0.42, 0.25, 0));
        for (const s1 of [-1, 1]) {
          // the forelegs folded: the forearm forward on the floor to the knee, the hoof tucked back beside it
          P.push(loft([[s1 * 0.16, 0.1, 0.28, 0.055, 0.06, LEG], [s1 * 0.17, 0.075, 0.42, 0.045, 0.05, LEG], [s1 * 0.175, 0.062, 0.55, 0.046, 0.05, LEG], [s1 * 0.175, 0.05, 0.6, 0.02, 0.022, LEG]], { seg: 8 }));
          P.push(loft([[s1 * 0.215, 0.05, 0.5, 0.03, 0.034, LEG], [s1 * 0.22, 0.045, 0.36, 0.032, 0.036, LEG], [s1 * 0.22, 0.045, 0.3, 0.044, 0.05, HOOF], [s1 * 0.22, 0.045, 0.265, 0.02, 0.024, HOOF]], { seg: 8 }));
          // the hind legs: the hock out beside the belly, the cannon and the hoof forward along it
          P.push(loft([[s1 * 0.2, 0.16, -0.38, 0.07, 0.085, WOOL, 1], [s1 * 0.235, 0.1, -0.3, 0.05, 0.058, LEG], [s1 * 0.245, 0.062, -0.16, 0.034, 0.038, LEG], [s1 * 0.245, 0.05, -0.04, 0.036, 0.04, LEG],
            [s1 * 0.245, 0.048, 0.0, 0.044, 0.05, HOOF], [s1 * 0.245, 0.048, 0.04, 0.02, 0.024, HOOF]], { seg: 8, amp: 0.015 }));
        }
      } else {
        P.push(trunk(CY, 1), tail(CY), quarters(CY, 1));
        if (name === "graze") {
          P.push(neck([[CY + 0.03, 0.4, 0.17, 0.2], [CY - 0.1, 0.56, 0.135, 0.155], [CY - 0.27, 0.69, 0.108, 0.122], [CY - 0.4, 0.76, 0.094, 0.104]]));
          P.push(xf(headGeo, 0, CY - 0.43, 0.775, 1.22, 0, 0));
        } else {
          P.push(neck(NECK_UP));
          P.push(xf(headGeo, HEAD_UP[0], HEAD_UP[1], HEAD_UP[2], name === "look" ? 0.3 : 0.5, name === "look" ? 0.75 : 0, 0));
        }
        for (const s1 of [-1, 1]) {
          P.push(xf(legF, s1 * FX, FY, FZ, name === "graze" ? -0.06 * s1 : 0, 0, 0));
          P.push(xf(legH, s1 * HX, HY, HZ, 0, 0, 0));
        }
      }
      const g = mergeGeometries(P);
      g.computeBoundingSphere();
      return poses[name] = g;
    };
    // ---- the material: the colours of the vertices; small curls as the fleece's bump
    const bc = document.createElement("canvas");
    bc.width = bc.height = 256;
    {
      const q = bc.getContext("2d");
      q.fillStyle = "#808080"; q.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1500; i++) {
        const x = h3(i, 1, 2) * 256, y = h3(i, 5, 3) * 256, r = 3 + h3(i, 9, 4) * 5, a0 = h3(i, 2, 7) * 6.28;
        q.strokeStyle = h3(i, 3, 1) > 0.5 ? "rgba(215,215,215,0.75)" : "rgba(45,45,45,0.6)";
        q.lineWidth = 1.6 + h3(i, 4, 4) * 1.6;
        for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) { q.beginPath(); q.arc(x + ox, y + oy, r, a0, a0 + 2.2 + h3(i, 8, 8) * 2.4); q.stroke(); }
      }
    }
    const bump = new CanvasTexture(bc);
    bump.wrapS = bump.wrapT = RepeatWrapping;
    const mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.97, metalness: 0, bumpMap: bump, bumpScale: 1.4 });
    // ---- the lamb of the service, with its joints: g > body (the trunk, the neck, the tail) > head, legs[4] (fore +x, fore -x, hind +x, hind -x)
    // CARCASS_702: הטלה התלוי בצמרו (o.hung) - הירכיים נמשכות אל האונקלי ברצף אחד עם הרגליים (עד כאן שני כדורים על הגוף), והאליה נופלת לאורך הגב (עד כאן בלטה כשפה)
    // BEAST_702: שניהם - מן הבנייה החדשה
    const build = (o7) => {
      const HG = o7 && o7.hung ? tm_beast.sheepHung(J9) : null, PT9 = tm_beast.sheepParts(J9);
      const g = new Group(), body = new Group();
      g.add(body);
      const sh = (m) => { m.castShadow = true; return m; };
      body.add(sh(new Mesh(HG ? HG.body : PT9.body, mat)));
      const head = new Group();
      head.position.set(HEAD_UP[0], HEAD_UP[1], HEAD_UP[2]);
      const hm = sh(new Mesh(PT9.head, mat));
      hm.rotation.x = 0.5;   // the head's own carriage - the nose forward and down; the group's turning comes over it
      head.add(hm);
      body.add(head);
      const legs = [];
      for (const [x, y, z, gq] of [[FX, FY, FZ, PT9.legF], [-FX, FY, FZ, PT9.legF], [HX, HY, HZ, PT9.legH], [-HX, HY, HZ, PT9.legH]]) {
        const lg = new Group();
        lg.position.set(x, y, z);
        lg.add(sh(new Mesh(HG && gq === PT9.legH ? HG.legH : gq, mat)));
        body.add(lg);
        legs.push(lg);
      }
      // LAMB_SHECHITA_488 (the user, 8.12.2026 21:30-21:49: "להעקיד"; "הוא צריך קצת להיפרד"; "לפני השחיטה היו מסירים את הצמר בצוואר
      // עיין חולין"): the throat at the slaughter. The wool plucked from the place - the bare skin seen (Chullin 30b, 132:873 "תחת צמר
      // מסובך מהו? תיקו"; the Rema, YD 24:8, 383:184 "יש ליזהר בכבשים שיש להם צמר מסובך בצואריהם לתלוש הצמר המסובך שלא יבא לידי
      // חלדה"); the cut across the throat; the head parted a little from the neck, the cut's face seen between them; the blood running
      // down from it. In the body's frame: the neck's top and its way (NECK_UP), the throat's side down and forward of it. Their sizes,
      // colours and the parting's measure - model choices
      const NT = NECK_UP[NECK_UP.length - 1], NQ = NECK_UP[NECK_UP.length - 2];
      const nd = new Vector3(0, NT[0] - NQ[0], NT[1] - NQ[1]).normalize(), nv = new Vector3(0, -nd.z, nd.y);
      const orient = (m, n) => { m.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), n); };
      const skinM = new MeshStandardMaterial({ color: 0xd9ab9c, roughness: 0.8 }), cutM = new MeshStandardMaterial({ color: 0x5a0a0c, roughness: 0.45 }), meatM = new MeshStandardMaterial({ color: 0x6e1c19, roughness: 0.7 });
      const bloodM = new MeshStandardMaterial({ color: 0x7a0a0c, roughness: 0.35 }), stainM = new MeshStandardMaterial({ color: 0x580b0c, roughness: 0.55 });
      // LAMB_CUT_500 (המשתמש, 9.12.2026 01:13: "קו ההפרדה צריך להיות כזה שמציג באופן ברור שנשחטו שני הסימנים (ולא רק פס דקיק - צריך
      // להיות על רוב הצוואר) כמו"כ השפרצה של דם, בין היתר על כל האזור"): מקום השחיטה בראש הצוואר, היכן שהראש נפרד מעט. הכול על קשת
      // סביב הצוואר, ממרכז הגרון לשני הצדדים, על רוב היקפו (בלי העורף):
      //  - pluck: פס עור למקום הסכין, והצמר התלוש נשאר במקומו משני צדיו (LAMB_WOOL_500: בכורות ג, ג "ובלבד שלא יזיזנו ממקומו");
      //  - cut: החתך - פס אדום כהה שגדל מן הגרון לצדדים;
      //  - sep: הראש נפרד מעט, ובחתך נראים שני הסימנים חתוכים - הקנה (טבעת בהירה) והוושט (ורוד, מאחוריו);
      //  - הדם: שפריץ מן החתך (o.tt - הזמן, לתנועתו; o.spurt, או לבד בשעת החתך וההיפרדות), וכתמים על הצמר סביב ועל הרצפה שמתחת.
      // היקף הקשת, רוחב הפס, גודל התלתלים, צבעי הדם, מידת השפריץ ומקום הכתמים - בחירות מודל
      const RX = NT[2] + 0.024, RY = NT[3] + 0.024, ARC = Math.PI * 1.45, A0 = -Math.PI / 2;
      const ringG = new Group();
      ringG.position.set(0, NT[0], NT[1]).addScaledVector(nd, -0.02); orient(ringG, nd); body.add(ringG);
      const site = ringG.position.clone().addScaledVector(nv, RY);   // the throat's middle on the cut
      const NAPE = ringG.position.clone().addScaledVector(nv, -(NT[3] - 0.01));   // the hinge: the nape, not cut
      const onArc = (a, dz = 0, out = 0) => new Vector3(Math.cos(a) * (RX + out), Math.sin(a) * (RY + out), dz);   // (in ringG: -Y the throat, Z along the neck)
      // segments of the arc from the throat outward, both sides by turns (k: 0 the middle) - shown by a share 0..1
      const SEG = 9, segA = (k) => { const h = Math.ceil(k / 2) * (k % 2 ? 1 : -1); return A0 + (h * ARC) / SEG; };
      const band = (r, mat, dz = 0) => {
        const out = [];
        for (let k = 0; k < SEG; k++) {
          const a = segA(k), w = ARC / SEG / 2 + 0.02, pts = [];
          for (let j = 0; j <= 6; j++) pts.push(onArc(a - w + (2 * w * j) / 6, dz));
          const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 8, r, 6, false), mat);
          m.visible = false; ringG.add(m); out.push(m);
        }
        return out;
      };
      const showShare = (arr, u) => arr.forEach((m, k) => { m.visible = u > 0.02 && k < Math.max(1, Math.ceil(u * arr.length)); });
      const strip = band(0.012, skinM, 0), gash = band(0.016, cutM, 0);
      gash.forEach((m) => m.scale.set(0.8, 0.8, 1));   // (החתך שקוע בצמר, ולא טבעת שיושבת עליו)
      const patch = strip[0];   // (kept by name)
      // the plucked wool on both sides of the strip, along the arc
      const woolM = new MeshStandardMaterial({ color: WOOL, roughness: 0.97, metalness: 0, bumpMap: bump, bumpScale: 1.4 });
      const tufts = [];
      for (const sd of [-1, 1]) for (let k = 0; k < SEG; k++) {
        const tg = new Group(), a0 = segA(k);
        for (let j = 0; j < 3; j++) {
          const r = 0.011 + ((k * 7 + j * 3 + (sd > 0 ? 2 : 0)) % 5) * 0.0018;
          const b = new Mesh(new SphereGeometry(1, 9, 6).scale(r * 1.5, r, r * 0.45), woolM);
          b.position.copy(onArc(a0 + (j - 1) * (ARC / SEG / 3), sd * (0.02 + ((k + j) % 3) * 0.004), -0.004));
          b.rotation.set(0, 0, a0 + ((k * 11 + j) % 7 - 3) * 0.15);
          tg.add(b);
        }
        tg.visible = false; ringG.add(tg); tufts.push(tg);
      }
      const tuftsS = [0, 1].map((h) => tufts.slice(h * SEG, h * SEG + SEG));
      // the cut's face, seen when the head parts: the meat, its rim, and the two signs cut - the windpipe (a pale ring, nearer the throat)
      // and the gullet (pink, behind it)
      // (המשתמש, 01:25: "עדיין נראה מנותק"): פני החתך והשפה שלהם רק על הקשת שנחתכה - מן הגרון לצדדים, בלי העורף; ובעורף גשר של
      // צמר בין הצוואר לראש, שהם מחוברים בו
      const face = new Mesh(new CircleGeometry(NT[2] * 0.95, 26, A0 - ARC / 2, ARC), meatM);
      face.position.set(0, NT[0], NT[1]).addScaledVector(nd, 0.006); orient(face, nd); face.scale.set(1, (NT[3] * 0.95) / (NT[2] * 0.95), 1); face.visible = false; body.add(face);
      const ring = new Mesh(new TorusGeometry(NT[2] * 0.93, 0.01, 6, 24, ARC), cutM);
      ring.rotation.z = A0 - ARC / 2;
      const ringP = new Group(); ringP.position.copy(face.position).addScaledVector(nd, 0.003); orient(ringP, nd); ringP.scale.copy(face.scale); ringP.add(ring); body.add(ringP);
      ring.visible = false; ringP.visible = false;   // (בלי שפה בולטת סביב פני החתך - נראתה כטבעת)
      let bridge = null;
      { const pts = [], B = (2 * Math.PI - ARC) / 2 + 0.25;   // the nape's bridge: the arc not cut, and a little over its ends
        for (let j = 0; j <= 10; j++) pts.push(onArc(Math.PI / 2 - B + (2 * B * j) / 10, 0.025, -0.01));
        const br = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 14, 0.05, 8, false), woolM);
        br.scale.set(1, 1, 0.8); br.visible = false; ringG.add(br); bridge = br; }
      const signs = new Group();
      signs.position.copy(face.position); orient(signs, nd); signs.visible = false; body.add(signs);
      const kane = new Mesh(new TorusGeometry(0.03, 0.011, 8, 18), new MeshStandardMaterial({ color: 0xece0d2, roughness: 0.55 }));
      kane.position.set(0, -NT[3] * 0.52, 0.012); signs.add(kane);
      const kaneIn = new Mesh(new CircleGeometry(0.022, 14), new MeshStandardMaterial({ color: 0x2a0806, roughness: 0.9 }));
      kaneIn.position.set(0, -NT[3] * 0.52, 0.009); signs.add(kaneIn);
      const veshet = new Mesh(new TorusGeometry(0.02, 0.01, 8, 16), new MeshStandardMaterial({ color: 0xc8766f, roughness: 0.5 }));
      veshet.scale.set(1.25, 0.75, 1); veshet.position.set(0, -NT[3] * 0.12, 0.01); signs.add(veshet);
      // the blood: the stream down (o.bleed, as until now), the spurt's drops (in g's frame - the world's up), the stains on the wool round
      // the cut and on the floor under it
      const stream = new Mesh(new CylinderGeometry(0.014, 0.022, 1, 8).translate(0, -0.5, 0), new MeshStandardMaterial({ color: 0x6e0c0c, roughness: 0.3 }));
      stream.visible = false; g.add(stream);
      const drops = Array.from({ length: 18 }, (_, k) => { const m = new Mesh(new SphereGeometry(0.011 + (k % 4) * 0.003, 6, 5), bloodM); m.visible = false; g.add(m); return m; });
      const stains = [];
      for (let k = 0; k < 14; k++) {   // on the wool: along the cut and down the throat and the chest (in ringG)
        const a = A0 + ((k % 7) - 3) * 0.32 + ((k * 5) % 3 - 1) * 0.06, dz = -0.03 - (k < 7 ? 0 : 0.07 + ((k * 3) % 4) * 0.025), r = 0.016 + ((k * 7) % 5) * 0.004;
        const m = new Mesh(new SphereGeometry(1, 8, 5).scale(r * (1.0 + (k % 3) * 0.3), r * (0.55 + ((k * 2) % 3) * 0.18), 0.003), stainM);
        m.position.set(Math.cos(a) * (RX - 0.02 + -dz * 0.18), Math.sin(a) * (RY - 0.02 + -dz * 0.26), dz);   // (on the neck's surface, which widens toward the body)
        m.lookAt(m.position.clone().multiply(new Vector3(2, 2, 1)));   // (its flat face out from the neck)
        m.rotateZ(k * 1.3);
        m.visible = false; ringG.add(m); stains.push(m);
      }
      const floorSt = Array.from({ length: 8 }, (_, k) => { const r = 0.03 + (k % 4) * 0.018; const m = new Mesh(new CircleGeometry(r, 12), stainM); m.rotation.x = -Math.PI / 2; m.visible = false; g.add(m); return m; });
      const _s = new Vector3(), _d = new Vector3(), _e = new Vector3(), _q0 = new Quaternion(), _dn = new Vector3(0, -1, 0);
      // set({ pose: "stand" | "walk" | "bound", ph, pluck 0..1, cut 0..1, sep 0..1, bleed: the stream's length (0 - none), tt: the time (the
      // spurt's motion), spurt 0..1 (when not given: while the cut ends and the head parts), stain 0..1 (when not given: by sep), vessel, into
      // (MIZRAK_ALL_502, above) })
      // bound - on its side, the legs together, held (Tamid 4:1 "מעקדין אותו"; Bartenura 634:135 "היד עם הרגל, כעקדת יצחק")
      const set = (o = {}) => {
        const pose = o.pose || "stand";
        if (pose === "bound") { body.rotation.set(0, 0, -Math.PI / 2); body.position.set(-0.3, 0.32, 0); legs.forEach((lg, i) => { lg.rotation.x = i < 2 ? 0.58 : -0.58; }); head.rotation.set(-0.4, 0, 0); }   // (the forelegs back, the hind legs forward - the hooves together under the belly)
        else if (pose === "hang") {   // LAMB_HANG_702 (M-114): מן הזרועות (k 0 - כמו bound) אל האונקלי (k 1 - כמו הבהמה התלויה, 55-tamid.js hung): הגוף מתיישר, הרגליים האחוריות נמתחות אל האונקלי והקדמיות אל הראש
          const k = o.k || 0, m = (a, b) => a + (b - a) * k; body.rotation.set(0, 0, m(-Math.PI / 2, 0)); body.position.set(m(-0.3, 0), m(0.32, 0), 0);
          legs.forEach((lg, i) => { lg.rotation.x = i < 2 ? m(0.58, 0.25 - Math.PI / 2) : m(-0.58, Math.PI / 2); }); head.rotation.set(m(-0.4, -0.35), 0, 0);
        }
        else { body.rotation.set(0, 0, 0); body.position.set(0, 0, 0); const w = pose === "walk" ? Math.sin(o.ph || 0) * 0.45 : 0; legs.forEach((lg, i) => { lg.rotation.x = i === 0 || i === 3 ? w : -w; }); head.rotation.set(0, 0, 0); }
        const pl = o.pluck || 0, ct = o.cut || 0, sp = o.sep || 0, bl = o.bleed || 0, tt = o.tt != null ? o.tt : 0;
        showShare(strip, ct > 0.98 ? 0 : pl);
        tuftsS.forEach((a) => showShare(a, sp > 0.02 ? 0 : pl));   // (מן ההיפרדות - בלי התלתלים: אלה שבצד הראש היו נשארים באוויר)
        showShare(gash, ct);
        face.visible = signs.visible = bridge.visible = sp > 0.02;
        // (המשתמש, 01:21: "פה הראש כבר התנתק ממש"): העורף אינו נחתך, ולכן הראש נפתח מעט כציר סביב העורף - רק בצד הגרון נפער החתך.
        // הזווית - בחירת מודל
        { const th = -0.22 * sp, c = Math.cos(th), sn = Math.sin(th), py = NAPE.y, pz = NAPE.z, y0 = HEAD_UP[1] - py, z0 = HEAD_UP[2] - pz;
          head.position.set(HEAD_UP[0], py + y0 * c - z0 * sn, pz + y0 * sn + z0 * c); head.rotation.x += th; }
        body.updateMatrix();
        _q0.setFromRotationMatrix(body.matrix);
        // MIZRAK_ALL_502 (יוני, 10.12.2026: ״בהדגמת הקרבנות נראה שאחר השחיטה הדם נשפך על הריצפה... הדם צריך כולו להשפך לתוך המזרק שבידו
        // של הכהן״): o.vessel - הדם מתקבל בכלי: אין כתמים על הרצפה ואין ניתוז אל הרצפה; o.into - פי הכלי, במסגרת של g: הזרם הולך אל
        // תוכו, והניתוז נזרק אליו בקשת קטנה. בלי כלי בפיו (לפני הקבלה ואחריה) - אין ניתוז. בלי vessel - כמו שהיה
        const ves = !!o.vessel, into = o.into || null;
        stream.visible = bl > 0.02;
        if (stream.visible) {
          _s.copy(site).applyMatrix4(body.matrix); stream.position.copy(_s); stream.quaternion.identity(); stream.scale.set(1, bl, 1);
          if (into) { _e.subVectors(into, _s); const dl = _e.length(); if (dl > 1e-4) { stream.quaternion.setFromUnitVectors(_dn, _e.multiplyScalar(1 / dl)); stream.scale.set(1, dl * Math.min(1, bl / 0.2), 1); } }
        }
        // the spurt: from the throat out, in jets that fall (in g's frame: y up)
        const spK = o.spurt != null ? o.spurt : Math.min(1, Math.max(0, (ct - 0.55) / 0.3)) * (1 - 0.75 * sp);
        _s.copy(site).applyMatrix4(body.matrix);
        _d.copy(nv).applyQuaternion(_q0);
        _e.set(1, 0, 0).applyQuaternion(_q0);
        drops.forEach((m, k) => {
          const on = spK > 0.02 && k < Math.ceil(spK * drops.length) && (!ves || !!into);
          m.visible = on;
          if (!on) return;
          if (into) {   // (MIZRAK_ALL_502: מן החתך החוצה, ובקשת אל פי הכלי - קצת מפוזר בתוך הפה)
            const u = (tt * 1.7 + k * 0.137) % 1, w = 1 - u, j = ((k * 5) % 7 - 3) * 0.012, j2 = ((k * 3) % 5 - 2) * 0.012;
            _e.copy(_s).addScaledVector(_d, 0.1 + (k % 3) * 0.03); _e.y += 0.05;
            m.position.set(w * w * _s.x + 2 * u * w * _e.x + u * u * (into.x + j), w * w * _s.y + 2 * u * w * _e.y + u * u * into.y, w * w * _s.z + 2 * u * w * _e.z + u * u * (into.z + j2));
            return;
          }
          const ph = (tt * 1.7 + k * 0.137) % 1, side = ((k * 7) % 9 - 4) / 4, v = 1.1 + (k % 3) * 0.35, tau = ph * 0.42;
          m.position.copy(_s).addScaledVector(_d, v * tau).addScaledVector(_e, side * 0.5 * tau);
          m.position.y += 0.6 * tau - 4.9 * tau * tau;
          if (m.position.y < 0.01) m.position.y = 0.01;
        });
        // the stains: on the wool round the cut, and on the floor under the throat
        const stK = o.stain != null ? o.stain : Math.min(1, sp * 1.4);
        stains.forEach((m, k) => { m.visible = stK > 0.02 && k < Math.ceil(stK * stains.length); });
        floorSt.forEach((m, k) => {
          m.visible = !ves && stK > 0.1 && k < Math.ceil(stK * floorSt.length);
          if (!m.visible) return;
          m.position.set(_s.x + _d.x * (0.15 + (k % 4) * 0.12) + ((k * 5) % 3 - 1) * 0.12, 0.006 + k * 0.0004, _s.z + _d.z * (0.15 + (k % 4) * 0.12) + ((k * 3) % 3 - 1) * 0.1);
        });
      };
      // the throat's place in the lamb's own frame (g: only turned about the upright) - for the vessel under it
      const throatL = (out) => { body.updateMatrix(); return out.copy(site).applyMatrix4(body.matrix); };
      return { g, body, head, legs, set, throatL };
    };
    return LAMB_KIT = { mat, pose, poseFar, build };
  }
  var H = { occ, OCC, box, cyl, wall, stairs, ramp, columnGeo, colonnade, crenellate, ring, lathe, measureCup, doors, uvWorld, uvWorldBox, instancify, lambKit };

