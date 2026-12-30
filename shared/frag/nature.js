  // NATURE_702 (יוני, 27.12.2026: ״מה אתה יכול לשפר את התוסף מבחינה ויזואלית וכן שהכל יהיה טבעי ואמיתי יותר... רק שלא יפגע במהירות ובאיכות הצפיה״; ״70 - הכל
  // חוץ מ70.9״): מראה טבעי בלי גוף ובלי משולש נוסף. שלושה דברים, בכמה שורות שנוספות פעם אחת לכל החומרים המוארים (85-hq.js patch - שם גם שורות הצל הרך):
  //  - גוון שמשתנה לאט על פני הכותל או הרצפה (גלים רחבים לפי המקום בעולם) - שובר את החזרה של דוגמת האבנים;
  //  - צל מגע (צל בלבד, בלי לכלוך ובלי בלאי - ״אבני היכל ועזרות שנפגמו או שנגממו פסולין״, רמב״ם בית הבחירה א, טו) בתחתית הכתלים, ועל הרצפה לאורך הכתלים (הפונקציה tmGround של כל בית יודעת איפה הרצפה ואיפה הכתלים הגדולים);
  //  - החוזק לכל חומר: material.userData.tmNat = [גוון, צל מגע, (שמור), אור השמים בצל]. חומר בלי tmNat - כמו שהיה, אותם פיקסלים
  // GROUND_EDGE_702: הגבולות שבין הרצפות שב־tmGround נופלים בדיוק על פני כתלים (82.5, 96), ושם הצל התחלף מפיקסל לפיקסל ונראה כרשת נקודות. לכן נשאלת הנקודה שלפני הכותל, 0.04 אמה אל צד הצופה
  // userData עובר בהעתקת חומר (clone), ולכן גם כותל שנמוג או נחתך נשאר באותו מראה
  const NAT_VERT = "\n\t{ vec4 tmP4 = vec4( transformed, 1.0 );\n\t#ifdef USE_INSTANCING\n\ttmP4 = instanceMatrix * tmP4;\n\t#endif\n\tvTmW = ( modelMatrix * tmP4 ).xyz; }\n";
  // tmGround (של כל בית) מחזירה: x - צל המגע (0 עד 1); y - כמה מן השמים מוסתר לרצפה שליד כותל גבוה (0 עד 0.6), והוא מחליש רק את אור הסביבה
  const NAT_FRAG = `
	float tmSkyL = 0.0;
	{   // (בלי תנאי על tmNat: כשהחוזק אפס כל הכפלים הם 1, ואותה תמונה; והתוכנית נכונה מהר יותר - FAST_800)
		vec3 tmN3 = cross( dFdx( vTmW ), dFdy( vTmW ) ); tmN3 /= length( tmN3 ) + 1e-9;
		float tmUp = abs( tmN3.y );
		float tmA = sin( vTmW.x * 0.071 + 1.9 * sin( vTmW.y * 0.113 + 0.7 ) + vTmW.z * 0.053 ) * sin( vTmW.z * 0.067 - 1.7 * sin( vTmW.x * 0.047 + 2.1 ) + vTmW.y * 0.09 );
		float tmB = sin( vTmW.x * 0.31 + vTmW.y * 0.43 + 2.3 * sin( vTmW.z * 0.23 ) ) * sin( vTmW.z * 0.37 - vTmW.y * 0.29 + 1.7 * sin( vTmW.x * 0.19 ) );
		vec2 tmG = tmGround( vTmW + vec3( tmN3.x, 0.0, tmN3.z ) * 0.04, tmUp );
		diffuseColor.rgb *= 1.0 + tmNat.x * ( 0.62 * tmA + 0.38 * tmB );
		diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.02, 1.0, 0.95 ), clamp( tmA + 0.4 * tmB, 0.0, 1.0 ) * min( 1.0, tmNat.x * 8.0 ) );
		diffuseColor.rgb *= 1.0 - tmNat.y * clamp( tmG.x, 0.0, 1.0 );
		tmSkyL = tmG.y * step( 0.001, tmNat.y );
	}`;
  // החוזק לכל אחד מחומרי הבסיס של הבית. NATURE_SOURCES_702 (יוני, 27.12.2026: ״לא לגעת
  // במזבח״; ״תראה רגע עוד דברים שאסור לגעת בהם מבחינת מקורות״): אבן המזבח, השיש הלבן והסיד אינם כאן בכוונה - המזבח וההיכל מסוידים לבן (מידות ג, ד: ״ומלבנים
  // אותן... וההיכל, פעם אחת, בפסח״)
  function nat_tune(M, extra) {
    const T = Object.assign({ stone: [0.10, 0.55, 0, 2.4], kotel: [0.10, 0.55, 0, 2.4], stoneWorn: [0.10, 0.55, 0, 2.4], stoneLight: [0.09, 0.5, 0, 2.2], stoneSmooth: [0.06, 0.42, 0, 1.6], pave: [0.08, 0.5, 0, 1.6], paveFine: [0.07, 0.5, 0, 1.6], ground: [0.12, 0], cedar: [0.08, 0.3], almug: [0.08, 0.3] }, extra || {});
    for (const k in T) if (M[k]) M[k].userData.tmNat = T[k];
  }
  // רצפת אבן טבעית: שורות ברוחב משתנה, ובכל שורה אבנים באורך משתנה, כל אחת בגוון שלה (בלי נימים: מקרוב הם נראו כסדקים). מחזורי לשני הכיוונים.
  // האבנים שלמות וישרות, בלי סדק ובלי פגימה: ״ומרצפין את כל העזרה באבנים יקרות... הואיל ונתקלקלה פסולה״ (רמב״ם בית הבחירה א, י); ״וכן אבני ההיכל והעזרות שלמות היו״ (שם א, יד)
  // rows - מספר השורות באריח; pal - גוני האבן; joint - צבע המישק
  function nat_paveLayout(s, rows, seed) {
    const H = [], R = []; let t = 0;
    for (let i = 0; i < rows; i++) { const h = 0.72 + 0.62 * hash(i * 7.3 + seed); H.push(h); t += h; }
    let y = 0;
    for (let i = 0; i < rows; i++) {
      const h = (H[i] / t) * s, W = []; let q = 0;
      for (let k = 0; q < s * 0.93; k++) { const w = h * (0.95 + 1.25 * hash(i * 31.7 + k * 5.9 + seed)); W.push(w); q += w; }
      let x = hash(i * 3.1 + seed) * s; const f = s / q;
      W.forEach((w, k) => { R.push({ x, y, w: w * f, h, id: i * 97 + k * 13 + seed }); x = (x + w * f) % s; });
      y += h;
    }
    return R;
  }
  function nat_paveDraw(rows, seed, pal, joint) {
    return (c, s) => {
      c.fillStyle = joint; c.fillRect(0, 0, s, s);
      const P = pal.map(hex2rgb), g0 = s / 1024;
      for (const R of nat_paveLayout(s, rows, seed)) for (const dx of [0, -s]) {
        const X = R.x + dx; if (X + R.w < 0 || X > s) continue;
        const r = (k) => hash(R.id * 1.37 + k * 9.1), a = P[Math.floor(r(1) * P.length)], b = P[Math.floor(r(2) * P.length)], base = mix(mix(a, b, r(3) * 0.6), r(4) > 0.5 ? [255, 250, 238] : [96, 82, 62], 0.03 + 0.10 * r(5));
        const j = 1.5 * g0, x0 = X + j, y0 = R.y + j, w = R.w - 2 * j, h = R.h - 2 * j;
        c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
        c.fillStyle = css(base); c.fillRect(X, R.y, R.w, R.h);
        const ed = c.createLinearGradient(x0, y0, x0 + w * 0.2, y0 + h); ed.addColorStop(0, "rgba(255,252,242,0.13)"); ed.addColorStop(0.5, "rgba(255,252,242,0)"); ed.addColorStop(1, "rgba(70,56,36,0.13)"); c.fillStyle = ed; c.fillRect(X, R.y, R.w, R.h);
        for (let k = 0; k < 7; k++) { const px = x0 + r(20 + k) * w, py = y0 + r(30 + k) * h, rr = (0.10 + 0.24 * r(40 + k)) * Math.min(w, h), G = c.createRadialGradient(px, py, 0, px, py, rr); const d = r(50 + k) > 0.5; G.addColorStop(0, d ? "rgba(92,76,50,0.085)" : "rgba(255,250,236,0.10)"); G.addColorStop(1, "rgba(128,110,80,0)"); c.fillStyle = G; c.fillRect(px - rr, py - rr, 2 * rr, 2 * rr); }
        for (let k = 0; k < 26; k++) { c.fillStyle = r(60 + k) > 0.45 ? "rgba(88,72,48,0.16)" : "rgba(255,252,244,0.18)"; const e = (0.5 + 1.1 * r(90 + k)) * g0; c.fillRect(x0 + r(120 + k) * w, y0 + r(150 + k) * h, e, e); }
        c.restore();
      }
    };
  }
  function nat_paveBump(rows, seed) {
    return (c, s) => {
      c.fillStyle = "#2c2c2c"; c.fillRect(0, 0, s, s); const g0 = s / 1024;
      for (const R of nat_paveLayout(s, rows, seed)) for (const dx of [0, -s]) {
        const X = R.x + dx; if (X + R.w < 0 || X > s) continue; const v = Math.round(168 + 40 * hash(R.id * 2.9)), j = 1.4 * g0;
        const G = c.createLinearGradient(X, R.y, X + R.w * (hash(R.id) - 0.3), R.y + R.h); G.addColorStop(0, `rgb(${v},${v},${v})`); G.addColorStop(1, `rgb(${v - 16},${v - 16},${v - 16})`); c.fillStyle = G; c.fillRect(X + j, R.y + j, R.w - 2 * j, R.h - 2 * j);
      }
    };
  }
  // שיש טבעי, בציור קווים (מהיר, חד, ומחזורי לשני הכיוונים): רקע בהיר ועליו עננות רכה, ועורקים דקים ואלכסוניים, שמתעבים, מסתעפים ונמוגים.
  // כתצלומי השיש שבחזית הדגם; עד כאן קווים שיורדים כולם מלמעלה למטה. o: base, vein [r,g,b], cloud [כהה, בהיר], n, ang, w (עובי), a (חוזק), seed
  function nat_marble(o) {
    return (c, s) => {
      const r = (k) => hash(k * 1.7131 + o.seed * 31.73), V = o.vein, g0 = s / 1024;
      c.fillStyle = o.base; c.fillRect(0, 0, s, s);
      const tile = (x0, y0, x1, y1, f) => { for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) if (x1 + ox > 0 && x0 + ox < s && y1 + oy > 0 && y0 + oy < s) { c.save(); c.translate(ox, oy); f(); c.restore(); } };
      for (let i = 0; i < 60; i++) {   // עננות
        const x = r(i) * s, y = r(i + 500) * s, R = (0.05 + 0.15 * r(i + 900)) * s, K = o.cloud[r(i + 1300) > 0.5 ? 1 : 0], q = 1.8 + r(i + 1500);
        tile(x - R * q, y - R * q, x + R * q, y + R * q, () => { c.translate(x, y); c.rotate(o.ang); c.scale(q, 1); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${K[0]},${K[1]},${K[2]},${K[3]})`); g.addColorStop(1, `rgba(${K[0]},${K[1]},${K[2]},0)`); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); });
      }
      const vein = (x, y, a, L, w, al, id, depth) => {
        const st = 9 * g0, K = Math.max(4, Math.round(L / st)), P = [[x, y]], kids = []; let x0 = x, y0 = y, x1 = x, y1 = y;
        for (let k = 0; k < K; k++) {
          a += (r(id * 131 + k * 17) - 0.5) * 0.62 + (o.ang - a) * 0.10; const j = (r(id * 57 + k * 29) - 0.5) * 2.4 * g0;
          x += Math.cos(a) * st - Math.sin(a) * j; y += Math.sin(a) * st + Math.cos(a) * j; P.push([x, y]);
          x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
          if (depth < 2 && r(id * 71 + k * 41) > 0.93) kids.push([x, y, a + (r(id * 19 + k) > 0.5 ? 1 : -1) * (0.35 + 0.4 * r(id + k * 3)), L * 0.45 * (1 - k / K)]);
        }
        tile(x0 - 8, y0 - 8, x1 + 8, y1 + 8, () => {
          c.lineCap = "round";
          for (const [ww, aa] of [[5.5, 0.16], [1, 1]]) for (let k = 0; k < K; k++) {
            const t = (k + 0.5) / K, f = Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.04)) * (0.55 + 0.45 * r(id * 7 + k * 0.37)), W = w * g0 * ww * (0.5 + 0.8 * r(id * 23 + (k >> 2)));
            if (f <= 0.02) continue; c.strokeStyle = `rgba(${V[0]},${V[1]},${V[2]},${(al * aa * f).toFixed(3)})`; c.lineWidth = Math.max(0.35, W); c.beginPath(); c.moveTo(P[k][0], P[k][1]); c.lineTo(P[k + 1][0], P[k + 1][1]); c.stroke();
          }
        });
        kids.forEach((q, i) => vein(q[0], q[1], q[2], q[3], w * 0.6, al * 0.75, id * 3 + i + 7, depth + 1));
      };
      for (let i = 0; i < o.n; i++) vein(r(i + 2000) * s, r(i + 2500) * s, o.ang + (r(i + 3000) - 0.5) * 0.8, (0.08 + 0.34 * r(i + 3500)) * s, o.w * (0.35 + 1.6 * Math.pow(r(i + 4000), 4)), o.a * (0.35 + 0.65 * r(i + 4500)), i + 1, 0);
    };
  }
  // הקרקע שסביב ההר (70.8): חומר אחד לשני הבתים. HORIZON_503 - מ־1900 אמה ממרכז הקרקע ועד קצה (2600) הצבע עובר לצבע האובך, והקצה נבלע באופק; ומעתה גם
  // גוני אדמה, סלע ועשב לפי הגובה, השיפוע ודגימה רחבה של המרקם עצמו, וקווי טרסות של אבן במדרונות (בחירת מודל - נוף הרי ירושלים). אין גוף נוסף
  function nat_ground(tm, CX, CZ) {
    tm.onBeforeCompile = (sh) => {
      sh.uniforms.tmEdgeC = { value: new Vector2(CX, CZ) };
      sh.vertexShader = "varying vec3 vTmWP;\n" + sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n vTmWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      const NOISE = `float tmH2( vec2 p ) { vec3 q = fract( p.xyx * vec3( 0.1031, 0.1030, 0.0973 ) ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float tmVN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( tmH2( i ), tmH2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( tmH2( i + vec2( 0.0, 1.0 ) ), tmH2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
`;
      sh.fragmentShader = "varying vec3 vTmWP;\nuniform vec2 tmEdgeC;\n" + NOISE + sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
	{
		vec3 tmN3 = cross( dFdx( vTmWP ), dFdy( vTmWP ) );
		float tmSl = 1.0 - abs( tmN3.y ) / ( length( tmN3 ) + 1e-9 );
		vec2 tmP = vTmWP.xz;
		float tmL1 = tmVN( tmP * 0.0065 + 3.0 ), tmL2 = tmVN( tmP * 0.031 + 11.0 ), tmL4 = tmVN( tmP * 0.17 );
		float tmV = smoothstep( 0.34, 0.72, tmL1 * 0.55 + tmL2 * 0.33 + tmL4 * 0.12 );
		vec3 tmG1 = mix( vec3( 1.00, 0.88, 0.80 ), vec3( 0.55, 0.62, 0.46 ), tmV * 0.9 );
		tmG1 = mix( tmG1, vec3( 1.20, 1.15, 1.16 ), max( smoothstep( 0.012, 0.06, tmSl ), 0.55 * smoothstep( 0.62, 0.80, tmVN( tmP * 0.052 + 40.0 ) ) ) * ( 0.25 + 0.5 * ( 1.0 - tmV ) ) );
		tmG1 *= 0.90 + 0.20 * tmL4;
		float tmH = vTmWP.y / 4.6 + 0.35 * sin( vTmWP.x * 0.021 ) + 0.3 * sin( vTmWP.z * 0.017 ), tmF = fract( tmH ), tmW = fwidth( tmH );
		float tmT = smoothstep( 0.004, 0.02, tmSl ) * ( 1.0 - smoothstep( 0.18, 0.55, tmW ) ) * smoothstep( 0.42, 0.60, tmVN( tmP * 0.024 + 70.0 ) ) * smoothstep( 740.0, 860.0, vTmWP.x );   /* (רק מעבר לקדרון: ״ואינה נזרעת ואינה נחרשת״) */
		float tmW1 = tmT * smoothstep( 0.0, 0.02 + tmW, tmF ) * ( 1.0 - smoothstep( 0.075, 0.095 + tmW, tmF ) ), tmW2 = tmT * smoothstep( 0.09, 0.11 + tmW, tmF ) * ( 1.0 - smoothstep( 0.13, 0.19 + tmW, tmF ) );
		tmG1 = mix( tmG1, vec3( 1.22, 1.17, 1.16 ) * ( 0.62 + 0.55 * tmVN( vec2( ( tmP.x + tmP.y ) * 1.1, vTmWP.y * 2.6 ) ) ), 0.75 * tmW1 ) * ( 1.0 - 0.30 * tmW2 );   // כותל טרסה נמוך, אבן על אבן, וצל תחתיו
		diffuseColor.rgb *= tmG1;
	}`).replace("#include <fog_fragment>", "#include <fog_fragment>\n#ifdef USE_FOG\n gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(1900.0, 2560.0, length(vTmWP.xz - tmEdgeC)));\n#endif");
    };
    tm.customProgramCacheKey = () => "tmGround702";
    return tm;
  }
  // עץ זית טבעי (OLIVE_REAL_702; יוני, 27.12.2026: ״את העצים לא עשית אמיתיים״). העלים: אשכול ענפונים מצויר על רקע שקוף - עלים צרים ומחודדים, זוגות זוגות, ירוק
  // כהה מלמעלה וכסוף מלמטה. העץ הקרוב: גזע של ארבעה גדילים מפותלים שמתפצלים לענפים, וכתר של עשרות אשכולות כאלה. הרחוק: תמונה מצוירת של אותו עץ
  function nat_leaves(s) {
    const cv = document.createElement("canvas"); cv.width = cv.height = s; const c = cv.getContext("2d"), r = (k) => hash(k * 1.917 + 77.7);
    const PAL = [["#3c4a28", "#5d6d40", "#48572f"], ["#4f5e36", "#7d8c5a", "#5f6f43"], ["#8a9574", "#bcc5a8", "#a0aa88"], ["#323e21", "#4c5a35", "#3b4828"], ["#66744a", "#98a577", "#76855a"]];
    const leaf = (x, y, a, L, w, K) => { c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -w, 0, w); g.addColorStop(0, K[0]); g.addColorStop(0.46, K[1]); g.addColorStop(0.54, K[2]); g.addColorStop(1, K[0]); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.38, -w * 1.5, L, 0); c.quadraticCurveTo(L * 0.38, w * 1.5, 0, 0); c.fill(); c.restore(); };
    for (let t = 0; t < 34; t++) {
      let a = r(t) * 6.283, x = s / 2 + (r(t + 50) - 0.5) * s * 0.30, y = s / 2 + (r(t + 90) - 0.5) * s * 0.30; const L = s * (0.17 + 0.17 * r(t + 130)), n = 10, st = L / n;
      for (let k = 0; k < n; k++) {
        a += (r(t * 17 + k) - 0.5) * 0.4; const x2 = x + Math.cos(a) * st, y2 = y + Math.sin(a) * st;
        c.strokeStyle = "#5f553c"; c.lineWidth = (s / 512) * (2.6 - k * 0.18); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); x = x2; y = y2;
        for (const e of [-1, 1]) leaf(x, y, a + e * (0.5 + 0.6 * r(t * 7 + k * 3 + e)), s * (0.050 + 0.034 * r(t * 5 + k + e * 0.3)), s * 0.0082 * (0.8 + 0.5 * r(t + k * 9)), PAL[Math.floor(r(t * 3.3 + k * 1.9 + e) * 5)]);
      }
      leaf(x, y, a, s * 0.07, s * 0.0085, PAL[t % 5]);
    }
    return cv;
  }
  const NAT_CROWN = [
    [[0.1, 4.7, 0, 1.75], [2.0, 4.1, 0.5, 1.45], [-1.9, 4.2, 0.7, 1.5], [0.4, 3.9, -2.0, 1.4], [-0.5, 4.0, 2.0, 1.35], [1.1, 5.7, -0.7, 1.1], [-1.1, 5.6, 0.4, 1.05], [2.6, 3.4, -1.0, 0.95], [-2.5, 3.5, -0.8, 0.9]],
    [[-0.3, 4.9, 0.2, 1.6], [1.7, 4.6, -0.6, 1.5], [-1.9, 3.9, -0.6, 1.5], [0.2, 4.0, 1.9, 1.35], [-0.7, 3.8, -1.9, 1.25], [0.6, 5.9, 0.3, 1.1], [2.5, 3.7, 0.9, 1.05], [-2.3, 4.7, 0.9, 0.95]],
    [[0.3, 4.3, -0.2, 1.6], [2.1, 3.9, -0.4, 1.35], [-1.6, 4.5, 0.2, 1.6], [0.3, 4.4, 1.8, 1.3], [0.5, 3.7, -2.1, 1.3], [-0.6, 5.6, -0.4, 1.15], [1.4, 5.1, 0.9, 1.05], [-2.6, 3.6, 0.9, 1.05], [2.7, 4.5, 0.8, 0.8]]];
  function nat_limb(P, R0, R1, seed, rad) {   // ענף או גדיל: צינור שעוביו משתנה, ופניו מחורצים. P - נקודות
    const C = new CatmullRomCurve3(P.map((q) => new Vector3(q[0], q[1], q[2]))), n = Math.max(6, P.length * 3), pos = [], col = [], idx = [], fr = C.computeFrenetFrames(n, false);
    for (let i = 0; i <= n; i++) { const t = i / n, q = C.getPoint(t), R = R0 + (R1 - R0) * Math.pow(t, 0.75) + R0 * 0.55 * Math.pow(1 - t, 7); for (let j = 0; j <= rad; j++) { const a = (j / rad) * Math.PI * 2, k = 0.78 + 0.44 * hash((j % rad) * 5.3 + Math.round(i * 0.5) * 1.7 + seed), e = Math.cos(a), f = Math.sin(a), N = fr.normals[i], B = fr.binormals[i]; pos.push(q.x + (N.x * e + B.x * f) * R * k, q.y + (N.y * e + B.y * f) * R * k, q.z + (N.z * e + B.z * f) * R * k); const b = (0.55 + 0.75 * (k - 0.78) / 0.44) * (0.85 + 0.3 * hash(i * 2.7 + j + seed)); col.push(0.34 * b, 0.28 * b, 0.20 * b); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + 1, c = a + rad + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("color", new Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function nat_olive(q) {   // ← { bark, leaf } - שני גופים לכל צורה
    const r = (k) => hash(k * 2.317 + q * 41.7), CR = NAT_CROWN[q - 1], tw = q === 2 ? -1 : 1, L = [];
    for (let k = 0; k < 4; k++) { const a0 = k * 1.571 + r(k), B = CR[k], P = []; for (let i = 0; i <= 4; i++) { const t = i / 4, a = a0 + tw * t * 2.0, rr = 0.52 * (1 - 0.35 * t) + 0.35 * Math.pow(1 - t, 3); P.push([Math.cos(a) * rr + 0.25 * Math.sin(t * 3 + q), t * 2.6 - 0.9, Math.sin(a) * rr]); } P.push([B[0] * 0.55 + 0.15 * r(k + 9), 3.0, B[2] * 0.55], [B[0] * 0.95, B[1] * 0.97, B[2] * 0.95]); L.push(nat_limb(P, 0.46, 0.09, k * 3 + q, 7)); }
    for (let k = 4; k < CR.length; k++) { const B = CR[k], F = CR[k % 4]; L.push(nat_limb([[F[0] * 0.5, 2.8, F[2] * 0.5], [(F[0] + B[0]) * 0.45, 3.4, (F[2] + B[2]) * 0.45], [B[0], B[1], B[2]]], 0.15, 0.05, k + q * 7, 5)); }
    const pos = [], nor = [], uv = [], col = [], idx = [], up = new Vector3(0, 1, 0), n = new Vector3(), u = new Vector3(), w = new Vector3(), p = new Vector3(), m = new Vector3();
    CR.forEach(([x, y, z, R], b) => { const cnt = Math.round(11 * R); for (let i = 0; i < cnt; i++) {
      const e = 1 - (2 * (i + 0.5)) / cnt, a = i * 2.399 + b * 1.3 + r(b * 20 + i), h = Math.sqrt(1 - e * e); m.set(Math.cos(a) * h, e, Math.sin(a) * h); p.set(x + m.x * R * 0.82, y + m.y * R * 0.66, z + m.z * R * 0.82); if (e < -0.55) continue;
      n.copy(m).add(w.set(r(b * 50 + i) - 0.5, r(b * 60 + i) - 0.3, r(b * 70 + i) - 0.5).multiplyScalar(1.5)).normalize(); u.crossVectors(up, n); if (u.lengthSq() < 1e-4) u.set(1, 0, 0); u.normalize(); w.crossVectors(n, u); const ro = r(b * 80 + i) * 6.283, cs = Math.cos(ro), sn = Math.sin(ro), S = (0.95 + 0.4 * r(b * 90 + i)) * (0.75 + 0.3 * R);
      const N = m.clone().multiplyScalar(0.8).add(new Vector3(x * 0.16, 0.55, z * 0.16)).normalize(), T = Math.max(0, Math.min(1, (p.y - 2.6) / 3.8)), br = 0.78 + 0.72 * T + 0.2 * (r(b * 95 + i) - 0.5), k0 = pos.length / 3;
      for (const [cu, cv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const A = (cu * cs - cv * sn) * S, B = (cu * sn + cv * cs) * S; pos.push(p.x + u.x * A + w.x * B, p.y + u.y * A + w.y * B, p.z + u.z * A + w.z * B); nor.push(N.x, N.y, N.z); uv.push((cu + 1) / 2, (cv + 1) / 2); col.push(br, br, br * 0.96); }
      idx.push(k0, k0 + 1, k0 + 2, k0, k0 + 2, k0 + 3, k0 + 2, k0 + 1, k0, k0 + 3, k0 + 2, k0);
    } });
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setAttribute("color", new Float32BufferAttribute(col, 3)); g.setIndex(idx);
    return { bark: mergeGeometries(L), leaf: g };
  }
  function nat_oliveArt(lv) {   // שלוש תמונות של העץ, זו לצד זו: גזע וענפים בקווים, ועליהם אשכולות העלים מן האחורי אל הקדמי, כהה למטה ובהיר למעלה
    const W = 256, H = 256, cv = document.createElement("canvas"); cv.width = W * 3; cv.height = H; const c = cv.getContext("2d"), sc = 30, X = (x) => W / 2 + x * sc, Y = (y) => H - 6 - (y + 0.3) * sc;
    const tn = [0.42, 0.62, 0.82, 1.0].map((k) => { const q = document.createElement("canvas"); q.width = q.height = 128; const d = q.getContext("2d"); d.drawImage(lv, 0, 0, 128, 128); d.globalCompositeOperation = "source-atop"; d.fillStyle = `rgba(18,24,10,${(1 - k) * 0.9})`; d.fillRect(0, 0, 128, 128); return q; });
    for (let q = 0; q < 3; q++) {
      const CR = NAT_CROWN[q], r = (k) => hash(k * 1.77 + q * 19.1); c.save(); c.beginPath(); c.rect(q * W, 0, W, H); c.clip(); c.translate(q * W, 0);
      const limb = (x0, y0, x1, y1, x2, y2, w0, w1) => { let px = x0, py = y0; for (let i = 1; i <= 12; i++) { const t = i / 12, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t, x = a * x0 + b * x1 + d * x2, y = a * y0 + b * y1 + d * y2, w = w0 + (w1 - w0) * t; for (const [ox, K] of [[0, "#3f3829"], [w * 0.18, "#6f654c"], [w * 0.30, "#8b8064"]]) { c.strokeStyle = K; c.lineWidth = Math.max(0.6, w * (ox ? 0.32 : 1)); c.lineCap = "round"; c.beginPath(); c.moveTo(X(px) + ox, Y(py)); c.lineTo(X(x) + ox, Y(y)); c.stroke(); } px = x; py = y; } };
      CR.forEach((B, k) => limb((k % 4 - 1.5) * 0.3, -0.3, (k % 2 ? 0.5 : -0.4) * (1 + k * 0.05), 1.7, B[0] * 0.9, B[1], k < 4 ? 17 : 6, 2.5));
      const K = []; CR.forEach(([x, y, z, R], b) => { const m = Math.round(20 * R); for (let i = 0; i < m; i++) { const e = 1 - (2 * (i + 0.5)) / m, a = i * 2.399 + b, h = Math.sqrt(1 - e * e); K.push([x + Math.cos(a) * h * R * 0.85, y + e * R * 0.68, z + Math.sin(a) * h * R * 0.85, e, b * 40 + i]); } });
      K.sort((a, b) => a[2] - b[2]); const zz = K.length;
      K.forEach(([x, y, z, e, id], i) => { const lit = Math.max(0, Math.min(3, Math.round(0.9 + 1.5 * e + 0.55 * (y - 4.2) + 0.9 * (i / zz) + 0.8 * (r(id) - 0.5) + 0.25 * x))), S = sc * (1.35 + 0.7 * r(id + 3)); c.save(); c.translate(X(x), Y(y)); c.rotate(r(id + 7) * 6.283); c.drawImage(tn[lit], -S / 2, -S / 2, S, S); c.restore(); });
      c.restore();
    }
    return cv;
  }
  function nat_farTree() {   // שני לוחות מוצלבים לכל אחת משלוש התמונות (הנורמל כלפי מעלה: מואר כמו הקרקע שסביבו)
    return [0, 1, 2].map((q) => { const w = 256 / 30 / 2, y0 = -0.3 - 6 / 30, y1 = y0 + 256 / 30, P = [], U = [], N = [], I = []; for (const a of [0.3, 0.3 + Math.PI / 2]) { const k = P.length / 3, x = Math.cos(a) * w, z = Math.sin(a) * w; P.push(-x, y0, -z, x, y0, z, x, y1, z, -x, y1, -z); U.push(q / 3, 0, (q + 1) / 3, 0, (q + 1) / 3, 1, q / 3, 1); for (let i = 0; i < 4; i++) N.push(0.2, 0.96, 0.2); I.push(k, k + 1, k + 2, k, k + 2, k + 3, k + 2, k + 1, k, k + 3, k + 2, k); } const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); return g; });
  }
  // עצי הזית שבמדרונות (70.8): עותקים של כמה גופים (InstancedMesh - עשרה ציורים לכל העצים), כתם צל מתחת לכל עץ, בלי בחירה בלחיצה. נבנים אחרי הטעינה, ולא מאריכים אותה. שום עץ בתוך הר הבית
  // ולא סמוך לכתליו (״לא תטע לך אשרה כל עץ אצל מזבח״ - ואין כאן עץ בהר כלל), ושום עץ על מה שנבנה מחוץ להר: כל קודקוד של גוף שמחוץ להר מסומן ברשת
  // של 10 אמות, וגם הדרכים שב־keep. הצורה והמקומות - בחירת מודל. o = { scene, H(x,z), rect [x0,x1,z0,z1], C [x,z], keep [[x0,x1,z0,z1]...], n, seed, skip(o) }
  function nat_grove(o) {
    const SZ = 3600, N = 360, cell = SZ / N, gx = o.C[0] - SZ / 2, gz = o.C[1] - SZ / 2, mask = new Uint8Array(N * N), v = new Vector3(), mm = new Matrix4(), [X0, X1, Z0, Z1] = o.rect;
    const mark = (x, z, r) => { const i0 = Math.floor((x - gx) / cell), j0 = Math.floor((z - gz) / cell); for (let i = i0 - r; i <= i0 + r; i++) for (let j = j0 - r; j <= j0 + r; j++) if (i >= 0 && j >= 0 && i < N && j < N) mask[j * N + i] = 1; };
    const outM = (x, z) => x < X0 - 12 || x > X1 + 12 || z < Z0 - 12 || z > Z1 + 12;
    o.scene.updateMatrixWorld(true);
    o.scene.traverse((q) => {
      if (!q.isMesh || !q.geometry || !q.geometry.attributes.position || (o.skip && o.skip(q))) return;
      const g = q.geometry, p = g.attributes.position; if (!g.boundingSphere) g.computeBoundingSphere(); const S = g.boundingSphere; if (!S || !(S.radius < 1500)) return;
      if (q.isInstancedMesh) { for (let i = 0; i < q.count; i++) { q.getMatrixAt(i, mm); v.copy(S.center).applyMatrix4(mm).applyMatrix4(q.matrixWorld); if (outM(v.x, v.z)) mark(v.x, v.z, 1); } return; }
      v.copy(S.center).applyMatrix4(q.matrixWorld); const R = S.radius * q.matrixWorld.getMaxScaleOnAxis(); if (!outM(v.x - R, v.z) && !outM(v.x + R, v.z) && !outM(v.x, v.z - R) && !outM(v.x, v.z + R)) return;
      const ix = g.index, n = ix ? ix.count : p.count, a = [0, 0, 0, 0, 0, 0];
      for (let i = 0; i + 2 < n; i += 3) {   // כל משולש שמחוץ להר: הריבוע שהוא תופס
        let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(q.matrixWorld); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); z0 = Math.min(z0, v.z); z1 = Math.max(z1, v.z); }
        if (!(outM(x0, z0) || outM(x1, z1) || outM(x0, z1) || outM(x1, z0)) || x1 - x0 > 900 || z1 - z0 > 900) continue;
        for (let x = x0; x <= x1 + cell; x += cell) for (let z = z0; z <= z1 + cell; z += cell) mark(Math.min(x, x1), Math.min(z, z1), 1);
      }
      void a;
    });
    const M4 = new Matrix4(), Q = new Quaternion(), UP = new Vector3(0, 1, 0), S3 = new Vector3(), spots = [], col = new Color(), rnd = (() => { let q = o.seed || 702; return () => { q = (q * 16807) % 2147483647; return (q - 1) / 2147483646; }; })();
    const inK = (x, z) => (o.keep || []).some(([a, b, c, d]) => x > a && x < b && z > c && z < d);
    // NATURE_SOURCES_702: ירושלים - ״ואין נוטעין בה גנות ופרדסים. ואינה נזרעת ואינה נחרשת... ואין מקימין בה אילנות חוץ מגנת ורדים״ (רמב״ם בית הבחירה ז, יד;
    // בבא קמא פב:). לכן עצים ושיחים רק ב־o.wild(x, z) - מזרחה, מעבר לקדרון, מחצי הר הזיתים ומעלה (״שני ביצעין היו בהר המשחה... תחתונה נתקדשה בכל אלו״, שבועות טז.)
    for (let t = 0; t < 90000 && spots.length < (o.n || 1500); t++) {
      const x = gx + rnd() * SZ, z = gz + rnd() * SZ, d = Math.hypot(Math.max(X0 - x, x - X1, 0), Math.max(Z0 - z, z - Z1, 0)); if (d < 78 || !o.wild(x, z)) { rnd(); continue; }
      const dn = 0.5 + 0.5 * Math.sin(x * 0.0113 + 2.1 * Math.sin(z * 0.0071)) * Math.sin(z * 0.0127 + 1.7 * Math.sin(x * 0.0083)); if (rnd() > dn * dn * 1.7 * Math.min(1, 900 / (d + 120))) continue;   // חורשות, ויותר בקרוב
      const i = Math.floor((x - gx) / cell), j = Math.floor((z - gz) / cell); if (mask[j * N + i] || inK(x, z)) continue; mask[j * N + i] = 1;
      spots.push([x, o.H(x, z), z, d]);
    }
    const lv = nat_leaves(512), tx = (cv) => { const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
    const mBark = new MeshLambertMaterial({ vertexColors: true }), mLeaf = new MeshLambertMaterial({ map: tx(lv), vertexColors: true, alphaTest: 0.30 }), pic = nat_oliveArt(lv), mFar = new MeshLambertMaterial({ map: tx(pic), alphaTest: 0.35 });
    const mShade = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d"), g = c.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, "rgba(26,22,12,0.85)"); g.addColorStop(0.55, "rgba(26,22,12,0.45)"); g.addColorStop(1, "rgba(26,22,12,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); return new MeshBasicMaterial({ map: tx(cv), transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); })();
    const G = new Group(), TR = [nat_olive(1), nat_olive(2), nat_olive(3)], shG = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), farG = nat_farTree(); G.name = "oliveGrove"; G.userData.noWarp = true; G.count = spots.length;
    const Q2 = new Quaternion(), nn = new Vector3(), at = spots.map(([x, y, z, d], k) => ({ x, y, z, d, k: k % 3, s: 1.15 + 0.7 * rnd(), a: rnd() * 6.283, w: 0.9 + 0.3 * rnd(), h: 0.9 + 0.22 * rnd(), c: [0.86 + 0.26 * rnd(), 0.90 + 0.18 * rnd(), 0.84 + 0.26 * rnd()] }));
    const inst = (geo, mat, L, name, fn) => { if (!L.length) return; const im = new InstancedMesh(geo, mat, L.length); L.forEach((t, k) => fn(im, t, k)); im.name = name; im.castShadow = im.receiveShadow = false; im.userData.noPick = true; im.userData.noWarp = true; im.raycast = () => {}; im.computeBoundingSphere(); G.add(im); };
    const put = (tint) => (im, t, k) => { Q.setFromAxisAngle(UP, t.a); im.setMatrixAt(k, M4.compose(v.set(t.x, t.y - 0.25 * t.s, t.z), Q, S3.set(t.s * t.w, t.s * t.h, t.s * t.w))); if (tint) im.setColorAt(k, col.setRGB(t.c[0], t.c[1], t.c[2])); };
    for (let k = 0; k < 3; k++) { const L = at.filter((t) => t.d < 620 && t.k === k); inst(TR[k].bark, mBark, L, "olivesBark", put(false)); inst(TR[k].leaf, mLeaf, L, "olivesLeaf", put(true)); }
    for (let k = 0; k < 3; k++) inst(farG[k], mFar, at.filter((t) => t.d >= 620 && t.k === k), "olivesFar", put(true));
    // סלעי גיר ושיחים נמוכים בין העצים (ציור אחד לכל מין)
    const spotOf = (n, dMax, wild) => { const L = []; for (let t = 0; t < n * 14 && L.length < n; t++) { const a = rnd() * 6.283, side = rnd(), d = 40 + dMax * Math.pow(rnd(), 1.4), px = X0 + rnd() * (X1 - X0), pz = Z0 + rnd() * (Z1 - Z0), x = side < 0.25 ? X0 - d : side < 0.5 ? X1 + d : px + Math.cos(a) * 40, z = side < 0.5 ? pz + Math.sin(a) * 40 : side < 0.75 ? Z0 - d : Z1 + d, i = Math.floor((x - gx) / cell), j = Math.floor((z - gz) / cell); if (i < 0 || j < 0 || i >= N || j >= N || mask[j * N + i] || inK(x, z) || wild && !o.wild(x, z)) continue; L.push({ x, z, y: o.H(x, z), a, s: rnd() }); } return L; };
    // HILL_ROCK_702 (יוני, 28.12.2026: ״אני רוצה עוד!״): אבני גיר עם פאות, בשלוש צורות ובגוונים שונים, שקועות מעט בעפר (rock-kit.js; עד כאן ביצה לבנה וחלקה)
    { const RK = spotOf(900, 420, false), RM = tm_rockMat(0xffffff, { vertexColors: true }), TN = [[0.60, 0.545, 0.44], [0.52, 0.485, 0.41], [0.66, 0.60, 0.48], [0.47, 0.42, 0.33]];
      for (let q = 0; q < 3; q++) inst(tm_rockGeo(31 + q * 8, 2), RM, RK.filter((t, k) => k % 3 === q), "hillRocks", (im, t, k) => { Q.setFromAxisAngle(UP, t.a); const e = 0.35 + 1.5 * t.s * t.s, c = TN[Math.floor(t.a * 10) % 4], f = 0.82 + 0.3 * ((t.a * 7.3) % 1); im.setMatrixAt(k, M4.compose(v.set(t.x, t.y - 0.1 * e, t.z), Q, S3.set(e * 1.25, e * (0.62 + 0.3 * ((t.a * 3.7) % 1)), e))); im.setColorAt(k, col.setRGB(c[0] * f, c[1] * f, c[2] * f)); });
      const P = [], U = [], Nn = [], I = [], cl = []; for (const a of [0.2, 1.25, 2.3]) { const k = P.length / 3, x = Math.cos(a), z = Math.sin(a); P.push(-x, -0.35, -z, x, -0.35, z, x, 1.15, z, -x, 1.15, -z); U.push(0.1, 0.12, 0.9, 0.12, 0.9, 0.9, 0.1, 0.9); for (let i = 0; i < 4; i++) { Nn.push(0.2, 0.95, 0.2); const b = i < 2 ? 0.55 : 1.05; cl.push(b, b * 0.98, b * 0.85); } I.push(k, k + 1, k + 2, k, k + 2, k + 3, k + 2, k + 1, k, k + 3, k + 2, k); }
      const sg = new BufferGeometry(); sg.setAttribute("position", new Float32BufferAttribute(P, 3)); sg.setAttribute("normal", new Float32BufferAttribute(Nn, 3)); sg.setAttribute("uv", new Float32BufferAttribute(U, 2)); sg.setAttribute("color", new Float32BufferAttribute(cl, 3)); sg.setIndex(I);
      inst(sg, mLeaf, spotOf(700, 900, true), "hillShrubs", (im, t, k) => { Q.setFromAxisAngle(UP, t.a); const e = 0.7 + 0.9 * t.s; im.setMatrixAt(k, M4.compose(v.set(t.x, t.y, t.z), Q, S3.set(e, e * 0.8, e))); im.setColorAt(k, col.setRGB(0.95 + 0.4 * t.s, 0.95 + 0.2 * t.s, 0.75)); }); }
    inst(shG, mShade, at, "olivesShade", (im, t, k) => { const e = 2.5; nn.set(o.H(t.x - e, t.z) - o.H(t.x + e, t.z), 2 * e, o.H(t.x, t.z - e) - o.H(t.x, t.z + e)).normalize(); Q2.setFromUnitVectors(UP, nn); im.setMatrixAt(k, M4.compose(v.set(t.x - 0.9 * t.s, t.y + 0.06, t.z - 1.1 * t.s), Q2, S3.set(11.5 * t.s * t.w, 1, 11.5 * t.s * t.w))); });
    o.scene.add(G); return G;
  }
  // האדמה מקרוב: עפר, אבנים קטנות עם צל, ושיחי עשב (עד כאן groundDraw - עיגולים). מחזורי
  function nat_groundDraw(c, s) {
    const g0 = s / 1024, P = [[196, 178, 142], [176, 158, 120], [208, 194, 162], [158, 146, 104]]; c.fillStyle = "#bdaf8c"; c.fillRect(0, 0, s, s);
    const wrap = (x, y, R, f) => { for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) if (x + ox + R > 0 && x + ox - R < s && y + oy + R > 0 && y + oy - R < s) f(x + ox, y + oy); };
    for (let i = 0; i < 260; i++) { const x = hash(i * 3.1) * s, y = hash(i * 7.3) * s, R = (30 + 95 * hash(i * 1.9)) * g0, K = P[Math.floor(hash(i * 5.7) * 4)], a = 0.16 + 0.22 * hash(i * 9.1); wrap(x, y, R, (X, Y) => { const g = c.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(${K},${a})`); g.addColorStop(1, `rgba(${K},0)`); c.fillStyle = g; c.fillRect(X - R, Y - R, 2 * R, 2 * R); }); }
    for (let i = 0; i < 2600; i++) { const x = hash(i * 1.37 + 9) * s, y = hash(i * 2.71 + 9) * s, w = (0.8 + 3.4 * Math.pow(hash(i * 4.1), 3)) * g0, h = w * (0.55 + 0.4 * hash(i * 6.3)), t = 170 + 62 * hash(i * 8.9); wrap(x, y, w * 2, (X, Y) => { c.fillStyle = "rgba(70,56,34,0.34)"; c.fillRect(X - w * 0.7, Y - h * 0.3, w * 1.8, h * 1.5); c.fillStyle = `rgba(${t | 0},${t * 0.93 | 0},${t * 0.80 | 0},0.9)`; c.beginPath(); c.ellipse(X, Y, w, h, hash(i) * 3, 0, 7); c.fill(); }); }
    for (let i = 0; i < 520; i++) { const x = hash(i * 2.33 + 40) * s, y = hash(i * 5.17 + 40) * s, n = 4 + Math.floor(5 * hash(i * 3.9)), L = (3 + 6 * hash(i * 7.7)) * g0; wrap(x, y, L * 2, (X, Y) => { for (let k = 0; k < n; k++) { const a = hash(i * 11 + k) * 6.283; c.strokeStyle = hash(i + k * 3) > 0.4 ? "rgba(112,118,62,0.55)" : "rgba(168,154,88,0.6)"; c.lineWidth = 0.9 * g0; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * L, Y + Math.sin(a) * L); c.stroke(); } }); }
  }
  // ROUND_LAND_800: הקרקע מרובעת, ופינותיה (עד 3677 מן האמצע) נראו באופק כמצולע אפור מתחת לשמים, כי הטבעת שסביבה כבר נמוגה שם. עכשיו קצה הקרקע עגול: משולשים שכולם מעבר ל־R יוצאים, והטבעת ממשיכה משם
  function nat_roundEdge(geo, CX, CZ, R) {
    const I = geo.index.array, p = geo.attributes.position, far = (i) => Math.hypot(p.getX(i) - CX, p.getZ(i) - CZ) > (R || 2575), out = [];
    // LAND_CELLS_801 (31.12.2026): מסירים תאים שלמים בלבד (שני משולשים). חצי תא שבר את מפת התאים של ההולך (terrain-raycast.js), וכל קרן שלו עברה על כל שבעים וחמישה אלף המשולשים של הקרקע
    for (let i = 0; i + 5 < I.length; i += 6) { let all = true; for (let k = 0; k < 6 && all; k++) all = far(I[i + k]); if (!all) for (let k = 0; k < 6; k++) out.push(I[i + k]); }
    geo.setIndex(new BufferAttribute(I instanceof Uint32Array ? new Uint32Array(out) : new Uint16Array(out), 1));
  }
  // הטבעת שמעבר לקרקע (HORIZON_503) נמוגה אל השמים שבאופק: ציור השמים ממשיך גם מתחת לאופק באותו גוון, ולכן אין קו ביניהם
  function nat_ringFade(ring) {
    const p = ring.geometry.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { const q = Math.hypot(p.getX(i), p.getZ(i)); c[i * 4] = c[i * 4 + 1] = c[i * 4 + 2] = 1; c[i * 4 + 3] = q < 2600 ? 1 : Math.max(0, 1 - (q - 2600) / 2600); }
    ring.geometry.setAttribute("color", new BufferAttribute(c, 4)); Object.assign(ring.material, { vertexColors: true, transparent: true, depthWrite: false, toneMapped: false });
  }
