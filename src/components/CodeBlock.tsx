type CodeBlockProps = {
  code: string;
};

export default function CodeBlock({ code }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-gray-950">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm text-gray-400">CSS</span>

        <button type="button" className="cursor-pointer text-sm text-gray-300">
          Copy
        </button>
      </div>

      <pre className="overflow-x-auto px-4 pb-4 text-sm text-gray-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}
