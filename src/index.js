// litha-coffee-loader v1.4 — a Litha Espresso coffee machine that fills a glass while your app loads:
// grinding beans -> espresso -> milk -> foam -> ready. Latte, cappuccino, espresso or café long. No dependencies.

const CSS = `
.llc-overlay{--llc-color:#0f5a3a;--llc-coffee:#4a2c1a;--llc-e:0;--llc-m:0;--llc-f:0;--llc-px:0;--llc-py:0;
  position:fixed;inset:0;z-index:9999;display:grid;place-items:center;
  background:rgba(10,61,40,.55);font-family:Georgia,serif;transition:opacity .4s}
.llc-overlay,.llc-overlay *,.llc-overlay *:before,.llc-overlay *:after{box-sizing:border-box}
.llc-overlay.llc-leaving{opacity:0}
.llc-modal{position:relative;background:#f7f5ef;color:#1c2a24;border-radius:18px;padding:1.5rem clamp(.75rem,4vw,2rem);
  width:min(320px,92vw);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.llc-modal:focus{outline:none}
.llc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.llc-scene{position:relative;width:240px;height:300px;margin:0 auto;contain:layout paint;
  transform:perspective(900px) rotateX(calc(var(--llc-py)*-7deg)) rotateY(calc(var(--llc-px)*9deg));transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.llc-scene>*,.llc-rig>*{position:absolute}
.llc-rig{left:0;top:25px;width:240px;height:275px}
.llc-overlay[data-stage=grind] .llc-rig{animation:llc-shake .12s linear infinite}
.llc-dark{filter:brightness(.7)}
.llc-top{left:30px;top:0;width:180px;height:34px;background:var(--llc-color);border-radius:10px 10px 4px 4px}
.llc-top:before,.llc-top:after,.llc-body:after{content:"";position:absolute}
.llc-top:before{left:0;bottom:100%;width:100%;height:11px;transform:skewX(-55deg);transform-origin:left bottom;
  border-radius:6px 6px 0 0;background:linear-gradient(rgba(255,255,255,.28),rgba(255,255,255,.12)),var(--llc-color)}
.llc-top:after,.llc-body:after{left:100%;top:0;width:16px;height:100%;transform:skewY(-35deg);transform-origin:left top;
  border-radius:0 6px 8px 0;background:linear-gradient(rgba(0,0,0,.38),rgba(0,0,0,.38)),var(--llc-color)}
.llc-body{left:30px;top:26px;width:180px;height:130px;color:#fff;box-shadow:inset 0 -6px 0 rgba(0,0,0,.16);
  background:linear-gradient(120deg,rgba(255,255,255,.16),transparent 45%,rgba(0,0,0,.16)),var(--llc-color);
  display:flex;align-items:center;justify-content:center;border-radius:6px 6px 10px 10px}
.llc-logo{width:92px;height:92px;border-radius:50%;border:2px solid rgba(255,255,255,.85);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.llc-logo b{font:italic 400 1.5rem/1 'Segoe Script','Brush Script MT',Georgia,cursive}
.llc-logo small{font:600 .5rem/1 system-ui,sans-serif;letter-spacing:.14em;border:1px solid #fff;padding:3px 4px 2px}
.llc-logo small:empty{display:none}
.llc-led{left:48px;top:42px;width:10px;height:10px;border-radius:50%;background:#e0a43a;animation:llc-blink .8s ease-in-out infinite;transition:background .3s,box-shadow .3s}
.llc-done .llc-led{background:#6be08c;animation:none;box-shadow:0 0 8px 2px rgba(107,224,140,.5)}
.llc-spout{left:108px;top:156px;width:24px;height:20px;border-radius:0 0 8px 8px;
  background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(255,255,255,.18) 40%,rgba(0,0,0,.3)),var(--llc-color)}
.llc-stream{left:117px;top:176px;width:6px;height:85px;background:var(--llc-coffee);border-radius:3px;overflow:hidden;
  transition:opacity .3s,background .3s}
.llc-overlay[data-stage=grind] .llc-stream,.llc-done .llc-stream{opacity:0}
.llc-stream:before{content:"";position:absolute;left:0;right:0;top:-30px;height:30px;will-change:transform;
  background:linear-gradient(transparent,rgba(255,255,255,.4),transparent)}
.llc-overlay[data-stage=pour] .llc-stream:before,.llc-overlay[data-stage=milk] .llc-stream:before,.llc-overlay[data-stage=foam] .llc-stream:before{animation:llc-flow .7s linear infinite}
.llc-overlay[data-stage=milk] .llc-stream{background:#f3e3cf}
.llc-overlay[data-stage=foam] .llc-stream{background:#fbf6ee}
.llc-glass{left:85px;top:190px;width:70px;height:72px;border:3px solid #9fb3aa;border-top-color:transparent;
  border-bottom-width:5px;border-radius:2px 2px 14px 14px;overflow:hidden;background:rgba(255,255,255,.5)}
.llc-glass:after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(90deg,transparent 4%,rgba(255,255,255,.55) 14%,transparent 28%,transparent 72%,rgba(0,0,0,.16))}
.llc-rim{left:85px;top:184px;width:70px;height:12px;border:2px solid #9fb3aa;border-radius:50%;background:rgba(255,255,255,.2)}
.llc-floor{left:22px;top:259px;width:210px;height:16px;border-radius:50%;
  background:radial-gradient(closest-side,rgba(0,0,0,.3),transparent);translate:calc(var(--llc-px)*-10px) 0;transition:translate .5s}
.llc-done .llc-glass{animation:llc-bounce .5s ease-out}
.llc-coffee,.llc-milk,.llc-foam{position:absolute;inset:0;will-change:transform;transition:transform .3s ease-out}
.llc-coffee{background:var(--llc-coffee);transform:translateY(calc((1 - var(--llc-e))*100%))}
.llc-milk{background:#f3e3cf;transform:translateY(calc((1 - var(--llc-e) - var(--llc-m))*100%))}
.llc-foam{background:radial-gradient(circle at 30% 20%,#fff 0 2px,transparent 3px) 0 0/9px 9px,#fbf6ee;
  transform:translateY(calc((1 - var(--llc-e) - var(--llc-m) - var(--llc-f))*100%))}
.llc-coffee:before,.llc-milk:before,.llc-foam:before{content:"";position:absolute;left:-10%;top:-4px;width:120%;height:8px;
  background:inherit;border-radius:50%;opacity:0;transition:opacity .4s}
.llc-overlay[data-stage=pour] .llc-coffee:before,.llc-overlay[data-stage=milk] .llc-milk:before,.llc-overlay[data-stage=foam] .llc-foam:before{
  opacity:1;animation:llc-wave 1.1s ease-in-out infinite alternate}
.llc-overlay[data-top=crema].llc-done .llc-coffee:before{opacity:1;background:#c8935a;animation:none}
.llc-art{position:absolute;left:50%;top:12px;width:12px;height:12px;background:#f3e3cf;
  transform:translateX(-50%) rotate(-45deg) scale(0)}
.llc-art:before,.llc-art:after{content:"";position:absolute;width:12px;height:12px;background:#f3e3cf;border-radius:50%}
.llc-art:before{top:-6px;left:0}.llc-art:after{left:6px;top:0}
.llc-overlay:not([data-top=heart]) .llc-art{display:none}
.llc-cocoa{position:absolute;left:12%;right:12%;top:3px;height:7px;opacity:0;border-radius:50%;transition:opacity .6s .2s;
  background:radial-gradient(circle,#6b3f22 0 1px,transparent 1.5px) 0 0/5px 4px}
.llc-overlay:not([data-top=cocoa]) .llc-cocoa{display:none}
.llc-done .llc-cocoa{opacity:.9}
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
.llc-tray{left:30px;top:262px;width:180px;height:8px;background:var(--llc-color);border-radius:4px;box-shadow:0 4px 0 rgba(0,0,0,.3)}
.llc-steam{left:95px;top:150px;width:50px;height:40px;translate:calc(var(--llc-px)*10px) calc(var(--llc-py)*6px);transition:translate .5s}
.llc-steam i{position:absolute;bottom:0;width:8px;height:22px;background:rgba(70,90,80,.35);border-radius:50%;filter:blur(3px);opacity:0}
.llc-steam i:nth-child(1){left:6px}.llc-steam i:nth-child(2){left:21px}.llc-steam i:nth-child(3){left:36px}
.llc-done .llc-steam i{animation:llc-rise 1.4s ease-out infinite}
.llc-done .llc-steam i:nth-child(2){animation-delay:.2s}.llc-done .llc-steam i:nth-child(3){animation-delay:.4s}
.llc-beans{left:0;top:0;width:240px;height:60px;translate:calc(var(--llc-px)*7px) calc(var(--llc-py)*5px);transition:translate .5s}
.llc-beans i{position:absolute;top:0;width:8px;height:12px;background:#4a2c1a;border-radius:50%;opacity:0}
.llc-overlay[data-stage=grind] .llc-beans i{animation:llc-bean .8s linear infinite}
.llc-beans i:nth-child(1){left:95px}.llc-beans i:nth-child(2){left:112px;animation-delay:.15s}
.llc-beans i:nth-child(3){left:128px;animation-delay:.3s}.llc-beans i:nth-child(4){left:104px;animation-delay:.45s}
.llc-beans i:nth-child(5){left:120px;animation-delay:.6s}
.llc-label{margin:1rem 0 .25rem;font-size:1.05rem;min-height:1.6rem}
.llc-msg{display:inline-block}
.llc-joke{margin:0;font-size:.85rem;font-style:italic;opacity:.75;min-height:2.4em}
.llc-joke:empty{display:none}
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
  .llc-rig,.llc-led,.llc-steam i,.llc-beans i,.llc-glass,.llc-shine,.llc-art,.llc-coffee:before,.llc-milk:before,.llc-foam:before,.llc-swap,.llc-stream:before{animation:none!important}
  .llc-coffee,.llc-milk,.llc-foam,.llc-cocoa{transition:none}
  .llc-scene{transform:none;transition:none}.llc-floor,.llc-steam,.llc-beans{translate:none}
  .llc-overlay{transition:none}.llc-done .llc-art{transform:translateX(-50%) rotate(-45deg) scale(1)}}
`;

const MESSAGES = {
  fr: { title: 'Litha Espresso – chargement en cours', grind: 'Mouture des grains…', pour: 'Extraction de l’espresso…', milk: 'Ajout du lait…', foam: 'Moussage du lait…', done: 'Votre café est prêt', again: 'Un autre café', close: 'Fermer',
    jokes: ['Le serveur s’offre un petit ristretto, ça arrive.', 'Nos octets sont torréfiés à la main.', 'Pas de panique : ce n’est pas un déca.', 'Le dev a dit « encore une tasse et je déploie ».', 'Même les bits ont besoin d’un café le matin.', 'Infusion à 9 bars… pas 404, promis.'] },
  en: { title: 'Litha Espresso – loading', grind: 'Grinding the beans…', pour: 'Pulling the espresso…', milk: 'Adding the milk…', foam: 'Frothing the milk…', done: 'Your coffee is ready', again: 'Another cup', close: 'Close',
    jokes: ['The server is having a quick ristretto.', 'Our bytes are hand-roasted.', 'Don’t worry, it’s not decaf.', 'The dev said: “one more cup and I deploy.”', 'Even bits need a coffee in the morning.', 'Brewing at 9 bars… not 404, promise.'] },
  ar: { title: 'Litha Espresso – جارٍ التحميل', grind: 'جارٍ طحن البن…', pour: 'جارٍ استخلاص الإسبريسو…', milk: 'جارٍ إضافة الحليب…', foam: 'جارٍ تحضير رغوة الحليب…', done: 'قهوتك جاهزة', again: 'كوب آخر', close: 'إغلاق',
    jokes: ['الخادم يأخذ رشفة ريستريتو سريعة.', 'بياناتنا محمّصة يدويًا.', 'لا تقلق، القهوة ليست منزوعة الكافيين.', 'قال المطوّر: «كوب آخر ثم أنشر التحديث».', 'حتى البِتّات تحتاج قهوة في الصباح.'] },
};

// How full the glass gets with each layer (0..1 of its height), and what goes on top when it is ready.
const DRINKS = {
  espresso: { coffee: 0.45, milk: 0, foam: 0, top: 'crema' },
  long: { coffee: 0.9, milk: 0, foam: 0, top: 'crema' },
  latte: { coffee: 0.6, milk: 0.3, foam: 0, top: 'heart' },
  cappuccino: { coffee: 0.35, milk: 0.25, foam: 0.3, top: 'cocoa' },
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

// Optional sound: synthesized with Web Audio (no audio files). Grinder, pouring, steam, then a little "ding".
function createSound() {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!AC) return null;
  let ctx;
  try { ctx = new AC(); } catch (e) { return null; }
  if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(() => {});
  const master = ctx.createGain();
  master.gain.value = 0.06;
  master.connect(ctx.destination);
  const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  amp.gain.value = 0;
  noise.connect(filter).connect(amp).connect(master);
  noise.start();
  const set = (type, freq, q, gain) => {
    const t = ctx.currentTime;
    filter.type = type;
    filter.frequency.setTargetAtTime(freq, t, 0.05);
    filter.Q.value = q;
    amp.gain.setTargetAtTime(gain, t, 0.1);
  };
  const ding = () => {
    const t = ctx.currentTime, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.value = 1318.5;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.6, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + 1.3);
  };
  return {
    stage(s) {
      if (s === 'grind') set('bandpass', 1800, 2, 1);
      else if (s === 'pour') set('lowpass', 700, 1, 0.6);
      else if (s === 'milk' || s === 'foam') set('highpass', 2500, 0.7, 0.45);
      else { set('lowpass', 500, 1, 0); ding(); }
    },
    stop() {
      amp.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => { try { noise.stop(); } catch (e) {} ctx.close && ctx.close().catch(() => {}); }, 1400);
    },
  };
}

/**
 * Show the loader. See README.md (or src/index.d.ts) for every option.
 * @returns {{ setProgress(percent:number):void, setLang(lang:string):void, track<T>(p:Promise<T>):Promise<T>,
 *             restart():void, complete():void, close():void }}
 */
export function showLithaLoader(options = {}) {
  const o = {
    duration: 5000, indeterminate: false, lang: 'auto', drink: null, milk: true, showPercent: true,
    color: '#0f5a3a', coffeeColor: '#4a2c1a', brand: 'Litha', brandSub: 'ESPRESSO', messages: {},
    text: null, textDone: null, jokes: false, jokeInterval: 3500, sound: false, tilt: true,
    closeOnDone: true, closeDelay: 1500, again: false, dismissible: true, inline: false,
    container: null, onDone: null, onStage: null, onClose: null,
    ...options,
  };
  const container = o.container || document.body;
  if (!container || typeof container.appendChild !== 'function') {
    throw new TypeError('litha-coffee-loader: `container` must be a DOM element');
  }
  const drinkName = DRINKS[o.drink] ? o.drink : o.milk === false ? 'espresso' : 'latte';
  const drink = DRINKS[drinkName];

  injectStyles();
  const id = 'llc-' + (++uid);

  const overlay = document.createElement('div');
  overlay.className = 'llc-overlay' + (o.inline ? ' llc-inline' : '');
  overlay.dataset.stage = 'grind';
  overlay.dataset.drink = drinkName;
  overlay.dataset.top = drink.top;
  overlay.style.setProperty('--llc-color', o.color);
  overlay.style.setProperty('--llc-coffee', o.coffeeColor);
  overlay.innerHTML = `
    <div class="llc-modal" ${o.inline ? '' : 'role="dialog" aria-modal="true"'} aria-labelledby="${id}-t" tabindex="-1">
      ${o.inline || !o.dismissible ? '' : '<button type="button" class="llc-close"><span aria-hidden="true">×</span></button>'}
      <span id="${id}-t" class="llc-sr"></span>
      <div class="llc-scene" role="progressbar" aria-labelledby="${id}-t" aria-valuemin="0" aria-valuemax="100">
        <div class="llc-beans" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="llc-rig" aria-hidden="true">
          <div class="llc-floor"></div>
          <div class="llc-top llc-dark"></div>
          <div class="llc-body"><div class="llc-logo"><b></b><small></small></div></div>
          <div class="llc-led"></div>
          <div class="llc-spout llc-dark"></div>
          <div class="llc-stream"></div>
          <div class="llc-glass">
            <div class="llc-foam"></div><div class="llc-milk"></div><div class="llc-coffee"></div>
            <div class="llc-art"></div><div class="llc-cocoa"></div><div class="llc-shine"></div>
          </div>
          <div class="llc-rim"></div>
          <div class="llc-tray llc-dark"></div>
          <div class="llc-steam"><i></i><i></i><i></i></div>
        </div>
      </div>
      <p class="llc-label"><span class="llc-msg" role="status"></span><span class="llc-pct" aria-hidden="true"></span></p>
      ${o.jokes ? '<p class="llc-joke"></p>' : ''}
      ${o.again ? '<button type="button" class="llc-again"></button>' : ''}
    </div>`;
  const q = (s) => overlay.querySelector(s);
  const modal = q('.llc-modal'), scene = q('.llc-scene'), title = q('.llc-sr'), label = q('.llc-label');
  const msgEl = q('.llc-msg'), pctEl = q('.llc-pct'), jokeEl = q('.llc-joke');
  const againBtn = q('.llc-again'), closeBtn = q('.llc-close');
  q('.llc-logo b').textContent = o.brand || '';
  q('.llc-logo small').textContent = o.brandSub || '';

  let msgs;
  function buildMessages() {
    const lang = o.lang === 'auto' ? detectLang() : o.lang;
    msgs = { ...(MESSAGES[lang] || MESSAGES.en), ...o.messages };
    if (o.text) msgs.grind = msgs.pour = msgs.milk = msgs.foam = o.text;
    if (o.textDone) msgs.done = o.textDone;
    if (!Array.isArray(msgs.jokes)) msgs.jokes = [];
    modal.lang = MESSAGES[lang] ? lang : 'en';
    label.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (jokeEl) jokeEl.dir = label.dir;
    title.textContent = msgs.title;
    if (againBtn) againBtn.textContent = msgs.again;
    if (closeBtn) closeBtn.setAttribute('aria-label', msgs.close);
  }
  buildMessages();
  container.appendChild(overlay);

  // Progress (0..1) where each stage ends; the time of each stage follows the volume it pours.
  const grindEnd = 0.12;
  const total = drink.coffee + drink.milk + drink.foam;
  const pourEnd = drink.milk || drink.foam ? grindEnd + (1 - grindEnd) * drink.coffee / total : 1;
  const milkEnd = drink.foam ? pourEnd + (1 - grindEnd) * drink.milk / total : 1;

  const sound = o.sound ? createSound() : null;
  let finished = false, closed = false, raf = null, timerOn = false, rush = null, closeTimer = null;
  let stage = null, current = 0, lastMsg = '', lastPct = '', lastVars = '', lastNow = null;
  let pending = 0, generation = 0, indet = !!o.indeterminate, jokeTimer = null, jokeIndex = 0;

  function render(p) {
    current = p;
    const e = clamp((p - grindEnd) / (pourEnd - grindEnd));
    const m = drink.milk ? clamp((p - pourEnd) / (milkEnd - pourEnd)) : 0;
    const f = drink.foam ? clamp((p - milkEnd) / (1 - milkEnd)) : 0;
    const vars = [e * drink.coffee, m * drink.milk, f * drink.foam].map((v) => v.toFixed(3));
    if (vars.join() !== lastVars) {
      lastVars = vars.join();
      overlay.style.setProperty('--llc-e', vars[0]);
      overlay.style.setProperty('--llc-m', vars[1]);
      overlay.style.setProperty('--llc-f', vars[2]);
    }

    const next = p >= 1 ? 'done' : p < grindEnd ? 'grind' : p < pourEnd ? 'pour' : p < milkEnd ? 'milk' : 'foam';
    if (next !== stage) {
      stage = next;
      overlay.dataset.stage = next;
      if (sound) sound.stage(next);
      if (typeof o.onStage === 'function') o.onStage(next);
    }
    const pctNum = Math.round(p * 100);
    const now = indet && next !== 'done' ? null : String(pctNum); // indeterminate progressbar: no aria-valuenow
    if (now !== lastNow) {
      lastNow = now;
      if (now === null) scene.removeAttribute('aria-valuenow');
      else scene.setAttribute('aria-valuenow', now);
    }
    const pct = o.showPercent && !indet && next !== 'done' ? ` ${pctNum}%` : '';
    const msg = msgs[next];
    if (msg !== lastMsg) { // new message: slide/fade it in (textContent keeps custom text safe)
      lastMsg = msg;
      swapText(msgEl, msg);
    }
    if (pct !== lastPct) { lastPct = pct; pctEl.textContent = pct; } // percent just updates, no animation
  }

  function swapText(el, text) {
    el.textContent = text;
    el.classList.remove('llc-swap');
    void el.offsetWidth; // restart the animation
    el.classList.add('llc-swap');
  }

  function showJoke() {
    if (!jokeEl) return;
    const list = msgs.jokes;
    if (!list.length) { jokeEl.textContent = ''; return; }
    swapText(jokeEl, list[jokeIndex % list.length]);
  }
  function startJokes() {
    if (!jokeEl) return;
    clearInterval(jokeTimer);
    showJoke();
    jokeTimer = setInterval(() => { jokeIndex++; showJoke(); }, o.jokeInterval);
  }
  function stopJokes() {
    clearInterval(jokeTimer);
    jokeTimer = null;
    if (jokeEl) jokeEl.textContent = '';
  }

  function stopTimer() { cancelAnimationFrame(raf); timerOn = false; rush = null; }

  function complete() {
    if (finished || closed) return;
    finished = true;
    stopTimer();
    stopJokes();
    render(1);
    overlay.classList.add('llc-done');
    if (typeof o.onDone === 'function') o.onDone();
    if (o.closeOnDone && !o.again) closeTimer = setTimeout(close, o.closeDelay);
    else if (!o.inline && (againBtn || closeBtn)) (againBtn || closeBtn).focus({ preventScroll: true });
  }

  function advance(p) {
    if (finished || closed) return;
    p = clamp(p);
    if (p >= 1) return complete();
    render(p);
  }

  // Real progress from the app. In indeterminate mode, the first call switches to a real percentage.
  function setProgress(percent) {
    if (finished || closed) return;
    if (indet) { indet = false; stopTimer(); }
    advance(Number(percent) / 100 || 0);
  }

  function startTimer() {
    if (!(o.duration > 0) && !indet) return;
    const start = performance.now();
    const span = o.duration > 0 ? o.duration : 5000;
    timerOn = true;
    const tick = (now) => {
      let p;
      if (rush) p = rush.from + (1 - rush.from) * Math.min(1, (now - rush.t) / 700); // tracked work is done: fill up fast
      else if (indet) p = 0.95 * (1 - Math.exp((start - now) / (span / 2))); // never ends by itself: slows down near 95%
      else {
        p = (now - start) / span;
        if (pending > 0) p = Math.min(p, 0.95); // keep the last sip until the tracked work is done
      }
      advance(p);
      if (!finished && !closed && timerOn) raf = requestAnimationFrame(tick);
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
    generation++; pending = 0; indet = !!o.indeterminate;
    finished = false; stage = null; lastMsg = ''; lastPct = '';
    overlay.classList.remove('llc-done');
    render(0);
    if (!o.inline) modal.focus({ preventScroll: true });
    startTimer();
    startJokes();
  }

  // Change the language while the loader is showing
  function setLang(lang) {
    o.lang = lang;
    buildMessages();
    lastMsg = '';
    render(current);
    if (jokeTimer) showJoke();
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
    stopJokes();
    clearTimeout(closeTimer);
    cancelAnimationFrame(tiltRaf);
    if (sound) sound.stop();
    keyTarget.removeEventListener('keydown', onKey);
    const hadFocus = overlay.contains(document.activeElement);
    overlay.classList.add('llc-leaving');
    setTimeout(() => overlay.remove(), reducedMotion() ? 0 : 400);
    if (hadFocus && prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) {
      prevFocus.focus({ preventScroll: true });
    }
    if (typeof o.onClose === 'function') o.onClose();
  }

  // 2.5D: the machine leans toward the pointer (rAF-throttled; only CSS variables change).
  let tiltRaf = 0, tx = 0, ty = 0;
  const unit = (x) => Math.max(-1, Math.min(1, x));
  function applyTilt() {
    tiltRaf = 0;
    overlay.style.setProperty('--llc-px', tx.toFixed(3));
    overlay.style.setProperty('--llc-py', ty.toFixed(3));
  }
  function onPointer(e) {
    if (e.type === 'pointerleave') tx = ty = 0;
    else {
      const r = overlay.getBoundingClientRect();
      tx = unit((e.clientX - r.left - r.width / 2) / (r.width / 2 || 1));
      ty = unit((e.clientY - r.top - r.height / 2) / (r.height / 2 || 1));
    }
    if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
  }
  if (o.tilt && !reducedMotion()) {
    overlay.addEventListener('pointermove', onPointer);
    overlay.addEventListener('pointerleave', onPointer);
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
  startJokes();

  return { setProgress, setLang, track, restart, complete, close };
}

export default showLithaLoader;
