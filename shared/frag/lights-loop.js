  // ===== LIGHTS_LOOP_800 (shared/frag/lights-loop.js) - לולאה אחת לכל האורות. יוני, 29.12.2026, 19:35: ״עדכנתי את מה ששמרת לי והוא תקע כל הזמן״ =====
  // three.js פורש את האורות: לכל אור העתק של כל החשבון שלו בתוך התוכנית של כל חומר. לכן כל אור האריך את ההכנה של כל התוכניות, וכל שינוי במספר האורות הכין את כולן מחדש. נמדד במחשב שלו (Intel Iris Xe):
  // תוכנית אחת - 185 אלפיות השנייה ב־7.0.1, 376 ב־7.0.2, ו־169 עם הלולאה הזאת ועם שני הקיצורים שב־85-hq.js; ועם 16 אורות - אותו זמן.
  // כאן: השמש והאורות הנקודתיים בלולאה אחת. המערך תמיד בגודל 16 (ent_lp, shared/90-entry.js: מאגר האורות), והלולאה נעצרת באור הריק הראשון (decay שלילי). נקודה שמחוץ לטווח של אור - צבעו שם אפס,
  // ולכן אין מה לחשב בה. אותם אורות, אותו חשבון ואותה תמונה
  { const C = ShaderChunk, s = C.lights_fragment_begin, blk = (a) => { const i = s.indexOf(a); if (i < 0) throw new Error("lights-loop: " + a); let d = 0, j = i; for (;;) { const e = s.indexOf("\n", j); const l = s.slice(j, e < 0 ? s.length : e).trim(); if (/^#if/.test(l)) d++; else if (/^#endif/.test(l) && --d === 0) return s.slice(i, e < 0 ? s.length : e); if (e < 0) throw new Error("lights-loop: end"); j = e + 1; } };
    const pt = blk("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )"), dr = blk("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )");
    const sh = /getShadow\( directionalShadowMap\[ i \][^;]*?\]? \)(?= : 1\.0;)/.exec(dr), re = /RE_Direct\( directLight,[^;]*;/.exec(dr); if (!sh || !re) throw new Error("lights-loop: shape");
    const one = `#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	float tmSun[ NUM_DIR_LIGHTS ];
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		tmSun[ i ] = 1.0;
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		tmSun[ i ] = receiveShadow ? ${sh[0]} : 1.0;
		#endif
	}
	#pragma unroll_loop_end
	for ( int i = 0; i < NUM_DIR_LIGHTS + NUM_POINT_LIGHTS; i ++ ) {
		if ( i < NUM_DIR_LIGHTS ) {
			getDirectionalLightInfo( directionalLights[ i ], directLight );
			directLight.color *= tmSun[ i ];
		}
		#if NUM_POINT_LIGHTS > 0
		else {
			PointLight pointLight = pointLights[ i - NUM_DIR_LIGHTS ];
			if ( pointLight.decay < 0.0 ) break;
			getPointLightInfo( pointLight, geometryPosition, directLight );
			if ( ! directLight.visible ) continue;
		}
		#endif
		${re[0]}
	}
#endif`;
    C.lights_fragment_begin = s.replace(pt, "").replace(dr, one); }
