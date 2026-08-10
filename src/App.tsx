import ColorInput from "./components/ColorInput";
import ColorPalette from "./components/ColorPalette";
import CodeBlock from "./components/CodeBlock";
import generatePalette from "./utils/generatePalette";

function App() {
  function handleGenerate(hex: string) {
    const palette = generatePalette(hex);

    Object.entries(palette).forEach(function ([shade, color]) {
      document.documentElement.style.setProperty(
        `--color-primary-${shade}`,
        color,
      );
    });
  }

  return (
    <div className="pt-8">
      <div className="container mx-auto space-y-6">
        <h1 className="text-center text-2xl font-medium">Swatchy</h1>
        <ColorInput onGenerate={handleGenerate} />
        <ColorPalette />
        <CodeBlock />
      </div>
    </div>
  );
}

export default App;
