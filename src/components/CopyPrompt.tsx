import { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import { SYSTEM_PROMPT } from '../constants';

export const CopyPrompt = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SYSTEM_PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0d1117] rounded-xl overflow-hidden shadow-2xl border border-gray-800" id="prompt-terminal">
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-400 text-sm font-sans">
          <Terminal size={16} />
          <span>system_prompt.txt</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs font-medium text-gray-300 hover:text-white transition-colors bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded"
          id="copy-button"
        >
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Prompt'}
        </button>
      </div>
      <div className="p-6 overflow-y-auto max-h-[500px]">
        <pre className="text-gray-200 font-sans text-sm leading-relaxed whitespace-pre-wrap select-all">
          {SYSTEM_PROMPT}
        </pre>
      </div>
    </div>
  );
};
