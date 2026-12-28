  // ===== SMOKE_SOFT_702 (C-015, הסריקה הכללית: עמוד העשן של המערכה ״נראה כמו מוט ולא כמו עשן״): הציור של עמוד העשן, לשני הבתים (40-altar.js, SMOKE_COLUMN_A2).
  // הישרות לא השתנתה - ״ולא נצחה הרוח את עמוד העשן״ (אבות ה, ה), ״ועשן המערכה, אפילו כל הרוחות שבעולם באות ומנשבות בו — אין מזיזות אותו ממקומו״ (יומא כא.): הציר קבוע ואינו
  // נוטה. עד כאן היו שוליו שני קווים ישרים וגוונו אחיד; עכשיו הוא עשוי תפיחות שעולות לאט (גדלות עם הגובה), שוליו נפתלים, צדו שמול השמש בהיר (uSun - הכיוון אליה)
  // והצד האחר כהה, ובמקומות הדלילים רואים דרכו. הצורה והגוון - בחירת מודל
  const tm_smokeVS = [
    "uniform float uH; uniform float uW0; uniform float uW1; uniform vec3 uSun; varying vec2 vUv; varying float vSun;",
    "void main(){",
    "  vUv = uv;",
    "  vec4 base = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);",
    "  vec3 toCam = cameraPosition - base.xyz; toCam.y = 0.0;",
    "  float L = length(toCam);",
    "  vec3 right = L > 1e-4 ? vec3(toCam.z, 0.0, -toCam.x) / L : vec3(1.0, 0.0, 0.0);",
    "  vSun = dot(right, uSun);",
    "  float w = mix(uW0, uW1, pow(uv.y, 0.9));",
    "  vec3 wp = base.xyz + right * (uv.x - 0.5) * w + vec3(0.0, uv.y * uH, 0.0);",
    "  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);",
    "}"
  ].join("\n");
  const tm_smokeFS = [
    "varying vec2 vUv; varying float vSun; uniform float uTime; uniform float uOp; uniform float uDay; uniform float uFire;",
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }",
    "float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);",
    "  return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y); }",
    "float fbm(vec2 p){ return noise(p)*0.5 + noise(p*2.03+3.1)*0.27 + noise(p*4.1+7.7)*0.15 + noise(p*8.3+1.9)*0.08; }",
    "void main(){",
    "  float x = vUv.x - 0.5, y = vUv.y;",
    "  float s = 26.0 * pow(y, 0.62) - uTime * 0.55;",                       // הגובה, בתפיחות: צפופות למטה, גדולות למעלה
    "  float edge = 0.16 + 0.42 * fbm(vec2(x < 0.0 ? 3.1 : 16.8, s * 1.35));",   // חצי הרוחב - כל צד לעצמו
    "  float n = fbm(vec2(x * 5.0 + 2.0, s * 1.9));",
    "  float n2 = fbm(vec2(x * 11.0 - 4.0 + n * 1.6, s * 4.3 - uTime * 0.25));",
    "  float a = 1.0 - smoothstep(0.15, 1.0, abs(x) / edge + (n2 - 0.5) * 0.35);",
    "  a *= (0.42 + 0.95 * n) * smoothstep(0.0, 0.015, y) * pow(1.0 - y, 1.1);",
    "  float lit = clamp(0.5 + 0.55 * (x / edge) * vSun + (n2 - 0.5) * 1.5 + (n - 0.5) * 0.7, 0.0, 1.0);",
    "  vec3 col = mix(vec3(0.33, 0.33, 0.34), vec3(0.80, 0.79, 0.77), lit) * mix(0.16, 1.0, uDay);",
    "  col += vec3(1.0, 0.42, 0.10) * uFire * (1.0 - smoothstep(0.0, 0.05, y)) * (0.28 + 0.32 * (1.0 - uDay));",
    "  gl_FragColor = vec4(col, clamp(a * uOp, 0.0, 1.0));",
    "}"
  ].join("\n");
  // tm_smokeSoft(העמוד, הסצנה) - השורה היחידה שמפעילה את הציור הזה ב־40-altar.js של כל בית. בלעדיה העמוד כמו שהיה. עובי העשן הנראה - כמו קודם (הרצועה רחבה מעט יותר, כי
  // שוליה שקופים). כיוון האור - האור המכוון של המודל: השמש ביום, הירח בלילה (90-entry.js)
  const tm_smokeSoft = (col, scene) => {
    const m = col.material, u = m.uniforms;
    u.uSun = { value: new Vector3(0.5, 0.6, 0.6).normalize() };
    u.uW0.value = 3.6; u.uW1.value = 13;
    m.vertexShader = tm_smokeVS; m.fragmentShader = tm_smokeFS; m.needsUpdate = true;
    let L = null;
    col.onBeforeRender = () => { if (!L && scene) L = scene.children.find((o) => o.isDirectionalLight) || null; if (L) u.uSun.value.copy(L.position).normalize(); };
  };
