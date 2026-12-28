  // WALKERS_ASIDE_702 (דיווח מאוצריא: ״במצב הליכה הדמויות שמסתובבות במודל נכנסות בתוך הדמות שלי״), לשני הבתים: מי שמתקרב אל ההולך (עד 2.1
  // אמות) זז ממנו לצד, גם כשהוא עומד, ואינו נכנס בו (עד 1.35 אמות). הבא ממולו סוטה לצד הקרוב, ואינו נהדף לאחור; וזזים רק אל משבצת פנויה.
  // me - מקום ההולך [x, גובה הרצפה, z]; Z - האזור, W - האדם המתהלך (57-chatat.js, 61-hakhel.js). מחזירה אם זז. המרחקים והמהירות - בחירת מודל
  function tm_walkAside(cellAt) {
    return (me, Z, W, dt) => {
      if (!me || Math.abs(me[1] - W.y) > 2.2) return false;
      let ax = W.x - me[0], az = W.z - me[2];
      const d = Math.hypot(ax, az);
      if (d >= 2.1) return false;
      if (d < 0.05) { ax = Math.cos(W.yaw); az = -Math.sin(W.yaw); } else { ax /= d; az /= d; }
      if (W.tx != null && d > 0.6) {
        const gx = W.tx - W.x, gz = W.tz - W.z, gl = Math.hypot(gx, gz) || 1, ux = gx / gl, uz = gz / gl;
        if (ax * ux + az * uz < 0) { const s = ax * uz - az * ux >= 0 ? 1 : -1; ax = ax * 0.45 + uz * s * 0.9; az = az * 0.45 - ux * s * 0.9; const l = Math.hypot(ax, az) || 1; ax /= l; az /= l; }
      }
      const st = Math.min(dt * (d < 1.35 ? 9 : 3.2), Math.max(0.02, 2.1 - d));
      for (const [x, z] of [[W.x + ax * st, W.z + az * st], [W.x + az * st, W.z - ax * st], [W.x - az * st, W.z + ax * st]]) {
        const c = cellAt(Z, x, z);
        if (c < 0 || !Z.ok[c] || Math.hypot(x - me[0], z - me[2]) < Math.min(d, 1.35) - 1e-3) continue;
        W.x = x; W.z = z; W.y = Z.h[c];
        return true;
      }
      return false;
    };
  }
