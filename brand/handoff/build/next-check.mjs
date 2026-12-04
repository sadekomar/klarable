// End-to-end check in a real Next.js 16 app: copies the package files to their manifest.json
// destinations in a throwaway app, runs `tsc --noEmit` and `next build`, serves it, checks in Chromium
// that IBM Plex Sans and Plex Mono load through next/font/google and that the header shows the wordmark
// artwork, and renders the OG card. Writes social/og-default.png and build/next-check.png (page screenshot).
//   node build/next-check.mjs [app-dir]     (needs npm and network the first time; app-dir is reused)
import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import os from 'node:os';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const HO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.resolve(process.argv[2] || path.join(os.tmpdir(), 'klarable-brand-next-check'));
const sh = (c) => execSync(c, { cwd: APP, stdio: 'inherit' });
fs.mkdirSync(APP, { recursive: true });

// 1. A bare apps/website stand-in (src/ layout, @/* -> src/*, Tailwind 4), pinned to the monorepo's Next.
const W = 'apps/website/';
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(APP, p)), { recursive: true }); fs.writeFileSync(path.join(APP, p), s); };
write('package.json', JSON.stringify({ name: 'brand-next-check', private: true, type: 'module',
  dependencies: { next: '16.4.6', react: '19.1.0', 'react-dom': '19.1.0' },
  devDependencies: { typescript: '5.9.2', '@types/react': '19.1.0', '@types/react-dom': '19.1.1', '@types/node': '22.15.3', tailwindcss: '4.1.13', '@tailwindcss/postcss': '4.1.13' } }, null, 2));
write('tsconfig.json', JSON.stringify({ compilerOptions: { target: 'ES2022', lib: ['dom', 'dom.iterable', 'esnext'], allowJs: true, checkJs: false, skipLibCheck: true, strict: true, noEmit: true,
  esModuleInterop: true, module: 'esnext', moduleResolution: 'bundler', resolveJsonModule: true, isolatedModules: true, jsx: 'react-jsx', incremental: false,
  plugins: [{ name: 'next' }], paths: { '@/*': ['./src/*'] } }, include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'], exclude: ['node_modules'] }, null, 2));
write('next-env.d.ts', '/// <reference types="next" />\n/// <reference types="next/image-types/global" />\n');
write('postcss.config.mjs', 'export default { plugins: { "@tailwindcss/postcss": {} } };\n');
write('next.config.ts', 'import type { NextConfig } from "next";\nconst c: NextConfig = {};\nexport default c;\n');
if (!fs.existsSync(path.join(APP, 'node_modules/next'))) sh('npm i --no-audit --no-fund --silent');

// 2. Copy every package file with a destination, as the website agent will.
const man = JSON.parse(fs.readFileSync(path.join(HO, 'manifest.json'), 'utf8'));
fs.rmSync(path.join(APP, 'src'), { recursive: true, force: true }); fs.rmSync(path.join(APP, 'public'), { recursive: true, force: true });
fs.rmSync(path.join(APP, 'assets'), { recursive: true, force: true }); fs.rmSync(path.join(APP, '.next'), { recursive: true, force: true });
let n = 0;
for (const f of man.files) {
  if (!f.destination) continue;
  if (!f.destination.startsWith(W)) throw new Error('destination outside apps/website: ' + f.destination);
  const to = path.join(APP, f.destination.slice(W.length)); fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(HO, f.file), to); n++;
}

// 3. A page that uses the package the way BRAND.md says.
write('src/app/globals.css', '@import "tailwindcss";\n@import "./brand/tokens.tailwind.css";\n@import "./brand/type.css";\n@import "./brand/motion.css";\n');
write('src/app/layout.tsx', `import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { tokens } from "@/lib/brand/tokens";
import "./globals.css";
export const viewport: Viewport = { themeColor: tokens.color.ground };
export const metadata: Metadata = { metadataBase: new URL("https://klarable.com"), title: "Klarable" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={fontVariables}><body className="bg-ground text-text font-sans antialiased">{children}</body></html>);
}
`);
write('src/app/page.tsx', `import { Wordmark, ProductLockup, LogoSymbol } from "@/components/brand/Logo";
import { Icon } from "@/components/brand/Icon";
import { Wall } from "@/components/brand/Wall";
export default function Page() {
  return (
    <main className="p-10 grid gap-8">
      <header className="flex items-center justify-between">
        <a href="/" aria-label="Klarable home" className="text-text" data-check="header-logo"><Wordmark ascender={28} /></a>
        <a href="#" className="bg-action text-on-action rounded-lg px-4 py-3 text-ui-lg">Book a demo</a>
      </header>
      <h1 className="font-display text-display" data-check="display">Built one day at a time.</h1>
      <p className="text-lead text-text-2" data-check="sans">Operations software for construction, contracting and trading companies.</p>
      <p><time className="font-mono" data-check="mono">17:42</time> <span className="font-mono">DSR-2026-1130-B4</span> <a className="text-link underline" href="#">Read the data rules</a></p>
      <div className="flex items-end gap-8 text-text"><Wordmark ascender={16} /><Wordmark ascender={24} /><Wordmark ascender={48} /><ProductLockup product="field" ascender={32} /><LogoSymbol size={32} /><Icon name="daily-report" size={24} /></div>
      <div className="bg-action text-on-action p-6 rounded-lg w-fit"><Wordmark ascender={32} /></div>
      <Wall W={960} h={40} rows={2} today={5} className="wall-check" />
    </main>
  );
}
`);
console.log(n, 'package files copied into', APP);

// 4. Types, build, serve, look.
sh('npx tsc --noEmit');
sh('npx next build');
const port = 3917;
const srv = spawn('npx', ['next', 'start', '-p', String(port)], { cwd: APP, stdio: 'ignore', detached: true });
let ok = true;
try {
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${port}/`); break; } catch { await new Promise((r) => setTimeout(r, 500)); } }
  const browser = await pw.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(`http://localhost:${port}/`); await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const fam = (sel) => getComputedStyle(document.querySelector(sel)).fontFamily;
    const used = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
    const logo = document.querySelector('[data-check="header-logo"] svg');
    return { display: fam('[data-check="display"]'), sans: fam('[data-check="sans"]'), mono: fam('[data-check="mono"]'), loaded: [...new Set(used)],
      logo: logo ? { label: logo.getAttribute('aria-label'), paths: logo.querySelectorAll('path').length, text: logo.querySelectorAll('text').length, w: logo.getBoundingClientRect().width } : null,
      wallFills: [...new Set([...document.querySelectorAll('.wall-check path, svg.wall-check path, .wall-check svg path')].map((p) => getComputedStyle(p).fill))],
      og: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? null };
  });
  console.log(JSON.stringify(r, null, 1));
  const plex = (s) => /IBM_Plex_Sans|IBM Plex Sans/.test(s);
  if (!plex(r.display) || !plex(r.sans) || !/IBM_Plex_Mono|IBM Plex Mono/.test(r.mono)) { console.error('FONT FAMILY WRONG'); ok = false; }
  if (!r.loaded.some((f) => /Plex_Sans|Plex Sans/.test(f)) || !r.loaded.some((f) => /Plex_Mono|Plex Mono/.test(f))) { console.error('FONT NOT LOADED'); ok = false; }
  if (!r.logo || r.logo.paths !== 8 || r.logo.text) { console.error('HEADER LOGO IS NOT THE WORDMARK ARTWORK'); ok = false; }
  if (!r.wallFills.length || r.wallFills.some((f) => f === 'rgb(0, 0, 0)')) { console.error('WALL COLOURS MISSING (black units)'); ok = false; }
  if (!r.og) { console.error('NO og:image'); ok = false; }
  await page.screenshot({ path: path.join(HO, 'build', 'next-check.png'), fullPage: true });
  const og = await fetch(r.og.replace('https://klarable.com', `http://localhost:${port}`));
  if (og.status !== 200 || og.headers.get('content-type') !== 'image/png') { console.error('OG IMAGE FAILED', og.status); ok = false; }
  else fs.writeFileSync(path.join(HO, 'social', 'og-default.png'), Buffer.from(await og.arrayBuffer()));
  await browser.close();
} finally { try { process.kill(-srv.pid); } catch {} }
if (!ok) { console.error('NEXT CHECK FAILED'); process.exit(1); }
console.log('next check ok: tsc, next build, Plex via next/font/google, wordmark in the header, OG card rendered');
