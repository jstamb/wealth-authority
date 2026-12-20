/**
 * Write sitemap.xml from the routes the app actually renders.
 * Run: npx tsx scripts/generateSitemap.ts
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { HUBS, CITIES, MOCK_ARTICLES } from '../constants';

const BASE_URL = 'https://www.wealthauthority.org';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

function entry(loc: string, changefreq: string, priority: string, lastmod?: string): string {
  const date = lastmod && /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? `    <lastmod>${lastmod}</lastmod>\n` : '';
  return `  <url>\n    <loc>${BASE_URL}${loc}</loc>\n${date}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
}

const seen = new Set<string>();
let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

function add(loc: string, changefreq: string, priority: string, lastmod?: string) {
  if (seen.has(loc)) return;
  seen.add(loc);
  xml += entry(loc, changefreq, priority, lastmod);
}

add('/', 'weekly', '1.0');
add('/find-advisor', 'monthly', '0.9');
add('/strategies', 'monthly', '0.8');
add('/cities', 'monthly', '0.8');

for (const hub of HUBS) add(`/hub/${hub.slug}`, 'weekly', '0.9');
for (const city of CITIES) add(`/city/${city.slug}`, 'monthly', '0.8');

const articles = [...MOCK_ARTICLES].sort((a, b) => a.slug.localeCompare(b.slug));
for (const article of articles) {
  add(`/article/${article.slug}`, 'monthly', '0.7', article.lastUpdated || article.publishDate);
}

xml += '</urlset>\n';

const out = path.join(__dirname, '..', 'sitemap.xml');
fs.writeFileSync(out, xml);

const ghosts = ['/city/new-york-city', '/article/tax-planning-nyc', '/article/estate-planning-nyc'];
console.log(`sitemap urls: ${seen.size}`);
console.log(`cities: ${CITIES.map(c => c.slug).join(', ')}`);
console.log(`ghosts present: ${ghosts.filter(g => seen.has(g)).join(', ') || 'none'}`);
console.log(`has /city/nyc: ${seen.has('/city/nyc')}`);
console.log(`has tax-planning-austin: ${seen.has('/article/tax-planning-austin')}`);
console.log(`has 2027 limits: ${seen.has('/article/2027-retirement-contribution-limits')}`);
