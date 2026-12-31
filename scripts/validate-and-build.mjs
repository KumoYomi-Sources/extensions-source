#!/usr/bin/env node
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const TEMPLATES_DIR = join(ROOT, '_templates');
const SOURCES_DIR = join(ROOT, 'sources');

const CHECK_ONLY = process.argv.includes('--check');
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(message) {
  console.error(`❌ ${message}`);
  process.exitCode = 1;
}

function isValidHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function readJsonFilesFlat(dir) {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort((a, b) => a.localeCompare(b));
  return files.map((file) => {
    const fullPath = join(dir, file);
    try {
      return { file, relPath: `./${relative(ROOT, fullPath).split('\\').join('/')}`, data: JSON.parse(readFileSync(fullPath, 'utf8')) };
    } catch (err) {
      fail(`Invalid JSON in ${relative(ROOT, fullPath)}: ${err.message}`);
      return { file, relPath: '', data: null };
    }
  });
}

function readJsonFilesRecursive(dir, acc = []) {
  const entries = readdirSync(dir).sort((a, b) => a.localeCompare(b));
  for (const name of entries) {
    const fullPath = join(dir, name);
    const st = statSync(fullPath);
    if (st.isDirectory()) {
      readJsonFilesRecursive(fullPath, acc);
    } else if (name.endsWith('.json')) {
      const rel = relative(ROOT, fullPath).split('\\').join('/');
      const relFromSources = relative(SOURCES_DIR, fullPath).split('\\').join('/');
      const parts = relFromSources.split('/');
      const langDir = parts.length > 1 ? parts[0] : null;
      try {
        acc.push({
          file: name,
          relPath: `./${rel}`,
          relFromSources,
          langDir,
          data: JSON.parse(readFileSync(fullPath, 'utf8')),
        });
      } catch (err) {
        fail(`Invalid JSON in ${rel}: ${err.message}`);
        acc.push({ file: name, relPath: `./${rel}`, relFromSources, langDir, data: null });
      }
    }
  }
  return acc;
}

const templateEntries = readJsonFilesFlat(TEMPLATES_DIR);
const templateMap = new Map();

for (const { file, relPath, data } of templateEntries) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    fail(`Template ${file}: expected JSON object.`);
    continue;
  }
  const expectedId = basename(file, '.json');
  if (typeof data.id !== 'string' || data.id.trim() !== expectedId) {
    fail(`Template ${file}: "id" ("${data.id}") must match filename "${expectedId}".`);
    continue;
  }
  if (!ID_PATTERN.test(data.id)) {
    fail(`Template ${file}: "id" ("${data.id}") must use lowercase letters, numbers, and hyphens only.`);
    continue;
  }
  if (templateMap.has(data.id)) {
    fail(`Duplicate template id: "${data.id}".`);
    continue;
  }
  templateMap.set(data.id, { relPath, data });
}

const sourceEntries = readJsonFilesRecursive(SOURCES_DIR);
const sourceMap = new Map();
const validSources = [];

for (const { file, relPath, relFromSources, langDir, data } of sourceEntries) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    fail(`Source ${relFromSources}: expected JSON object.`);
    continue;
  }
  const expectedId = basename(file, '.json');
  if (typeof data.id !== 'string' || data.id.trim() !== expectedId) {
    fail(`Source ${relFromSources}: "id" ("${data.id}") must match filename "${expectedId}".`);
    continue;
  }
  if (!ID_PATTERN.test(data.id)) {
    fail(`Source ${relFromSources}: "id" ("${data.id}") must use lowercase letters, numbers, and hyphens only.`);
    continue;
  }
  if (typeof data.name !== 'string' || !data.name.trim()) {
    fail(`Source ${relFromSources}: required field "name" missing.`);
    continue;
  }
  if (typeof data.lang !== 'string' || !data.lang.trim()) {
    fail(`Source ${relFromSources}: required field "lang" missing (e.g., "en", "fr", "es", "zh").`);
    continue;
  }
  if (langDir && langDir.toLowerCase() !== data.lang.toLowerCase()) {
    fail(
      `Source ${relFromSources}: folder "${langDir}/" must match "lang" ("${data.lang}").`,
    );
    continue;
  }
  if (typeof data.baseUrl !== 'string' || !isValidHttpUrl(data.baseUrl)) {
    fail(`Source ${relFromSources}: invalid or missing "baseUrl" ("${data.baseUrl}").`);
    continue;
  }
  if (data.baseUrl.endsWith('/')) {
    fail(`Source ${relFromSources}: "baseUrl" must not end with "/".`);
    continue;
  }
  if (data.iconUrl !== undefined && (typeof data.iconUrl !== 'string' || !isValidHttpUrl(data.iconUrl))) {
    fail(`Source ${relFromSources}: "iconUrl" must be a valid http(s) URL.`);
    continue;
  }

  if (data.extends) {
    if (!templateMap.has(data.extends)) {
      fail(`Source ${relFromSources}: template "${data.extends}" does not exist in _templates/.`);
      continue;
    }
  } else if (!data.mangaDetails || !data.chapters || !data.pages) {
    fail(
      `Source ${relFromSources}: without "extends", blocks "mangaDetails", "chapters", and "pages" are required.`,
    );
    continue;
  }

  if (sourceMap.has(data.id)) {
    fail(`Duplicate source id: "${data.id}".`);
    continue;
  }
  sourceMap.set(data.id, data);
  validSources.push({ file, relPath, relFromSources, data });
}

if (process.exitCode && process.exitCode !== 0) {
  process.exit(process.exitCode);
}

validSources.sort((a, b) => {
  const langCmp = a.data.lang.localeCompare(b.data.lang);
  if (langCmp !== 0) return langCmp;
  return a.data.id.localeCompare(b.data.id);
});

const sfwCount = validSources.filter((s) => !s.data.nsfw).length;
const nsfwCount = validSources.length - sfwCount;
console.log(
  `✅ Validation passed: ${templateMap.size} template(s) and ${validSources.length} valid source(s) (${sfwCount} SFW, ${nsfwCount} 18+).`,
);

if (CHECK_ONLY) {
  process.exit(0);
}

const templateFiles = Array.from(templateMap.values()).map((t) => t.relPath);
const sourceFiles = validSources.map((s) => s.relPath);

const indexManifest = {
  name: 'KumoYomi Extensions Source',
  description: 'Modular community repository of independent JSON sources and reusable scraping templates for KumoYomi.',
  version: '2.0.0',
  templates: templateFiles,
  sources: sourceFiles,
};

const bundleManifest = {
  name: 'KumoYomi Extensions Source (Standalone Bundle)',
  description: 'Self-contained JSON bundle containing all templates and independent sources.',
  version: '2.0.0',
  templates: Array.from(templateMap.values()).map((t) => t.data),
  sources: validSources.map((s) => s.data),
};

writeFileSync(join(ROOT, 'index.json'), `${JSON.stringify(indexManifest, null, 2)}\n`, 'utf8');
writeFileSync(join(ROOT, 'bundle.json'), `${JSON.stringify(bundleManifest, null, 2)}\n`, 'utf8');

const readmePath = join(ROOT, 'README.md');
try {
  let readme = readFileSync(readmePath, 'utf8');

  // Update templates table if markers exist
  const tplStart = '<!-- TEMPLATES_TABLE_START -->';
  const tplEnd = '<!-- TEMPLATES_TABLE_END -->';
  const tsIdx = readme.indexOf(tplStart);
  const teIdx = readme.indexOf(tplEnd);
  if (tsIdx >= 0 && teIdx > tsIdx) {
    const tplRows = Array.from(templateMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([id, { relPath }]) => {
        const usedBy = validSources.filter((s) => s.data.extends === id).length;
        return `| \`${id}\` | [\`${relPath.replace(/^\.\//, '')}\`](${relPath}) | ${usedBy} |`;
      });
    const tplTable = [
      tplStart,
      '| Template ID | File | Sources using it |',
      '| :--- | :--- | :---: |',
      ...tplRows,
      tplEnd,
    ].join('\n');
    readme = readme.slice(0, tsIdx) + tplTable + readme.slice(teIdx + tplEnd.length);
  }

  // Update sources table if markers exist
  const srcStart = '<!-- SOURCES_TABLE_START -->';
  const srcEnd = '<!-- SOURCES_TABLE_END -->';
  const ssIdx = readme.indexOf(srcStart);
  const seIdx = readme.indexOf(srcEnd);
  if (ssIdx >= 0 && seIdx > ssIdx) {
    const rows = validSources.map(({ relPath, data }) => {
      const tpl = data.extends ? `\`${data.extends}\`` : '_custom_';
      const rating = data.nsfw ? '`18+`' : 'SFW';
      return `| \`${data.id}\` | **${data.name}** | \`${data.lang.toUpperCase()}\` | ${tpl} | ${rating} | [${data.baseUrl}](${data.baseUrl}) | [\`${relPath.replace(/^\.\//, '')}\`](${relPath}) |`;
    });
    const table = [
      srcStart,
      '| ID | Name | Lang | Template | Rating | Website | Config |',
      '| :--- | :--- | :---: | :--- | :---: | :--- | :--- |',
      ...rows,
      srcEnd,
    ].join('\n');
    readme = readme.slice(0, ssIdx) + table + readme.slice(seIdx + srcEnd.length);
  }

  writeFileSync(readmePath, readme, 'utf8');
} catch {
  // README optional on bootstrap run
}

console.log('✅ index.json, bundle.json, and README.md updated.');
