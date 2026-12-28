  // TORCH_GLARE_702 (M-027, M-033): הלהבה החיה היא תוספת אור בלבד, ומול רצפה מוארת היא נעלמת, והאבוקה נראתה כבויה. tm_torchBody - הלהבה צפופה וכתומה יותר, ומכסה את מה שמאחוריה, כאש של ממש
  const tm_torchBody = (m) => {
    const q = m && m.material, was = "gl_FragColor = vec4(col, pow(a, 1.25) * uOp);";
    if (!q || typeof q.fragmentShader !== "string" || !q.fragmentShader.includes(was)) return m;
    q.fragmentShader = q.fragmentShader.replace(was, "float fA = min(1.0, pow(a, 0.7) * uOp * 1.7); vec3 fC = mix(col, vec3(1.0, 0.42, 0.04), 0.5); gl_FragColor = vec4(fC * fA, fA * 0.95);");
    q.blending = 1; q.premultipliedAlpha = true; q.needsUpdate = true;   // 1 - NormalBlending
    return m;
  };
