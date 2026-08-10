import { useState } from "react";

import ColorInput from "./components/ColorInput";
import ColorPalette from "./components/ColorPalette";
import CodeBlock from "./components/CodeBlock";
import generatePalette, { type Palette } from "./utils/generatePalette";
import generateCssVariables from "./utils/generateCssVariables";

const defaultPalette = generatePalette("738b8e");

function App() {
  const [palette, setPalette] = useState<Palette>(defaultPalette);

  function handleGenerate(hex: string) {
    const newPalette = generatePalette(hex);

    setPalette(newPalette);

    Object.entries(newPalette).forEach(function ([shade, color]) {
      document.documentElement.style.setProperty(
        `--color-primary-${shade}`,
        color,
      );
    });
  }

  const code = generateCssVariables(palette);

  return (
    <div className="pt-8">
      <div className="container mx-auto space-y-6 px-4">
        <h1 className="text-center text-2xl font-medium">Swatchy</h1>
        <ColorInput primaryColor={palette[500]} onGenerate={handleGenerate} />
        <ColorPalette palette={palette} />
        <CodeBlock code={code} />
      </div>
    </div>
  );
}

export default App;
