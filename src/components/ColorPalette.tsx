import { useState } from "react";
import chroma from "chroma-js";
import { Check, Copy } from "lucide-react";

import { type Palette } from "../utils/generatePalette";

type ColorPaletteProps = {
  palette: Palette;
};

export default function ColorPalette({ palette }: ColorPaletteProps) {
  const [copiedShade, setCopiedShade] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
      {Object.entries(palette).map(function ([shade, color]) {
        const isCopied = copiedShade === shade;

        const iconColor =
          chroma(color).luminance() > 0.5 ? "text-black" : "text-white";

        async function handleCopy() {
          await navigator.clipboard.writeText(color);

          setCopiedShade(shade);

          setTimeout(function () {
            setCopiedShade(null);
          }, 1000);
        }

        return (
          <div key={shade} className="flex min-w-0 flex-col gap-1 text-center">
            <span className="text-xs sm:text-sm">{shade}</span>

            <button
              type="button"
              onClick={handleCopy}
              className="group relative aspect-square w-full cursor-pointer rounded shadow-md"
              style={{ backgroundColor: color }}
            >
              <span className="absolute inset-0 flex items-center justify-center">
                {isCopied ? (
                  <Check size={20} className={iconColor} />
                ) : (
                  <Copy
                    size={20}
                    className={`${iconColor} opacity-0 transition-opacity group-hover:opacity-100`}
                  />
                )}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
