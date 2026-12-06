import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

function revealPrerenderedHtml(html) {
  return html
    .replace(/<link rel="preload"[^>]*\/?>/gi, '')
    .replace(/opacity:0(?=[;"])/g, 'opacity:1')
    .replace(/;transform:translateY\([^)]+\)(?:\s*scale\([^)]+\))?(?=")/g, '');
}

async function prerender() {
  const template = await fs.readFile(templatePath, 'utf-8');
  const { renderRoute } = await import(pathToFileURL(ssrEntryPath).href);

  // 1. Pre-render main portfolio page (/) into dist/index.html
  const homeHtml = revealPrerenderedHtml(renderRoute('/'));
  const indexHtml = template.replace('<!--app-html-->', homeHtml);
  await fs.writeFile(templatePath, indexHtml, 'utf-8');

  // 2. Pre-render custom 404 page into dist/404.html for Vercel HTTP 404 responses
  const notFoundBody = revealPrerenderedHtml(renderRoute('/404'));
  const notFoundHtml = template
    .replace(
      /<title>[\s\S]*?<\/title>/i,
      '<title>404 — Page Not Found | Giridharun S</title>'
    )
    .replace(/<link rel="canonical"[^>]*>\s*/i, '')
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, follow" />'
    )
    .replace('<!--app-html-->', notFoundBody);

  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // 3. Clean up temporary SSR bundle
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log('✓ Pre-rendered dist/index.html and dist/404.html cleanly.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
