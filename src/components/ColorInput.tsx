import { useState } from "react";
import chroma from "chroma-js";

type ColorInputProps = {
  primaryColor: string;
  onGenerate: (hex: string) => void;
};

export default function ColorInput({
  primaryColor,
  onGenerate,
}: ColorInputProps) {
  const [value, setValue] = useState("738b8e");
  const [error, setError] = useState("");

  const buttonTextColor =
    chroma(primaryColor).luminance() > 0.5 ? "text-black" : "text-white";

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value.replace(/^#/, "");

    setValue(inputValue);
    setError("");
  }

  function handleGenerate() {
    if (!chroma.valid(`#${value}`)) {
      setError("Please enter a valid HEX color.");
      return;
    }

    onGenerate(value);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleGenerate();
    }
  }

  return (
    <div>
      <p className="mb-3 text-sm text-gray-500">
        Enter the HEX value for your primary-500 color.
      </p>

      <div className="flex items-start gap-4">
        <div className="w-full">
          <div
            className={`flex items-center rounded bg-white outline-2 ${
              error ? "outline-red-500" : "outline-primary-600"
            }`}
          >
            <span className="pl-3 text-gray-500">#</span>

            <input
              id="primary-color"
              type="text"
              value={value}
              maxLength={7}
              placeholder="738b8e"
              className="w-full p-2 outline-none"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </div>

          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>

        <button
          type="button"
          className={`bg-primary-500 cursor-pointer rounded px-4 py-2 ${buttonTextColor}`}
          onClick={handleGenerate}
        >
          Generate
        </button>
      </div>
    </div>
  );
}
