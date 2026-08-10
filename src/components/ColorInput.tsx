import { useState } from "react";

type ColorInputProps = {
  onGenerate: (hex: string) => void;
};

export default function ColorInput({ onGenerate }: ColorInputProps) {
  const [value, setValue] = useState("5a7073");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value.replace(/^#/, "");

    setValue(inputValue);
  }

  function handleGenerate() {
    onGenerate(`#${value}`);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleGenerate();
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm text-gray-500">
        Enter the HEX value for your primary-500 color.
      </p>

      <div className="flex items-center gap-4">
        <div className="focus-within:outline-primary-600 flex w-full items-center rounded bg-white focus-within:outline-2">
          <span className="pl-3 text-gray-500">#</span>

          <input
            id="primary-color"
            type="text"
            value={value}
            maxLength={7}
            className="w-full p-2 outline-none"
            placeholder="5a7073"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button
          className="bg-primary-600 cursor-pointer rounded px-4 py-2 text-white"
          onClick={handleGenerate}
        >
          Generate
        </button>
      </div>
    </div>
  );
}
