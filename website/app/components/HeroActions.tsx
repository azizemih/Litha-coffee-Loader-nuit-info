'use client';

import { useState } from 'react';
import { showLithaLoader } from 'litha-coffee-loader';

const INSTALL = 'npm install litha-coffee-loader';

/** Hero buttons: brew a real full-screen coffee, and copy the install command. */
export default function HeroActions() {
  const [copied, setCopied] = useState(false);

  return (
    <>
      <div className="hero-actions">
        <button
          type="button"
          className="btn primary"
          onClick={() => showLithaLoader({ duration: 6000, lang: 'fr', jokes: true })}
        >
          ☕ Servez-moi un café
        </button>
        <a className="btn" href="#demo">
          Personnaliser le loader
        </a>
      </div>
      <div className="install-pill">
        <span>
          <span aria-hidden="true">$ </span>
          {INSTALL}
        </span>
        <button
          type="button"
          className="copy"
          aria-live="polite"
          onClick={() =>
            navigator.clipboard.writeText(INSTALL).then(
              () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              },
              () => {},
            )
          }
        >
          {copied ? 'Copié ✓' : 'Copier'}
        </button>
      </div>
    </>
  );
}
