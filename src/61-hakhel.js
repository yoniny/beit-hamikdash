  // ===== 61-hakhel.js: HAKHEL - THE KING'S READING, in the First House (HAKHEL_488) =====
  // The user, 8.12.2026 (the round of 5.0.0): Hakhel in both houses. The demonstration itself is shared/frag/hakhel.js (tm_hakhel - one
  // text for both houses; its sources and stages: sheni/src/57-hakhel.js); here, the First House's place. The bimah in the middle of the
  // outer court (20-mount.js WC: x 93.5..228.5, z +-67.5, its floor 3 above the Mount) - the court Rashi calls "עזרת נשים" (Rashi on
  // I Kings 6:36, 3673:307: "וקורא אותה פנימית, לפי שהיתה לפנים מעזרת נשים"), as the Rambam's "באמצע עזרת נשים" (Chagigah 3:4) in
  // the Second House; the Kuntres Zecher LaMikdash (7503:58): "למצות הקהל שהיתה לה עיקר בזמן הבית הראשון לכל הפחות".
  // MODEL CHOICES: the place; the women in the court's east part, far from the eye, a space between them and the men; the rest as there.
  //@@include fig-kit
  //@@include demo-seg
  //@@include hakhel
  async function buildHakhel(ctx) {
    if (typeof ark_kit !== "function") return;
    const LK = typeof MNT_LISHKA === "object" ? MNT_LISHKA : { L: 12, D: 10, X: [104.5, 221.5] }, AM = typeof MNT_AMUD === "object" ? MNT_AMUD : { x: 106, z: 8, r: 2 };
    const AR = typeof MNT_ARON === "object" ? MNT_ARON : { x: 224, z: 7 }, Y0 = (ctx.LV && ctx.LV.HAR || 0) + (typeof MNT_WC_Y === "number" ? MNT_WC_Y : 3);
    return tm_hakhel(ctx, {
      house: "rishon", KK: ark_kit(), hpKit: ark_hpKit, CX: 163, CZ: 0, Y0, floorFrom: 20,
      // inside the low wall (2 thick) and east of the inner court's podium (x 98.5), without the chambers, the steps up to the inner court's
      // east gate (x 98.5..101.5, z +-6), the king's pillar, the chest and the gate's way
      area: [99.4, 226.6, -65.6, 65.6],
      free: (x, z) => {
        if (x < 99.2 || x > 226.8 || z < -65.8 || z > 65.8) return false;
        for (const cx of LK.X) if (Math.abs(x - cx) < LK.L / 2 + 0.8 && Math.abs(z) > 67.5 - 2 - LK.D - 0.8) return false;
        if (x < 103.5 && Math.abs(z) < 7.2) return false;
        // LESSER_FULL_603: ולא בתוך לשכת הסנהדרין הקטנה שעל פתח העזרה (30-courts.js) - עד עכשיו עמדו אנשים מן הקהל בתוכה
        { const LC = ctx.shared.lesserCourts, A = LC && LC.azarah; if (A && LC.hx && Math.abs(x - A[0]) < LC.hx + 0.8 && Math.abs(z - A[2]) < LC.hz + 0.8) return false; }
        if (Math.hypot(x - AM.x, z - AM.z) < (AM.r || 2) + 1.2) return false;
        if (Math.abs(x - AR.x) < 2.4 && Math.abs(z - AR.z) < 2.0) return false;
        if (x > 221 && Math.abs(z) < 7) return false;
        return true;
      },
      womenRect: [204, 226, -52, 52]
    });
  }
