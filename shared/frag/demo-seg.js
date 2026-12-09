  // ===== DEMO_SEG_501 (יוני, 9.12.2026: ״צריך שבהדגמות האלה, כמו בביכורים, הוא מדגים רק את החלק של השינוי. זה אומר... מדגים רק את
  // החריות, וכן הלאה״): קטע מתוך הדגמה, מן השנייה a עד b - לשורות שבקבוצה ״הדגמות — שיטות״. מפתחות המבט והכתוביות של הקטע מוזזים כך
  // שיתחילו ב־0: המבט נפתח במקום שבו היה ב־a (בין שני המפתחות שסביבו), והכתובית שהייתה בתוקף ב־a נפתחת עמו; בסוף נוסף מפתח ב־b, ושם
  // ההדגמה נגמרת מעצמה. K: [[t, eye, target, ...], ...], C: [[t, text], ...]. ההדגמה עצמה מוסיפה a לזמן שלה בכל תמונה
  const tm_seg = (K, C, a, b) => {
    const ks = K.slice().sort((p, q) => p[0] - q[0]), cs = C.slice().sort((p, q) => p[0] - q[0]);
    const lerpA = (p, q, u) => (Array.isArray(p) && Array.isArray(q) ? p.map((v, i) => v + ((q[i] == null ? v : q[i]) - v) * u) : p);
    let i0 = 0;
    for (let i = 0; i < ks.length; i++) if (ks[i][0] <= a) i0 = i;
    const k0 = ks[i0], k1 = ks[i0 + 1];
    let first = k0.slice(1);
    if (k1 && k1[0] > k0[0] && a > k0[0]) { const u = Math.min(1, (a - k0[0]) / (k1[0] - k0[0])); first = k0.slice(1).map((v, i) => lerpA(v, k1[i + 1], u)); }
    const k2 = [[0].concat(first)].concat(ks.slice(i0 + 1).filter((k) => k[0] > a && k[0] <= b).map((k) => [k[0] - a].concat(k.slice(1))));
    const last = k2[k2.length - 1];
    if (last[0] < b - a) {
      const kn = ks.find((k) => k[0] > b);
      let end = last.slice(1);
      if (kn) { const kp = ks.filter((k) => k[0] <= b).pop() || kn, u = kn[0] > kp[0] ? (b - kp[0]) / (kn[0] - kp[0]) : 0; end = kp.slice(1).map((v, i) => lerpA(v, kn[i + 1], u)); }
      k2.push([b - a].concat(end));
    }
    let c0 = -1;
    for (let i = 0; i < cs.length; i++) if (cs[i][0] <= a) c0 = i;
    const c2 = cs.slice(Math.max(0, c0)).filter((c) => c[0] <= b).map((c) => [Math.max(0, c[0] - a)].concat(c.slice(1)));
    return { K: k2, C: c2 };
  };
