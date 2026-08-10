import chroma from "chroma-js";

export const shades = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;

export type Shade = (typeof shades)[number];
export type Palette = Record<Shade, string>;

const lightSideProgress: Record<Shade, number> = {
  50: 1,
  100: 0.85,
  200: 0.65,
  300: 0.45,
  400: 0.22,
  500: 0,
  600: 0,
  700: 0,
  800: 0,
  900: 0,
  950: 0,
};

const darkSideProgress: Record<Shade, number> = {
  50: 0,
  100: 0,
  200: 0,
  300: 0,
  400: 0,
  500: 0,
  600: 0.18,
  700: 0.38,
  800: 0.58,
  900: 0.78,
  950: 1,
};

const chromaFactor: Record<Shade, number> = {
  50: 0.15,
  100: 0.28,
  200: 0.48,
  300: 0.68,
  400: 0.86,
  500: 1,
  600: 0.95,
  700: 0.85,
  800: 0.72,
  900: 0.55,
  950: 0.35,
};

export default function generatePalette(hex: string): Palette {
  const baseColor = chroma(`#${hex}`);
  const [baseLightness, baseChroma, baseHue] = baseColor.lch();

  return Object.fromEntries(
    shades.map(function (shade) {
      if (shade === 500) {
        return [shade, baseColor.hex()];
      }

      let lightness = baseLightness;

      if (shade < 500) {
        const progress = lightSideProgress[shade];

        lightness = baseLightness + (98 - baseLightness) * progress;
      }

      if (shade > 500) {
        const progress = darkSideProgress[shade];

        lightness = baseLightness + (14 - baseLightness) * progress;
      }

      const color = chroma.lch(
        lightness,
        baseChroma * chromaFactor[shade],
        baseHue,
      );

      return [shade, color.hex()];
    }),
  ) as Palette;
}
