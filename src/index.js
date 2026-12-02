// litha-coffee-loader v1.2 — a Litha Espresso coffee machine that fills a glass while your app loads:
// grinding beans -> espresso -> milk -> latte-art heart. No dependencies.

const CSS = `
.llc-overlay{--llc-color:#0f5a3a;--llc-coffee:#4a2c1a;--llc-e:0;--llc-m:0;
  position:fixed;inset:0;z-index:9999;display:grid;place-items:center;
  background:rgba(10,61,40,.55);font-family:Georgia,serif;transition:opacity .4s}
.llc-overlay,.llc-overlay *,.llc-overlay *:before,.llc-overlay *:after{box-sizing:border-box}
.llc-overlay.llc-leaving{opacity:0}
.llc-modal{position:relative;background:#f7f5ef;color:#1c2a24;border-radius:18px;padding:1.5rem clamp(.75rem,4vw,2rem);
  width:min(320px,92vw);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.llc-modal:focus{outline:none}
.llc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.llc-scene{position:relative;width:240px;height:300px;margin:0 auto;contain:layout paint}
.llc-scene>*,.llc-rig>*{position:absolute}
.llc-rig{left:0;top:25px;width:240px;height:275px}
.llc-overlay[data-stage=grind] .llc-rig{animation:llc-shake .12s linear infinite}
.llc-dark{filter:brightness(.7)}
.llc-top{left:30px;top:0;width:180px;height:34px;background:var(--llc-color);border-radius:16px 16px 4px 4px}
.llc-body{left:30px;top:26px;width:180px;height:130px;background:var(--llc-color);color:#fff;
  display:flex;align-items:center;justify-content:center;border-radius:6px 6px 10px 10px}
.llc-logo{width:92px;height:92px;border-radius:50%;border:2px solid rgba(255,255,255,.85);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.llc-logo b{font:italic 400 1.5rem/1 'Segoe Script','Brush Script MT',Georgia,cursive}
.llc-logo small{font:600 .5rem/1 system-ui,sans-serif;letter-spacing:.14em;border:1px solid #fff;padding:3px 4px 2px}
.llc-logo small:empty{display:none}
.llc-led{left:48px;top:42px;width:10px;height:10px;border-radius:50%;background:#e0a43a;animation:llc-blink .8s ease-in-out infinite;transition:background .3s,box-shadow .3s}
.llc-done .llc-led{background:#6be08c;animation:none;box-shadow:0 0 8px 2px rgba(107,224,140,.5)}
.llc-spout{left:108px;top:156px;width:24px;height:20px;background:var(--llc-color);border-radius:0 0 8px 8px}
.llc-stream{left:117px;top:176px;width:6px;height:85px;background:var(--llc-coffee);border-radius:3px;overflow:hidden;
  transition:opacity .3s,background .3s}
.llc-overlay[data-stage=grind] .llc-stream,.llc-done .llc-stream{opacity:0}
.llc-stream:before{content:"";position:absolute;left:0;right:0;top:-30px;height:30px;will-change:transform;
  background:linear-gradient(transparent,rgba(255,255,255,.4),transparent)}
.llc-overlay[data-stage=pour] .llc-stream:before,.llc-overlay[data-stage=milk] .llc-stream:before{animation:llc-flow .7s linear infinite}
.llc-overlay[data-stage=milk] .llc-stream{background:#f3e3cf}
.llc-glass{left:85px;top:190px;width:70px;height:72px;border:3px solid #9fb3aa;border-top-color:transparent;
  border-radius:2px 2px 14px 14px;overflow:hidden;background:rgba(255,255,255,.5)}
.llc-done .llc-glass{animation:llc-bounce .5s ease-out}
.llc-coffee,.llc-milk{position:absolute;inset:0;will-change:transform;transition:transform .3s ease-out}
.llc-coffee{background:var(--llc-coffee);transform:translateY(calc((1 - var(--llc-e))*100%))}
.llc-milk{background:#f3e3cf;transform:translateY(calc((1 - var(--llc-e) - var(--llc-m))*100%))}
.llc-coffee:before,.llc-milk:before{content:"";position:absolute;left:-10%;top:-4px;width:120%;height:8px;
  background:inherit;border-radius:50%;opacity:0;transition:opacity .4s}
.llc-overlay[data-stage=pour] .llc-coffee:before,.llc-overlay[data-stage=milk] .llc-milk:before{
  opacity:1;animation:llc-wave 1.1s ease-in-out infinite alternate}
.llc-espresso.llc-done .llc-coffee:before{opacity:1;background:#c8935a;animation:none}
.llc-art{position:absolute;left:50%;top:12px;width:12px;height:12px;background:#f3e3cf;
  transform:translateX(-50%) rotate(-45deg) scale(0)}
.llc-art:before,.llc-art:after{content:"";position:absolute;width:12px;height:12px;background:#f3e3cf;border-radius:50%}
.llc-art:before{top:-6px;left:0}.llc-art:after{left:6px;top:0}
.llc-espresso .llc-art{display:none}
.llc-done .llc-art{animation:llc-pop .5s .2s ease-out forwards,llc-beat .6s .9s ease-in-out}
.llc-shine{position:absolute;top:0;bottom:0;left:-30px;width:16px;opacity:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent)}
.llc-done .llc-shine{animation:llc-shine .6s .1s ease-out forwards}
.llc-again{display:none;font:inherit;margin-top:.6rem;padding:.4rem 1rem;border-radius:999px;cursor:pointer;
  border:2px solid var(--llc-color);background:transparent;color:var(--llc-color)}
.llc-again:hover{background:var(--llc-color);color:#fff}
.llc-done .llc-again{display:inline-block}
.llc-close{display:none;position:absolute;top:.5rem;inset-inline-end:.5rem;width:2rem;height:2rem;padding:0;border:0;
  border-radius:50%;background:transparent;color:#1c2a24;font-size:1.4rem;line-height:1;cursor:pointer}
.llc-close:hover{background:rgba(15,90,58,.12)}
.llc-done .llc-close{display:block}
.llc-again:focus-visible,.llc-close:focus-visible{outline:3px solid #e0a43a;outline-offset:2px}
.llc-overlay.llc-inline{position:absolute;background:none}
.llc-inline .llc-modal{box-shadow:none;background:transparent}
.llc-tray{left:30px;top:262px;width:180px;height:8px;background:var(--llc-color);border-radius:4px}
.llc-steam{left:95px;top:150px;width:50px;height:40px}
.llc-steam i{position:absolute;bottom:0;width:8px;height:22px;background:rgba(70,90,80,.35);border-radius:50%;filter:blur(3px);opacity:0}
.llc-steam i:nth-child(1){left:6px}.llc-steam i:nth-child(2){left:21px}.llc-steam i:nth-child(3){left:36px}
.llc-done .llc-steam i{animation:llc-rise 1.4s ease-out infinite}
.llc-done .llc-steam i:nth-child(2){animation-delay:.2s}.llc-done .llc-steam i:nth-child(3){animation-delay:.4s}
.llc-beans{left:0;top:0;width:240px;height:60px}
.llc-beans i{position:absolute;top:0;width:8px;height:12px;background:#4a2c1a;border-radius:50%;opacity:0}
.llc-overlay[data-stage=grind] .llc-beans i{animation:llc-bean .8s linear infinite}
.llc-beans i:nth-child(1){left:95px}.llc-beans i:nth-child(2){left:112px;animation-delay:.15s}
.llc-beans i:nth-child(3){left:128px;animation-delay:.3s}.llc-beans i:nth-child(4){left:104px;animation-delay:.45s}
.llc-beans i:nth-child(5){left:120px;animation-delay:.6s}
.llc-label{margin:1rem 0 .25rem;font-size:1.05rem;min-height:1.6rem}
.llc-msg{display:inline-block}
.llc-swap{animation:llc-text .4s ease-out}
@keyframes llc-blink{50%{opacity:.25}}
@keyframes llc-shake{0%,100%{transform:translateX(-1px)}50%{transform:translateX(1px)}}
@keyframes llc-bean{0%{opacity:1;transform:translateY(0)}80%{opacity:1}100%{opacity:0;transform:translateY(40px)}}
@keyframes llc-bounce{40%{transform:translateY(-8px)}70%{transform:translateY(0)}85%{transform:translateY(-3px)}}
@keyframes llc-pop{to{transform:translateX(-50%) rotate(-45deg) scale(1)}}
@keyframes llc-beat{50%{transform:translateX(-50%) rotate(-45deg) scale(1.18)}}
@keyframes llc-shine{0%{opacity:0;transform:translateX(0) skewX(-20deg)}20%{opacity:1}100%{opacity:0;transform:translateX(120px) skewX(-20deg)}}
@keyframes llc-wave{from{transform:translateX(-6px) scaleY(.8)}to{transform:translateX(6px) scaleY(1.4)}}
@keyframes llc-text{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes llc-flow{to{transform:translateY(120px)}}
@keyframes llc-rise{0%{opacity:0;transform:translateY(10px)}30%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
@media (prefers-reduced-motion:reduce){
  .llc-rig,.llc-led,.llc-steam i,.llc-beans i,.llc-glass,.llc-shine,.llc-art,.llc-coffee:before,.llc-milk:before,.llc-swap,.llc-stream:before{animation:none!important}
  .llc-coffee,.llc-milk{transition:none}
  .llc-overlay{transition:none}.llc-done .llc-art{transform:translateX(-50%) rotate(-45deg) scale(1)}}
`;

const MESSAGES = {
  fr: { title: 'Litha Espresso – chargement en cours', grind: 'Mouture des grains…', pour: 'Extraction de l’espresso…', milk: 'Ajout du lait…', done: 'Votre café est prêt', again: 'Un autre café', close: 'Fermer' },
  en: { title: 'Litha Espresso – loading', grind: 'Grinding the beans…', pour: 'Pulling the espresso…', milk: 'Adding the milk…', done: 'Your coffee is ready', again: 'Another cup', close: 'Close' },
  ar: { title: 'Litha Espresso – جارٍ التحميل', grind: 'جارٍ طحن البن…', pour: 'جارٍ استخلاص الإسبريسو…', milk: 'جارٍ إضافة الحليب…', done: 'قهوتك جاهزة', again: 'كوب آخر', close: 'إغلاق' },
};

/** Language of the user's browser, limited to the supported ones (fr, en, ar). Falls back to English. */
export function detectLang() {
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const code = ((nav && (nav.languages && nav.languages[0] || nav.language)) || 'en').slice(0, 2).toLowerCase();
  return MESSAGES[code] ? code : 'en';
}

function injectStyles() {
  if (document.querySelector('style[data-litha-loader]')) return;
  const style = document.createElement('style');
  style.setAttribute('data-litha-loader', '');
  style.textContent = CSS;
  document.head.appendChild(style);
}

const clamp = (x) => Math.min(1, Math.max(0, x));
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
let uid = 0;

/**
 * Show the loader. See README.md (or src/index.d.ts) for every option.
 * @returns {{ setProgress(percent:number):void, setLang(lang:string):void, track<T>(p:Promise<T>):Promise<T>,
 *             restart():void, complete():void, close():void }}
 */
export function showLithaLoader(options = {}) {
  const o = {
    duration: 5000, lang: 'auto', milk: true, showPercent: true,
    color: '#0f5a3a', coffeeColor: '#4a2c1a', brand: 'Litha', brandSub: 'ESPRESSO', messages: {},
    text: null, textDone: null, closeOnDone: true, closeDelay: 1500, again: false, dismissible: true, inline: false,
    container: null, onDone: null, onStage: null, onClose: null,
    ...options,
  };
  const container = o.container || document.body;
  if (!container || typeof container.appendChild !== 'function') {
    throw new TypeError('litha-coffee-loader: `container` must be a DOM element');
  }

  injectStyles();
  const id = 'llc-' + (++uid);

  const overlay = document.createElement('div');
  overlay.className = 'llc-overlay' + (o.inline ? ' llc-inline' : '') + (o.milk ? '' : ' llc-espresso');
  overlay.dataset.stage = 'grind';
  overlay.style.setProperty('--llc-color', o.color);
  overlay.style.setProperty('--llc-coffee', o.coffeeColor);
  overlay.innerHTML = `
    <div class="llc-modal" ${o.inline ? '' : 'role="dialog" aria-modal="true"'} aria-labelledby="${id}-t" tabindex="-1">
      ${o.inline || !o.dismissible ? '' : '<button type="button" class="llc-close"><span aria-hidden="true">×</span></button>'}
      <span id="${id}-t" class="llc-sr"></span>
      <div class="llc-scene" role="progressbar" aria-labelledby="${id}-t" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div class="llc-beans" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="llc-rig" aria-hidden="true">
          <div class="llc-top llc-dark"></div>
          <div class="llc-body"><div class="llc-logo"><b></b><small></small></div></div>
          <div class="llc-led"></div>
          <div class="llc-spout llc-dark"></div>
          <div class="llc-stream"></div>
          <div class="llc-glass">
            <div class="llc-milk"></div><div class="llc-coffee"></div><div class="llc-art"></div><div class="llc-shine"></div>
          </div>
          <div class="llc-tray llc-dark"></div>
          <div class="llc-steam"><i></i><i></i><i></i></div>
        </div>
      </div>
      <p class="llc-label"><span class="llc-msg" role="status"></span><span class="llc-pct" aria-hidden="true"></span></p>
      ${o.again ? '<button type="button" class="llc-again"></button>' : ''}
    </div>`;
  const q = (s) => overlay.querySelector(s);
  const modal = q('.llc-modal'), scene = q('.llc-scene'), title = q('.llc-sr'), label = q('.llc-label');
  const msgEl = q('.llc-msg'), pctEl = q('.llc-pct'), againBtn = q('.llc-again'), closeBtn = q('.llc-close');
  q('.llc-logo b').textContent = o.brand || '';
  q('.llc-logo small').textContent = o.brandSub || '';

  let msgs;
  function buildMessages() {
    const lang = o.lang === 'auto' ? detectLang() : o.lang;
    msgs = { ...(MESSAGES[lang] || MESSAGES.en), ...o.messages };
    if (o.text) msgs.grind = msgs.pour = msgs.milk = o.text;
    if (o.textDone) msgs.done = o.textDone;
    modal.lang = MESSAGES[lang] ? lang : 'en';
    label.dir = lang === 'ar' ? 'rtl' : 'ltr';
    title.textContent = msgs.title;
    if (againBtn) againBtn.textContent = msgs.again;
    if (closeBtn) closeBtn.setAttribute('aria-label', msgs.close);
  }
  buildMessages();
  container.appendChild(overlay);

  const grindEnd = o.milk ? 0.12 : 0.15;
  const pourEnd = o.milk ? 0.65 : 1;
  let finished = false, closed = false, raf = null, timerOn = false, rush = null, closeTimer = null;
  let stage = null, current = 0, lastMsg = '', lastPct = '', lastE = '', lastM = '', lastNow = -1;
  let pending = 0, generation = 0;

  function render(p) {
    current = p;
    const e = clamp((p - grindEnd) / (pourEnd - grindEnd));
    const m = o.milk ? clamp((p - pourEnd) / (1 - pourEnd)) : 0;
    const ev = (e * (o.milk ? 0.6 : 0.9)).toFixed(3), mv = (m * 0.3).toFixed(3);
    if (ev !== lastE) { lastE = ev; overlay.style.setProperty('--llc-e', ev); }
    if (mv !== lastM) { lastM = mv; overlay.style.setProperty('--llc-m', mv); }

    const next = p >= 1 ? 'done' : p < grindEnd ? 'grind' : p < pourEnd ? 'pour' : 'milk';
    if (next !== stage) {
      stage = next;
      overlay.dataset.stage = next;
      if (typeof o.onStage === 'function') o.onStage(next);
    }
    const now = Math.round(p * 100);
    if (now !== lastNow) { lastNow = now; scene.setAttribute('aria-valuenow', String(now)); }
    const pct = o.showPercent && next !== 'done' ? ` ${now}%` : '';
    const msg = msgs[next];
    if (msg !== lastMsg) { // new message: slide/fade it in (textContent keeps custom text safe)
      lastMsg = msg;
      msgEl.textContent = msg;
      msgEl.classList.remove('llc-swap');
      void msgEl.offsetWidth; // restart the animation
      msgEl.classList.add('llc-swap');
    }
    if (pct !== lastPct) { lastPct = pct; pctEl.textContent = pct; } // percent just updates, no animation
  }

  function stopTimer() { cancelAnimationFrame(raf); timerOn = false; rush = null; }

  function complete() {
    if (finished || closed) return;
    finished = true;
    stopTimer();
    render(1);
    overlay.classList.add('llc-done');
    if (typeof o.onDone === 'function') o.onDone();
    if (o.closeOnDone && !o.again) closeTimer = setTimeout(close, o.closeDelay);
    else if (!o.inline && (againBtn || closeBtn)) (againBtn || closeBtn).focus({ preventScroll: true });
  }

  function setProgress(percent) {
    if (finished || closed) return;
    const p = clamp(Number(percent) / 100 || 0);
    if (p >= 1) return complete();
    render(p);
  }

  function startTimer() {
    if (!(o.duration > 0)) return;
    const start = performance.now();
    timerOn = true;
    const tick = (now) => {
      let p;
      if (rush) p = rush.from + (1 - rush.from) * Math.min(1, (now - rush.t) / 700); // tracked work is done: fill up fast
      else {
        p = (now - start) / o.duration;
        if (pending > 0) p = Math.min(p, 0.95); // keep the last sip until the tracked work is done
      }
      setProgress(p * 100);
      if (!finished && !closed) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  // Follow a real promise: the glass waits at 95% until it resolves, then fills up.
  function track(promise) {
    const gen = generation;
    pending++;
    Promise.resolve(promise).then(
      () => {
        if (gen !== generation || --pending > 0 || finished || closed) return;
        if (timerOn && !reducedMotion()) rush = { from: current, t: performance.now() };
        else complete();
      },
      () => { if (gen === generation) { pending--; close(); } },
    );
    return promise;
  }

  // Start over: empty glass, back to the first stage
  function restart() {
    if (closed) return;
    stopTimer();
    clearTimeout(closeTimer);
    generation++; pending = 0;
    finished = false; stage = null; lastMsg = ''; lastPct = '';
    overlay.classList.remove('llc-done');
    render(0);
    if (!o.inline) modal.focus({ preventScroll: true });
    startTimer();
  }

  // Change the language while the loader is showing
  function setLang(lang) {
    o.lang = lang;
    buildMessages();
    lastMsg = '';
    render(current);
  }

  function onKey(e) {
    if (e.key === 'Escape' && finished && o.dismissible) { e.preventDefault(); close(); return; }
    if (e.key === 'Tab' && !o.inline) { // keep the focus inside the modal
      const f = [...modal.querySelectorAll('button')].filter((b) => b.getClientRects().length);
      const a = document.activeElement;
      if (!f.length || !overlay.contains(a)) { e.preventDefault(); (f[0] || modal).focus(); }
      else if (e.shiftKey && (a === f[0] || a === modal)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  }

  const keyTarget = o.inline ? overlay : document;
  const prevFocus = o.inline ? null : document.activeElement;

  function close() {
    if (closed) return;
    closed = true;
    stopTimer();
    clearTimeout(closeTimer);
    keyTarget.removeEventListener('keydown', onKey);
    const hadFocus = overlay.contains(document.activeElement);
    overlay.classList.add('llc-leaving');
    setTimeout(() => overlay.remove(), reducedMotion() ? 0 : 400);
    if (hadFocus && prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) {
      prevFocus.focus({ preventScroll: true });
    }
    if (typeof o.onClose === 'function') o.onClose();
  }

  keyTarget.addEventListener('keydown', onKey);
  if (againBtn) againBtn.addEventListener('click', restart);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (!o.inline) {
    overlay.addEventListener('click', (e) => { if (e.target === overlay && finished && o.dismissible) close(); });
    modal.focus({ preventScroll: true });
  }

  render(0);
  startTimer();

  return { setProgress, setLang, track, restart, complete, close };
}

export default showLithaLoader;
