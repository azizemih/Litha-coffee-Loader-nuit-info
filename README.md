# litha-coffee-loader

> Nuit de l'Info 2026 — défi **Litha Coffee Loading : faites couler le café, pas les performances !**

A loading **modal (popup)** with an animated **Litha Espresso coffee machine** that fills a glass
progressively while your app loads: **grinding beans → espresso → milk → foam → ready to drink.**
When loading is over, the coffee is ready and the modal disappears (automatically, or when the user closes it).

- Reusable JavaScript component, **no dependencies**, ~15 KB, TypeScript types included.
- Four drinks: **latte** (heart), **cappuccino** (foam + cocoa), **espresso** and **café long** (crema).
- Customizable: duration, colors, brand text, messages, inline or full screen.
- Follows real loading: `setProgress(percent)`, `track(promise)`, or an **indeterminate** mode when the time is unknown.
- **2.5D** machine: side and top faces, a glass with rim and reflections, a floor shadow,
  and a tilt with parallax layers that follows the mouse.
- Optional extras: funny messages while brewing, and coffee-machine sounds (off by default).
- Built-in messages in French, English and Arabic (right-to-left).

## Install

```bash
npm install litha-coffee-loader
```

## Use

Automatic (6 seconds, then closes by itself):

```js
import { showLithaLoader } from 'litha-coffee-loader';

showLithaLoader({ duration: 6000, onDone: () => console.log('ready') });
```

Follow a real request: the glass fills, waits at 95% until the promise resolves, then finishes:

```js
const loader = showLithaLoader();
const data = await loader.track(fetch('/api/data').then((r) => r.json()));
```

Unknown loading time (indeterminate): the glass fills slower and slower and never ends by itself,
no percentage is shown. Finish it when your work is done:

```js
const loader = showLithaLoader({ indeterminate: true, drink: 'cappuccino', jokes: true });
await doSomethingLong();
loader.complete();
```

Driven by your own progress:

```js
const loader = showLithaLoader({ duration: 0 });

loader.setProgress(40);   // 0 to 100
loader.setProgress(100);  // glass full, heart appears, modal closes
```

## Options

| Option        | Default         | Description                                                          |
|---------------|-----------------|----------------------------------------------------------------------|
| `duration`    | `5000`          | Milliseconds to brew. `0` = you call `setProgress`                   |
| `indeterminate` | `false`       | Unknown time: fills slowly, no %, ends with `complete()`/`track()`/`setProgress()` |
| `drink`       | `'latte'`       | `'latte'`, `'cappuccino'`, `'espresso'` or `'long'` (café long)      |
| `milk`        | `true`          | Older shortcut: `false` = `drink: 'espresso'`                        |
| `lang`        | `'auto'`        | `'auto'` (browser language), `'fr'`, `'en'` or `'ar'`                |
| `showPercent` | `true`          | Show the percentage next to the message                              |
| `color`       | `#0f5a3a`       | Machine color (Litha green)                                          |
| `coffeeColor` | `#4a2c1a`       | Coffee color                                                         |
| `brand`       | `'Litha'`       | Text of the logo on the machine                                      |
| `brandSub`    | `'ESPRESSO'`    | Small boxed text under it (`''` hides it)                            |
| `messages`    | `{}`            | Override any of `title`, `grind`, `pour`, `milk`, `foam`, `done`, `again`, `close`, `jokes` (array) |
| `text`        | `null`          | Shortcut: one message for all "in progress" stages                   |
| `textDone`    | `null`          | Shortcut: message when finished                                      |
| `jokes`       | `false`         | Show funny lines while brewing                                       |
| `jokeInterval`| `3500`          | Milliseconds between two funny lines                                 |
| `sound`       | `false`         | Coffee-machine sounds (Web Audio, no files). Needs a user click first |
| `tilt`        | `true`          | 2.5D: the machine leans toward the mouse, with parallax depth        |
| `closeOnDone` | `true`          | Close the modal automatically when the coffee is ready               |
| `closeDelay`  | `1500`          | Milliseconds before closing                                          |
| `again`       | `false`         | Show an "another cup" button when done (no auto-close)               |
| `dismissible` | `true`          | When done, the user can close it: × button, Escape, click outside    |
| `inline`      | `false`         | Render inside `container` (must be `position: relative`)             |
| `container`   | `document.body` | Where the modal is added                                             |
| `onDone`      | `null`          | Called when the coffee is ready                                      |
| `onStage`     | `null`          | Called with `'grind'`, `'pour'`, `'milk'`, `'foam'` or `'done'`      |
| `onClose`     | `null`          | Called when the modal closes                                         |

## Returned controller

- `setProgress(percent)`: set progress from 0 to 100 (in indeterminate mode, switches to a real percentage).
- `track(promise)`: follow a promise (waits at 95%, finishes when it resolves, closes if it rejects). Returns the same promise.
- `setLang('fr' | 'en' | 'ar')`: change the language while the loader is showing.
- `restart()`: empty the glass and brew again.
- `complete()`: finish immediately.
- `close()`: close the modal now.

## Language

By default (`lang: 'auto'`) the loader uses the user's browser language, and falls back to English
if it is not supported. Let your users choose with your own language button, then call
`loader.setLang(code)`. `detectLang()` is exported if you need the detected code yourself.
Arabic switches the message to right-to-left.

## Frameworks

The loader is plain JavaScript, so it works the same in any framework: create it when loading starts,
call `close()` (or `complete()`) when it ends or when the component goes away.

React:

```jsx
import { useEffect } from 'react';
import { showLithaLoader } from 'litha-coffee-loader';

function CoffeeLoader({ loading }) {
  useEffect(() => {
    if (!loading) return;
    const loader = showLithaLoader({ indeterminate: true });
    return () => loader.complete(); // loading ended or component removed
  }, [loading]);
  return null;
}
```

Vue 3:

```js
import { watch, onBeforeUnmount } from 'vue';
import { showLithaLoader } from 'litha-coffee-loader';

let loader = null;
watch(loading, (on) => {
  if (on) loader = showLithaLoader({ indeterminate: true });
  else if (loader) loader.complete();
});
onBeforeUnmount(() => loader && loader.close());
```

Angular:

```ts
import { showLithaLoader, LithaLoader } from 'litha-coffee-loader';

export class AppComponent implements OnDestroy {
  private loader?: LithaLoader;
  load() {
    this.loader = showLithaLoader({ indeterminate: true });
    this.http.get('/api/data').subscribe({ complete: () => this.loader?.complete() });
  }
  ngOnDestroy() { this.loader?.close(); }
}
```

## Performance

"Faites couler le café, pas les performances":

- Everything that moves uses only `transform` and `opacity`, which the browser runs on the GPU.
  The coffee and milk levels slide with `translateY`, they do not animate `height`.
- No dependencies, no images, no audio files. One `requestAnimationFrame` loop that stops when the coffee is ready,
  and it only touches the DOM when a value actually changes. Funny messages and sound only run when you turn them on.
- The scene is isolated with CSS `contain`, so it never forces the rest of your page to re-layout.

## Accessibility

- Full-screen mode is a real modal: `role="dialog"`, focus moves into it, stays inside it (Tab), and goes back
  where it was when it closes. Escape closes it once the coffee is ready.
- The progress is exposed with `role="progressbar"` and `aria-valuenow`; stage messages are announced through `role="status"`.
- Labels are translated, and animations are turned off for users who prefer reduced motion.

## Tests

Automated tests run in a real browser, with no dependencies. Serve the folder (see below) and open
`test/index.html`: every test shows ✔ or ✘, and the result is also in `window.__testResults`.
Keep the tab visible while they run: browsers pause animation frames in background tabs, which the timed tests need.

## Website (Next.js)

The `website/` folder is a Next.js site with an interactive playground and the full documentation.
It uses this package and is published on GitHub Pages by `.github/workflows/website.yml`.
See [website/README.md](website/README.md).

## Demo

ES modules do not load from `file://`, so serve the folder, for example `npx serve .`
(or the VS Code Live Server extension), then open `demo.html`.

## Publish to npm

1. Create an account on npmjs.com.
2. If the name is taken, rename the package in `package.json` (for example `@yourname/litha-coffee-loader`).
3. In this folder: `npm login`, then `npm publish --access public`.

## License

MIT
