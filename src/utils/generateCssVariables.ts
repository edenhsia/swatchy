import type { Palette } from "./generatePalette";

export default function generateCssVariables(palette: Palette) {
  return Object.entries(palette)
    .map(function ([shade, color]) {
      return `--color-primary-${shade}: ${color};`;
    })
    .join("\n");
}
