// Canonical catalog stays in catalog/. Only these explicitly selected fields may
// enter the public viewer. Regenerate after catalog changes; --check detects drift.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function projectPublicCatalog(entry) {
  return {
    name: entry.name,
    displayName: entry.displayName,
    artifactClass: entry.artifactClass,
    version: entry.version,
    lifecycleStatus: entry.lifecycleStatus,
    compatibility: { targets: entry.compatibility.targets },
  };
}

function generate() {
  const entries = readdirSync('catalog').filter((f) => f.endsWith('.json')).sort()
    .map((f) => projectPublicCatalog(JSON.parse(readFileSync(`catalog/${f}`, 'utf8'))));
  const output = `${JSON.stringify(entries, null, 2)}\n`;
  const path = 'src/lib/public-catalog.generated.json';
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8') !== output) throw new Error('Public catalog projection drift: regenerate it');
  } else writeFileSync(path, output);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) generate();