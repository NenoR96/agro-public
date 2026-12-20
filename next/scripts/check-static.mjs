import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { locales, routes, legacyRedirects } from '../lib/routes.ts';

const output = fileURLToPath(new URL('../out/', import.meta.url));
const base = (process.env.PAGES_BASE_PATH || '').replace(/\/$/, '');
let count = 0;
const checked = new Set();
for (const locale of locales) {
  for (const route of ['', ...Object.values(routes)]) {
    const html = await readFile(path.join(output, locale, route.slice(1), 'index.html'), 'utf8');
    assert.ok(html.includes(`<html lang="${locale}"`));
    assert.ok(html.includes('<h1'));
    assert.ok(!html.includes('/_next/image?'), 'Static images must not require an image server');
    assert.ok(!html.includes('href="/article/'), 'Documents must not require a backend');
    for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      const url = match[1].replaceAll('&amp;', '&');
      if (!url.startsWith('/') || url.startsWith('//')) continue;
      assert.ok(!base || url.startsWith(base + '/'), `Missing repository prefix: ${url}`);
      const local = decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]);
      if (checked.has(local)) continue;
      checked.add(local);
      const filename = path.join(output, local.slice(1));
      await access(local.endsWith('/') ? path.join(filename, 'index.html') : filename);
    }
    count++;
  }
}
for (const route of ['', ...Object.keys(legacyRedirects)]) await access(path.join(output, route.slice(1), 'index.html'));
await access(path.join(output, '404.html'));
await access(path.join(output, '.nojekyll'));
console.log(`Verified ${count} localized pages, ${checked.size} local links/assets, legacy landing pages and 404.`);
