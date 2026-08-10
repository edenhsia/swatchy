export default function CodeBlock() {
  const code = `--color-primary-50: #f8fafa;
--color-primary-100: #f1f4f4;
--color-primary-200: #e5eaea;
--color-primary-300: #d5dddd;
--color-primary-400: #a7b6b8;
--color-primary-500: #738b8e;
--color-primary-600: #5a7073;
--color-primary-700: #4b5e61;
--color-primary-800: #344447;
--color-primary-900: #293638;
--color-primary-950: #192123;`;

  return (
    <section className="relative overflow-hidden rounded-xl bg-zinc-950 text-zinc-100">
      <button
        type="button"
        className="absolute top-3 right-3 rounded-md bg-white/10 px-3 py-1.5 text-sm hover:bg-white/15"
      >
        Copy
      </button>

      <pre className="overflow-x-auto p-5 pr-24 text-sm leading-6">
        <code>{code}</code>
      </pre>
    </section>
  );
}
