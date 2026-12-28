  // ===== CAP_READ_702 (SCAN_702, B-034; הכלל של יוני: ״שנייה ל־3 מילים״): זמן לקרוא כל כתובית של הדגמה. עד כאן התחלפה כתובית ברגע שבו נכתבה, גם כשזו שלפניה עמדה שנייה אחת
  // (מתוך 211 כתוביות בבית שני, שישים וחמש התחלפו לפני שאפשר לקרוא אותן). עכשיו, כשחסר זמן, הגבול שבין שתי כתוביות זז: הקודמת מקדימה עד שנייה, והבאה מתאחרת עד שתי שניות
  // (שניות כתובות של ההדגמה), ורק כמה שחסר; כתובית שיש לה זמן נשארת במקומה. המעשה, המבט והשעון של ההדגמה אינם משתנים
  // caps: [[t, text], ...]; end: סוף ההדגמה; slow: כמה שניות בשנייה כתובה -> אותה רשימה, ממוינת, בזמנים החדשים
  const tm_capRead = (caps, end, slow) => {
    const C = (caps || []).map((c) => c.slice()).sort((a, b) => a[0] - b[0]), n = C.length;
    if (n < 2) return C;
    const t0 = C.map((c) => c[0]), t = t0.slice(), stop = (i) => (i + 1 < n ? t[i + 1] : Math.max(end || 0, t0[n - 1]));
    const need = C.map((c) => { const w = String(c[1] || "").split(/[\s—–]+/).filter((x) => /[א-ת0-9]/.test(x)).length; return w ? Math.max(1.2, w / 3 + 0.3) / (slow || 1) : 0; });
    for (let k = 0; k < 240; k++) {
      let moved = 0;
      for (let i = 0; i < n; i++) {
        const lack = need[i] - (stop(i) - t[i]);
        if (lack <= 0.01) continue;
        const later = i + 1 < n ? Math.min(lack / 2, t0[i + 1] + 2 - t[i + 1]) : 0, sooner = i ? Math.min(lack / 2, t[i] - (t0[i] - 1)) : 0;
        if (later > 0) { t[i + 1] += later; moved += later; }
        if (sooner > 0) { t[i] -= sooner; moved += sooner; }
      }
      if (moved < 0.01) break;
    }
    for (let i = 1; i < n; i++) if (t[i] < t[i - 1] + 0.05) t[i] = t[i - 1] + 0.05;
    return C.map((c, i) => [t[i]].concat(c.slice(1)));
  };
  // CAP_LAST_702 (M-026, הסריקה הכללית): לכתובית האחרונה אין אחריה ממי לשאול זמן, וההליכה נגמרה באמצע קריאתה (השילוח, הפרה, עולת העוף, המנחות). כשחסר לה, המבט האחרון עומד במקומו עוד כמה
  // שחסר, עד חמש שניות כתובות. caps - אחרי tm_capRead. מחזיר את המפתחות, עם מפתח נוסף בסוף במקרה הצורך
  const tm_capHold = (keys, caps, slow) => {
    const n = (caps || []).length, e = keys[keys.length - 1];
    if (!n || !e) return keys;
    const w = String(caps[n - 1][1] || "").split(/[\s—–]+/).filter((x) => /[א-ת0-9]/.test(x)).length;
    const lack = w ? (w / 3 + 0.3) / (slow || 1) - (e[0] + 0.4 - caps[n - 1][0]) : 0;
    return lack > 0.3 ? keys.concat([[e[0] + Math.min(5, lack)].concat(e.slice(1))]) : keys;
  };
