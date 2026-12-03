'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { showLithaLoader } from 'litha-coffee-loader';
import type { LithaDrink, LithaLang, LithaLoader, LithaLoaderOptions } from 'litha-coffee-loader';
import CodeBlock from './CodeBlock';

type Mode = 'timed' | 'promise' | 'unknown' | 'manual';
type Lang = 'auto' | LithaLang;

const DRINKS: { id: LithaDrink; label: string }[] = [
  { id: 'latte', label: 'Latte' },
  { id: 'cappuccino', label: 'Cappuccino' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'long', label: 'Café long' },
];

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: 'timed', label: 'Durée fixe', hint: 'Le verre se remplit pendant la durée choisie, puis le café est prêt.' },
  { id: 'promise', label: 'Vraie requête', hint: 'track(promise) : le loader attend à 95 % que la requête (simulée) se termine.' },
  { id: 'unknown', label: 'Durée inconnue', hint: 'Pas de pourcentage : le verre ralentit près de la fin, puis termine quand le travail est fini (ici entre 4 et 9 s).' },
  { id: 'manual', label: 'Manuel', hint: 'Vous donnez la progression réelle avec setProgress(0 à 100). Bougez le curseur.' },
];

const LANGS: { id: Lang; label: string }[] = [
  { id: 'fr', label: 'Français' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية' },
  { id: 'auto', label: 'Auto (navigateur)' },
];

const DEFAULT_COLOR = '#0f5a3a';
const DEFAULT_COFFEE = '#4a2c1a';

/**
 * Drives a loader the way the chosen mode would in a real app.
 * Returns a cleanup function that cancels the simulated work.
 */
function drive(loader: LithaLoader, mode: Mode, duration: number): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  if (mode === 'promise') {
    // Stands for fetch(...): the request ends 1.5 s after the glass reaches 95%.
    loader.track(new Promise<void>((resolve) => { timer = setTimeout(resolve, duration + 1500); }));
  } else if (mode === 'unknown') {
    timer = setTimeout(() => loader.complete(), 4000 + Math.random() * 5000);
  }
  return () => clearTimeout(timer);
}

function buildCode(o: {
  drink: LithaDrink; mode: Mode; duration: number; lang: Lang; color: string; coffeeColor: string;
  showPercent: boolean; jokes: boolean; sound: boolean; tilt: boolean;
}): string {
  const opts: string[] = [];
  if (o.drink !== 'latte') opts.push(`drink: '${o.drink}'`);
  if (o.mode === 'manual') opts.push('duration: 0');
  else if (o.mode === 'unknown') opts.push('indeterminate: true');
  else if (o.duration !== 5000) opts.push(`duration: ${o.duration}`);
  if (o.lang !== 'auto') opts.push(`lang: '${o.lang}'`);
  if (o.color.toLowerCase() !== DEFAULT_COLOR) opts.push(`color: '${o.color}'`);
  if (o.coffeeColor.toLowerCase() !== DEFAULT_COFFEE) opts.push(`coffeeColor: '${o.coffeeColor}'`);
  if (!o.showPercent) opts.push('showPercent: false');
  if (o.jokes) opts.push('jokes: true');
  if (o.sound) opts.push('sound: true');
  if (!o.tilt) opts.push('tilt: false');

  const args = opts.length ? `{\n  ${opts.join(',\n  ')},\n}` : '';
  let code = `import { showLithaLoader } from 'litha-coffee-loader';\n\nconst loader = showLithaLoader(${args});`;
  if (o.mode === 'promise') code += `\n\n// attend à 95 % la fin de la requête\nconst data = await loader.track(fetch('/api/data').then((r) => r.json()));`;
  if (o.mode === 'unknown') code += `\n\nawait doSomethingLong();\nloader.complete();`;
  if (o.mode === 'manual') code += `\n\nloader.setProgress(40);  // 0 à 100\nloader.setProgress(100); // café prêt`;
  return code;
}

export default function Playground() {
  const [drink, setDrink] = useState<LithaDrink>('latte');
  const [mode, setMode] = useState<Mode>('timed');
  const [duration, setDuration] = useState(6000);
  const [lang, setLang] = useState<Lang>('fr');
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [coffeeColor, setCoffeeColor] = useState(DEFAULT_COFFEE);
  const [showPercent, setShowPercent] = useState(true);
  const [jokes, setJokes] = useState(true);
  const [sound, setSound] = useState(false);
  const [tilt, setTilt] = useState(true);
  const [progress, setProgress] = useState(0);
  const [run, setRun] = useState(0); // bumped by "Préparer à nouveau"

  const stageRef = useRef<HTMLDivElement>(null);
  const inlineRef = useRef<LithaLoader | null>(null);
  const doneRef = useRef(false);

  const options = useMemo<LithaLoaderOptions>(
    () => ({
      drink, lang, color, coffeeColor, showPercent, jokes, sound, tilt,
      duration: mode === 'manual' ? 0 : duration,
      indeterminate: mode === 'unknown',
    }),
    [drink, lang, color, coffeeColor, showPercent, jokes, sound, tilt, mode, duration],
  );

  // Live preview inside the stage: rebuilt whenever an option changes.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    doneRef.current = false;
    const loader = showLithaLoader({
      ...options,
      inline: true,
      container: stage,
      closeOnDone: false,
      again: mode === 'timed',
      onDone: () => { doneRef.current = true; },
    });
    inlineRef.current = loader;
    const stop = drive(loader, mode, duration);
    return () => {
      stop();
      loader.close();
      if (inlineRef.current === loader) inlineRef.current = null;
    };
  }, [options, mode, duration, run]);

  function changeMode(next: Mode) {
    setMode(next);
    setProgress(0);
  }

  function onManual(value: number) {
    setProgress(value);
    const loader = inlineRef.current;
    if (!loader) return;
    if (doneRef.current && value < 100) { // coffee was ready: start a new one from the slider position
      doneRef.current = false;
      loader.restart();
    }
    loader.setProgress(value);
  }

  function brewAgain() {
    setProgress(0);
    setRun((n) => n + 1);
  }

  function brewFullscreen() {
    const loader = showLithaLoader({ ...options, closeDelay: 1200 });
    if (mode !== 'manual') { drive(loader, mode, duration); return; }
    // Manual mode: simulate a real progress that arrives in uneven steps.
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 14);
      loader.setProgress(p);
      if (p >= 100) clearInterval(id);
    }, 350);
  }

  const code = buildCode({ drink, mode, duration, lang, color, coffeeColor, showPercent, jokes, sound, tilt });
  const modeHint = MODES.find((m) => m.id === mode)?.hint;

  return (
    <div className="playground">
      <form className="controls card" onSubmit={(e) => e.preventDefault()} aria-label="Options du loader">
        <fieldset>
          <legend>Boisson</legend>
          <div className="chips">
            {DRINKS.map((d) => (
              <label className="chip" key={d.id}>
                <input type="radio" name="drink" value={d.id} checked={drink === d.id} onChange={() => setDrink(d.id)} />
                <span>{d.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Chargement</legend>
          <div className="chips">
            {MODES.map((m) => (
              <label className="chip" key={m.id}>
                <input type="radio" name="mode" value={m.id} checked={mode === m.id} onChange={() => changeMode(m.id)} />
                <span>{m.label}</span>
              </label>
            ))}
          </div>
          <p className="hint">{modeHint}</p>
        </fieldset>

        {mode !== 'manual' && (
          <div>
            <label className="field-label" htmlFor="pg-duration">
              {mode === 'unknown' ? 'Rythme' : 'Durée'}
            </label>
            <div className="range">
              <input
                id="pg-duration" type="range" min={2000} max={10000} step={500}
                value={duration} onChange={(e) => setDuration(Number(e.target.value))}
              />
              <output htmlFor="pg-duration">{(duration / 1000).toFixed(1)} s</output>
            </div>
          </div>
        )}

        <div>
          <span className="field-label">Couleurs</span>
          <div className="row">
            <label className="color">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} /> Machine
            </label>
            <label className="color">
              <input type="color" value={coffeeColor} onChange={(e) => setCoffeeColor(e.target.value)} /> Café
            </label>
            {(color !== DEFAULT_COLOR || coffeeColor !== DEFAULT_COFFEE) && (
              <button type="button" className="btn small" onClick={() => { setColor(DEFAULT_COLOR); setCoffeeColor(DEFAULT_COFFEE); }}>
                Couleurs Litha
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="pg-lang">Langue des messages</label>
          <div>
            <select id="pg-lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
              {LANGS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
          </div>
        </div>

        <fieldset>
          <legend>Extras</legend>
          <div className="row">
            <label className="check">
              <input type="checkbox" checked={showPercent} onChange={(e) => setShowPercent(e.target.checked)} /> Pourcentage
            </label>
            <label className="check">
              <input type="checkbox" checked={jokes} onChange={(e) => setJokes(e.target.checked)} /> Messages humoristiques
            </label>
            <label className="check">
              <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> Son
            </label>
            <label className="check">
              <input type="checkbox" checked={tilt} onChange={(e) => setTilt(e.target.checked)} /> Effet 2.5D
            </label>
          </div>
        </fieldset>
      </form>

      <div className="preview">
        <div className="stage" ref={stageRef} />
        {mode === 'manual' && (
          <div className="manual">
            <label className="field-label" htmlFor="pg-progress">Progression : setProgress({progress})</label>
            <div className="range">
              <input
                id="pg-progress" type="range" min={0} max={100} value={progress}
                onChange={(e) => onManual(Number(e.target.value))}
              />
              <output htmlFor="pg-progress">{progress} %</output>
            </div>
          </div>
        )}
        <div className="stage-actions">
          <button type="button" className="btn primary" onClick={brewFullscreen}>Plein écran</button>
          <button type="button" className="btn" onClick={brewAgain}>Préparer à nouveau</button>
        </div>
        <CodeBlock code={code} />
      </div>
    </div>
  );
}
