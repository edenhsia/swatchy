const colors = [
  { shade: 50, className: "bg-primary-50" },
  { shade: 100, className: "bg-primary-100" },
  { shade: 200, className: "bg-primary-200" },
  { shade: 300, className: "bg-primary-300" },
  { shade: 400, className: "bg-primary-400" },
  { shade: 500, className: "bg-primary-500" },
  { shade: 600, className: "bg-primary-600" },
  { shade: 700, className: "bg-primary-700" },
  { shade: 800, className: "bg-primary-800" },
  { shade: 900, className: "bg-primary-900" },
  { shade: 950, className: "bg-primary-950" },
] as const;

export default function ColorPalette() {
  return (
    <div className="flex gap-3">
      {colors.map((color) => {
        return (
          <div
            key={color.className}
            className="flex flex-1 flex-col items-center gap-1"
          >
            <span>{color.shade}</span>
            <button
              key={color.shade}
              type="button"
              className={`${color.className} aspect-square w-full rounded shadow-md`}
            ></button>
          </div>
        );
      })}
    </div>
  );
}
