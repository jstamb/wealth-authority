import { SYNCED_HUBS } from '../data/hubs';
import { SYNCED_CITIES } from '../data/cityHubs';
import { RETIREMENT_ARTICLES } from '../data/retirementArticles';
import { FINANCIALPLANNING_ARTICLES } from '../data/financialPlanningArticles';
import { FINDADVISOR_ARTICLES } from '../data/findAdvisorArticles';
import { TAXPLANNING_ARTICLES } from '../data/taxPlanningArticles';
import { ESTATEPLANNING_ARTICLES } from '../data/estatePlanningArticles';
import { INVESTMENT_ARTICLES } from '../data/investmentArticles';
import { HIGHNETWORTH_ARTICLES } from '../data/highNetWorthArticles';
import { RISKMANAGEMENT_ARTICLES } from '../data/riskManagementArticles';
import { CITY_ARTICLES } from '../data/cityArticles';
import { ADVISOR_CHECK_ARTICLES } from '../data/advisorCheckArticles';
import { TopicHub, Article, City, FAQItem } from '../types';
import { HUBS, CITIES, MOCK_ARTICLES } from '../constants';
import { HOMEPAGE_CONTENT } from '../data/homepage';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://www.wealthauthority.org';

// Combine all articles
const ALL_ARTICLES: Article[] = [
  ...RETIREMENT_ARTICLES,
  ...FINANCIALPLANNING_ARTICLES,
  ...FINDADVISOR_ARTICLES,
  ...TAXPLANNING_ARTICLES,
  ...ESTATEPLANNING_ARTICLES,
  ...INVESTMENT_ARTICLES,
  ...HIGHNETWORTH_ARTICLES,
  ...RISKMANAGEMENT_ARTICLES,
  ...CITY_ARTICLES,
  ...ADVISOR_CHECK_ARTICLES,
];

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

interface SchemaData {
  hubs: Record<string, string>;
  articles: Record<string, string>;
  cities: Record<string, string>;
  // Per-route <title>/description/canonical, injected server-side so crawlers
  // get the right tags in the raw HTML instead of index.html's homepage tags.
  // Mirrors the useSEO() calls in pages/*.tsx — keep them in sync.
  meta: Record<string, RouteMeta>;
}

function buildRouteMeta(): Record<string, RouteMeta> {
  const meta: Record<string, RouteMeta> = {};
  meta['/'] = {
    title: HOMEPAGE_CONTENT.metaTitle || 'Wealth Authority | Find Top Fiduciary Wealth Managers',
    description: HOMEPAGE_CONTENT.metaDescription || '',
    canonical: `${BASE_URL}/`,
  };
  for (const article of MOCK_ARTICLES) {
    meta[`/article/${article.slug}`] = {
      title: `${article.title} | Wealth Authority`,
      description: article.metaDescription || article.excerpt || '',
      canonical: `${BASE_URL}/article/${article.slug}`,
    };
  }
  for (const hub of HUBS) {
    meta[`/hub/${hub.slug}`] = {
      title: `${hub.title} | Wealth Authority`,
      description: hub.description || '',
      canonical: `${BASE_URL}/hub/${hub.slug}`,
    };
  }
  for (const city of CITIES) {
    meta[`/city/${city.slug}`] = {
      title: `Wealth Management in ${city.name}, ${city.state} | Wealth Authority`,
      description: `Find top fiduciary wealth managers in ${city.name}, ${city.state}. ${city.description}`.slice(0, 158),
      canonical: `${BASE_URL}/city/${city.slug}`,
    };
  }
  meta['/find-advisor'] = {
    title: 'Find a Fiduciary Financial Advisor | Wealth Authority',
    description: 'Answer a few questions and get matched with up to 3 vetted fiduciary wealth managers. The match is free.',
    canonical: `${BASE_URL}/find-advisor`,
  };
  meta['/strategies'] = {
    title: 'Wealth Management Strategies | Wealth Authority',
    description: 'Browse expert guides on retirement, taxes, estate planning, investments, and how to find a fiduciary advisor.',
    canonical: `${BASE_URL}/strategies`,
  };
  meta['/cities'] = {
    title: 'Wealth Management by City | Wealth Authority',
    description: 'Find fiduciary wealth managers by city. Compare local tax rules, cost of living, and advisor resources.',
    canonical: `${BASE_URL}/cities`,
  };
  return meta;
}

function generateFAQSchema(faqs: FAQItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question.replace(/^###\s*/, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function generateHubSchema(hub: TopicHub, articles: Article[]): string {
  const hubArticles = articles.filter((a) => a.hubId === hub.id);

  const collectionPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.title,
    description: hub.description,
    url: `${BASE_URL}/hub/${hub.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'Wealth Authority',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`,
      },
    },
    mainEntity: {
      '@type': 'ItemList',
      name: `${hub.title} Guides`,
      numberOfItems: hubArticles.length,
      itemListElement: hubArticles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${BASE_URL}/article/${article.slug}`,
        name: article.title,
      })),
    },
    about: {
      '@type': 'Thing',
      name: hub.title,
      description: hub.description,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'Wealth Authority',
      url: BASE_URL,
    },
  };

  const schemas = [collectionPageSchema];

  if (hub.faqs && hub.faqs.length > 0) {
    schemas.push(generateFAQSchema(hub.faqs) as any);
  }

  return schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
}

function generateArticleSchema(article: Article): string {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.role,
      ...(article.author.credentials && {
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: article.author.credentials,
        },
      }),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Wealth Authority',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`,
      },
    },
    datePublished: article.publishDate,
    dateModified: article.lastUpdated || article.publishDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/article/${article.slug}`,
    },
  };

  const schemas = [articleSchema];

  if (article.faqs && article.faqs.length > 0) {
    schemas.push(generateFAQSchema(article.faqs) as any);
  }

  return schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
}

function generateCitySchema(city: City): string {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `Wealth Management Services in ${city.name}`,
    description: `Connect with top-rated fiduciary wealth managers in ${city.name}, ${city.state}. Expert guidance for retirement, tax planning, and estate preservation.`,
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'State',
        name: city.state,
      },
    },
    serviceType: 'Wealth Management',
    provider: {
      '@type': 'Organization',
      name: 'Wealth Authority',
    },
  };

  const schemas = [localBusinessSchema];

  if (city.faqs && city.faqs.length > 0) {
    schemas.push(generateFAQSchema(city.faqs) as any);
  }

  return schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
}

function priorityFor(route: string): string {
  if (route === '/') return '1.0';
  if (route === '/find-advisor' || route.startsWith('/hub/')) return '0.9';
  if (route === '/strategies' || route === '/cities' || route.startsWith('/city/')) return '0.8';
  return '0.7';
}

function changefreqFor(route: string): string {
  if (route === '/' || route.startsWith('/hub/')) return 'weekly';
  return 'monthly';
}

// Sitemap lists only routes the app can serve. lastmod is omitted on purpose:
// a single stamped date on every URL is not a content-change date, and Google
// ignores lastmod when it is not accurate.
function buildSitemap(meta: Record<string, RouteMeta>): string {
  const routes = Object.keys(meta).sort((a, b) => {
    if (a === '/') return -1;
    if (b === '/') return 1;
    return a.localeCompare(b);
  });
  const urls = routes.map((route) => {
    const loc = route === '/' ? `${BASE_URL}/` : `${BASE_URL}${route}`;
    return `  <url>
    <loc>${loc}</loc>
    <changefreq>${changefreqFor(route)}</changefreq>
    <priority>${priorityFor(route)}</priority>
  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

function writeSitemap(xml: string) {
  const targets = [
    path.join(__dirname, '../sitemap.xml'),
    path.join(__dirname, '../public/sitemap.xml'),
    path.join(__dirname, '../dist/sitemap.xml'),
  ];
  for (const target of targets) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, xml);
  }
  const urlCount = (xml.match(/<loc>/g) || []).length;
  console.log(`Sitemap written with ${urlCount} URLs (no lastmod)`);
}

function main() {
  const schemaData: SchemaData = {
    hubs: {},
    articles: {},
    cities: {},
    meta: buildRouteMeta(),
  };

  // Generate hub schemas
  for (const hub of SYNCED_HUBS) {
    schemaData.hubs[hub.slug] = generateHubSchema(hub, ALL_ARTICLES);
  }

  // Generate article schemas
  for (const article of ALL_ARTICLES) {
    schemaData.articles[article.slug] = generateArticleSchema(article);
  }

  // Generate city schemas
  for (const city of SYNCED_CITIES) {
    schemaData.cities[city.slug] = generateCitySchema(city);
  }

  // Write to dist folder
  const outputPath = path.join(__dirname, '../dist/schema-data.json');
  fs.writeFileSync(outputPath, JSON.stringify(schemaData, null, 2));
  writeSitemap(buildSitemap(schemaData.meta));
  console.log(`Schema data written to ${outputPath}`);
  console.log(`  - ${Object.keys(schemaData.hubs).length} hub pages`);
  console.log(`  - ${Object.keys(schemaData.articles).length} article pages`);
  console.log(`  - ${Object.keys(schemaData.cities).length} city pages`);
  console.log(`  - ${Object.keys(schemaData.meta).length} routes with SSR meta`);
}

main();
