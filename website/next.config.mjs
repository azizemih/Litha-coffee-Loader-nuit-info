import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The loader package is the parent folder ("file:.." in package.json), so the bundler must be
// allowed to read files one level up.
const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site (folder `out/`), ready for GitHub Pages or any static host.
  output: 'export',
  // On GitHub Pages the site lives under /<repository-name>; the deploy workflow sets this.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['litha-coffee-loader'],
  turbopack: { root: repoRoot },
  outputFileTracingRoot: repoRoot,
};

export default nextConfig;
