import { useState } from 'react';
import { Play, RotateCcw, Check, Copy } from 'lucide-react';

interface RunnableCodeProps {
  code: string;
  language?: string;
  filename?: string;
  defaultOutput?: string;
  onRun?: () => string;
}

const RunnableCode = ({ 
  code, 
  language = 'javascript', 
  filename,
  defaultOutput = '',
  onRun 
}: RunnableCodeProps) => {
  const [output, setOutput] = useState<string>(defaultOutput);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setHasRun(true);
    
    setTimeout(() => {
      if (onRun) {
        setOutput(onRun());
      } else {
        // Default simulation
        try {
          // Simple eval for demo - in production use sandboxed execution
          const result = eval(code);
          setOutput(String(result ?? 'undefined'));
        } catch (err: any) {
          setOutput(`Error: ${err.message}`);
        }
      }
      setIsRunning(false);
    }, 500);
  };

  const handleReset = () => {
    setOutput(defaultOutput);
    setHasRun(false);
  };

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
          <span className="tag ml-1 flex-shrink-0 bg-sun text-night sm:ml-2">Runs here</span>
        </div>
        <div className="flex flex-shrink-0 items-center gap-1">
          <span className="mr-2 hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#968ea1] sm:block">{language}</span>
          <button onClick={handleCopy} className="rounded-full p-1.5 text-[#bdb5c6] transition-colors hover:bg-white/10 hover:text-white" title="Copy code" aria-label="Copy code">
            {copied ? <Check className="h-4 w-4 text-[#6fd3a0]" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto border-b border-white/10 p-4 text-xs sm:text-sm" data-lenis-prevent>
        <code className="whitespace-pre font-mono leading-relaxed text-[#f6f1e7]">{code}</code>
      </pre>

      <div className="flex items-center gap-2 px-4 py-3">
        <button onClick={handleRun} disabled={isRunning} className="btn btn-sun btn-sm disabled:cursor-not-allowed disabled:opacity-50">
          <Play className="h-3.5 w-3.5" />
          {isRunning ? 'Running...' : 'Run'}
        </button>
        {hasRun && (
          <button onClick={handleReset} className="btn btn-sm border-[1.5px] border-white/25 text-[#f6f1e7] hover:border-white/60">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {hasRun && (
        <div className="border-t border-white/10 bg-black/25 px-4 py-3">
          <div className="eyebrow mb-2 text-[10px] text-[#968ea1]">Output</div>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs text-[#6fd3a0] sm:text-sm">{output || '(no output)'}</pre>
        </div>
      )}
    </div>
  );
};

export default RunnableCode;
