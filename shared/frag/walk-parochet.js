  // HOUSES: sheni
  // ===== WALK_PAROCHET_800 (יוני, 30.12.2026, 01:12: ״כשהוא עובר מההיכל לקודש הקודשים, תאלץ אותו לעבור רק בין הפרוכות ולא לדלג״). עד כאן הפרוכת לא הייתה קיר להולך, והוא עבר דרכה
  // בכל מקום. ״החיצונה היתה פרופה מן הדרום, והפנימית מן הצפון. מהלך ביניהן עד שמגיע לצפון״ (יומא ה, א): מי שלוחץ אל הפרוכת - הולך לאורכה עד קצהּ הפתוח, נכנס בו,
  // הולך בין שתי הפרוכות עד הקצה שכנגד, ויוצא; פניו פונים עם הדרך. בדרך חזרה - להפך. בפרוכת אחת (רבי יוסי) - עובר בקצה הפתוח שלה.
  // o: { y - הרצפה, hz - חצי הרוחב, list() - [{ x, z }] הפרוכות המוצגות (z - אמצע מקום הכניסה), near([x, z] או null) }. ← (x, z, y, d, fwd) - משנה את הצעד d, ומחזיר לאן לפנות, או null
  function tm_walkParochet(o) {
    const M = 0.46, SLOT = 0.4, st = { lead: 0, al: false, to: null, out: null }; let was = false;
    return (x, z, y, d, fwd) => {
      const L = o.list().sort((a, b) => b.x - a.x), len = Math.hypot(d.x, d.z); if (!L.length || len < 1e-6 || Math.abs(y - o.y) > 2.5 || Math.abs(z) > o.hz + 0.3) { if (was) { was = false; o.near(null); } st.lead = 0; return null; }
      const A = L[0], B = L[L.length - 1], two = L.length > 1; if (x > A.x + 6 || x < B.x - 6) { if (was) { was = false; o.near(null); } st.lead = 0; return null; } was = true; o.near([x, z]);
      const go = (vx, vz) => { const l = Math.hypot(vx, vz) || 1; d.x = vx / l * len; d.z = vz / l * len; return Math.atan2(d.x, d.z) + (fwd < 0 ? Math.PI : 0); }, sgn = (v) => (v < 0 ? -1 : 1);
      // עוברים בפתח של פרוכת p: אל אמצע הפתח, ואז דרכו
      const cross = (p, dir) => (Math.abs(z - p.z) <= SLOT && !two && (st.out = { x: p.x }), Math.abs(z - p.z) > SLOT ? go(Math.max(-0.35, Math.min(0.35, (p.x - dir * (M + 0.06) - x) * 1.5)), sgn(p.z - z)) : go(dir, (p.z - z) * 0.8));
      if (two && x < A.x + 0.2 && x > B.x - 0.2) {   // בין שתי הפרוכות
        const xm = (A.x + B.x) / 2, tB = sgn(B.z - A.z); if (!st.lead) { st.lead = st.to === A.x ? tB : st.to === B.x ? -tB : Math.abs(d.z) > 0.3 * len ? sgn(d.z) : d.x < 0 ? tB : -tB; st.al = false; }
        if (d.z * st.lead > 0.6 * len) st.al = true; else if (st.al && d.z * st.lead < -0.4 * len) st.lead = -st.lead;   // הסתובב באמצע: חוזר. (בכניסה פניו עוד פונים אל הפתח - זו אינה חזרה)
        const dz = st.lead, to = tB === dz ? B : A, dir = to === B ? -1 : 1;
        st.to = null; if (Math.abs(z - to.z) < SLOT || (to.z - z) * dz < 0) { st.out = { x: to.x }; return go(dir, (to.z - z) * 0.8); }
        return go(Math.max(-0.4, Math.min(0.4, (xm - x) * 3)), dz);
      }
      st.lead = 0; const p = x >= A.x ? A : B, dir = x >= p.x ? -1 : 1, gap = Math.abs(x - p.x);   // לפני הפרוכת, או אחריה
      if (st.out && st.out.x === p.x && gap < 1.9 && d.x * dir < 0) return go(-dir, 0);   // יצא זה עתה: ממשיך ישר עד שפניו פונים עם הדרך
      st.out = null;
      if (st.to === p.x && gap < M + 0.35 && d.x * dir > -0.5 * len && (Math.abs(z - p.z) <= SLOT || d.z * (p.z - z) > -0.3 * len * Math.abs(p.z - z))) return cross(p, dir);   // כבר בדרך אל הפתח: ממשיך, גם כשפניו כבר פונים לאורך הפרוכת
      st.to = null;
      if (d.x * dir <= 0 || gap - Math.abs(d.x) > M) return null;
      if (Math.abs(d.x) < 0.3 * len) { d.x = 0; return null; }   // הולך לאורכה
      st.to = p.x; return cross(p, dir);
    };
  }
  // ===== WALK_PAROCHET_800 END
