import ColorInput from "./components/ColorInput";
import ColorPalette from "./components/ColorPalette";
import CodeBlock from "./components/CodeBlock";

function App() {
  return (
    <div className="pt-8">
      <div className="container mx-auto space-y-6">
        <h1 className="text-center text-2xl font-medium">Swatchy</h1>
        <ColorInput />
        <ColorPalette />
        <CodeBlock />
      </div>
    </div>
  );
}

export default App;
