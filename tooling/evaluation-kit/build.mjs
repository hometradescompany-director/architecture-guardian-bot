#!/usr/bin/env node
// Builds the free System Architect evaluation kit from the committed exporter release.
//
//   node tooling/evaluation-kit/build.mjs          # verify + write archive
//   node tooling/evaluation-kit/build.mjs --check  # verify committed archive is reproducible
//
// 1. Re-validates the canonical source through the exporter (no write) and requires
//    its content hash to equal the committed release.json. Validation failure aborts.
// 2. Packs the committed release (release.json + skill/) plus INSTALL.md (outside
//    the hashed skill/ tree) with GNU tar in deterministic mode. No custom codec.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { exportSkill } from '../skill-exporter/index.mjs';

export const KIT = {
  skill: 'system-architect',
  version: '2.0.0',
  target: 'generic',
  dir: 'system-architect-2.0.0-generic',
  archive: 'public/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz',
  url: '/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz',
};

const INSTALL = (hash) => `# System Architect 2.0.0 — free evaluation kit

This is an evaluation of ONE skill (System Architect) from Skills Foundry by
Endless Technologies. It is not a whole paid collection.

Contents:
- skill/            the exported skill, byte-identical to the canonical source
- release.json      exporter record: content hash, file manifest, provenance, lineage
- INSTALL.md        this file (not part of the hashed skill content)
- LICENSE.txt       the authoritative internal-use licence (outside skill/)

## Licence

Read LICENSE.txt before using the skill. Personal and internal commercial use
and adaptation are permitted; resale or redistribution of the skill is not.
Retain LICENSE.txt with internal copies. Independent work created with the
skill's assistance remains yours. Full terms in LICENSE.txt govern this kit.

Content hash: ${hash}

## Install

1. Copy the \`skill/\` folder into your assistant's skills directory and rename it
   \`system-architect\`. For example:
   - Codex / agents convention: \`.agents/skills/system-architect/\` in your repository
   - Claude Code: \`~/.claude/skills/system-architect/\` (or \`.claude/skills/\` in a repo)
   - Any other assistant that reads SKILL.md folders: its documented skills folder
2. Restart or reload the assistant so it picks up the new skill.
3. Ask for an architectural change (for example "add a module for invoices") and
   the skill should activate.

## Verify

The content hash is sha256 over the sorted file list of \`skill/\`, each path and its
bytes, as described in the Skills Foundry exporter. Compare it with release.json.

Bring your own model: the skill runs in the assistant you already use; your model
or API costs are yours.
`;

export function buildKit({ check = false } = {}) {
  const relDir = join('releases', KIT.skill, KIT.version, KIT.target);
  const release = JSON.parse(readFileSync(join(relDir, 'release.json'), 'utf8'));
  const fresh = exportSkill(KIT.skill, KIT.target, { write: false });
  if (!fresh.ok) throw new Error(`exporter rejected source: ${JSON.stringify(fresh)}`);
  if (fresh.release.contentHash !== release.contentHash)
    throw new Error(`canonical source drifted from committed release (${fresh.release.contentHash} != ${release.contentHash}); re-export first`);

  const stage = mkdtempSync(join(tmpdir(), 'kit-'));
  const root = join(stage, KIT.dir);
  cpSync(relDir, root, { recursive: true });
  cpSync('public/licenses/system-architect-2.0.0.txt', join(root, 'LICENSE.txt'));
  writeFileSync(join(root, 'INSTALL.md'), INSTALL(release.contentHash));
  const out = check ? join(stage, 'check.tar.gz') : KIT.archive;
  const tarPath = join(stage, 'kit.tar');
  execFileSync('tar', ['--sort=name', '--mtime=2026-01-01 00:00:00Z', '--owner=0', '--group=0',
    '--numeric-owner', '--mode=u+rw,go+r,go-w', '--format=ustar', '-cf', tarPath, '-C', stage, KIT.dir]);
  const gz = execFileSync('gzip', ['-n', '-9', '-c', tarPath]);
  if (check) {
    const same = existsSync(KIT.archive) && Buffer.compare(readFileSync(KIT.archive), gz) === 0;
    rmSync(stage, { recursive: true, force: true });
    if (!same) throw new Error('committed evaluation archive is not reproducible from the release');
    return { ok: true, contentHash: release.contentHash };
  }
  writeFileSync(out, gz);
  rmSync(stage, { recursive: true, force: true });
  return { ok: true, contentHash: release.contentHash, archive: out };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try { console.log(JSON.stringify(buildKit({ check: process.argv.includes('--check') }))); }
  catch (e) { console.error(String(e.message ?? e)); process.exit(1); }
}
