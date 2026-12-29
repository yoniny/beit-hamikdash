  // ===== LIGHT_188_702 (shared/frag/light188.js) - three.js 188, ומראה האור כמו שהיה. יוני, 29.12.2026, 18:49, על עדכון המנוע: ״כן - בתנאי!!! שלא נפגע שום מקום ושום כלום״
  // ב־188 מתכות מחזירות גם את אור השמים הכללי (AmbientLight, HemisphereLight: getIndirectLightRadiance). עד 187 הן החזירו רק את השמש, את המנורות ואת מפת הסביבה. כל הזהב, הכסף והנחושת של המודל כוונו ואושרו
  // לפי זה; עם האור החדש הם בהירים ודהויים מעט יותר (נמדד: עד חמש דרגות בהיכל). לכן המנוע חדש, וחישוב האור העקיף - בדיוק כמו ב־187: בלי ההחזר הזה, ואור הסביבה המפוזר מוכפל בפיזור החוזר כמו שהיה
  { const C = ShaderChunk, rep = (k, a, b) => { if (C[k].split(a).length !== 2) throw new Error("light188: " + k); C[k] = C[k].replace(a, b); };
    rep("lights_fragment_begin", "vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );", "vec3 radiance = vec3( 0.0 );");
    rep("lights_fragment_begin", "radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );", "");
    rep("lights_fragment_begin", "clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );", "");
    rep("lights_fragment_maps", "irradiance += getIBLIrradiance( geometryNormal );", "tm_iblI = getIBLIrradiance( geometryNormal ); irradiance += tm_iblI;");
    rep("lights_pars_begin", "vec3 getAmbientLightIrradiance(", "vec3 tm_iblI = vec3( 0.0 );\nvec3 getAmbientLightIrradiance(");
    rep("lights_physical_pars_fragment", "vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );", "vec3 indirectSpecular = radiance * singleScattering + multiScattering * tm_iblI * RECIPROCAL_PI;"); }
