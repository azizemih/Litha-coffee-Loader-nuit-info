export type LithaLang = 'fr' | 'en' | 'ar';
export type LithaStage = 'grind' | 'pour' | 'milk' | 'foam' | 'done';
export type LithaDrink = 'latte' | 'cappuccino' | 'espresso' | 'long';

export interface LithaMessages {
  title?: string;
  grind?: string;
  pour?: string;
  milk?: string;
  foam?: string;
  done?: string;
  again?: string;
  close?: string;
  /** Funny lines shown one after the other while brewing (when `jokes` is on). */
  jokes?: string[];
}

export interface LithaLoaderOptions {
  /** Milliseconds to brew. 0 = you drive it with setProgress(). Default 5000. */
  duration?: number;
  /** Unknown loading time: the glass fills slower and slower, never ends by itself; finish with complete(), track() or setProgress(). Default false. */
  indeterminate?: boolean;
  /** 'auto' = the user's browser language. Default 'auto'. */
  lang?: 'auto' | LithaLang;
  /** Which coffee to brew. Default 'latte'. */
  drink?: LithaDrink;
  /** Older shortcut: false = espresso (same as drink: 'espresso'). Ignored when `drink` is set. */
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
  /** Show funny lines while brewing. Default false. */
  jokes?: boolean;
  /** Milliseconds between two funny lines. Default 3500. */
  jokeInterval?: number;
  /** Coffee machine sounds (Web Audio, no files). Default false. Browsers only play sound after a user click. */
  sound?: boolean;
  /** 2.5D: the machine leans toward the mouse, with parallax layers. Off for reduced motion. Default true. */
  tilt?: boolean;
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
