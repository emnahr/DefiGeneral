/**
 * Continuous 40-year visual evolution system (2006–2046).
 *
 * Computes smooth, year-by-year CSS custom properties and visual descriptors
 * across lighting temperature, interface materials, typography details,
 * display technology, architectural accents, and decorative/mascot details.
 *
 * Adjacent years differ almost imperceptibly; distant years (e.g. 2006 vs 2046)
 * show a cohesive, recognizable architectural and atmospheric evolution.
 */

export const MIN_YEAR = 2006;
export const MAX_YEAR = 2046;
export const HISTORIC_CUTOFF_YEAR = 2026;
export const TIMELINE_LANDMARK_YEARS = [2006, 2016, 2026, 2027, 2036, 2046];

function lerp(start, end, progress) {
  return start + (end - start) * progress;
}

function mixHexChannel(a, b, t) {
  return Math.round(lerp(a, b, t))
    .toString(16)
    .padStart(2, '0');
}

function lerpHex(hexA, hexB, t) {
  const rA = parseInt(hexA.slice(1, 3), 16);
  const gA = parseInt(hexA.slice(3, 5), 16);
  const bA = parseInt(hexA.slice(5, 7), 16);

  const rB = parseInt(hexB.slice(1, 3), 16);
  const gB = parseInt(hexB.slice(3, 5), 16);
  const bB = parseInt(hexB.slice(5, 7), 16);

  return `#${mixHexChannel(rA, rB, t)}${mixHexChannel(gA, gB, t)}${mixHexChannel(bA, bB, t)}`;
}

export function clampYear(year) {
  return Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(Number(year) || MIN_YEAR)));
}

export function getYearProgress(year) {
  return (clampYear(year) - MIN_YEAR) / (MAX_YEAR - MIN_YEAR);
}

// Midpoint between 2026 and 2027 on the 2006–2046 continuum
export const ERA_BOUNDARY_PERCENT =
  ((HISTORIC_CUTOFF_YEAR + 0.5 - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;

export function isSpeculativeYear(year) {
  return clampYear(year) > HISTORIC_CUTOFF_YEAR;
}

export function getYearVisualProfile(year) {
  const safeYear = clampYear(year);
  const t = getYearProgress(safeYear); // 0.0 (2006) -> 1.0 (2046)
  const speculative = isSpeculativeYear(safeYear);

  // Desaturate near the 2026 midpoint so warm brass fades through neutral platinum
  // into cool mineral slate-cyan without passing through green hues.
  const isPastHalf = t <= 0.5;
  const halfProgress = isPastHalf ? t * 2 : (t - 0.5) * 2;

  // 1. Lighting temperature (2900K warm gallery halogen -> 6200K cool mineral skylight)
  const kelvin = Math.round(lerp(2900, 6200, t));
  const bgHue = isPastHalf ? 32 : 212;
  const bgSat = Math.round(
    isPastHalf ? lerp(10, 2, halfProgress) : lerp(2, 16, halfProgress)
  );
  const bgLight = lerp(6.4, 7.6, t).toFixed(1);

  const accentHue = isPastHalf ? 38 : 198;
  const accentSat = Math.round(
    isPastHalf ? lerp(46, 10, halfProgress) : lerp(10, 38, halfProgress)
  );
  const accentLight = Math.round(lerp(61, 69, t));

  const glowOpacity = lerp(0.085, 0.115, t).toFixed(3);
  const oculusOpacity = lerp(0.13, 0.2, t).toFixed(3);

  // 2. Interface materials (matte archival stone -> translucent mineral slate-glass)
  const surfaceLight = lerp(10.2, 11.6, t).toFixed(1);
  const elevatedLight = lerp(13.2, 15.2, t).toFixed(1);
  const surfaceSheen = lerp(0.025, 0.095, t).toFixed(3);
  const shadowStrength = lerp(0.76, 0.45, t).toFixed(2);
  const frameRadius = `${lerp(2, 10, t).toFixed(1)}px`;

  // 3. Typography details (warm ivory archival ink -> crisp cool mineral white)
  const textColor = lerpHex('#efe8da', '#e6edf3', t);
  const mutedColor = lerpHex('#ada394', '#94a2b3', t);
  const letterSpacing = `${lerp(0.006, 0.032, t).toFixed(3)}em`;
  const monoTracking = `${lerp(0.04, 0.095, t).toFixed(3)}em`;
  const displayWeight = Math.round(lerp(640, 520, t));

  // 4. Display technology (subtle 2006 CRT/archival vignette -> crisp 2046 optical projection)
  const scanlineOpacity = lerp(0.032, 0.004, t).toFixed(3);
  const vignetteOpacity = lerp(0.36, 0.12, t).toFixed(2);
  const displayLumen = lerp(0.0, 0.1, t).toFixed(3);

  // 5. Architectural accents
  const pilasterOpacity = lerp(0.18, 0.07, t).toFixed(3);
  const archRadius = `${Math.round(lerp(16, 50, t))}px`;
  const ruleWidth = `${Math.round(lerp(66, 118, t))}px`;

  // 6. Decorative & mascot evolution
  const astrolabeScale = lerp(0.94, 1.06, t).toFixed(3);
  const astrolabeOpacity = lerp(0.38, 0.56, t).toFixed(3);
  const ornamentRotation = `${lerp(0, 45, t).toFixed(1)}deg`;
  const mascotRingRadius = Number(lerp(13.5, 17, t).toFixed(2));
  const mascotDialAngle = Number(lerp(0, 45, t).toFixed(1));

  return {
    year: safeYear,
    progress: Number(t.toFixed(4)),
    isSpeculative: speculative,
    metrics: {
      kelvin,
      displayWeight,
      mascotRingRadius,
      mascotDialAngle,
    },
    cssVariables: {
      '--museum-bg': `hsl(${bgHue}, ${bgSat}%, ${bgLight}%)`,
      '--museum-surface': `hsl(${bgHue}, ${Math.max(2, bgSat - 2)}%, ${surfaceLight}%)`,
      '--museum-surface-elevated': `hsl(${bgHue}, ${bgSat}%, ${elevatedLight}%)`,
      '--museum-surface-sheen': `hsla(0, 0%, 100%, ${surfaceSheen})`,
      '--museum-panel-shadow': `inset 0 1px 0 hsla(0, 0%, 100%, ${surfaceSheen}), 0 18px 40px -28px hsla(0, 0%, 0%, ${shadowStrength})`,
      '--museum-text': textColor,
      '--museum-text-muted': mutedColor,
      '--museum-accent': `hsl(${accentHue}, ${accentSat}%, ${accentLight}%)`,
      '--museum-accent-soft': `hsla(${accentHue}, ${accentSat}%, ${accentLight}%, 0.14)`,
      '--museum-border': `hsla(${bgHue}, ${Math.min(20, bgSat + 6)}%, 82%, ${lerp(0.16, 0.13, t).toFixed(2)})`,
      '--museum-ambient-glow': `hsla(${accentHue}, ${accentSat}%, ${accentLight}%, ${glowOpacity})`,
      '--museum-oculus-glow': `hsla(${accentHue}, ${accentSat}%, ${accentLight}%, ${oculusOpacity})`,
      '--museum-pilaster-opacity': pilasterOpacity,
      '--museum-arch-radius': archRadius,
      '--museum-frame-radius': frameRadius,
      '--museum-rule-width': ruleWidth,
      '--museum-letter-spacing-display': letterSpacing,
      '--museum-mono-tracking': monoTracking,
      '--museum-display-weight': String(displayWeight),
      '--museum-scanline-opacity': scanlineOpacity,
      '--museum-vignette-opacity': vignetteOpacity,
      '--museum-display-lumen': `hsla(${accentHue}, ${accentSat}%, ${accentLight}%, ${displayLumen})`,
      '--museum-astrolabe-scale': astrolabeScale,
      '--museum-astrolabe-opacity': astrolabeOpacity,
      '--museum-ornament-rotation': ornamentRotation,
      '--museum-era-progress': t.toFixed(3),
    },
  };
}

export function getYearCssVariables(year) {
  return getYearVisualProfile(year).cssVariables;
}
