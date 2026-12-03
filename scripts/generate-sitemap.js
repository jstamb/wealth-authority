#!/usr/bin/env node
/**
 * sitemap.xml is written by scripts/generateSchemaData.ts from the same route
 * meta the server uses. This script used to hardcode 10 cities, including
 * /city/new-york-city, which is not a live route. Do not restore that list.
 */
console.error('Sitemap is written by scripts/generateSchemaData.ts.');
console.error('Run: npm run generate-schema');
process.exit(1);
