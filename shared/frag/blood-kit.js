      // HOUSES: sheni (בבית ראשון אין הדגמה עם דם; tools/house-slots.mjs, FRAG_HOUSES_501)
      // ===== BLOOD_KIT_501 (יוני, 9.12.2026 19:22: ״הדם צריך להיות דם ממש (כטיפות ולא סתם צבע אדום)״; 19:23 ״גם פה״): הדם של ההדגמות,
      // קטע משותף (שורת include ״blood-kit״, בתוך הפונקציה של ההדגמה). tm_bloodKit(par) -> { mat, dmat(kind, seed), decal(kind, w, h, seed, flat), drops(n) }:
      //   mat - דם: אדום כהה, רטוב ומבריק (ציפוי שקוף);
      //   decal(kind, w, h, seed) - משטח עם תמונה של דם, שקוף מסביב: "splash" כתם וטיפות שניתזו סביבו (על הקיר, על הקרן), "pool" שלולית
      //     לא סגלגלה עם טיפות לידה (על היסוד, על הרצפה), "run" כתם ומתחתיו נזילות שיורדות בקיר (המיצוי); הצד הקדמי - +z של המשטח;
      //   drops(n) - טיפות (מופעים של כדור אחד). בכל ציור: begin(); stream(A, B, t, o) - זרם של שפיכה מ־A אל B כטיפות שנופלות זו אחר זו
      //     (מואצות למטה, מתארכות כשהן מהירות), ובסופו ניתוז קטן; arc(A, B, u, o) - טיפות שנזרקות בקשת מ־A אל B, u מ־0 עד 1 (הזריקה);
      //     end(). הצורות, הגדלים והמהירויות - בחירות של המודל.
      const tm_bloodKit = (par) => {
        // BLOOD_RED_702 (דיווח, 27.12.2026: ״הדם במזרק לפעמים אדום ולפעמים לבן״): פני הדם שבמזרק הם משטח ישר, והציפוי המבריק החזיר את אור השמים כמראה - ובזווית נמוכה נראה הדם לבן. עכשיו
        // ההחזרה חלשה ומפוזרת: הדם נשאר אדום מכל צד, ועדיין רטוב
        const mat = new MeshPhysicalMaterial({ color: 0x740509, roughness: 0.28, metalness: 0, envMapIntensity: 0.2, specularIntensity: 0.15, emissive: 0x300205 });
        let sd = 7;
        const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        const blob = (c, x, y, r, wob, k) => {   // a round blot with an uneven edge
          c.beginPath();
          const n = 28, ph = rnd() * 6.28, ph2 = rnd() * 6.28;
          for (let i = 0; i <= n; i++) {
            const a = i / n * Math.PI * 2, rr = r * (1 + wob * (0.55 * Math.sin(a * (k || 3) + ph) + 0.35 * Math.sin(a * 5 + ph2) + 0.2 * (rnd() - 0.5)));
            const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
            if (i) c.lineTo(px, py); else c.moveTo(px, py);
          }
          c.closePath(); c.fill();
        };
        const TEX = new Map();
        const tex = (kind, seed) => {
          const key = kind + ":" + (seed || 0);
          if (TEX.has(key)) return TEX.get(key);
          sd = 7 + (seed || 0) * 131;
          const W = 128, H = kind === "run" ? 256 : 128, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
          const c = cv.getContext("2d");
          const col = (d) => "rgba(" + Math.round(96 - 26 * d) + "," + Math.round(7 + 2 * d) + "," + Math.round(11 + 2 * d) + ",1)";
          if (kind === "pool") {
            c.fillStyle = col(0.3); blob(c, 64, 64, 40, 0.22, 3);
            c.fillStyle = col(0.6); blob(c, 62, 66, 30, 0.2, 4);
            for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, r = 46 + rnd() * 14; c.fillStyle = col(0.4); blob(c, 64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2 + rnd() * 4, 0.25, 3); }
          } else if (kind === "splash") {
            c.fillStyle = col(0.4); blob(c, 64, 64, 24, 0.32, 5);
            c.fillStyle = col(0.7); blob(c, 64, 64, 15, 0.25, 4);
            for (let i = 0; i < 26; i++) {   // the drops thrown out round it - some drawn out, pointing away from it
              const a = rnd() * 6.28, r = 26 + rnd() * 34, s = 1.2 + rnd() * 4.2 * (1 - (r - 26) / 40), x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r;
              c.fillStyle = col(0.45);
              c.save(); c.translate(x, y); c.rotate(a); c.scale(1 + rnd() * 1.6, 1); c.beginPath(); c.arc(0, 0, s, 0, Math.PI * 2); c.fill(); c.restore();
            }
          } else {   // "run": a blot near the top, and drips running down from it, each ending in a bead
            c.fillStyle = col(0.45); blob(c, 64, 40, 26, 0.28, 4);
            c.fillStyle = col(0.7); blob(c, 64, 42, 16, 0.22, 3);
            for (let i = 0; i < 5; i++) {
              const x = 46 + i * 9 + (rnd() - 0.5) * 6, w = 3 + rnd() * 4, len = 50 + rnd() * 150;
              const g = c.createLinearGradient(0, 50, 0, 60 + len); g.addColorStop(0, col(0.5)); g.addColorStop(1, col(0.85)); c.fillStyle = g;
              c.beginPath(); c.moveTo(x - w / 2, 50); c.lineTo(x - w * 0.35, 56 + len); c.lineTo(x + w * 0.35, 56 + len); c.lineTo(x + w / 2, 50); c.closePath(); c.fill();
              c.fillStyle = col(0.85); c.beginPath(); c.arc(x, 57 + len, w * 0.62, 0, Math.PI * 2); c.fill();
            }
          }
          const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace;
          TEX.set(key, t);
          return t;
        };
        // a flat piece with a picture of blood, its edge clear; the face toward +z (turn it as a plane), or up (flat: on a floor)
        const dmat = (kind, seed) => new MeshPhysicalMaterial({ map: tex(kind, seed), transparent: true, alphaTest: 0.04, depthWrite: false, roughness: 0.26, metalness: 0, clearcoat: 0.25,
          clearcoatRoughness: 0.2, envMapIntensity: 0.4, specularIntensity: 0.35, emissive: 0xffffff, emissiveMap: tex(kind, seed), emissiveIntensity: 0.6, /* BLOOD_RED_702: גם בקיר שבצל הדם אדום כהה, ולא שחור */ polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
        const decal = (kind, w, h, seed, flat) => {
          const m = dmat(kind, seed);
          const g = new PlaneGeometry(w, h || w);
          if (kind === "run") g.translate(0, -(h || w) * 0.34, 0);   // (its origin at the blot, the drips below it)
          if (flat) g.rotateX(-Math.PI / 2);
          const o = new Mesh(g, m); o.castShadow = false; o.renderOrder = 4; o.userData.noPick = true; o.visible = false;
          if (par) par.add(o);
          return o;
        };
        // drops: one sphere, many times
        const dropG = new SphereGeometry(1, 8, 6), UP = new Vector3(0, 1, 0);
        const drops = (n) => {
          const im = new InstancedMesh(dropG, mat, n); im.count = 0; im.frustumCulled = false; im.castShadow = false; im.userData.noPick = true; im.visible = false;
          if (par) par.add(im);
          const m4 = new Matrix4(), q = new Quaternion(), P = new Vector3(), S = new Vector3(), V = new Vector3();
          let k = 0;
          const put = (x, y, z, r, stretch, vx, vy, vz) => {
            if (k >= n) return;
            V.set(vx || 0, vy || 0, vz || 0);
            if (V.lengthSq() > 1e-8) q.setFromUnitVectors(UP, V.normalize()); else q.identity();
            m4.compose(P.set(x, y, z), q, S.set(r, r * (stretch || 1), r));
            im.setMatrixAt(k++, m4);
          };
          return {
            im,
            begin() { k = 0; },
            // a poured stream as drops: from A falling to B, n of them along it at a time, each faster as it falls; a small splash at B
            stream(A, B, t, o) {
              o = o || {};
              const N = o.n || 16, r = o.r || 0.02, rate = o.rate || 2.2, dx = B.x - A.x, dz = B.z - A.z, dy = A.y - B.y;
              for (let i = 0; i < N; i++) {
                const s = (((t * rate + i / N) % 1) + 1) % 1, s2 = s * s;
                const x = A.x + dx * s, y = A.y - dy * s2, z = A.z + dz * s, sp = 0.6 + 2.4 * s;   // (it falls faster as it goes: s * s)
                put(x + Math.sin(i * 12.9) * r * 0.25, y, z + Math.cos(i * 7.7) * r * 0.25, r * (0.75 + 0.35 * ((i * 37) % 7) / 7), 1 + sp * 0.9, dx, -2 * dy * s - 0.01, dz);
              }
              if (o.splash !== false) for (let i = 0; i < 6; i++) {   // the splash where it lands: a few beads that jump up a little and fall
                const s = (((t * 3.1 + i / 6) % 1) + 1) % 1, a = i * 2.4 + Math.floor(t * 3.1 + i / 6) * 1.7, R = 0.03 + 0.09 * s, h = 0.07 * Math.sin(s * Math.PI);
                put(B.x + Math.cos(a) * R, B.y + 0.01 + h, B.z + Math.sin(a) * R, r * 0.55 * (1 - 0.5 * s), 1);
              }
            },
            // thrown drops: from A to B in an arc (its top h over the line), u 0..1 the throw's time; a spread of them, the first ahead
            arc(A, B, u, o) {
              o = o || {};
              const N = o.n || 14, r = o.r || 0.024, h = o.h != null ? o.h : 0.35;
              for (let i = 0; i < N; i++) {
                const lag = (i / N) * 0.35, s = (u - lag) / (1 - 0.35);
                if (s <= 0 || s >= 1) continue;
                const jx = Math.sin(i * 12.9) * 0.06, jy = Math.cos(i * 4.1) * 0.05, jz = Math.sin(i * 7.3) * 0.06;
                const x = A.x + (B.x - A.x) * s + jx * s, y = A.y + (B.y - A.y) * s + 4 * h * s * (1 - s) + jy * s, z = A.z + (B.z - A.z) * s + jz * s;
                put(x, y, z, r * (0.6 + 0.6 * ((i * 53) % 9) / 9), 1.8, B.x - A.x, (B.y - A.y) + 4 * h * (1 - 2 * s), B.z - A.z);
              }
            },
            end() { im.count = k; im.instanceMatrix.needsUpdate = true; im.visible = k > 0; }
          };
        };
        return { mat, tex, dmat, decal, drops };
      };
