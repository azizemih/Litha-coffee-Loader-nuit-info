# litha-coffee-loader — website

Demo and documentation site for the loader, built with **Next.js** (App Router, TypeScript).
It uses the package from the parent folder (`"litha-coffee-loader": "file:.."`), so it always shows the current code.

- An interactive playground: drink, loading mode (fixed time, real request, unknown time, manual), colors,
  language, funny messages and sound. It shows a live preview and the matching code to copy.
- The documentation: install, usage, options, controller, React/Next.js, Vue and Angular examples.

## Run it locally

You need Node.js 20 or newer.

```bash
cd website
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # static site in website/out/
npm start        # serves out/ to check the build
```

## Put it online (GitHub Pages)

The workflow `.github/workflows/website.yml` builds the site and publishes it on every push to `main`.
One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.
The site then appears at `https://<user>.github.io/<repository>/`.

The loader only runs in the browser: in Next.js, use it inside a `'use client'` component
(in `useEffect` or an event handler), never during server rendering.
