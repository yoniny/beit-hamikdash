  // ===== PIT_702 (shared/frag/pit-kit.js) - בור, חלון או נקב שרואים את עומקם. עד כאן צוירו כעיגול או כמרובע שחור על הרצפה או על הכותל, ונראו ככתם. החומר מצייר את פנים הבור מתוך הפתח עצמו:
  // קירות של נדבכים שיורדים אל החושך, והם זזים עם העין כבבור של ממש; בלי לפתוח חור ברצפה. o: { R - רדיוס (עגול) או box: [רוחב, גובה] (מרובע, מרכזו בראשית), D - עומק, row - גובה נדבך, c - הצבע, k - כמה
  // מהר מחשיך }. הגוף: עיגול או מלבן במישור XY, פניו אל ‎+Z, והבור לצד ‎-Z
  function tm_pitMat(o) {
    const f = (v) => { const s = String(+v.toFixed(4)); return /[.e]/.test(s) ? s : s + ".0"; }, round = !!o.R, W = round ? 0 : o.box[0] / 2, Hh = round ? 0 : o.box[1] / 2, D = o.D || 3, row = o.row || 0.42, k = o.k || 0.85;
    const m = new MeshLambertMaterial({ color: o.c == null ? 0xcfc2a4 : o.c, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPitP; varying vec3 vPitD;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPitP = position; vPitD = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vPitP; varying vec3 vPitD;\nfloat pitH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }")
        .replace("#include <color_fragment>", "#include <color_fragment>\n{ vec3 d = normalize(vPitD); vec3 p = vec3(vPitP.xy, 0.0); float tb = " + f(D) + " / max(1e-4, -d.z), tw = 1e4, u = 0.0;\n" +
          (round ? "float a = dot(d.xy, d.xy), b = dot(p.xy, d.xy), c = dot(p.xy, p.xy) - " + f(o.R * o.R) + "; if (a > 1e-6) tw = (-b + sqrt(max(0.0, b * b - a * c))) / a; vec3 h = p + d * min(tw, tb); u = atan(h.y, h.x) * " + f(o.R / (row * 1.7)) + ";\n"
            : "vec2 L = vec2(" + f(W) + ", " + f(Hh) + "); vec2 q = (sign(d.xy) * L - p.xy) / (abs(d.xy) + 1e-5) * sign(d.xy); q = abs(q); tw = min(q.x, q.y); vec3 h = p + d * min(tw, tb); u = (q.x < q.y ? h.y : h.x) / " + f(row * 1.7) + ";\n") +
          "float dp = -h.z, v = dp / " + f(row) + ", r = floor(v); u += 0.5 * mod(r, 2.0) + 0.17 * r; float s = floor(u), fu = u - s, fv = v - r; float mr = smoothstep(0.0, 0.05, fu) * smoothstep(1.0, 0.95, fu) * smoothstep(0.0, 0.08, fv) * smoothstep(1.0, 0.92, fv);\n" +
          "vec3 cl = diffuseColor.rgb * (tw < tb ? (0.72 + 0.28 * pitH(vec2(s, r))) * mix(0.5, 1.0, mr) : 0.4); cl *= 0.62 * exp(-dp * " + f(k) + ") + 0.012; diffuseColor.rgb = cl; }");
    };
    const key = "tmPit|" + [o.R || 0, W, Hh, D, row, k].join(","); m.customProgramCacheKey = () => key; return m;
  }
  // ===== PIT_702 END
