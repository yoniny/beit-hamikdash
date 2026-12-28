// HOUSES: sheni
// ASH_KIT_702 (7.0.2, סריקה, A-034): ערמת אפר ומרקם אפר - לעבודת הבוקר ולפרה האדומה. עד כאן הייתה הערמה הטבעית רק בהוצאת הדשן, ואפר הפרה היה חרוט חלק ועליו קוביות
// ASH_ROUND_700 (יוני, 20.12.2026, על הוצאת הדשן - תמונה של ערמת הדשן שבשפך הדשן: פירמידה מרובעת; ובתוך הפסכתר בלטו פינות אפורות
// מדפנותיו): ערמה עגולה - טבעות סביב מרכז, ושוליה על הקרקע. עד עכשיו לוח מרובע שפינותיו (מחוץ לעיגול) נשארו שטוחות, ובשמונה משבצות
// נראתה הערמה כפירמידה
const tm_ashMound = (R, H, seg, seed) => {   // a heap of ash: round, uneven, with soft lumps
  const NR = Math.max(4, seg), NA = Math.max(16, seg * 4), pos = [0, H, 0], uv = [0.5, 0.5], idx = [];
  let q = seed; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let r = 1; r <= NR; r++) {
    const d = r / NR;
    for (let k = 0; k < NA; k++) {
      const t = (k / NA) * Math.PI * 2, x = Math.cos(t) * R * d * (1 + (r < NR ? (rn() - 0.5) * 0.06 : 0)), z = Math.sin(t) * R * d;
      const h = r === NR ? 0 : H * Math.pow(1 - d * d, 1.3) + 0.04 * H * Math.sin(x * 7 / R + z * 3 / R) * (1 - d) + (rn() - 0.5) * 0.05 * H * (1 - d);
      pos.push(x, h, z); uv.push(0.5 + x / (2 * R), 0.5 + z / (2 * R));
    }
  }
  const V = (r, k) => (r === 0 ? 0 : 1 + (r - 1) * NA + (k % NA));
  const tri = (a, b, c) => { const ay = pos[a * 3 + 1], bx = pos[b * 3] - pos[a * 3], bz = pos[b * 3 + 2] - pos[a * 3 + 2], cx = pos[c * 3] - pos[a * 3], cz = pos[c * 3 + 2] - pos[a * 3 + 2]; if (bz * cx - bx * cz >= 0) idx.push(a, b, c); else idx.push(a, c, b); return ay; };   // (פנים כלפי מעלה)
  for (let k = 0; k < NA; k++) tri(0, V(1, k), V(1, k + 1));
  for (let r = 1; r < NR; r++) for (let k = 0; k < NA; k++) { tri(V(r, k), V(r + 1, k), V(r + 1, k + 1)); tri(V(r, k), V(r + 1, k + 1), V(r, k + 1)); }
  const gg = new BufferGeometry(); gg.setAttribute("position", new Float32BufferAttribute(pos, 3)); gg.setAttribute("uv", new Float32BufferAttribute(uv, 2)); gg.setIndex(idx);
  gg.computeVertexNormals(); return gg;
};
// o: base - הצבע; spots - ארבעה גוני גרגרים [כהה, בינוני, בהיר, בהיר מאוד]; char - כמה שברי פחם
const tm_ashMat = (o) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"); c.fillStyle = o.base; c.fillRect(0, 0, 256, 256);
  let q = 29; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, S = o.spots;
  for (let k = 0; k < 9000; k++) { const t = rn(); c.fillStyle = t < 0.45 ? S[0] : t < 0.8 ? S[1] : t < 0.95 ? S[2] : S[3]; c.globalAlpha = 0.35 + rn() * 0.5; const z = 0.6 + rn() * 1.8; c.fillRect(rn() * 256, rn() * 256, z, z); }
  for (let k = 0; k < (o.char == null ? 160 : o.char); k++) { c.fillStyle = "rgba(" + Math.round(2 + rn() * 10) + "," + Math.round(2 + rn() * 9) + "," + Math.round(2 + rn() * 8) + ",0.95)"; const z = 1 + rn() * 2.6; c.fillRect(rn() * 256, rn() * 256, z, z * (0.6 + rn() * 0.9)); }   // bits of charcoal
  c.globalAlpha = 1; const tx = new CanvasTexture(cv); tx.wrapS = tx.wrapT = RepeatWrapping; tx.colorSpace = SRGBColorSpace; tx.repeat.set(2, 2);
  return new MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: tx, bumpMap: tx, bumpScale: 0.5 });
};
// שבר פחם: גוף קטן לא אחיד (לא קובייה)
const tm_charBit = (r, seed) => {
  let q = seed * 7919 + 13; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, g = new IcosahedronGeometry(r, 1), p = g.attributes.position, M = new Map();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = [x, y, z].map((v) => v.toFixed(3)).join(); if (!M.has(k)) M.set(k, 0.62 + rn() * 0.7); const f = M.get(k); p.setXYZ(i, x * f * 1.25, y * f * 0.7, z * f); }
  g.computeVertexNormals(); return g;
};
