#!/usr/bin/env node
// HiNo English — Automated Verification, Minification & Cache-Hash Build Script (v219)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const VERIFY_ONLY = process.argv.includes('--verify-only');

function walkFiles(dir, extFilter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, extFilter));
    else if (!extFilter || extFilter.test(entry.name)) out.push(full);
  }
  return out;
}

// 1. Verify ESM syntax on every JS file + sw.js
const jsFiles = walkFiles(path.join(ROOT, 'js'), /\.js$/);
for (const f of jsFiles) {
  const src = fs.readFileSync(f, 'utf8');
  execFileSync(process.execPath, ['--input-type=module', '--check'], { input: src, stdio: ['pipe', 'pipe', 'inherit'] });
}
execFileSync(process.execPath, ['--check', path.join(ROOT, 'sw.js')], { stdio: 'inherit' });
console.log(`✓ ESM syntax OK (${jsFiles.length} modules + sw.js)`);

// 2. Verify CSS brace balance
const cssFiles = walkFiles(path.join(ROOT, 'css'), /\.css$/);
for (const f of cssFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  const opens = (txt.match(/\{/g) || []).length;
  const closes = (txt.match(/\}/g) || []).length;
  if (opens !== closes) throw new Error(`CSS brace mismatch in ${path.relative(ROOT, f)}: ${opens} vs ${closes}`);
}
console.log(`✓ CSS brace balance OK (${cssFiles.length} files)`);

// 3. Verify local links in index.html exist
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:href|src)=["']((?:\.\/)?(?:css|js|vendor|assets|manifest\.webmanifest)[^"'?#]*)/g)].map(m => m[1]);
for (const r of refs) {
  const clean = r.replace(/^\.\//, '');
  if (!fs.existsSync(path.join(ROOT, clean))) {
    throw new Error(`Broken local reference in index.html: ${r}`);
  }
}
console.log(`✓ Local references OK (${refs.length} checked)`);

if (VERIFY_ONLY) {
  console.log('✓ Verification complete (--verify-only).');
  process.exit(0);
}

// 4. Build dist/ with esbuild minification + content hash cache-busting
const { transformSync } = await import('esbuild');
const shortHash = (process.env.GITHUB_SHA || crypto.randomBytes(4).toString('hex')).slice(0, 8);
const versionTag = `auto-${shortHash}`;

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

for (const staticDir of ['assets', 'vendor']) copyDir(path.join(ROOT, staticDir), path.join(DIST, staticDir));
for (const staticFile of ['manifest.webmanifest', 'CHANGELOG.md']) {
  if (fs.existsSync(path.join(ROOT, staticFile))) {
    fs.copyFileSync(path.join(ROOT, staticFile), path.join(DIST, staticFile));
  }
}

// Minify JS & stamp versionTag
for (const f of jsFiles) {
  const rel = path.relative(ROOT, f);
  const outPath = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const stamped = fs.readFileSync(f, 'utf8').replace(/\?v=fix-\d+/g, `?v=${versionTag}`);
  const res = transformSync(stamped, { loader: 'js', minify: true, target: 'es2020', format: 'esm' });
  fs.writeFileSync(outPath, res.code, 'utf8');
}

// Minify CSS
for (const f of cssFiles) {
  const rel = path.relative(ROOT, f);
  const outPath = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const res = transformSync(fs.readFileSync(f, 'utf8'), { loader: 'css', minify: true });
  fs.writeFileSync(outPath, res.code, 'utf8');
}

// Stamp index.html & sw.js
fs.writeFileSync(
  path.join(DIST, 'index.html'),
  html.replace(/\?v=fix-\d+/g, `?v=${versionTag}`),
  'utf8'
);
const swStamped = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8')
  .replace(/hino-english-pwa-v\d+/g, `hino-english-pwa-${versionTag}`)
  .replace(/\?v=fix-\d+/g, `?v=${versionTag}`);
fs.writeFileSync(path.join(DIST, 'sw.js'), swStamped, 'utf8');

console.log(`✓ Built dist/ with esbuild minification & cache tag ?v=${versionTag}`);
