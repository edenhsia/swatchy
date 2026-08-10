export default function ColorInput() {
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
            maxLength={6}
            className="w-full p-2 outline-none"
            placeholder="5a7073"
          />
        </div>

        <button className="bg-primary-600 rounded px-4 py-2 text-white">
          Generate
        </button>
      </div>
    </div>
  );
}
