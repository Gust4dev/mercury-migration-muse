// Gera dist/<rota>/index.html com canonical e og:url próprios no HTML inicial,
// para que rastreadores vejam a URL canônica antes do JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const SITE = 'https://mercurygestora.com.br';
const dist = 'dist';
const base = readFileSync(join(dist, 'index.html'), 'utf8');
const locs = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const isPreview = process.env.VERCEL_ENV === 'preview';
const withUrl = (url) => {
  const html = base
    .replace(/<link data-rh="true" rel="canonical"[^>]*>\s*/g, '')
    .replace(/(<meta data-rh="true" property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace('</head>', `  <link data-rh="true" rel="canonical" href="${url}" />\n</head>`);
  return isPreview
    ? html.replace(/(<meta data-rh="true" name="(?:robots|googlebot)" content=")[^"]*(")/g, '$1noindex, nofollow$2')
    : html;
};
let n = 0;
for (const url of locs) {
  if (!url.startsWith(SITE)) continue;
  const path = new URL(url).pathname.replace(/\/$/, '');
  const dir = path ? join(dist, path) : dist;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), withUrl(url));
  n++;
}
console.log(`Canonical inicial gravada em ${n} páginas.`);
