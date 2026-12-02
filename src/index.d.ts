export type LithaLang = 'fr' | 'en' | 'ar';
export type LithaStage = 'grind' | 'pour' | 'milk' | 'done';

export interface LithaMessages {
  title?: string;
  grind?: string;
  pour?: string;
  milk?: string;
  done?: string;
  again?: string;
  close?: string;
}

export interface LithaLoaderOptions {
  /** Milliseconds to brew. 0 = you drive it with setProgress(). Default 5000. */
  duration?: number;
  /** 'auto' = the user's browser language. Default 'auto'. */
  lang?: 'auto' | LithaLang;
  /** true = latte (espresso + milk + heart), false = espresso with crema. Default true. */
  milk?: boolean;
  showPercent?: boolean;
  /** Machine color. Default '#0f5a3a' (Litha green). */
  color?: string;
  coffeeColor?: string;
  /** Big text on the machine logo. Default 'Litha'. */
  brand?: string;
  /** Small boxed text under it. Default 'ESPRESSO'; '' hides it. */
  brandSub?: string;
  messages?: LithaMessages;
  text?: string | null;
  textDone?: string | null;
  closeOnDone?: boolean;
  closeDelay?: number;
  again?: boolean;
  /** When done, the user can close it (× button, Escape, click outside). Default true. */
  dismissible?: boolean;
  inline?: boolean;
  container?: HTMLElement | null;
  onDone?: (() => void) | null;
  onStage?: ((stage: LithaStage) => void) | null;
  onClose?: (() => void) | null;
}

export interface LithaLoader {
  setProgress(percent: number): void;
  setLang(lang: LithaLang | 'auto'): void;
  /** Waits at 95% until the promise resolves, then finishes. Closes if it rejects. Returns the same promise. */
  track<T>(promise: Promise<T>): Promise<T>;
  restart(): void;
  complete(): void;
  close(): void;
}

export function showLithaLoader(options?: LithaLoaderOptions): LithaLoader;
export function detectLang(): LithaLang;
export default showLithaLoader;
