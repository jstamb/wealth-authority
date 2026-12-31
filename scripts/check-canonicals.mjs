// Smoke-test the built server. The client alone cannot repair the HTML read by crawlers.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const listener = createServer().listen(0, '127.0.0.1');
await once(listener, 'listening');
const port = listener.address().port;
await new Promise((resolve) => listener.close(resolve));
const app = spawn(process.execPath, ['server.js'], {
  cwd: fileURLToPath(root), env: { ...process.env, PORT: String(port) },
  stdio: ['ignore', 'pipe', 'inherit'],
});
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server startup timed out')), 5000);
    app.on('exit', () => { clearTimeout(timer); reject(new Error('Unexpected exit')); });
    app.stdout.on('data', data => {
      if (String(data).includes('Server running')) { clearTimeout(timer); resolve(); }
    });
  });
  const base = `http://127.0.0.1:${port}`;
  const response = await fetch(base + '/sitemap.xml');
  assert.equal(response.status, 200);
  const urls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const { meta } = JSON.parse(readFileSync(new URL('dist/schema-data.json', root), 'utf8'));
  assert.equal(urls.length, Object.keys(meta).length);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    const path = new URL(url).pathname;
    const page = await fetch(base + path, { redirect: 'manual' });
    assert.equal(page.status, 200, path);
    const html = await page.text();
    assert.equal(meta[path].canonical, url);
    assert.deepEqual([...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [url], path);
    assert(html.includes(`property="og:url" content="${url}"`), path);
  }
  const old = await fetch(base + '/city/new-york-city/?a=1&b=2', { redirect: 'manual' });
  assert.equal(old.status, 301);
  assert.equal(old.headers.get('location'), '/city/nyc?a=1&b=2');
  for (const path of ['/missing-route/', '/city/not-in-the-directory', '/hub/not-published',
    '/article/not-published?ref=guide', '/city/nyc/extra', '/missing.html']) {
    const page = await fetch(base + path, { redirect: 'manual' });
    assert.equal(page.status, 404, path);
    assert.equal(page.headers.get('x-robots-tag'), 'noindex');
    const html = await page.text();
    assert.match(html, /<h1>Page not found<\/h1>/);
    assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json/);
    assert.equal((await fetch(base + path, { method: 'HEAD' })).status, 404);
  }
  assert.equal((await fetch(base + '/city/nyc/?from=directory')).status, 200);
  assert.equal((await fetch(base + '/missing.jpg')).status, 404);
  console.log(`Verified ${urls.length} server-rendered canonicals and the former New York URL.`);
} finally {
  app.kill();
}
