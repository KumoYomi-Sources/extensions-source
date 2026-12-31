#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const THEMES = new Set([
  'madara',
  'mangathemesia',
  'origines',
  'pizzareader',
  'fuzzydoodle',
  'mmrcms',
  'scanreader',
  'iken',
  'blossomscans',
]);

const EXAMPLE_MAP = {
  'custom-html': '_examples/02-custom-html.json',
  'custom-json': '_examples/03-custom-json-api.json',
  'script-json': '_examples/04-script-hydration.json',
};

function printHelp() {
  console.log(`Create a new independent KumoYomi source file in sources/<lang>/<id>.json.

Usage:
  node scripts/new-source.mjs --name "My Scans" --url "https://example.com" [options]

Options:
  --name <name>         Display name of the site (required)
  --url <baseUrl>       Base URL without trailing slash (required)
  --lang <code>         ISO language code (default: fr)
  --template <name>     Template or starter type (default: madara)
                        Themes: ${[...THEMES].join(', ')}
                        Custom: custom-html, custom-json, script-json
  --id <id>             Override generated file/source ID (<slug>-<lang>)
  --icon <url>          Optional icon URL (http/https)
  --nsfw                Mark source as 18+ ("nsfw": true)
  --out-dir <dir>       Write to a custom root directory (default: repo root)
  --help                Show this message

Example:
  node scripts/new-source.mjs --name "Atelier Scans" --url "https://atelier-scans.example" --lang fr --template madara
`);
}

function parseArgs(argv) {
  const args = { lang: 'fr', template: 'madara', nsfw: false, outDir: ROOT };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--nsfw') args.nsfw = true;
    else if (a === '--name') args.name = argv[++i];
    else if (a === '--url') args.url = argv[++i];
    else if (a === '--lang') args.lang = argv[++i];
    else if (a === '--template') args.template = argv[++i];
    else if (a === '--id') args.id = argv[++i];
    else if (a === '--icon') args.icon = argv[++i];
    else if (a === '--out-dir') args.outDir = resolve(argv[++i]);
  }
  return args;
}

function slugifyId(name, lang) {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const clean = base || 'source';
  return lang && !clean.endsWith(`-${lang}`) ? `${clean}-${lang}` : clean;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.name || !args.url) {
  printHelp();
  process.exit(args.help ? 0 : 1);
}

const lang = String(args.lang).trim().toLowerCase();
const baseUrl = String(args.url).trim().replace(/\/+$/, '');
const template = String(args.template).trim().toLowerCase();

try {
  const u = new URL(baseUrl);
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('protocol');
} catch {
  console.error(`❌ Invalid --url "${args.url}". Expected http:// or https:// URL.`);
  process.exit(1);
}

if (!THEMES.has(template) && !EXAMPLE_MAP[template]) {
  console.error(
    `❌ Unknown --template "${template}". Choose one of: ${[...THEMES, ...Object.keys(EXAMPLE_MAP)].join(', ')}`,
  );
  process.exit(1);
}

const id = (args.id ? String(args.id).trim().toLowerCase() : slugifyId(args.name, lang));
const outPath = join(args.outDir, 'sources', lang, `${id}.json`);
if (existsSync(outPath)) {
  console.error(`❌ File already exists: ${outPath}`);
  process.exit(1);
}

let config;
if (THEMES.has(template)) {
  config = {
    id,
    name: String(args.name).trim(),
    lang,
    extends: template,
    baseUrl,
    ...(args.icon ? { iconUrl: String(args.icon).trim() } : {}),
    ...(args.nsfw ? { nsfw: true } : {}),
  };
} else {
  const rawExample = JSON.parse(readFileSync(join(ROOT, EXAMPLE_MAP[template]), 'utf8'));
  config = {
    ...rawExample,
    id,
    name: String(args.name).trim(),
    lang,
    baseUrl,
    ...(args.icon ? { iconUrl: String(args.icon).trim() } : {}),
    ...(args.nsfw ? { nsfw: true } : {}),
  };
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

console.log(`✅ Created ${outPath}`);
console.log('Next steps:');
console.log(`  1. Test importing ${outPath} inside KumoYomi (Sources & Repos -> Import JSON / Inspect)`);
console.log('  2. Validate: node scripts/validate-and-build.mjs --check');
console.log('  3. Commit ONLY that single file and open a Pull Request (index.json & README.md rebuild automatically!)');
