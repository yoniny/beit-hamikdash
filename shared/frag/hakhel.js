  // ===== HAKHEL_488: THE KING'S READING - one text for both houses (the Second House's 57-hakhel.js, the First House's 61-hakhel.js).
  // tm_hakhel(ctx2, o): o = { house: "sheni" | "rishon", KK (the priest kit), hpKit (() => the high priest's kit), CX, CZ (the bimah's
  // middle), floorFrom, area [x0, x1, z0, z1] and free(x, z) (where the people stand), outer { rect, skip } (more, far off), women
  // { show(on), on() } (their place shown with the demonstration) or womenRect [x0, x1, z0, z1] }. The sources and the stages: 57-hakhel.js
  // the words of the open sheet (HAKHEL_LETTERS_488): Deuteronomy 1:1-2:9, as in the user's library (5:2-57; without the vowels, the
  // cantillation and the open and closed sections' marks), the Name written ה׳ (the user's rule)
  const TORAH_TXT = "אלה הדברים אשר דבר משה אל כל ישראל בעבר הירדן במדבר בערבה מול סוף בין פארן ובין תפל ולבן וחצרת ודי זהב אחד עשר יום מחרב דרך הר שעיר עד קדש ברנע ויהי בארבעים שנה בעשתי עשר חדש באחד לחדש דבר משה אל בני ישראל ככל אשר צוה ה׳ אתו אלהם אחרי הכתו את סיחן מלך האמרי אשר יושב בחשבון ואת עוג מלך הבשן אשר יושב בעשתרת באדרעי בעבר הירדן בארץ מואב הואיל משה באר את התורה הזאת לאמר ה׳ אלהינו דבר אלינו בחרב לאמר רב לכם שבת בהר הזה פנו וסעו לכם ובאו הר האמרי ואל כל שכניו בערבה בהר ובשפלה ובנגב ובחוף הים ארץ הכנעני והלבנון עד הנהר הגדל נהר פרת ראה נתתי לפניכם את הארץ באו ורשו את הארץ אשר נשבע ה׳ לאבתיכם לאברהם ליצחק וליעקב לתת להם ולזרעם אחריהם ואמר אלכם בעת ההוא לאמר לא אוכל לבדי שאת אתכם ה׳ אלהיכם הרבה אתכם והנכם היום ככוכבי השמים לרב ה׳ אלהי אבותכם יסף עליכם ככם אלף פעמים ויברך אתכם כאשר דבר לכם איכה אשא לבדי טרחכם ומשאכם וריבכם הבו לכם אנשים חכמים ונבנים וידעים לשבטיכם ואשימם בראשיכם ותענו אתי ותאמרו טוב הדבר אשר דברת לעשות ואקח את ראשי שבטיכם אנשים חכמים וידעים ואתן אותם ראשים עליכם שרי אלפים ושרי מאות ושרי חמשים ושרי עשרת ושטרים לשבטיכם ואצוה את שפטיכם בעת ההוא לאמר שמע בין אחיכם ושפטתם צדק בין איש ובין אחיו ובין גרו לא תכירו פנים במשפט כקטן כגדל תשמעון לא תגורו מפני איש כי המשפט לאלהים הוא והדבר אשר יקשה מכם תקרבון אלי ושמעתיו ואצוה אתכם בעת ההוא את כל הדברים אשר תעשון ונסע מחרב ונלך את כל המדבר הגדול והנורא ההוא אשר ראיתם דרך הר האמרי כאשר צוה ה׳ אלהינו אתנו ונבא עד קדש ברנע ואמר אלכם באתם עד הר האמרי אשר ה׳ אלהינו נתן לנו ראה נתן ה׳ אלהיך לפניך את הארץ עלה רש כאשר דבר ה׳ אלהי אבתיך לך אל תירא ואל תחת ותקרבון אלי כלכם ותאמרו נשלחה אנשים לפנינו ויחפרו לנו את הארץ וישבו אתנו דבר את הדרך אשר נעלה בה ואת הערים אשר נבא אליהן וייטב בעיני הדבר ואקח מכם שנים עשר אנשים איש אחד לשבט ויפנו ויעלו ההרה ויבאו עד נחל אשכל וירגלו אתה ויקחו בידם מפרי הארץ ויורדו אלינו וישבו אתנו דבר ויאמרו טובה הארץ אשר ה׳ אלהינו נתן לנו ולא אביתם לעלת ותמרו את פי ה׳ אלהיכם ותרגנו באהליכם ותאמרו בשנאת ה׳ אתנו הוציאנו מארץ מצרים לתת אתנו ביד האמרי להשמידנו אנה אנחנו עלים אחינו המסו את לבבנו לאמר עם גדול ורם ממנו ערים גדלת ובצורת בשמים וגם בני ענקים ראינו שם ואמר אלכם לא תערצון ולא תיראון מהם ה׳ אלהיכם ההלך לפניכם הוא ילחם לכם ככל אשר עשה אתכם במצרים לעיניכם ובמדבר אשר ראית אשר נשאך ה׳ אלהיך כאשר ישא איש את בנו בכל הדרך אשר הלכתם עד באכם עד המקום הזה ובדבר הזה אינכם מאמינם בה׳ אלהיכם ההלך לפניכם בדרך לתור לכם מקום לחנתכם באש לילה לראתכם בדרך אשר תלכו בה ובענן יומם וישמע ה׳ את קול דבריכם ויקצף וישבע לאמר אם יראה איש באנשים האלה הדור הרע הזה את הארץ הטובה אשר נשבעתי לתת לאבתיכם זולתי כלב בן יפנה הוא יראנה ולו אתן את הארץ אשר דרך בה ולבניו יען אשר מלא אחרי ה׳ גם בי התאנף ה׳ בגללכם לאמר גם אתה לא תבא שם יהושע בן נון העמד לפניך הוא יבא שמה אתו חזק כי הוא ינחלנה את ישראל וטפכם אשר אמרתם לבז יהיה ובניכם אשר לא ידעו היום טוב ורע המה יבאו שמה ולהם אתננה והם יירשוה ואתם פנו לכם וסעו המדברה דרך ים סוף ותענו ותאמרו אלי חטאנו לה׳ אנחנו נעלה ונלחמנו ככל אשר צונו ה׳ אלהינו ותחגרו איש את כלי מלחמתו ותהינו לעלת ההרה ויאמר ה׳ אלי אמר להם לא תעלו ולא תלחמו כי אינני בקרבכם ולא תנגפו לפני איביכם ואדבר אליכם ולא שמעתם ותמרו את פי ה׳ ותזדו ותעלו ההרה ויצא האמרי הישב בהר ההוא לקראתכם וירדפו אתכם כאשר תעשינה הדברים ויכתו אתכם בשעיר עד חרמה ותשבו ותבכו לפני ה׳ ולא שמע ה׳ בקלכם ולא האזין אליכם ותשבו בקדש ימים רבים כימים אשר ישבתם ונפן ונסע המדברה דרך ים סוף כאשר דבר ה׳ אלי ונסב את הר שעיר ימים רבים ויאמר ה׳ אלי לאמר רב לכם סב את ההר הזה פנו לכם צפנה ואת העם צו לאמר אתם עברים בגבול אחיכם בני עשו הישבים בשעיר וייראו מכם ונשמרתם מאד אל תתגרו בם כי לא אתן לכם מארצם עד מדרך כף רגל כי ירשה לעשו נתתי את הר שעיר אכל תשברו מאתם בכסף ואכלתם וגם מים תכרו מאתם בכסף ושתיתם כי ה׳ אלהיך ברכך בכל מעשה ידך ידע לכתך את המדבר הגדל הזה זה ארבעים שנה ה׳ אלהיך עמך לא חסרת דבר ונעבר מאת אחינו בני עשו הישבים בשעיר מדרך הערבה מאילת ומעצין גבר ונפן ונעבר דרך מדבר מואב ויאמר ה׳ אלי אל תצר את מואב ואל תתגר בם מלחמה כי לא אתן לך מארצו ירשה כי לבני לוט נתתי את ער ירשה";
  async function tm_hakhel(ctx2, o) {
    const SH = ctx2.shared;
    if (!ctx2.root || !o || !o.KK || typeof tm_figKit !== "function") return;
    const HK = { built: false, run: false, saved: null };
    SH.hakhelKing = SH.hakhelKing || { mode: "sit", set(m) { this.mode = m === "stand" ? "stand" : "sit"; return this.mode; } };   // sh113
    const G = new Group();
    G.name = "hakhelDemo";
    G.visible = false;
    G.userData.noPickTree = true;
    ctx2.root.add(G);
    const FK = tm_figKit(ctx2, o.KK, G);
    if (!FK) return;
    const { fl, KF, KK, kohen, rest, stand, toW, reach, reachL, handW, RH, LH } = FK;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const woodM = std(0x8a6644, { roughness: 0.82 }), woodDk = std(0x6a4a30, { roughness: 0.85 }), parchM = std(0xeee2c4, { roughness: 0.9, side: DoubleSide });
    const silverM = tm_silver(), goldM = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const _p = new Vector3(), _q = new Vector3();
    // ---- the place: the middle of the women's court (10-core.js CO: eznW 93.5, eznE 228.5)
    const CX = o.CX, CZ = o.CZ || 0, BW = 10, BH = 3, TBX = 0.9, SEAT_SIT = -0.4, SEAT_BACK = -1.55;   // the bimah: ten by ten, three high; the table a little east of its middle, the seat before it - back from it while he stands, brought to it when he sits (MODEL CHOICE)
    let D = null, Y0 = o.Y0 || 0;
    const build = () => {
      if (HK.built) return D;
      HK.built = true;
      D = {};
      Y0 = fl(CX - 8, CZ + 8, o.floorFrom || 20);
      // ---- the bimah of wood (HAKHEL_BIMAH_488, the user, 8.12.2026 19:53: "הבימה של סה"ת לא נכונה - חפש באינטרנט בימה אשכנזית ותבנה לפי
      // זה - שים לב שסה"ת צריך להיות מונח על הבימה ממש"): as the bimah of an Ashkenazi synagogue - a raised floor with a railing of
      // balusters all round, turned posts at its corners, steps up on two sides (west and east), and in its middle the reading table, its top
      // sloping toward the reader and covered with a cloth; the scroll lies on it. The king's seat before the table, its face east. MODEL
      // CHOICES: the sizes, the height, the posts, the cloth, the seat
      D.bim = new Group(); D.bim.position.set(CX, Y0, CZ); G.add(D.bim);
      { const top = mk(new BoxGeometry(BW, 0.35, BW), woodM, D.bim); top.position.y = BH - 0.175; top.receiveShadow = true;
        const skirt = mk(new BoxGeometry(BW - 0.1, BH - 0.35, BW - 0.1), woodDk, D.bim); skirt.position.y = (BH - 0.35) / 2;   // panelled sides
        const RH2 = 1.35, gap = 1.6;
        const rail = (x0, z0, x1, z1) => {   // a rail with its balusters, from (x0, z0) to (x1, z1) on the bimah's floor
          const L = Math.hypot(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
          for (const [h, t] of [[RH2, 0.16], [0.18, 0.12]]) { const r = mk(new BoxGeometry(alongX ? L : t, t, alongX ? t : L), woodDk, D.bim); r.position.set(cx, BH + h, cz); }
          const n = Math.max(2, Math.round(L / 0.34));
          for (let k = 1; k < n; k++) { const u = k / n; const b = mk(new CylinderGeometry(0.04, 0.05, RH2 - 0.2, 8), woodM, D.bim); b.position.set(lerp(x0, x1, u), BH + 0.18 + (RH2 - 0.2) / 2, lerp(z0, z1, u)); }
        };
        const e = BW / 2 - 0.1;
        rail(-e, -e, e, -e); rail(-e, e, e, e);                                  // north and south
        rail(-e, -e, -e, -gap); rail(-e, gap, -e, e); rail(e, -e, e, -gap); rail(e, gap, e, e);   // west and east, open for the steps
        for (const x of [-e, e]) for (const z of [-e, -gap, gap, e]) {          // the turned posts, with their finials
          const p = mk(new CylinderGeometry(0.12, 0.14, RH2 + 0.5, 10), woodDk, D.bim); p.position.set(x, BH + (RH2 + 0.5) / 2, z);
          const f = mk(new SphereGeometry(0.14, 10, 8), woodM, D.bim); f.position.set(x, BH + RH2 + 0.6, z); }
        const NS = 6;   // the steps, west and east
        for (const sd of [-1, 1]) for (let k = 0; k < NS; k++) mk(new BoxGeometry(0.6, (k + 1) * BH / NS, 2 * gap - 0.2), woodM, D.bim).position.set(sd * (BW / 2 + 0.3 + (NS - 1 - k) * 0.6), (k + 1) * BH / NS / 2, 0);
        // the reading table: its top sloping up away from the reader (west), the cloth over it, hanging down
        D.tbl = new Group(); D.tbl.position.set(TBX, BH, 0); D.bim.add(D.tbl);
        const TD = 1.8, TW = 3.0, HF = 1.55, HB = 1.85, tilt = Math.atan2(HB - HF, TD);
        for (const x of [-TD / 2 + 0.12, TD / 2 - 0.12]) for (const z of [-TW / 2 + 0.12, TW / 2 - 0.12]) mk(new BoxGeometry(0.16, x < 0 ? HF : HB, 0.16), woodDk, D.tbl).position.set(x, (x < 0 ? HF : HB) / 2, z);
        const clothM = std(0x6e1622, { roughness: 0.92 }), fringeM = std(0xc9a64a, { metalness: 0.5, roughness: 0.5 });
        const tt = mk(new BoxGeometry(TD + 0.16, 0.08, TW + 0.16), clothM, D.tbl); tt.position.set(0, (HF + HB) / 2, 0); tt.rotation.z = tilt;
        for (const sd of [-1, 1]) { const h = mk(new BoxGeometry(TD + 0.16, 0.7, 0.03), clothM, D.tbl); h.position.set(0, (HF + HB) / 2 - 0.36, sd * (TW / 2 + 0.09)); h.rotation.z = tilt;
          const fr = mk(new BoxGeometry(TD + 0.16, 0.06, 0.035), fringeM, D.tbl); fr.position.set(0, (HF + HB) / 2 - 0.72, sd * (TW / 2 + 0.09)); fr.rotation.z = tilt; }
        const hf = mk(new BoxGeometry(0.03, 0.12, TW + 0.16), clothM, D.tbl); hf.position.set(-TD / 2 - 0.09, HF - 0.06, 0);   // the reader's side: a short edge (the seated king's knees under the table - the user, 20:06 ג)
        D.tblTop = { y: Y0 + BH + (HF + HB) / 2 + 0.04, tilt, x: CX + TBX };
        // the king's seat, before the table, its back to the west (MODEL CHOICE)
        D.seat = new Group(); D.seat.position.set(SEAT_BACK, BH, 0); D.seat.rotation.y = Math.PI / 2; D.bim.add(D.seat);
        mk(new BoxGeometry(1.1, 1.0, 1.1), woodDk, D.seat).position.set(0, 0.5, 0);
        mk(new BoxGeometry(1.1, 1.9, 0.16), woodDk, D.seat).position.set(0, 1.95, -0.5); }
      const ytop = Y0 + BH;
      // ---- the figures: the chazan, the head of the synagogue, the segan (an ordinary priest's four), the king; the high priest in his eight
      // HAKHEL_WAIST_702 (הסריקה הכללית, M-051: ״המלך הקורא עומד נוטה כקרש מכפות רגליו, ומרפקו בולט לאחור״): החזן והמלך - דמויות עם מותניים, והם מתכופפים מהן (stoopFor), רק כמה שצריך כדי להגיע אל עצי החיים
      D.chz = kohen(1, "hakhelChazan", 0x3a3f4a, { waist: true }); D.rosh = kohen(5, "hakhelRosh", 0x2a2620); D.seg = kohen(2, "hakhelSegan", null);
      D.king = kohen(0, "hakhelKing", 0x4b2a52, { waist: true });
      D.tr = [kohen(3, "hakhelTrumpet1", null), kohen(6, "hakhelTrumpet2", null)];
      D.hp = null;
      // HP_ONE_500 (המשתמש, 9.12.2026: "609. תחליט... לא את שניהם ביחד"; 00:57: "הרמבן הוא דעת יחיד, הוא צריך להיות מוצג רק כמתג (לא
      // בהקהל) השיטה השניה היא העיקרית"): הדמות נבנית עם שתי השיטות של המצנפת ושל האפוד, ועד עכשיו שתיהן נראו כאן יחד. בהקהל אין מתג,
      // ולכן רק השיטה העיקרית: המצנפת של רש״י והאפוד של רש״י (ברירת המחדל של המתגים)
      try {
        if (o.hpKit) {
          const F = o.hpKit().figure(); F.g.visible = false; G.add(F.g); D.hp = F;
          const gb = F.garb || {};
          if (gb.mitz) { for (const q of gb.mitz.rashi || []) q.visible = true; for (const q of gb.mitz.ramban || []) q.visible = false; }
          if (gb.ephod) { if (gb.ephod.rashi) gb.ephod.rashi.visible = true; if (gb.ephod.rambam) gb.ephod.rambam.visible = false; }
        }
      } catch (e) { console.warn("[hakhel] hp", e && e.message); }
      // the crown on the king's head (as the crowns of the windows, 50-heichal.js ATAROT_488)
      const crownG = (() => { const parts = [new CylinderGeometry(0.2, 0.19, 0.14, 24, 1, true)]; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; parts.push(new ConeGeometry(0.03, 0.09, 6).translate(Math.cos(a) * 0.2, 0.11, Math.sin(a) * 0.2)); } return mergeGeometries(parts.map((q) => q.index ? q.toNonIndexed() : q)); })();
      const goldDS = goldM.clone(); goldDS.side = DoubleSide;
      // HAKHEL_TAGS_488 (the user, 8.12.2026 21:49: "תוסיף שלט על כל אלו שבבימה שיהיה ניכר מה כל אחד"): a name tag over each one on the
      // bimah - as the tags of the morning's service (55-tamid.js tagMat): a dark plate, light letters, drawn over everything, its foot
      // over the head; it goes with him and is hidden with him
      const tagMat = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font;
        const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26;
        cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)";
        const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl";
        c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        return { m: new SpriteMaterial({ map: tx, depthTest: false, transparent: true }), aspect: w / h };
      };
      const TAG_H = 0.46;
      const mkTag = (text) => { const v = tagMat(text), sp = new Sprite(v.m); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(TAG_H * v.aspect, TAG_H, 1); sp.visible = false; G.add(sp); return sp; };
      D.tags = { chz: mkTag("חזן הכנסת"), rosh: mkTag("ראש הכנסת"), seg: mkTag("הסגן"), hp: mkTag("כהן גדול"), king: mkTag("המלך"), tr: [mkTag("תוקע בחצוצרה"), mkTag("תוקע בחצוצרה")] };
      // SCAN_702 (A-036): שלט שמוגבה כדי שלא יכסה את שכנו - קו דק יורד ממנו אל ראש האיש (עד כאן לא היה ברור של מי הוא)
      { const lm = new SpriteMaterial({ color: 0x2a2016, opacity: 0.84, depthTest: false, transparent: true }); D.stems = {}; for (const k of ["chz", "rosh", "hp"]) { const s = new Sprite(lm); s.renderOrder = 44; s.center.set(0.5, 0); s.raycast = () => {}; s.userData.noPick = true; s.visible = false; G.add(s); D.stems[k] = s; } }
      const crownY = (KK.HEAD_Y + KK.HR[1] * 0.62) * KF.FS;
      D.crown = mk(crownG, goldDS, D.king.AR || D.king.L); D.crown.position.set(0, crownY, -0.01);
      // the seated king (the people kit's figure on a bench) with his crown, for the reading sitting. HAKHEL_SIT_488 (the user, 20:06: "ב:
      // יש בעיה עם הידים של המלך ג: המלך נבלע בכסא שלו ולא מוצג"): the figure's y is the seat's top (people-kit: until now 0 - sunk a
      // whole amah into the bimah's floor, hidden behind the table); two figures - his hands before his chest holding the scroll (D.kingSitH),
      // and on the lower handles of the scroll lying on the table (D.kingSitTo open, D.kingSitTc closed). In the figure's units, his face to +z, his left at +x
      const SEATED = (name, hands) => {
        const g = new Group(); G.add(g); g.visible = false;
        try { tm_people(ctx2).crowd(g, [[0, 0, 0]], { y: 1.0, s: 1.4, pose: "bench", seat: 1.0, fwd: 0.3, kind: "worker", robe: 0x4b2a52, tone: () => 1, exact: true, name, mum: { key: name, hand: hands } }); } catch (e) { console.warn("[hakhel] king", e && e.message); }
        const cr = mk(crownG, goldDS, g), bb = new Box3(); g.updateMatrixWorld(true);
        // the crown on the head: its height - the head's top, measured on the figure as built (the user, 19:46: "מה קרה לכתר?" - it
        // floated); its place - the head's own axis: the kit puts the head at the figure's middle (x 0), over its place (fwd 0.3). (Not
        // the middle of the highest part's box: that is the hair with the beard, and the crown went forward, before the face - the user, 20:22)
        g.traverse((m) => { if (!m.isMesh || m === cr || !m.geometry) return; let b; if (m.isInstancedMesh) { m.computeBoundingBox(); b = m.boundingBox.clone(); } else { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); b = m.geometry.boundingBox.clone(); } b.applyMatrix4(m.matrixWorld); bb.union(b); });
        cr.position.set(0, !bb.isEmpty() && Number.isFinite(bb.max.y) ? bb.max.y - 0.13 : 3.0, 0.3);
        g.userData.top = cr.position.y + 0.14;   // HAKHEL_TAGS_488: the name tag stands over the crown
        return g;
      };
      // HAKHEL_HANDLES_488 (the user, 20:29: "הכתר מעל הראש של המלך. הידיים של המלך בעצי-חיים התחתונים. הם לא בגוף הספר, לא מעליו, לא
      // בשום מקום אחר"): his hands on the scroll's lower handles - holding it upright before him (the hands upright, the palms inward), and
      // on the table: the handles of the scroll lying open (the rollers 0.5 from the middle) or closed (0.135), the palms on them. The
      // numbers: the handle's grip 0.56 from the roller's middle, on the table's slope (scrollLie, handleAt); the seat at SEAT_SIT
      // (on the table: each hand across its handle, between the disc and the handle's end - the palm on it, the fingers inward; not along
      // it: so the fingers reached over the disc to the parchment)
      const HU = -Math.PI / 2, onH = (hx) => ({ 1: { W: [hx + 0.11, 0.6, 0.304], H: [hx + 0.035, 0.59, 0.304], ry: -Math.PI / 2 }, "-1": { W: [-hx - 0.11, 0.6, 0.304], H: [-hx - 0.035, 0.59, 0.304], ry: Math.PI / 2 } });
      D.kingSitH = SEATED("hakhelKingHold", { 1: { W: [0.155, 0.6, 0.3], H: [0.15, 0.6, 0.31], rx: HU, ry: -Math.PI / 2 }, "-1": { W: [-0.155, 0.6, 0.3], H: [-0.15, 0.6, 0.31], rx: HU, ry: Math.PI / 2 } });
      D.kingSitTo = SEATED("hakhelKingOpen", onH(0.357));
      D.kingSitTc = SEATED("hakhelKingClosed", onH(0.096));
      // ---- the scroll: two rollers with the parchment wound on them; open - the sheet between them
      const roller = () => { const g = new Group(); mk(new CylinderGeometry(0.035, 0.035, 1.25, 8), woodDk, g); const w = mk(new CylinderGeometry(0.13, 0.13, 0.82, 16), parchM, g); w.position.y = 0.02; for (const y of [-0.5, 0.5]) mk(new CylinderGeometry(0.16, 0.16, 0.04, 16), woodDk, g).position.y = y; return g; };
      D.scroll = new Group(); D.scroll.rotation.order = "ZYX"; G.add(D.scroll);
      D.rl = roller(); D.rr = roller(); D.scroll.add(D.rl, D.rr);
      // HAKHEL_LETTERS_488 (the user, 20:37: "תעשה על ספר תורה אותיות כתב, לא יראה ריק מבפנים"): the open sheet written - two columns
      // of 42 lines from "אלה הדברים" (where the king begins - Sotah 7:8), the words as in the user's library (TORAH_TXT; the Name
      // written ה׳ - the user's rule); each line spread over the column's width, as in a
      // scroll. The sheet lies with its face down (scrollLie): seen from its back, so drawn mirrored - the lines from the reader's right.
      // MODEL CHOICES: the letters' face, the columns' width and margins
      const sheetM = (() => {
        try {
          const W = 2048, H = 1680, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
          const g = cv.getContext("2d"); g.fillStyle = "#eee2c4"; g.fillRect(0, 0, W, H);
          g.translate(W, 0); g.scale(-1, 1);
          const words = TORAH_TXT.split(" "), N = 42, top = 70, lh = (H - 2 * top) / N, mX = 307, gap = 120, colW = (W - 2 * mX - gap) / 2;   // (the text between the rolls: the sheet runs under them, 0.13 of its width at each side)
          g.fillStyle = "#0e0a06"; g.textBaseline = "alphabetic"; g.font = "bold " + Math.round(lh * 0.82) + "px 'Frank Ruehl CLM', 'David', 'Times New Roman', serif";   // (bold and dark: seen from afar the lines are dark, not a pale grey)
          let wi = 0;
          for (let c = 0; c < 2; c++) {
            const xR = W - mX - c * (colW + gap);
            for (let l = 0; l < N && wi < words.length; l++) {
              const line = []; let wsum = 0;
              while (wi < words.length) { const w = g.measureText(words[wi]).width, need = wsum + w + line.length * lh * 0.32; if (line.length && need > colW) break; line.push([words[wi], w]); wsum += w; wi++; }
              const sp = line.length > 1 && wi < words.length ? (colW - wsum) / (line.length - 1) : lh * 0.32, yB = top + (l + 0.78) * lh;
              let x = xR; g.textAlign = "right";
              for (const [w, ww] of line) { g.fillText(w, x, yB); x -= ww + sp; }
            }
          }
          const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 16;
          return new MeshStandardMaterial({ map: tx, roughness: 0.9, side: DoubleSide });
        } catch (e) { return parchM; }
      })();
      // HAKHEL_SHEET_488 (the user, 21:07: "זה צריך להיות הכל יריעה אחת, זה הרעיון של גלילה"): the open part is the same parchment as
      // the rolls - from the bottom of the one roll, on the cloth, into the bottom of the other (its edges under the rolls' middles), as
      // long as the rolls' parchment (0.82, 0.02 up - the roller's own); until now a piece apart, short of the rolls, its edges in the air
      D.sheet = mk(new PlaneGeometry(1, 0.82), sheetM, D.scroll); D.sheet.rotation.y = Math.PI / 2;
      // ---- the trumpets (silver)
      D.trumpets = [0, 1].map(() => { const g = new Group(); G.add(g); mk(tm_trumpetG(1.9).rotateX(Math.PI / 2), tm_silver({ side: DoubleSide }), g); g.rotation.order = "YXZ"; return g; });   // (לאורך ‎+z, מן הפייה; TRUMPET_REAL_441 - אותה חצוצרה של ניסוך המים, ולא מוט ומשפך)
      // ---- THE PEOPLE: men and boys in the women's court round the bimah (as the rejoicing's, 57-add208.js), more on the Mount east of it;
      // the women on the balconies (57-add208.js - shown with the planks)
      D.crowd = new Group(); G.add(D.crowd);
      try {
        const PP = tm_people(ctx2);
        const free = (x, z) => {
          if (!o.free(x, z)) return false;
          if (Math.abs(x - CX) < BW / 2 + 2.2 && Math.abs(z - CZ) < BW / 2 + 1.6) return false;   // the bimah and its steps
          if (o.womenRect && x > o.womenRect[0] - 3 && x < o.womenRect[1] + 3 && z > o.womenRect[2] - 3 && z < o.womenRect[3] + 3) return false;   // (the First House: the women's place, and a space between)
          if (Math.abs(x - CX) < BW / 2 + 6.5 && Math.abs(z - CZ) < 2.6) return false;            // the ways up to its steps
          return true;
        };
        let q = 8122026;
        const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const cells = new Map(), SP = 1.25, CELL = 14;
        const ROB = [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50, 0x55483c, 0xe9e3d3], ROBK = [0x5a6070, 0x6b5a3e, 0x7a6a50, 0x4a4f5a];
        const put = (x, z) => {
          const a = rr(), kind = a < 0.2 ? 2 : a < 0.32 ? 1 : 0, yaw = Math.atan2(CX - x, CZ - z) + (rr() - 0.5) * 0.5;
          const key = Math.floor(x / CELL) + "," + Math.floor(z / CELL);
          if (!cells.has(key)) cells.set(key, [[], [], []]);
          cells.get(key)[kind].push([x, z, yaw]);
        };
        const [AX0, AX1, AZ0, AZ1] = o.area;
        for (let x = AX0; x < AX1; x += SP) for (let z = AZ0; z < AZ1; z += SP) { const px = x + (rr() - 0.5) * 0.5, pz = z + (rr() - 0.5) * 0.5; if (free(px, pz)) put(px, pz); }
        let ci = 0, n = 0;
        for (const [, c] of cells) {
          const [men, youth, kids] = c;
          if (men.length) PP.crowd(D.crowd, men, { y: Y0, s: 1.4, pose: "stand", kind: "worker", robe: ROB[ci % ROB.length], tone: (i) => i % 4, name: "hakhelPeople", lodK: 2.6, minLv: 1 });
          if (youth.length) PP.crowd(D.crowd, youth, { y: Y0, s: 1.3, pose: "stand", kind: "student", robe: ROB[(ci + 3) % ROB.length], name: "hakhelPeople", lodK: 2.6, minLv: 1 });
          if (kids.length) PP.crowd(D.crowd, kids, { y: Y0, s: ci % 2 ? 1.0 : 0.85, pose: "stand", kind: "student", robe: ROBK[ci % ROBK.length], name: "hakhelPeople", lodK: 2.6, minLv: 1 });
          n += men.length + youth.length + kids.length; ci++;
        }
        // more, far off (the Second House: on the Mount, east of the women's court and the chel): plain figures (MODEL CHOICE)
        const outer = [];
        if (o.outer) { const [x0, x1, z0, z1] = o.outer.rect, yM = fl((x0 + x1) / 2, (z0 + z1) / 2, o.floorFrom || 20);
          for (let x = x0; x < x1; x += 1.6) for (let z = z0; z < z1; z += 1.6) { if (o.outer.skip && o.outer.skip(x, z)) continue; outer.push([x + (rr() - 0.5) * 0.7, z + (rr() - 0.5) * 0.7, Math.atan2(CX - x, CZ - z) + (rr() - 0.5) * 0.6]); }
          for (let k = 0; k < 6; k++) { const part = outer.filter((_, i) => i % 6 === k); if (part.length) PP.crowd(D.crowd, part, { y: Number.isFinite(yM) ? yM : Y0, s: k === 5 ? 1.0 : 1.4, pose: "stand", kind: k === 5 ? "student" : "worker", robe: ROB[k % ROB.length], name: "hakhelMount", lodK: 2.6, minLv: 2 }); } }
        // the women (the First House: their own place, far from the eye - MODEL CHOICE; the Second House: on the balconies, o.women.show)
        if (o.womenRect) { const [x0, x1, z0, z1] = o.womenRect, W = [[], [], [], []], COLW = [0x2c3440, 0x3b2f2a, 0x2a2a2e, 0x34402f, 0x40342c, 0x463a4e, 0x30383a, 0x3e3a32];
          let i = 0; for (let x = x0; x < x1; x += 1.25) for (let z = z0; z < z1; z += 1.25) { if (o.free && !o.free(x, z)) continue; W[i++ % 4].push([x + (rr() - 0.5) * 0.4, z + (rr() - 0.5) * 0.4, Math.atan2(CX - x, CZ - z) + (rr() - 0.5) * 0.4]); }
          W.forEach((part, k) => { if (part.length) PP.crowd(D.crowd, part, { y: Y0, s: k === 3 ? 0.9 : 1.35, pose: "stand", kind: "woman", robe: COLW[k * 2 % COLW.length], name: "hakhelWomen", lodK: 2.6, minLv: 1 }); }); }
        D.nPeople = n + outer.length;
      } catch (e) { console.warn("[hakhel] crowd", e && e.message); }
      return D;
    };
    // ===== THE TIMES and the figures' places (on the bimah's floor: x from its west edge, the king's place)
    // HAKHEL_READ_702 (M-025, הסריקה הכללית; הכלל של יוני: ״שנייה ל־3 מילים״): חמש כתוביות, 135 מילים, התחלפו בעשרים וחמש השניות הראשונות. עכשיו ההתחלה (התקיעות והתקהלות
    // העם) ארוכה בארבע שניות כתובות, וכל מה שאחריה מתאחר באותה מידה; ושתי כתוביות קוצרו (הלשון המלאה - בכרטיס)
    const T = { tr0: 0, bim: 13, pass0: 21, pD: 3.6, recv: 35.4, layT: 38.6, sit: 38.8, slide0: 39.0, slide1: 39.8, layS: 40.1, bless0: 41, read0: 45, rD: 5, close: 80, bless1: 81, end: 100 };
    // HAKHEL_STEPS_702 (מעבר על כל ההדגמות, 29.12.2026): כל מי שזז על הבימה הולך. עד כאן ארבעת מוסרי הספר החליקו לאחור אל המעקה, זה דרך דרכו של זה ושל המלך; כל אחד התהפך ברגע אחד ממקבל לנותן;
    // שני התוקעים נעלמו באמצע המבט; המלך רץ אל הכיסא, קפץ מעמידה לישיבה, והכיסא החליק אל השולחן לבדו. עכשיו: הפנייה הדרגתית; התוקעים יורדים במעלות המזרחיות ועומדים לרגליהן; ראש הכנסת עובר אל מאחורי
    // הכיסא ודוחף אותו בשתי ידיו; המלך הולך ומתיישב; והאחרים הולכים אל המעקה אחריו, זה אחר זה. הסדר, הדרכים ומי דוחף את הכיסא - בחירת מודל
    // the five in a row along the bimah's north side, from the table westward: the chazan takes the scroll from the table, and it goes
    // from hand to hand to the king; he brings it back to the table (MODEL CHOICE)
    const POS = () => { const y = Y0 + BH, z = -3.2; return { y, chz: [CX + 1.5, z], rosh: [CX + 0.25, z], seg: [CX - 1.0, z], hp: [CX - 2.25, z], king: [CX - 3.5, z] }; };
    // the high priest's arms (hp-kit.js's: shoulder and elbow groups): a hand to a point of his frame (+z his face)
    const DOWN = new Vector3(0, -1, 0), _a = new Vector3(), _n = new Vector3(), _e = new Vector3(), _w2 = new Vector3(), qI = new Quaternion();
    const hpArm = (F, side, P) => {
      const A = F.A, arm = side > 0 ? F.L : F.R, S0 = new Vector3(side * A.sx, A.sy, 0), a = A.up, b = A.fo;
      _a.subVectors(P, S0); const Dd = _a.length() || 1e-6; _a.multiplyScalar(1 / Dd);
      const Dc = Math.min(Dd, a + b - 1e-4), ca = clamp((a * a + Dc * Dc - b * b) / (2 * a * Dc), -1, 1), pole = new Vector3(side * 0.45, -1, -0.25).normalize();
      _n.copy(pole).addScaledVector(_a, -pole.dot(_a)).normalize();
      _e.copy(S0).addScaledVector(_a, a * ca).addScaledVector(_n, a * Math.sqrt(Math.max(0, 1 - ca * ca)));
      _w2.copy(S0).addScaledVector(_a, Dc);
      arm.sh.quaternion.setFromUnitVectors(DOWN, _p.subVectors(_e, S0).normalize());
      qI.copy(arm.sh.quaternion).invert();
      const w = _q.subVectors(_w2, S0).applyQuaternion(qI); w.y += a;
      arm.el.quaternion.setFromUnitVectors(DOWN, w.normalize());
    };
    const hpRest = (F) => { for (const [arm, side] of [[F.L, 1], [F.R, -1]]) { arm.sh.rotation.set(0.05, side * 0.08, side * 0.1); arm.el.rotation.set(-0.15, 0, 0); } };
    const hpStand = (F, x, y, z, yaw) => { F.g.position.set(x, y, z); F.g.rotation.y = yaw; F.g.visible = true; F.st = { x, y, z, yaw }; };
    const hpW = (F, p) => { const s = F.st, c = Math.cos(s.yaw), sn = Math.sin(s.yaw); return new Vector3(s.x + p.x * c + p.z * sn, s.y + p.y, s.z - p.x * sn + p.z * c); };
    // the scroll held: closed (the rollers together) or open (apart, the sheet between); A, B - the hands, on its lower handles, the scroll
    // above them (HAKHEL_HANDLES_488); its rollers along `axis` - the holder's own up (HAKHEL_LEAN_488, the user, 20:51: "אין לך חישוב
    // מתמטי פשוט, שאם מישהו נוטה אז הספר נתקע שם?" - the chazan, bent over the table, lifted it standing straight up through his own head:
    // now it leans as he leans, parallel to his body); d - the hands' distance from the roller's middle
    const UPV = new Vector3(0, 1, 0), _sx = new Vector3(), _sz = new Vector3(), _sm = new Matrix4();
    const axisOf = (K) => { const s = K && K.st, l = (s && s.lean ? s.lean : 0) + (K && K.bw ? K.bw.th : 0); return l ? new Vector3(Math.sin(s.yaw) * Math.sin(l), Math.cos(l), Math.cos(s.yaw) * Math.sin(l)) : UPV; };
    const scrollAt = (A, B, open, axis, d) => {
      const ax = axis || UPV, mid = _p.copy(A).add(B).multiplyScalar(0.5), L = A.distanceTo(B), w = open ? 0.9 : 0.27;
      _sx.subVectors(A, B); _sx.addScaledVector(ax, -_sx.dot(ax)); if (_sx.lengthSq() < 1e-8) _sx.set(1, 0, 0); _sx.normalize();
      _sz.crossVectors(_sx, ax).normalize(); _sm.makeBasis(_sx, ax, _sz);
      D.scroll.quaternion.setFromRotationMatrix(_sm); D.scroll.position.copy(mid).addScaledVector(ax, d == null ? 0.56 : d); D.scroll.scale.setScalar(1);
      D.rl.position.set(-w / 2, 0, 0); D.rr.position.set(w / 2, 0, 0);
      D.sheet.visible = !!open; D.sheet.scale.set(w, 1, 1); D.sheet.position.set(0, 0.02, 0); D.sheet.rotation.set(0, 0, 0);
      D.scroll.visible = true;
      return L;
    };
    // lying on the table's slope, along it (HAKHEL_SCROLL_488 - the user, 20:06: "א: הס"ת צריך להיות מול המלך בצורה שעצי החיים קרובים
    // אליו (לאורך ולא לרוחב)"): the rollers from east to west, their lower handles toward the reader, one at his right and one at his
    // left, apart when it is open; the sheet on the cloth between them (until now across, north to south)
    const scrollLie = (open, f) => {   // (f, לא חובה: כמה היא פתוחה, 0 עד 1 - למלך הקורא עומד; בלעדיו לפי open)
      if (f != null) open = f > 0.02;
      const TT = D.tblTop, w = f != null ? lerp(0.27, 1.0, f) : open ? 1.0 : 0.27, c = Math.cos(TT.tilt), sn = Math.sin(TT.tilt);
      D.scroll.position.set(TT.x - sn * 0.13, TT.y + c * 0.13, CZ); D.scroll.rotation.set(Math.PI / 2, Math.PI / 2, TT.tilt); D.scroll.scale.setScalar(1);
      D.rl.position.set(-w / 2, 0, 0); D.rr.position.set(w / 2, 0, 0);
      D.sheet.visible = !!open; D.sheet.scale.set(w, 1, 1); D.sheet.position.set(0, 0.02, 0.125); D.sheet.rotation.set(0, 0, 0);   // (HAKHEL_SHEET_488: from roll to roll, at their bottoms)
      D.scroll.visible = true;
    };
    // a handle of the lying scroll (e: +1 the upper, the east; -1 the lower, toward the reader), dd: how far from the roller's middle (its
    // grip 0.56, between the disc at 0.5 and the end at 0.625; the kit's wrist a little past the end, so that the hand closes on the handle
    // - not over the disc on the parchment)
    const handleAt = (e, zOff, out, dd) => { const TT = D.tblTop, c = Math.cos(TT.tilt), sn = Math.sin(TT.tilt), d = e * (dd || 0.56); return out.set(TT.x - sn * 0.13 + d * c, TT.y + c * 0.13 + d * sn, CZ + zOff); };
    const hideAll = () => {
      for (const K of [D.chz, D.rosh, D.seg, D.king, ...D.tr]) K.G.visible = false;
      if (D.hp) D.hp.g.visible = false;
      if (D.tags) for (const sp of [D.tags.chz, D.tags.rosh, D.tags.seg, D.tags.hp, D.tags.king, ...D.tags.tr, ...Object.values(D.stems)]) sp.visible = false;
      D.kingSitH.visible = D.kingSitTo.visible = D.kingSitTc.visible = false; D.scroll.visible = false; for (const t of D.trumpets) t.visible = false;
    };
    const holdF = (K, f) => { reachL(K, RH, -0.2, KF.sy - 0.45 + f, 0.42, "grip"); reachL(K, LH, 0.2, KF.sy - 0.45 + f, 0.42, "grip"); };
    const apply = (t) => {
      if (!D) return;
      hideAll();
      const P = POS(), y = P.y, sit = SH.hakhelKing.mode !== "stand";
      // ---- the trumpets (the Rambam 3:4 "תוקעין בחצוצרות בכל ירושלים כדי להקהיל את העם"): two priests on the bimah, at its two east corners
      const la = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;   // מזווית לזווית, בדרך הקצרה
      // הולך בדרך P מן הרגע t0, v אמות בשנייה: פונה אליה לפני שהוא יוצא, פוסע, ובסופה פונה אל yaw1. yf - גובה הרצפה בכל נקודה
      const goTo = (K, P, t0, v, yaw0, yaw1, yf) => {
        const s = clamp((t - t0) * v, 0, P.len), mv = s > 0 && s < P.len, a = mv ? Math.min(1, s / 0.5, (P.len - s) / 0.5) : 0, q = FK.along(P, s), t1 = t0 + P.len / v, ph = s * Math.PI / 0.95;
        let yw = la(yaw0, FK.yawAt(P, s, 0.55), win(t, t0 - 0.45, t0 + 0.1)); if (t > t1 - 0.25) yw = la(yw, yaw1, win(t, t1 - 0.25, t1 + 0.6));
        stand(K, q[0], (yf ? yf(q[0]) : y) + Math.abs(Math.sin(ph)) * 0.035 * a, q[1], yw, 0); FK.stroll(K, ph, a);
        return mv;
      };
      // TRUMPET_MOUTH_702: החצוצרה בשתי ידיו, במנוחה - זקופה לפני החזה, ובתקיעה - פייתה בפיו (עד כאן התחילה מידו הימנית, והפה תקע באוויר). bw: 0 במנוחה, 1 תוקע
      const trHold = (K, i, bw) => {
        const M = new Vector3(lerp(-0.05, 0, bw), lerp(1.5, (KK.HEAD_Y - 0.075) * KF.FS, bw), lerp(0.37, 0.235, bw)), a = lerp(1.38, 0.1, bw), dir = new Vector3(0, Math.sin(a), Math.cos(a));
        for (const [sd, d] of [[RH, 0.28], [LH, 0.63]]) { const C = M.clone().addScaledVector(dir, d); FK.holdAt(K, sd, C, dir, K.arms[sd].S0.clone().sub(C), "grip"); }
        const tr = D.trumpets[i]; tr.position.copy(toW(K, M, _p)); tr.rotation.set(-a, K.st.yaw, 0); tr.visible = true;
      };
      {
        D.tr.forEach((K, i) => {
          const z = i ? 3.6 : -3.6, x = CX + 3.6, yaw = Math.atan2(1, i ? 0.6 : -0.6);
          // HAKHEL_STEPS_702: אחרי התקיעה האחרונה - אל המעלות המזרחיות, במורדן, ואל רגליהן, פניהם אל הבימה
          const WT = D.trW || (D.trW = [-1, 1].map((g) => FK.way([[CX + 3.6, 3.6 * g], [CX + 4.2, 1.5 * g], [CX + 5.0, 0.95 * g], [CX + 9.2, 0.95 * g], [CX + 10.6, 1.9 * g]])));
          if (t > T.bim + 2.2) {
            goTo(K, WT[i], T.bim + 2.5, 2.2, yaw, -Math.PI / 2, (px) => y - 0.5 * clamp((px - CX - 5.3) / 0.6, 0, 6)); trHold(K, i, 0);
            return;
          }
          // TRUMPET_REST_700 (בדיקת ההדגמות, סבב 7.0.0, ממצא 14): בין תקיעה לתקיעה החצוצרה הורדה בבת אחת כלפי מטה, וקצה נכנס ברצפת הבימה
          // ובמעקה; וכל מעבר בין תקיעה למנוחה היה קפיצה. עכשיו במנוחה היא אחוזה זקופה (הפעמון למעלה), והמעבר אליה וממנה הדרגתי
          // (שליש שנייה). זמני התקיעות לא שונו
          const ph = t % 4, bw = t < T.bim + 2 ? win(ph, 0, 0.35) * (1 - win(ph, 2.6, 2.95)) * (1 - win(t, T.bim + 1.65, T.bim + 2)) : 0;
          stand(K, x, y, z, yaw, 0); trHold(K, i, bw);
        });
      }
      // ---- the five on the bimah (from the scroll's taking to the reading); the high priest in his eight
      const chz = P.chz, rosh = P.rosh, seg = P.seg, hp = P.hp, kg = P.king, yawE = Math.PI / 2, yawW = -Math.PI / 2;
      // each faces the one he receives from (east) until it comes to him, then the one he gives to (west); the chazan turns to the table
      const face = (i) => lerp(yawE, yawW, win(t, T.pass0 + i * T.pD, T.pass0 + i * T.pD + 1.0));   // (הפנייה - דרך אמצע הבימה)
      stand(D.chz, chz[0], y, chz[1], t < T.pass0 ? Math.PI - 0.5 : yawW, 0); stand(D.rosh, rosh[0], y, rosh[1], face(1), 0); stand(D.seg, seg[0], y, seg[1], face(2), 0);
      rest(D.chz); rest(D.rosh); rest(D.seg);
      if (D.hp) { hpStand(D.hp, hp[0], y, hp[1], face(3)); hpRest(D.hp); }
      // after the king receives: the four step back to the west rail, by the steps; he brings the scroll to the table and lays it on it
      // the king: from his place to the table (to read standing), or to his seat, back from the table (to read sitting); then the seat is
      // brought to the table with him (MODEL CHOICE)
      const sx = sit ? lerp(SEAT_BACK, SEAT_SIT, win(t, T.slide0, T.slide1)) : SEAT_BACK;
      D.seat.position.x = sx;
      // HAKHEL_STEPS_702: הדרכים. ראש הכנסת - אל מאחורי הכיסא לפני שהמלך מקבל, ואחרי שהכיסא במקומו - אל המעקה; הכהן הגדול, הסגן והחזן - אחרי שהמלך עבר, זה אחר זה
      const WB = D.wayB || (D.wayB = { hp: FK.way([hp, [CX - 3.4, -1.9], [CX - 4.05, -0.6], [CX - 4.05, 1.6], [CX - 4.0, 3.7]]), seg: FK.way([seg, [CX - 2.8, -2.5], [CX - 4.0, -1.2], [CX - 4.05, 0.8], [CX - 4.0, 2.4]]),
        chz: FK.way([chz, [CX - 0.6, -3.35], [CX - 4.0, -3.7]]), rosh: FK.way([rosh, [CX - 2.2, -2.75], [CX - 4.0, -2.4]]),
        push: FK.way([rosh, [CX - 0.15, -1.75], [CX - 1.5, -1.32], [CX - 2.6, -0.95], [CX + SEAT_BACK - 1.3, 0]]), off: FK.way([[CX + SEAT_SIT - 1.3, 0], [CX - 2.7, -1.0], [CX - 4.0, -2.4]]) });
      const B0 = sit ? T.slide1 - 0.1 : T.layT - 0.6;   // (ליושב - אחרי שהתיישב, שלא יעברו בינו לבין העין)
      if (t > B0 - 0.5) { goTo(D.seg, WB.seg, B0 + 0.45, 2.6, yawW, yawE); goTo(D.chz, WB.chz, B0 + 1.1, 2.6, yawW, yawE); }
      if (D.hp && t > B0 - 0.5) { const P = WB.hp, s = clamp((t - B0) * 2.6, 0, P.len), q = FK.along(P, s), t1 = B0 + P.len / 2.6; hpStand(D.hp, q[0], y + (s > 0 && s < P.len ? Math.abs(Math.sin(s * 3.3)) * 0.035 : 0), q[1], la(la(yawW, FK.yawAt(P, s, 0.55), win(t, B0 - 0.45, B0 + 0.1)), yawE, win(t, t1 - 0.25, t1 + 0.6))); }
      if (!sit) { if (t > B0) goTo(D.rosh, WB.rosh, B0 + 0.75, 2.6, yawW, yawE); }
      else if (t > T.slide1 + 0.3) goTo(D.rosh, WB.off, T.slide1 + 1.7, 2.2, yawE, yawE);
      else if (t > T.recv - 3.1) {   // מאחורי הכיסא: ידיו על גבו, ודוחף
        const at = goTo(D.rosh, WB.push, T.recv - 2.6, 2.2, yawW, yawE), g = win(t, T.recv + 0.3, T.recv + 1.0), mv = t > T.slide0 && t < T.slide1;
        if (!at && t > T.recv + 0.25) { stand(D.rosh, CX + sx - 1.3, y, 0, yawE, 0.1 * g); FK.stroll(D.rosh, (sx - SEAT_BACK) * Math.PI / 0.6, mv ? 0.7 : 0);
          for (const [sd, hz] of [[RH, 0.53], [LH, -0.53]]) {   // בשתי שפות הגב של הכיסא
            const C = FK.toL(D.rosh, new Vector3(CX + sx - 0.57, y + 1.95, hz));
            if (g > 0.98) FK.holdAt(D.rosh, sd, C, _q.set(0, 1, 0), new Vector3(sd * 0.3, -0.15, -1), "grip"); else { C.z -= 0.1; const h = FK.hangW(D.rosh.arms[sd]).lerp(C, g); reachL(D.rosh, sd, h.x, h.y, h.z, g > 0.7 ? "grip" : "rest"); }
          } }
      }
      const KW = D.kingW || (D.kingW = FK.way([kg, [CX - 3.1, -2.0], [CX - 1.9, -1.55], [CX - 0.8, -1.2], [CX - 0.75, 0]]));
      const kT = [T.recv + 0.65, (sit ? T.sit - 0.65 : T.layT) - 0.2], ks = KW.len * ((u) => (u < 0.15 ? u * u / 0.255 : u > 0.85 ? 1 - (1 - u) * (1 - u) / 0.255 : (u - 0.075) / 0.85))(clamp((t - kT[0]) / (kT[1] - kT[0]), 0, 1)), kq = FK.along(KW, ks), kpos = [kq[0], kq[1]], kMv = ks > 0.01 && ks < KW.len - 0.01;
      const kYaw = la(la(yawE, FK.yawAt(KW, ks, 0.5), win(t, kT[0] - 0.1, kT[0] + 0.3)), yawE, win(t, kT[1] - 0.35, kT[1] + 0.05));
      const opn = t > T.bless0 - 0.8 && t < T.close + 0.8;   // the scroll open on the table (for the reading)
      const kingStanding = !sit || t < T.sit, KS = t < T.layS - 0.3 ? D.kingSitH : opn ? D.kingSitTo : D.kingSitTc;
      if (kingStanding) {
        const sb = sit ? win(t, T.sit - 0.7, T.sit) : 0, ph = ks * Math.PI / 0.95;   // sb: מתיישב - מתכופף, והברכיים נכפפות
        stand(D.king, kpos[0] - 0.13 * sb, y + (kMv ? Math.abs(Math.sin(ph)) * 0.035 : 0), kpos[1], kYaw, 0); FK.stroll(D.king, ph, kMv ? 1 : 0); rest(D.king);
        if (sb > 0) FK.stoop(D.king, 0.3 * Math.sin(Math.PI * sb) + 0.08 * sb, 0.45 * sb);
      }
      else { KS.visible = true; KS.position.set(CX + sx, y, CZ); KS.rotation.y = yawE; }
      // the seated king's hand (figure units: his face to +z, his left at +x) in the house's numbers - from his place and his turn, as
      // the kit's toW (HAKHEL_SIT_488: not from the drawn matrices - in a walk the warp has moved those already, and the scroll would be
      // moved twice: it stood at the table's far end, not in his hands - the user, 20:23)
      const sitHand = (fx, fy, fz, out) => { const lx = fx * 1.4, lz = 0.3 + fz * 1.4, c = Math.cos(yawE), sn = Math.sin(yawE); return out.set(KS.position.x + lx * c + lz * sn, KS.position.y + 1.0 + fy * 1.4, KS.position.z - lx * sn + lz * c); };
      // who holds the scroll: the table (before), the chazan, the head, the segan, the high priest, the king; the table again
      const holders = [D.chz, D.rosh, D.seg, D.hp, D.king];
      const k = t < T.pass0 ? -1 : Math.min(4, Math.floor((t - T.pass0) / T.pD)), u = t < T.pass0 ? 0 : ((t - T.pass0) - k * T.pD) / T.pD;
      const grip = (H) => {   // the two hands of a holder before his chest - and where they are
        if (H === D.hp) { hpArm(D.hp, -1, new Vector3(-0.16, D.hp.A.sy - 0.4, 0.45)); hpArm(D.hp, 1, new Vector3(0.16, D.hp.A.sy - 0.4, 0.45)); return [hpW(D.hp, new Vector3(-0.16, D.hp.A.sy - 0.4, 0.5)), hpW(D.hp, new Vector3(0.16, D.hp.A.sy - 0.4, 0.5))]; }
        holdF(H, 0); return [handW(H, RH, new Vector3()), handW(H, LH, new Vector3())];
      };
      // שתי ידיו לפניו, z אמות מחזהו; f: 0 - לצדי הגוף, 1 - שם. מחזירה את מקום הידיים (HAND_OVER_702)
      const front = (H, z, f) => {
        if (H === D.hp) {
          const A = H.A; for (const sd of [-1, 1]) hpArm(H, sd, new Vector3(sd * (A.sx + 0.07), A.sy - (A.up + A.fo) * 0.98, 0.1).lerp(new Vector3(sd * 0.16, KF.sy - 0.45, z - 0.04), f));
          return [hpW(H, new Vector3(-0.16, KF.sy - 0.45, z)), hpW(H, new Vector3(0.16, KF.sy - 0.45, z))];
        }
        for (const sd of [RH, LH]) { const h = FK.hangW(H.arms[sd]).lerp(new Vector3(sd * 0.2, KF.sy - 0.45, z), f); reachL(H, sd, h.x, h.y, h.z, f > 0.5 ? "grip" : "rest"); }
        return [handW(H, RH, new Vector3()), handW(H, LH, new Vector3())];
      };
      const TT = D.tblTop;
      // HAKHEL_WAIST_702: שתי ידיים אל עצי החיים של הספר המונח (hz - המרחק מן האמצע). f: 0 - אל השולחן, 1 - לפני החזה; g: 0 - עוד לצד הגוף; mn - הכפיפה הקטנה ביותר, במותניים.
      // scrollOf - הספר עצמו, בין שכיבה לאורך השולחן (0) לבין זקוף בידיו (1)
      const handsTo = (K, hz, f, g, mn) => {
        const P = [[RH, handleAt(-1, hz, new Vector3(), 0.7), -0.2], [LH, handleAt(-1, -hz, new Vector3(), 0.7), 0.2]];
        FK.stoopFor(K, P.map((q) => [q[0], q[1]]), g * (1 - f), { min: mn });
        for (const [sd, W, hx] of P) { const l = FK.toL(K, W), h = FK.hangW(K.arms[sd]); l.set(lerp(l.x, hx, f), lerp(l.y, KF.sy - 0.45, f), lerp(l.z, 0.42, f)); h.lerp(l, g); reachL(K, sd, h.x, h.y, h.z, "grip"); }
      };
      const scrollOf = (K, f) => { const ax = new Vector3(Math.cos(TT.tilt), Math.sin(TT.tilt), 0).lerp(axisOf(K), f).normalize(); scrollAt(handW(K, RH, new Vector3()), handW(K, LH, new Vector3()), false, ax, lerp(0.7, 0.56, f)); };
      // HAKHEL_TAKE_488: the chazan goes round to the table's reader's side (the west), takes the scroll by its lower handles, lifts it
      // upright, and brings it to his place (until now he reached for it from his place, his back to the table)
      const TK = { go0: T.bim + 2.4, go1: T.bim + 4.6, lift: T.bim + 5.2, up: T.bim + 6.0, back1: T.pass0 - 0.1 }, CHW = [[chz[0], chz[1]], [CX + 1.2, CZ - 2.2], [CX - 0.5, CZ - 2.15], [CX - 0.6, CZ]];
      // HAKHEL_STEPS_702: בקצב של הליכה (עד כאן - ריצה), בלי לעבור דרך ראש הכנסת, ובפניות הדרגתיות. ta, tb - כמה לפני היציאה ואחרי ההגעה הוא פונה
      const walkP = (K, P, t0, t1, yawA, yawB, ta, tb) => { const u = clamp((t - t0) / (t1 - t0), 0, 1), d = u * P.len, a = Math.min(1, d / 0.5, (P.len - d) / 0.5), q = FK.along(P, d), ph = d * Math.PI / 0.95;
        stand(K, q[0], y + Math.abs(Math.sin(ph)) * 0.035 * a, q[1], la(la(yawA, FK.yawAt(P, d, 0.5), win(t, t0 - ta, t0 + 0.4)), yawB, win(t, t1 - 0.3, t1 + tb)), 0); FK.stroll(K, ph, a); };
      const CHP = D.chP || (D.chP = [FK.way(CHW), FK.way(CHW.slice().reverse())]);
      if (t < TK.lift) scrollLie(false);
      if (t >= TK.go0 - 0.4 && t < T.pass0) {
        if (t < TK.go1) walkP(D.chz, CHP[0], TK.go0, TK.go1, Math.PI - 0.5, yawE, 0.4, 0.4);
        else if (t < TK.up) {
          walkP(D.chz, CHP[0], TK.go0, TK.go1, Math.PI - 0.5, yawE, 0.4, 0.4);
          // facing east his right hand is at +z: each hand to the lower handle on its side; lifted, to before his chest
          const f = win(t, TK.lift, TK.up); handsTo(D.chz, 0.135, f, win(t, TK.go1, TK.go1 + 0.5), 0.2);
          if (t >= TK.lift) scrollOf(D.chz, f);
        } else { walkP(D.chz, CHP[1], TK.up, TK.back1, yawE, yawW, 0, 0.1); holdF(D.chz, 0); scrollAt(handW(D.chz, RH, new Vector3()), handW(D.chz, LH, new Vector3()), false, axisOf(D.chz)); }
      } else if (t >= T.pass0 && t < T.recv + 0.6) {
        // from hand to hand: the giver holds it out, the receiver's hands come to it; "המלך עומד ומקבל". The receiver faces east: his
        // right hand at +z (HAKHEL_HANDS_488 - until now each hand went to the other side, the arms crossed)
        // HAND_OVER_702 (מעבר על כל ההדגמות, 29.12.2026): הנותן מושיט, ידי המקבל עולות אליו, ורק כשהן על עצי החיים הנותן מרפה והמקבל מקרב את הספר אל חזהו. עד כאן קפצו ידיו אל הספר, והספר קפץ
        // כשתי חמישיות אמה מן האחד אל האחר
        const g = holders[k], r = holders[Math.min(4, k + 1)], last = r === g, got = !last && u >= 0.74;
        let hand = got ? front(g, 0.62, 1 - win(u, 0.76, 1)) : front(g, 0.42 + (last ? 0 : 0.2 * win(u, 0.3, 0.56)), 1);
        if (!last && u > 0.4) { const q = front(r, got ? 0.62 - 0.2 * win(u, 0.76, 1) : 0.62, win(u, 0.4, 0.68)); if (got) hand = q; }
        scrollAt(hand[0], hand[1], false, axisOf(got ? r : g));
      } else if (t >= T.recv + 0.6 && kingStanding && (sit || t < T.layT)) {
        // the king carries it to the table (standing), or to his seat
        holdF(D.king, sit ? 0.39 * win(t, T.sit - 0.7, T.sit) : 0); scrollAt(handW(D.king, RH, new Vector3()), handW(D.king, LH, new Vector3()), false, axisOf(D.king));
      } else if (!kingStanding && t < T.layS) {
        // seated, the scroll upright between his hands
        scrollAt(sitHand(-0.15, 0.65, 0.31, new Vector3()), sitHand(0.15, 0.65, 0.31, new Vector3()), false);   // (his hands on its lower handles)
        const f = win(t, T.layS - 0.7, T.layS); if (f > 0) { const p0 = D.scroll.position.clone(), q0 = D.scroll.quaternion.clone(); scrollLie(false); const p1 = D.scroll.position.clone(), q1 = D.scroll.quaternion.clone(); D.scroll.position.lerpVectors(p0, p1, f); D.scroll.quaternion.copy(q0.slerp(q1, f)); }   // HAND_OVER_702: מונח על השולחן בהדרגה
      } else if (t >= T.recv + 0.6) {
        // on the table: laid down along it, opened; the king reads standing before it, his hands at the lower handles (facing east his
        // right hand is at +z), or sitting on his seat, his forearms on the table (the switch)
        if (!kingStanding) scrollLie(opn);
        else {   // HAKHEL_WAIST_702: הוא מניח את הספר (ולא שהספר קופץ מידיו אל השולחן), פותח אותו בהדרגה, ומתכופף במותניים - מעט יותר כשהוא מניח וכשהוא פותח
          const f = 1 - win(t, T.layT, T.layT + 0.8), op = win(t, T.bless0 - 0.8, T.bless0 - 0.1) * (1 - win(t, T.close + 0.1, T.close + 0.8));
          const dip = Math.max(1 - win(t, T.layT + 0.8, T.layT + 1.6), win(t, T.bless0 - 1.3, T.bless0 - 0.7) * (1 - win(t, T.bless0 + 0.2, T.bless0 + 0.9)));
          handsTo(D.king, lerp(0.135, 0.5, op), f, 1, 0.12 + 0.13 * dip);
          if (f > 0.001) scrollOf(D.king, f); else scrollLie(false, op);
        }
      }
      // HAKHEL_TAGS_488: each one's name over his head, where he is now
      if (D.tags) {
        const top = D.crown ? D.crown.position.y + 0.32 : 3.2;
        const put = (sp, x, yy, z, up, stem) => { sp.position.set(x, yy, z); sp.visible = true; if (stem) { stem.visible = up > 0.3; stem.position.set(x, yy - up + 0.06, z); stem.scale.set(0.035, up - 0.04, 1); } };
        // (each a little higher than his neighbour, so that the tags of the five standing side by side do not cover one another)
        [[D.chz, D.tags.chz, t > B0 + 2 ? 1.1 : 0] /* TAGS_BACK_700 (ממצא 11): כשהארבעה עומדים אצל המעקה המערבי, מאחורי המלך הקורא, שלט החזן עולה מעל שלט ראש הכנסת - במבט הקריאה הוא נגע בשלט ״המלך״ */, [D.rosh, D.tags.rosh, 0.55], [D.seg, D.tags.seg, 0], [D.king, D.tags.king, 0.3], ...(t < T.bim + 2.2 ? [[D.tr[0], D.tags.tr[0], 0], [D.tr[1], D.tags.tr[1], 0]] : [])].forEach(([K, sp, up]) => { if (K.G.visible && K.st) put(sp, K.st.x, K.st.y + top + up, K.st.z, up, sp === D.tags.chz ? D.stems.chz : sp === D.tags.rosh ? D.stems.rosh : null); });
        if (D.hp && D.hp.g.visible && D.hp.st) put(D.tags.hp, D.hp.st.x, D.hp.st.y + top + 0.95, D.hp.st.z, 0.95, D.stems.hp);
        for (const KS of [D.kingSitH, D.kingSitTo, D.kingSitTc]) if (KS.visible) put(D.tags.king, KS.position.x + Math.sin(KS.rotation.y) * 0.42, KS.position.y + (KS.userData.top || 3) + 0.18, KS.position.z + Math.cos(KS.rotation.y) * 0.42);
      }
    };
    // ===== THE CAPTIONS and THE EYE
    const caps = () => {
      const st = SH.hakhelKing.mode === "stand", R = o.house === "rishon";
      const L = [
        [T.tr0, "״מקץ שבע שנים במעד שנת השמטה בחג הסכות... הקהל את העם האנשים והנשים והטף״ (דברים לא, י–יב); הרמב״ם (חגיגה ג, ד): ״תוקעין בחצוצרות בכל ירושלים כדי להקהיל את העם״"],
        [T.tr0 + 6.7, "״פרשת המלך כיצד. מוצאי יום טוב הראשון של חג, בשמיני במוצאי שביעית, עושין לו בימה של עץ בעזרה, והוא יושב עליה״ (סוטה ז, ח)"],
        [T.bim - 0.9, "הרמב״ם (חגיגה ג, ד): ״ומביאין בימה גדולה ושל עץ היתה ומעמידין אותה באמצע עזרת נשים... כדי שישמעו קריאתו״"],
        ...(R ? [[T.bim + 2.4, "בבית ראשון — הבימה באמצע החצר החיצונה, שרש״י קורא לה ״עזרת נשים״ (מלכים א ו, לו); בחירת מודל"]] : []),
        [T.bim + (R ? 5.6 : 4.5), "הרמב״ם (ג, ב): ״כל הפטור מן הראיה פטור ממצות הקהל חוץ מן הנשים והטף והערל״"],
        [T.pass0, "״חזן הכנסת נוטל ספר תורה ונותנה לראש הכנסת, וראש הכנסת נותנה לסגן, והסגן נותנה לכהן גדול, וכהן גדול נותנה למלך״ (סוטה ז, ח)"],
        [T.pass0 + 2 * T.pD, "הרמב״ם (ג, ד): ״וכהן גדול למלך כדי להדרו ברב בני אדם״"],
        [T.recv - 0.5, st ? (R ? "המלך קורא עומד — הרמב״ם (ג, ג): ״ואם קרא מעמד הרי זה משבח״. לפי המתג" : "״אגריפס המלך עמד וקבל וקרא עומד, ושבחוהו חכמים״ (סוטה ז, ח). המלך קורא עומד — לפי המתג") : "״והמלך עומד ומקבל וקורא יושב״ (סוטה ז, ח); הרמב״ם: ״וקורא כשהוא יושב, ואם קרא מעמד הרי זה משבח״ (ג, ג). לפי המתג"],
        [T.bless0, "הרמב״ם (ג, ד): ״ופותח ורואה ומברך כדרך שמברך כל קורא בתורה בבית הכנסת״"],
        // HAKHEL_CAP_501 (יוני, 9.12.2026: ״מאלה הדברים עד ברכות וקללות בכתובית אחת״): כל סדר הקריאה בכתובית אחת, לשון המשנה (סוטה ז, ח -
        // 67:52); עד עכשיו שש כתוביות, פרשה אחר פרשה. בקריאה שבה המלך עומד, כאגריפס - דמעותיו בכתובית משלה
        [T.read0, "״וקורא מתחלת אלה הדברים עד שמע, ושמע, והיה אם שמע, עשר תעשר, כי תכלה לעשר, ופרשת המלך, וברכות וקללות, עד שגומר כל הפרשה״ (סוטה ז, ח)"],
        ...(st && !R ? [[T.read0 + 4 * T.rD, "״וכשהגיע ללא תוכל לתת עליך איש נכרי, זלגו עיניו דמעות. אמרו לו, אל תתירא אגריפס, אחינו אתה, אחינו אתה, אחינו אתה״ (סוטה ז, ח)"]] : []),
        [T.read0 + 6 * T.rD, "הרמב״ם (ג, ו): ״ויראה עצמו כאלו עתה נצטוה בה ומפי הגבורה שומעה, שהמלך שליח הוא להשמיע דברי האל״"],
        [T.close, "״ברכות שכהן גדול מברך אותן, המלך מברך אותן, אלא שנותן של רגלים תחת מחילת העון״ (סוטה ז, ח)"],
        // HAKHEL_BLESS_702 (סריקה, M-120): שתי כתוביות, זו אחר זו (עד כאן אחת, בת שבע שורות, והיא הסתירה את המלך עד ראשו)
        [T.bless1 + 4, "הרמב״ם (ג, ד): ״וגולל ומברך לאחריה... ומוסיף שבע ברכות, ואלו הן: רצה... מודים... אתה בחרתנו... רביעית מתפלל על המקדש שיעמד...״"],
        [T.bless1 + 7.6, "״חמישית מתפלל על ישראל שתעמד מלכותם... ששית מתפלל על הכהנים שירצה האל עבודתם... שביעית מתחנן ומתפלל בה כפי מה שהוא יכול״ (הרמב״ם ג, ד)"],
        [T.bless1 + 11, "״יום הקהל שחל להיות בשבת מאחרין אותו לאחר השבת, מפני תקיעת החצוצרות והתחנות שאינן דוחין את השבת״ (הרמב״ם ג, ז); והראב״ד מן הירושלמי — ״מפני הבימה שבעזרה״ (ראו בכרטיס)"],
        // HAKHEL_NOCAP_503 (הערות יוני 12.2026, 52: ״הקהל כתובית צורת הבימה למחוק לגמרי״): הכתובית ״צורת הבימה... בחירת מודל״ נמחקה (הדבר כתוב בכרטיס)
      ];
      return L.sort((a, b) => a[0] - b[0]);
    };
    const keys = () => {
      const y = Y0 + BH;
      const wide = [[CX - 49, Y0 + 30, CZ - 42], [CX + 7, Y0 + 2, CZ]], wide2 = [[CX - 43, Y0 + 24, CZ + 30], [CX + 4, Y0 + 3, CZ]], bim = [[CX - (o.bimBack || 14), y + 6, CZ - 13], [CX, y + 1, CZ]];   // LESSER_FULL_603: o.bimBack - כמה ממערב לבימה עומדת העין הזאת (בבית שני: לשכת הסנהדרין המוגדלת מגיעה עד שם)
      const take = [[CX - 4.5, y + 4.0, CZ - 8.0], [CX + 0.2, y + 1.6, CZ - 0.5]];   // the chazan takes the scroll from the table (HAKHEL_TAKE_488)
      const pass = [[CX - 1, y + 3.4, -10.5], [CX - 1, y + 1.9, -2.9]], recv = [[CX - 2.0, y + 3.2, -9.5], [CX - 2.6, y + 2.0, -2.4]];
      // HAKHEL_STEPS_702: מצפון־מערב רואים את המלך הולך אל הכיסא ומתיישב, ואת ראש הכנסת דוחף (ממול הסתירו אותם הכהן הגדול והסגן); ומשם העין סובבת בצפון הבימה, מחוצה לה, אל מבט הקריאה
      const sitV = [[CX - 9, y + 4.2, -7.6], [CX - 1.3, y + 1.7, -0.6]], round = [[CX + 1, y + 4.6, -10.4], [CX - 0.8, y + 1.8, -0.3]];
      const read = [[CX + 9.5, y + 4.0, 3.5], [CX - 0.6, y + 1.9, 0]], read2 = [[CX + 8, y + 5.5, -7], [CX - 0.4, y + 1.8, 0]], end = [[CX - 51, Y0 + 36, CZ + 24], [CX + 7, Y0, CZ]];
      // HAKHEL_READ_700 (בדיקת ההדגמות, סבב 7.0.0, ממצא 4: בזמן קריאת המלך המבט עמד פעמיים - כ־17 וכ־13 שניות כתובות - והדמויות עומדות,
      // כך שרק הכתובית התחלפה): בכל אחד משני המבטים של הקריאה העין נעה לאט, בקשת קצרה סביב השולחן. הזמנים והכתוביות לא שונו, ואין פעולה חדשה של הדמויות
      // HAKHEL_PASS_700 (ממצא 9): גם כשהספר עובר מיד ליד המבט עמד, ובתחילת כל מסירה שום דבר לא זז כשתי שניות - המבט הולך לאט מערבה, עם הספר
      const passB = [[CX - 2.4, y + 3.4, -10.2], [CX - 1.9, y + 1.9, -2.9]];
      const readB = [[CX + 8.0, y + 3.6, 5.6], [CX - 0.6, y + 1.9, 0]], read2B = [[CX + 6.2, y + 5.0, -8.4], [CX - 0.4, y + 1.8, 0]];
      // HAKHEL_OPEN_702 (סריקת ההדגמות, M-036): o.open - שני מבטי הפתיחה, כשבבית הזה עומד בניין בין העין הרגילה לבין הבימה (בבית ראשון - גג לשכת הסנהדרין שעל פתח העזרה מילא את תחתית התמונה)
      const op0 = o.open ? [o.open[0], wide[1]] : wide, op1 = o.open ? [o.open[1], wide2[1]] : wide2;
      return [
        [0, ...op0], [T.bim - 1, ...op1], [T.bim + 3, ...bim], [T.bim + 4.6, ...take], [T.pass0 - 0.4, ...take], [T.pass0 + 1.5, ...pass], [T.pass0 + 3 * T.pD, ...passB], [T.recv, ...recv], [T.recv + 0.4, ...recv], [T.recv + 1.9, ...sitV], [T.sit + 1.5, ...sitV], [T.bless0 + 1, ...round],
        [T.bless0 + 2.9, ...read], [T.read0 + 3 * T.rD, ...readB], [T.read0 + 4.5 * T.rD, ...read2], [T.close + 1, ...read2B], [T.bless1 + 9, ...read], [T.end - 6, ...wide2], [T.end, ...end]
      ];
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const BLASTS = [0.3, 4.3, 8.3, 12.3];   // HAKHEL_READ_702: כל ארבע שניות, עד שהעין באה אל הבימה
    let sndT = -1;
    const leave = () => {
      if (!HK.saved) return;
      const sv = HK.saved; HK.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (o.women && !sv.planks) o.women.show(false);
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { HK.run = false; sndT = -1; leave(); };
    // DEMO_SEG_501 (tm_seg - shared/frag/demo-seg.js, נכלל בשני הבתים לפני קטע הקהל): start(a, b) - הקטע שבין a ל־b בלבד (HK.off: הזמן שנוסף לשעון ההליכה); start() - כל ההדגמה
    const start = (a, b) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("hakhelDemo");
      HK.off = a > 0 ? a : 0; HK.segB = b > 0 ? b : 0;
      build();
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      HK.saved = { lg, labels: lg ? lg.visible : true, planks: !!(o.women && o.women.on()) };
      if (lg) lg.visible = false;
      if (o.women) o.women.show(true);   // (the Second House: the balconies and the women on them)
      G.visible = true;
      HK.run = true;
      apply(HK.off);
      if (HK.off || b > 0) { const sg = tm_seg(keys(), caps(), HK.off, b > 0 ? b : T.end); Wk.run(sg.K, sg.C, finish); }
      else Wk.run(keys(), caps(), finish);
      return true;
    };
    // the king's part alone (sh113 / hakhelKing): he receives the book and reads - seated or standing
    const focus = (part) => part === "king" ? start(T.recv - 3, T.read0 + 6) : start();
    const stop = () => { if (!HK.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!HK.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0) + (HK.off || 0);
      try { apply(t); } catch (e) { if (!HK.warned) { HK.warned = true; console.warn("[hakhel]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(10, "הקהל — מוצאי יום טוב הראשון של חג");
      if (sndT >= 0 && t > sndT && t - sndT < 1 && typeof SH.sfx === "function") { for (const b of BLASTS) if (sndT < b && t >= b) { try { SH.sfx("trumpets"); } catch (_) {} } }
      sndT = t;
    });
    // HAKHEL_TEF_488 (the user, 21:08, of the Sabbath's demonstration: "ובשבת אין לובשים תפילין. איך זה קרה?"; his rule, 22.11.2026: none
    // on Shabbat, a festival, its middle days, nor by night): Hakhel is in the festival's middle days - the priests' tefillin hidden while
    // it is shown (SH.tefOff: the Second House's 55-payis.js, the First House's 59-parallels.js, the people kit's tefOK)
    ctx2.animated.push(() => { const TO = SH.tefOff || (SH.tefOff = new Set()); if (HK.run || G.visible) TO.add("hakhel"); else TO.delete("hakhel"); });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "hakhelDemo", running: () => HK.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const a = HK.off, b = HK.segB; stop(); start(a, b); }
    });
    SH.hakhelDemo = { start: () => start(), focus, stop, get T() { return T; }, at: (t) => { build(); G.visible = true; if (o.women) o.women.show(true); apply(t); return keys(); }, D: () => D };
  }
