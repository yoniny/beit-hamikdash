  // ===== CLOTH_702 (shared/frag/cloth-kit.js) - הבד: קפליו ומרקמו, לדמויות של ההדגמות (priest-kit.js) ולקהל (people-kit.js), בשני הבתים. סעיף 70.7, ויוני, 27.12.2026: ״תיקון ושיפוור אלמנטים!״
  // מתחת לאבנט - קפלים צפופים שיוצאים ממנו ומתאחדים כלפי מטה לקפלים רחבים ועמוקים; מעליו - הבד תפוח מעט ונמשך אליו, ומן הכתפיים קמטים רכים. עד כאן - גליל כמעט חלק.
  // אורך הבגד, רוחבו והשרוולים - כמו שהיו (״ובמידתם״; הרמב״ם, כלי המקדש ח, יז: השרוול עד פס היד וברוחב היד). בלי כתם וקרע. צורת הקפלים - בחירת מודל
  //   tm_clothF(a, y) -> [כפל הרדיוס, צל]: a - סביב הגוף (0 - לפנים), y - הגובה במידות של הערכה (1.312–1.462 - מקום האבנט)
  //   tm_clothTex() - אריג דק של חוטי שתי וערב, כמעט לבן (הצבע - של החומר)
  function tm_clothF(a, y) {
    const rd = (t) => Math.cos(t) + 0.28 * Math.cos(2 * t), ss = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    if (y < 1.315) {
      const d = Math.min(1, (1.315 - y) / 1.215), dr = 0.8 * Math.sin(2 * a + 0.7) + 0.45 * Math.sin(3 * a + 2.1), wide = ss(d / 0.55) * (0.75 + 0.25 * d), thin = Math.exp(-Math.pow((d - 0.13) / 0.2, 2));
      const f1 = rd(9 * a + 0.9 + dr + 0.7 * d), f2 = rd(17 * a + 2.3 - 0.8 * dr), f3 = Math.sin(4 * a + 0.4 + 0.6 * d), am = 0.7 + 0.3 * Math.sin(2 * a + 1.9);
      const f = 0.062 * wide * f1 * am + 0.024 * thin * f2 + 0.026 * wide * f3 + 0.02 * wide, dip = wide * am * Math.pow(Math.max(0, 0.25 - f1), 1.25) + 0.6 * thin * Math.max(0, -f2);
      return [1 + f, 1 - 0.42 * Math.min(1, dip)];
    }
    const e = y - 1.46, puff = e > -0.05 ? 0.05 * Math.exp(-Math.pow((e - 0.04) / 0.05, 2)) : 0, g2 = Math.exp(-Math.max(0, e) / 0.09), ch = ss((y - 1.5) / 0.1) * ss((1.8 - y) / 0.08);
    const f2 = rd(15 * a + 1.1 + 0.6 * Math.sin(2 * a)), f4 = Math.sin(6 * a + 1.4 * Math.sin(3 * a) + 7 * (y - 1.5) + 0.7);
    return [1 + puff + 0.02 * g2 * f2 + 0.016 * ch * f4, 1 - 0.34 * g2 * Math.max(0, -f2) - 0.16 * ch * Math.max(0, -f4)];
  }
  function tm_clothTex() {
    if (tm_clothTex.T) return tm_clothTex.T;
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); let q = 4711; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
    c.fillStyle = "#efece7"; c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 32; i++) for (let j = 0; j < 32; j++) { const up = (i + j) % 2, t = 226 + Math.round(rn() * 24) + (up ? 5 : -9); c.fillStyle = "rgb(" + t + "," + (t - 2) + "," + (t - 6) + ")"; if (up) c.fillRect(i * 4, j * 4 + 0.5, 4, 3); else c.fillRect(i * 4 + 0.5, j * 4, 3, 4); }
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(11, 15); t.anisotropy = 4;
    return (tm_clothTex.T = t);
  }
  // ===== CLOTH_702 END
