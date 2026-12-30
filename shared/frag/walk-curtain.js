  // HOUSES: rishon
  // ===== WALK_CURTAIN_800 (יוני, 30.12.2026, 01:12: ״כשהוא עובר מההיכל לקודש הקודשים, תאלץ אותו לעבור רק בין הפרוכות ולא לדלג״; 01:15: ״כל דלת שהוא עובר שתיפתח״): בבית ראשון על פתח הדביר
  // פרוכת אחת (דברי הימים ב ג, יד), והדלתות עומדות פתוחות. עד כאן ההולך עבר דרך הבד. עכשיו היא נאספת לפניו לצד אחד, בקפלים, כמסך שעל מוט, ונפרשת אחריו.
  // כל עוד אינו קרוב - מוצגת הפרוכת עצמה, כמו שהייתה. par, flap - הפרוכת וראשה הכפוף; mats - חומרי שני הפנים; W - רוחב, H - גובה עד הכפיפה; run, rise - הכפיפה; x - מקומה. האיסוף והצד - בחירת מודל
  function tm_walkCurtain(parent, o) {
    const N = 96, n = 11, rows = [0, o.H, o.H + o.rise], P = [], U = [], I = [], g = new BufferGeometry(), at = [];
    for (const f of [1, -1]) for (let r = 0; r < 3; r++) for (let i = 0; i <= N; i++) { const z0 = (i / N - 0.5) * o.W; at.push([f, r, z0]); P.push(0, rows[r], z0); U.push(-f * z0, rows[r]); }
    const row = N + 1; for (let f = 0; f < 2; f++) { const s = I.length; for (let r = 0; r < 2; r++) for (let i = 0; i < N; i++) { const a = (f * 3 + r) * row + i, b = a + 1, c = a + row, d = c + 1; if (f) I.push(a, b, c, b, d, c); else I.push(a, c, b, b, c, d); } g.addGroup(s, I.length - s, f); }
    g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I);
    const m = new Mesh(g, [o.mats[0], o.mats[1]]); m.visible = false; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.name = "walkCurtain"; m.position.set(o.x, o.y, 0); m.userData.noPick = true; parent.add(m);
    let on = false, was = [true, true];
    return { m, pose(e) {
      const show = e > 0.002;
      if (show !== on) { on = show; if (show) was = [o.par.visible, o.flap.visible]; const sh = show && was[0]; m.visible = sh; if (show) { if (sh) o.par.visible = o.flap.visible = false; } else { o.par.visible = was[0]; o.flap.visible = was[1]; } }
      if (!m.visible) return;
      const w = o.W * (1 - 0.8 * e), A = Math.sqrt(Math.max(0, o.W * o.W - w * w)) / (4 * n), p = g.attributes.position, z1 = o.W / 2;
      for (let i = 0; i < at.length; i++) { const [f, r, z0] = at[i], u = (z0 + z1) / o.W; p.setXYZ(i, f * 0.05 + A * Math.sin(u * n * 2 * Math.PI) - (r === 2 ? o.run : 0), rows[r], z1 - (z1 - z0) * (w / o.W) + 0.25 * A * Math.sin(u * n * 4 * Math.PI)); }
      p.needsUpdate = true; g.computeVertexNormals();
    } };
  }
