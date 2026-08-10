import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CodeBlockProps = {
  code: string;
};

export default function CodeBlock({ code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    setTimeout(function () {
      setCopied(false);
    }, 1000);
  }

  return (
    <div className="overflow-hidden rounded-xl bg-gray-950">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm text-gray-400">CSS</span>

        <button
          type="button"
          onClick={handleCopy}
          className="flex cursor-pointer items-center gap-2 text-sm text-gray-300 hover:text-white"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto px-4 pb-4 text-sm text-gray-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}
