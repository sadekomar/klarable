// Type-check the reusable brand components on their own (no app): logo/Logo.tsx, icons/Icon.tsx,
// device/Wall.tsx (+ wall.js, wall.d.ts) and tokens/tokens.ts, with TypeScript strict, React 19 types.
//   node build/components-check.mjs     (needs npm the first time)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const HO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = path.join(os.tmpdir(), 'klarable-brand-components-check');
fs.mkdirSync(path.join(T, 'src'), { recursive: true });
if (!fs.existsSync(path.join(T, 'node_modules', 'typescript'))) {
  fs.writeFileSync(path.join(T, 'package.json'), JSON.stringify({ name: 'kb-check', private: true, type: 'module' }));
  execSync('npm i --silent --no-audit --no-fund typescript@5 @types/react@19 react@19', { cwd: T, stdio: 'inherit' });
}
for (const f of ['logo/Logo.tsx', 'icons/Icon.tsx', 'device/Wall.tsx', 'device/wall.js', 'device/wall.d.ts', 'tokens/tokens.ts'])
  fs.copyFileSync(path.join(HO, f), path.join(T, 'src', path.basename(f)));
fs.writeFileSync(path.join(T, 'tsconfig.json'), JSON.stringify({ compilerOptions: { strict: true, noEmit: true, jsx: 'react-jsx', module: 'esnext',
  moduleResolution: 'bundler', target: 'es2022', skipLibCheck: true, lib: ['es2022', 'dom'] }, include: ['src/*.tsx', 'src/*.ts'] }));
try { execSync('npx tsc -p .', { cwd: T, stdio: 'inherit' }); } catch { console.error('components check FAILED'); process.exit(1); }
const ts = fs.readFileSync(path.join(HO, 'tokens/tokens.ts'), 'utf8');
if (!/"ground": "#FFFFFF"/.test(ts)) { console.error('tokens.ts ground is not white'); process.exit(1); }
console.log('components check ok: Logo.tsx, Icon.tsx, Wall.tsx, wall.js, tokens.ts type-check (strict, React 19)');
