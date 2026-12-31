// Run after generateSchemaData.ts. Use the same paths the app and HTML server
// can render, including hardcoded and synced cities in their actual order.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const { meta } = JSON.parse(readFileSync(new URL('../dist/schema-data.json', import.meta.url), 'utf8'));
const origin = 'https://www.wealthauthority.org';
const entries = Object.entries(meta);
for (const path of ['/', '/cities', '/find-advisor', '/strategies', '/city/nyc']) {
  assert(meta[path], `Missing route ${path}`);
}
for (const section of ['/article/', '/city/', '/hub/']) {
  assert(entries.some(([path]) => path.startsWith(section)), `Missing section ${section}`);
}
const rows = entries.map(([path, { canonical }]) => {
  assert.equal(canonical, origin + path, `Canonical mismatch for ${path}`);
  const url = new URL(canonical);
  assert.equal(url.pathname, path);
  assert.equal(url.origin, origin);
  return `  <url><loc>${url.href.replaceAll('&', '&amp;')}</loc></url>`;
});
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...rows, '</urlset>', '',
].join('\n');
writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml);
console.log(`Wrote ${rows.length} canonical URLs to dist/sitemap.xml`);
