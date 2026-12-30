  // WALK_HULL_800 (יוני, 30.12.2026, 02:12: ״במצב הליכה הוא מטפס מעל הים - צריך לחסום אותו לגמרי״): סביב כלי גדול - גוף שאינו נראה, להליכה בלבד. ההולך נעצר לפניו ומקיף אותו: אינו
  // מטפס, אינו מדלג ואינו עובר תחתיו. boxes: [[x0, x1, z0, z1, y0, גובה]…] במספרי parent. אינו נבחר בעכבר, אינו מצויר ואינו עוצר את המצלמה; barrier - כלים שאין עולים עליהם
  function tm_walkHull(ctx2, parent, boxes, barrier) {
    const cl = ctx2.camera && ctx2.camera.layers, L = boxes.map(([a, b, c, d, y, h]) => new BoxGeometry(b - a, h, d - c).translate((a + b) / 2, y + h / 2, (c + d) / 2));
    const q = new Mesh(L.length > 1 ? mergeGeometries(L) : L[0], new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide }));
    q.name = "walkHull"; q.userData.noPick = q.userData.walkFloor = q.userData.walkBarrier = q.userData.walkHull = true; q.castShadow = q.receiveShadow = false; q.layers = new Layers(); q.layers.test = (l) => l !== cl; parent.add(q);
    for (const o of barrier || []) if (o) o.traverse((m) => { if (m.isMesh) m.userData.walkBarrier = true; });
    return q;
  }
  // WALK_DOORS_800 (יוני, 30.12.2026, 01:15: ״מצב הליכה, כל דלת שהוא עובר שתיפתח״): כנף שנפתחת לפני ההולך על צירה, ונסגרת מאחוריו (90-entry.js, ent_walkerDoors).
  // s - הזווית (rotation.y) כשהיא סגורה, op - כשהיא פתוחה עד הסוף; h - מקום הציר במספרי הכנף, [x, z] (רק כשמרכז הגוף אינו הציר)
  function tm_walkLeaf(o, s, op, h) { o.userData.walkDoor = true; o.userData.wd = { s, o: op, h: h || null }; tm_walkLeaf.all.push(o); return o; }
  tm_walkLeaf.all = [];
