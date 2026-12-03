'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

/** Copies an answer's text to the clipboard and says whether it worked. */
export default function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 hover:text-columbia-600 transition-colors"
    >
      {status === 'copied' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span aria-live="polite">
        {status === 'copied' ? 'Copied' : status === 'failed' ? "Couldn't copy" : 'Copy'}
      </span>
    </button>
  );
}
