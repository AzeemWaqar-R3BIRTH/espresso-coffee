// Pure state machine for the Stage 1 interactive 2D Espresso Shot Extraction & Crema Dive Portal.
// Uses exact [0, 1] boundary clamping and wall-clock elapsed timing so low-FPS devices never stretch duration.

export const DIVE_DURATION_SEC = 2.45;

export interface EspressoDivePose {
  /** Clamped normalized timeline [0, 1] */
  progress: number;
  /** Brass portafilter handle lock rotation [0, 1] (0 to 118 deg before plunge) */
  claspProgress: number;
  /** Exact portafilter rotation angle in degrees (exceeds 90 deg before dive plunge) */
  lockAngleDeg: number;
  /** Espresso double spout extraction stream progress [0, 1] */
  pourProgress: number;
  /** Rich golden tiger stripe crema bloom inside demitasse [0, 1] */
  cremaBloom: number;
  /** Rising feathered steam ribbons opacity [0, 1] */
  steamOpacity: number;
  /** 2D camera zoom multiplier plunging into concentric crema rosetta vortex */
  zoomFactor: number;
  /** Overhead camera vertical shift centering the demitasse cup mouth [0, 1] */
  centerShift: number;
  /** Concentric golden vortex ring expansion [0, 1] */
  ringExpansion: number;
  /** Spinning rosetta vortex rotation in radians */
  vortexRotationRad: number;
  /** Warm stone #F2EFE9 crossfade veil opacity [0, 1] launching Chapter 01 cleanly */
  veilOpacity: number;
  /** True once dive timeline completes at exact boundary 1 */
  isComplete: boolean;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value) || value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  if (c === 0) return 0;
  if (c === 1) return 1;
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  if (c === 0) return 0;
  if (c === 1) return 1;
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeInExpo(t: number): number {
  const c = clamp01(t);
  if (c === 0) return 0;
  if (c === 1) return 1;
  return Math.pow(2, 10 * c - 10);
}

/**
 * Evaluates the exact deterministic 2D Espresso Shot Dive pose at wall-clock elapsedSec.
 * Phase 1 (0.00 -> 0.24): Brass portafilter rotates 118 deg & locks with brass flash.
 * Phase 2 (0.18 -> 0.62): Twin glossy espresso streams pour, golden crema blooms & steam rises.
 * Phase 3 (0.56 -> 1.00): 2D camera plunges smoothly into the glowing concentric crema rosetta vortex & warm veil.
 */
export function evaluateEspressoShotDive(elapsedSec: number): EspressoDivePose {
  const progress = clamp01(elapsedSec / DIVE_DURATION_SEC);

  const claspProgress = easeOutCubic(progress / 0.24);
  const lockAngleDeg = claspProgress * 118;

  const pourProgress = easeInOutCubic((progress - 0.16) / 0.44);
  const cremaBloom = easeOutCubic((progress - 0.26) / 0.36);

  const steamRise = easeOutCubic((progress - 0.2) / 0.28);
  const steamFade = 1 - clamp01((progress - 0.78) / 0.22);
  const steamOpacity = clamp01(steamRise * steamFade);

  const diveT = clamp01((progress - 0.56) / 0.44);
  const centerShift = easeInOutCubic((progress - 0.48) / 0.34);
  const zoomCurve = diveT === 0 ? 0 : diveT === 1 ? 1 : Math.pow(diveT, 2.2);
  const zoomFactor = 1 + zoomCurve * 8.5;
  const ringExpansion = easeOutCubic(diveT);
  const vortexRotationRad = progress * Math.PI * 3.4;

  const veilOpacity = easeInOutCubic((progress - 0.8) / 0.2);

  return {
    progress,
    claspProgress,
    lockAngleDeg,
    pourProgress,
    cremaBloom,
    steamOpacity,
    zoomFactor,
    centerShift,
    ringExpansion,
    vortexRotationRad,
    veilOpacity,
    isComplete: progress >= 1,
  };
}

/**
 * Checks whether the branded preloader & 2D Espresso intro should bypass automatically.
 */
export function shouldBypassIntro(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  if (!search) return false;
  const normalized = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(normalized);
  return params.get('autostart') === '1';
}
