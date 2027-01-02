import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

/** Code sits on an ink card in both themes, like the highlight slab. */
const CodeBlock = ({ code, language = 'tsx', filename }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-card -mx-5 my-5 sm:mx-0 sm:my-6">
      <div className="code-card-head">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-tang" />
            <span className="h-2.5 w-2.5 rounded-full bg-sun" />
            <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
          </div>
          {filename && <span className="truncate font-mono text-xs text-[#bdb5c6] sm:ml-3">{filename}</span>}
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#968ea1] sm:block">{language}</span>
          <button onClick={handleCopy} className="rounded-full p-1.5 text-[#bdb5c6] transition-colors hover:bg-white/10 hover:text-white" title="Copy code" aria-label="Copy code">
            {copied ? <Check className="h-4 w-4 text-[#6fd3a0]" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto p-4 text-xs sm:text-sm" data-lenis-prevent>
        <code className="whitespace-pre font-mono leading-relaxed text-[#f6f1e7]">{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
