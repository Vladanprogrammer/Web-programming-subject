import { readFileSync, writeFileSync } from 'node:fs';

// Only the public HTTPS origin is embedded in the static page.
const value = process.env.API_ORIGIN?.trim() || '';
if (!/^https:\/\/[a-z0-9][a-z0-9-]*\.onrender\.com\/?$/i.test(value)) {
  throw new Error('Set API_ORIGIN to the HTTPS origin of the Render API');
}
const file = 'dist/acoustic-watch/browser/index.html';
const html = readFileSync(file, 'utf8');
if (!html.includes('</head>')) throw new Error('Missing head in built index.html');
const tag = '<meta name="api-origin" content="' + new URL(value).origin + '">';
writeFileSync(file, html.replace('</head>', tag + '</head>'));
