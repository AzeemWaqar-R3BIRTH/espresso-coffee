// Pure background luminance utilities for the Rex Media adaptive cursor.
// Switches seamlessly between Obsidian (#121212) on light paper bands and Aged Gold (#FFCA28) on dark surfaces.

export type CursorTheme = 'light' | 'dark';

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export function parseCssColor(cssColor: string): RgbaColor | null {
  if (!cssColor) return null;
  const trimmed = cssColor.trim().toLowerCase();

  if (trimmed === 'transparent') {
    return { r: 0, g: 0, b: 0, a: 0 };
  }

  const hexMatch = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
        a: 1,
      };
    }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }

  const rgbMatch = trimmed.match(
    /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/
  );
  if (rgbMatch) {
    return {
      r: Math.min(255, Math.max(0, Number(rgbMatch[1]))),
      g: Math.min(255, Math.max(0, Number(rgbMatch[2]))),
      b: Math.min(255, Math.max(0, Number(rgbMatch[3]))),
      a: rgbMatch[4] === undefined ? 1 : Math.min(1, Math.max(0, Number(rgbMatch[4]))),
    };
  }

  return null;
}

/**
 * Computes WCAG 2.1 relative luminance in [0, 1].
 */
export function relativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export interface StackSample {
  explicitTheme?: string | null;
  backgroundColor?: string | null;
}

/**
 * Resolves whether the surface beneath the pointer is 'dark' (use Gold #FFCA28 cursor)
 * or 'light' (use Obsidian #121212 cursor) by inspecting elementsFromPoint top-down.
 */
export function resolveCursorThemeFromStack(samples: StackSample[]): CursorTheme {
  for (const sample of samples) {
    if (sample.explicitTheme === 'dark' || sample.explicitTheme === 'light') {
      return sample.explicitTheme;
    }
    if (sample.backgroundColor) {
      const parsed = parseCssColor(sample.backgroundColor);
      if (parsed && parsed.a >= 0.45) {
        const lum = relativeLuminance(parsed.r, parsed.g, parsed.b);
        return lum < 0.34 ? 'dark' : 'light';
      }
    }
  }
  return 'light';
}
