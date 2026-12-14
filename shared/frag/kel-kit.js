  // ===== KEL_KIT_603 (יוני, 14.12.2026, 18: ״תעשה את זה בכל הבית, לא רק בכלים״): THE VESSELS' SHAPES OF THE FIRST TEMPLE'S EXHIBIT,
  // shared by both houses (until 6.0.2 in src/57-kelim.js only): the small shapes (lathe, rod, tube, ball, chain) and the builders -
  // each fills a group whose origin is on the shelf, in the exhibit's enlarged size, and returns the height of its top. Included by a
  // line "kel-kit" (src/57-kelim.js; sheni/src/55-tamid.js - the morning service's exhibit). The mizrak is shared/frag/mizrak.js.

  // ----- small shapes -----
  function kel_lathe(parent, pts, mat, seg) {
    const m = new Mesh(new LatheGeometry(pts.map((p) => new Vector2(p[0], p[1])), seg || 48), mat);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // a round rod between two points
  function kel_rod(parent, a, b, r, mat, r2) {
    const A = new Vector3(a[0], a[1], a[2]), B = new Vector3(b[0], b[1], b[2]);
    const m = new Mesh(new CylinderGeometry(r2 == null ? r : r2, r, A.distanceTo(B), 12), mat);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), B.clone().sub(A).normalize());
    m.castShadow = true;
    parent.add(m);
    return m;
  }
  function kel_tube(parent, pts, r, mat, seg) {
    const c = new CatmullRomCurve3(pts.map((p) => new Vector3(p[0], p[1], p[2])));
    const m = new Mesh(new TubeGeometry(c, seg || 24, r, 8, false), mat);
    m.castShadow = true;
    parent.add(m);
    return m;
  }
  function kel_ball(parent, r, mat, x, y, z, sx, sy, sz) {
    const m = new Mesh(new SphereGeometry(r, 18, 12), mat);
    m.position.set(x, y, z);
    m.scale.set(sx || 1, sy || 1, sz || 1);
    m.castShadow = true;
    parent.add(m);
    return m;
  }
  // a chain of links along a polyline, one merged mesh (the book's סיר p. מ)
  function kel_chain(parent, pts, mat) {
    const link = new TorusGeometry(0.115, 0.03, 6, 12);
    link.scale(1.45, 1, 1);
    const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(p[0], p[1], p[2])));
    const n = Math.max(4, Math.round(curve.getLength() / 0.235));
    const geos = [], m4 = new Matrix4(), q = new Quaternion(), q2 = new Quaternion(), X = new Vector3(1, 0, 0), s = new Vector3(1, 1, 1);
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = curve.getPointAt(u), t = curve.getTangentAt(u);
      q.setFromUnitVectors(X, t);
      q2.setFromAxisAngle(X, i % 2 ? Math.PI / 2 : 0);
      q.multiply(q2);
      m4.compose(p, q, s);
      geos.push(link.clone().applyMatrix4(m4));
    }
    const m = new Mesh(mergeGeometries(geos), mat);
    m.castShadow = true;
    parent.add(m);
    for (const g of geos) g.dispose();
    link.dispose();
    return m;
  }

  // ----- the vessels: each builder fills a group whose origin is on the shelf, and returns the height of its top -----
  // סיר, as the book p. מ: a round-bellied pot with a flared rim and a chain at each side
  function kel_sir(g, mat) {
    kel_lathe(g, [[0, 0], [0.95, 0], [1.35, 0.25], [1.62, 0.8], [1.62, 1.25], [1.42, 1.66], [1.38, 1.82], [1.54, 2.0], [1.5, 2.04],
      [1.32, 1.86], [1.28, 1.62], [1.48, 1.2], [1.48, 0.85], [1.22, 0.35], [0.85, 0.14], [0, 0.14]], mat);
    kel_ball(g, 0.1, mat, 1.62, 1.28, 0.05);
    kel_ball(g, 0.1, mat, -1.62, 1.28, -0.05);
    kel_chain(g, [[1.68, 1.25, 0.08], [1.86, 0.55, 0.3], [2.05, 0.08, 0.72], [2.75, 0.08, 1.0], [3.05, 0.08, 0.3], [2.5, 0.08, 0.0]], mat);
    kel_chain(g, [[-1.68, 1.25, -0.08], [-1.9, 0.55, -0.1], [-2.15, 0.08, 0.2], [-2.85, 0.08, 0.35], [-3.0, 0.08, -0.5]], mat);
    return 2.1;
  }
  // יעה, as the book p. מ and Rashi on Ex 27:3 "כמין כסוי הקדרה של מתכת דק ולו בית יד": a thin, barely dished disc with a rod
  function kel_yaa(g, mat) {
    kel_lathe(g, [[0, 0.08], [1.75, 0.08], [2.25, 0.26], [2.28, 0.31], [2.2, 0.3], [1.72, 0.15], [0, 0.15]], mat, 64);
    kel_rod(g, [-1.62, 0.32, -1.62], [-2.95, 1.75, -2.95], 0.13, mat, 0.1);
    return 1.9;
  }

  // מזלג: II Chr 4:16; Rashi on Ex 27:3 "כמין אנקליות כפופים". Not in the book: a model choice - a long handle, three bent prongs
  function kel_mazleg(g, mat) {
    kel_rod(g, [2.9, 0.14, 0.9], [-0.7, 0.14, 0.05], 0.1, mat, 0.13);
    kel_rod(g, [-0.72, 0.14, -0.62], [-0.72, 0.14, 0.72], 0.1, mat);
    for (const z of [-0.6, 0.05, 0.7])
      kel_tube(g, [[-0.72, 0.14, z], [-1.7, 0.14, z], [-2.5, 0.24, z], [-3.0, 0.72, z], [-2.8, 1.25, z]], 0.075, mat);
    return 1.4;
  }
  // פרח, as the book's menorah (p. מג): a stub of the branch, the ball and on it the rosette of pointed petals
  function kel_perach(g, mat) {
    kel_lathe(g, [[0, 0], [0.75, 0], [0.75, 0.12], [0.2, 0.22], [0, 0.22]], mat, 32);
    kel_rod(g, [0, 0.2, 0], [0, 1.7, 0], 0.17, mat);
    kel_ball(g, 0.5, mat, 0, 1.95, 0);
    const petal = new SphereGeometry(1, 12, 8);
    petal.scale(0.27, 0.72, 0.09);
    petal.translate(0, 0.72, 0);
    const geos = [], m4 = new Matrix4(), e = new Euler(), p = new Vector3(0, 2.35, 0), s = new Vector3(1, 1, 1), q = new Quaternion();
    for (let ring = 0; ring < 2; ring++)
      for (let i = 0; i < 6; i++) {
        e.set(ring ? 0.55 : 1.05, (i + ring * 0.5) * Math.PI / 3, 0, "YXZ");
        q.setFromEuler(e);
        m4.compose(p, q, s);
        geos.push(petal.clone().applyMatrix4(m4));
      }
    const m = new Mesh(mergeGeometries(geos), mat);
    m.castShadow = true;
    g.add(m);
    for (const x of geos) x.dispose();
    petal.dispose();
    return 3.5;
  }
  // נר, as the book's menorah: a wide round bowl on a small foot; in it the oil and the wick (Rashi "בזיכין שנותנין בהן השמן והפתילה")
  function kel_ner(g, mat, oil, wick) {
    kel_lathe(g, [[0, 0], [0.62, 0], [0.62, 0.08], [0.18, 0.22], [0.18, 0.44], [0.95, 0.72], [1.72, 1.34], [1.78, 1.42],
      [1.68, 1.38], [0.9, 0.84], [0, 0.62]], mat, 56);
    kel_lathe(g, [[0, 1.08], [1.32, 1.08]], oil, 48);
    kel_tube(g, [[0.05, 0.98, 0], [0.55, 1.12, 0.1], [1.1, 1.3, 0.25], [1.5, 1.55, 0.36]], 0.055, wick);
    return 1.7;
  }
  // מלקחיים, as the book p. מג: two long thin arms joined at one end, a little apart along the way, their tips near
  function kel_melkachayim(g, mat) {
    const Y = 0.14;
    kel_tube(g, [[2.85, Y, 0], [1.2, Y, 0.17], [-0.9, Y, 0.28], [-2.5, Y, 0.09], [-2.95, Y, 0.03]], 0.11, mat, 40).scale.y = 0.75;
    kel_tube(g, [[2.85, Y, 0], [1.2, Y, -0.17], [-0.9, Y, -0.28], [-2.5, Y, -0.09], [-2.95, Y, -0.03]], 0.11, mat, 40).scale.y = 0.75;
    kel_ball(g, 0.13, mat, 2.85, Y * 0.75, 0, 1.4, 0.75, 1);
    return 0.5;
  }
  // כלי שיר, as the book p. מד: two discs with concentric grooves, back to back, a pin at the centre. A model choice for illustration:
  // the book says it does not mean that this is the verse's meaning
  function kel_cymbals(g, mat) {
    const t = new Group();
    const R = 1.95, pts = [];
    for (let i = 0; i <= 72; i++) {
      const r = R * i / 72;
      pts.push([r, 0.62 * Math.pow(r / R, 1.2) + 0.012 * Math.sin(r * 34)]);
    }
    const a = kel_lathe(t, pts, mat, 72);
    a.rotation.z = -Math.PI / 2;
    a.position.x = 0.12;
    const b = kel_lathe(t, pts, mat, 72);
    b.rotation.z = Math.PI / 2;
    b.position.x = -0.12;
    kel_rod(t, [-0.42, 0, 0], [0.42, 0, 0], 0.08, mat);
    t.position.y = R + 0.02;
    t.rotation.y = -0.95;   // its face toward the viewer (from the south)
    g.add(t);
    return 4.0;
  }
  // כד: Radak, Metzudat Zion, Ralbag on "והספות". Not in the book: a model choice - belly, neck, handle
  function kel_kad(g, mat) {
    kel_lathe(g, [[0, 0], [0.82, 0], [0.92, 0.1], [1.4, 0.95], [1.46, 1.5], [1.18, 2.2], [0.56, 2.8], [0.46, 3.2], [0.68, 3.6], [0.7, 3.66],
      [0.56, 3.62], [0.36, 3.2], [0.44, 2.8], [0, 2.6]], mat, 48);
    kel_tube(g, [[-0.46, 3.15, 0], [-1.05, 3.25, 0], [-1.42, 2.6, 0], [-1.38, 1.8, 0]], 0.09, mat);
    return 3.8;
  }
  // מגריפה, as the book p. מד (Arachin 10b-11a): a drum "היא אמה וגבוה אמה", its handle "וקתא יוצא הימנה" and ten pipes (Rashi there "ובכל נקב היה
  // קנה אחד ובכל קנה וקנה היו בו י' נקבים"), each with ten holes. Drum length = diameter = 2.3 at this exhibit's size.
  function kel_magrefa(g, mat, dark) {
    const t = new Group(), L = 2.3, R = 1.15, Y = 0.95 + R;
    kel_lathe(t, [[0, 0], [0.62, 0], [0.62, 0.1], [0.17, 0.2], [0, 0.2]], mat, 32);
    kel_rod(t, [0, 0.15, 0], [0, 0.95 + 0.05, 0], 0.15, mat);
    const drum = new Mesh(new CylinderGeometry(R, R, L, 48), mat);
    drum.rotation.z = Math.PI / 2;
    drum.position.y = Y;
    drum.castShadow = true;
    t.add(drum);
    const dot = new SphereGeometry(0.036, 6, 4), geos = [], m4 = new Matrix4();
    const S = R * Math.SQRT1_2 * 0.96;
    for (let i = 0; i < 10; i++) {
      const x = -L / 2 + 0.15 + i * (L - 0.3) / 9;
      kel_tube(t, [[x, Y + S, S], [x, Y + S + 0.3, S + 0.05], [x, Y + S + 0.75, S - 0.06], [x, Y + S + 1.4, S - 0.2], [x, Y + S + 2.5, S - 0.22]], 0.06, mat, 18);
      for (let h = 0; h < 10; h++) {
        m4.makeTranslation(x, Y + S + 0.68 + h * 0.19, S - 0.14);
        geos.push(dot.clone().applyMatrix4(m4));
      }
    }
    const dots = new Mesh(mergeGeometries(geos), dark);
    t.add(dots);
    for (const x of geos) x.dispose();
    dot.dispose();
    t.rotation.y = 0.4;   // the drum's end shows, as in the book
    g.add(t);
    return Y + S + 2.55;
  }
  // כף: Rashi "לבזיכי לבונה", Ralbag "לשום בהם מלא קומץ לבונה". Not in the book: a model choice - a shallow bowl with a short handle and frankincense
  function kel_kaf(g, mat, incense) {
    kel_lathe(g, [[0, 0], [0.8, 0], [1.3, 0.42], [1.42, 0.72], [1.36, 0.74], [1.2, 0.46], [0.74, 0.12], [0, 0.12]], mat, 48);
    kel_rod(g, [-1.32, 0.68, 0], [-2.85, 0.72, 0], 0.11, mat, 0.13);
    kel_ball(g, 0.17, mat, -2.9, 0.72, 0);
    kel_ball(g, 0.92, incense, 0, 0.22, 0, 1, 0.42, 1);
    return 1.0;
  }
  // מחתה, as the book p. מד: a flat pan, a high back and two sides falling to an open front, a rod from the back
  function kel_machta(g, mat) {
    const W = 3.0, D = 3.5, H = 1.15, T = 0.08;
    const floor = new Mesh(new BoxGeometry(W, T, D), mat);
    floor.position.set(0, T / 2, 0.3);
    floor.castShadow = floor.receiveShadow = true;
    g.add(floor);
    const back = new Mesh(new BoxGeometry(W, H, T), mat);
    back.position.set(0, H / 2, 0.3 - D / 2);
    back.castShadow = true;
    g.add(back);
    const sh = new Shape();
    sh.moveTo(0, 0);
    sh.lineTo(D, 0);
    sh.lineTo(0, H);
    sh.closePath();
    const side = new ExtrudeGeometry(sh, { depth: T, bevelEnabled: false });
    for (const x of [-W / 2, W / 2 - T]) {
      const m = new Mesh(side, mat);
      m.rotation.y = -Math.PI / 2;      // the shape's +x (the front) toward +z
      m.position.set(x + T, 0, 0.3 - D / 2);
      m.castShadow = true;
      g.add(m);
    }
    kel_rod(g, [0, H * 0.72, 0.3 - D / 2], [0, H + 0.95, 0.3 - D / 2 - 1.75], 0.12, mat, 0.095);
    return 2.2;
  }
  // מפתח, as the book p. מד ("צורת המפתחות להמחשה בלבד"): two rings for a bow, a collar, a split shank and a bit; it hangs by a ring, as there
  function kel_key(g, mat, ringMat, post) {
    kel_rod(g, [-1.6, 0, 0], [-1.6, 5.35, 0], 0.11, post);
    kel_rod(g, [-1.65, 5.3, 0], [0.12, 5.3, 0], 0.09, post);
    const ring = new Mesh(new TorusGeometry(0.4, 0.05, 10, 32), ringMat);
    ring.position.set(0, 4.95, 0);
    ring.rotation.y = 0.9;
    ring.castShadow = true;
    g.add(ring);
    const bow1 = new Mesh(new TorusGeometry(0.42, 0.075, 10, 32), mat);
    bow1.position.set(0, 4.28, 0);
    bow1.scale.set(1.12, 0.9, 1);
    bow1.castShadow = true;
    g.add(bow1);
    const bow2 = new Mesh(new TorusGeometry(0.28, 0.07, 10, 28), mat);
    bow2.position.set(0, 3.68, 0);
    bow2.castShadow = true;
    g.add(bow2);
    kel_lathe(g, [[0, 3.08], [0.2, 3.08], [0.24, 3.16], [0.16, 3.22], [0.2, 3.32], [0.12, 3.42], [0, 3.42]], mat, 24);
    kel_rod(g, [-0.075, 3.1, 0], [-0.075, 1.15, 0], 0.06, mat);
    kel_rod(g, [0.075, 3.1, 0], [0.075, 1.15, 0], 0.06, mat);
    for (const b of [[0.34, 1.5, 0.42, 0.16], [0.34, 1.26, 0.56, 0.16], [0.28, 1.04, 0.5, 0.2]]) {
      const m = new Mesh(new BoxGeometry(b[2], b[3], 0.09), mat);
      m.position.set(b[0], b[1], 0);
      m.castShadow = true;
      g.add(m);
    }
    return 5.5;
  }
  // פותה: Metzudat Zion "והפותה שתחת הציר", Ralbag "מה שיכנס ציר הדלת בו". Not in the book: a model choice - the gold socket in a stone sill, and above
  // it the door's pivot and a piece of the door, lifted so that the socket shows
  function kel_pota(g, mat, stone) {
    const sill = new Mesh(new BoxGeometry(3.0, 0.5, 2.2), stone);
    sill.position.set(0, 0.25, 0);
    sill.castShadow = sill.receiveShadow = true;
    g.add(sill);
    kel_lathe(g, [[0, 0.5], [0.8, 0.5], [0.8, 0.9], [0.72, 0.96], [0.42, 0.96], [0.42, 0.56], [0, 0.56]], mat, 40);
    kel_lathe(g, [[0, 1.45], [0.32, 1.45], [0.38, 1.55], [0.38, 2.1], [0.46, 2.1], [0.46, 4.1], [0, 4.1]], mat, 32);
    const door = new Mesh(new BoxGeometry(1.8, 2.0, 0.26), mat);
    door.position.set(1.3, 3.1, 0);
    door.castShadow = true;
    g.add(door);
    return 4.2;
  }
