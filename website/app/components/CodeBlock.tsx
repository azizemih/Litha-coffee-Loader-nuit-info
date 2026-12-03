'use client';

import { useEffect, useRef, useState } from 'react';

/** A code sample with a "copy" button. */
export default function CodeBlock({ code, lang = 'js' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard not allowed (e.g. not https): the code stays selectable by hand.
    }
  }

  return (
    <div className="code">
      <span className="code-lang">{lang}</span>
      <button type="button" className="copy" onClick={copy} aria-live="polite">
        {copied ? 'Copié ✓' : 'Copier'}
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
