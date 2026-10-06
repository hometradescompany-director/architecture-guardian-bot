import { describe, expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { handleCausalityGundamMcp } from '../../src/lib/mcp/causality-gundam.server';

const TOKEN = 'test-token-not-a-real-secret';
const URL_ = 'https://foundry.example/mcp';
const SKILLS_ROOT = 'plugins/causality-gundam/skills';
const EXPECTED = [
  'atlas-continuity',
  'atlas-episodic-memory',
  'atlas-heartbeat',
  'atlas-memory-witness',
  'atlas-procedural-memory',
  'atlas-semantic-memory',
  'atlas-working-memory',
  'semantic-gravity',
];

const PROTOCOL = '2025-06-18';
const headers = (extra: Record<string, string> = {}) => ({
  'content-type': 'application/json',
  accept: 'application/json, text/event-stream',
  'mcp-protocol-version': PROTOCOL,
  authorization: `Bearer ${TOKEN}`,
  ...extra,
});
const rpc = (body: unknown, h: Record<string, string> = headers()) =>
  handleCausalityGundamMcp(
    new Request(URL_, { method: 'POST', headers: h, body: typeof body === 'string' ? body : JSON.stringify(body) }),
    { token: TOKEN },
  );
const call = async (name: string, args: unknown = {}) => {
  const r = await rpc({ jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name, arguments: args } });
  expect(r.status).toBe(200);
  return (await r.json()) as any;
};

describe('auth', () => {
  test('fails closed with 503 when the token is not configured', async () => {
    const r = await handleCausalityGundamMcp(new Request(URL_, { method: 'POST', headers: headers(), body: '{}' }), { token: undefined });
    expect(r.status).toBe(503);
    expect(await r.text()).not.toContain(TOKEN);
  });
  test('401 on missing bearer for discovery', async () => {
    const h = headers();
    delete (h as any).authorization;
    const r = await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, h);
    expect(r.status).toBe(401);
    expect(r.headers.get('www-authenticate')).toContain('Bearer');
  });
  test('401 on wrong bearer for retrieval', async () => {
    const r = await rpc(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'causality_gundam_get_skill', arguments: { skill: 'semantic-gravity' } } },
      headers({ authorization: 'Bearer nope' }),
    );
    expect(r.status).toBe(401);
    expect(await r.text()).not.toContain('Gravity cycle');
  });
});

describe('transport hardening', () => {
  test('rejects foreign browser Origin', async () => {
    const r = await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, headers({ origin: 'https://evil.example' }));
    expect(r.status).toBe(403);
    expect(r.headers.get('access-control-allow-origin')).toBeNull();
  });
  test('rejects oversized bodies with 413', async () => {
    const r = await rpc('x'.repeat(70_000));
    expect(r.status).toBe(413);
  });
  test('malformed JSON yields JSON-RPC parse error', async () => {
    const r = await rpc('{not json');
    expect(r.status).toBe(400);
    expect(((await r.json()) as any).error.code).toBe(-32700);
  });
  test('GET is not offered by the stateless endpoint', async () => {
    const r = await handleCausalityGundamMcp(new Request(URL_, { headers: headers() }), { token: TOKEN });
    expect(r.status).toBe(405);
  });
  test('responses are no-store', async () => {
    const r = await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    expect(r.headers.get('cache-control')).toContain('no-store');
  });
});

describe('handshake', () => {
  test('initialize negotiates a supported protocol version', async () => {
    const r = await rpc({
      jsonrpc: '2.0', id: 1, method: 'initialize',
      params: { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: 't', version: '0' } },
    });
    expect(r.status).toBe(200);
    const j = (await r.json()) as any;
    expect(j.result.protocolVersion).toBe(PROTOCOL);
    expect(j.result.capabilities.tools).toBeDefined();
    expect(j.result.instructions).toContain('client');
  });
  test('notifications/initialized is accepted with 202', async () => {
    const r = await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' });
    expect(r.status).toBe(202);
  });
  test('tools/list exposes exactly the two read-only tools', async () => {
    const r = await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
    const tools = ((await r.json()) as any).result.tools;
    expect(tools.map((t: any) => t.name).sort()).toEqual(['causality_gundam_get_skill', 'causality_gundam_list_skills']);
    for (const t of tools) expect(t.annotations.readOnlyHint).toBe(true);
    const get = tools.find((t: any) => t.name === 'causality_gundam_get_skill');
    expect([...get.inputSchema.properties.skill.enum].sort()).toEqual(EXPECTED);
  });
});

describe('content', () => {
  test('list returns exactly the eight canonical skills with version and hash', async () => {
    const j = await call('causality_gundam_list_skills');
    const sc = j.result.structuredContent;
    expect(sc.plugin).toBe('causality-gundam');
    expect(sc.version).toBe('0.2.0');
    expect(sc.skills.map((s: any) => s.name).sort()).toEqual(EXPECTED);
    expect(sc.notice).toMatch(/client/i);
  });
  test('get returns byte-identical canonical text with matching sha256', async () => {
    const onDisk = readdirSync(SKILLS_ROOT).filter((n) => statSync(join(SKILLS_ROOT, n)).isDirectory()).sort();
    expect(onDisk).toEqual(EXPECTED);
    for (const name of EXPECTED) {
      const canonical = readFileSync(join(SKILLS_ROOT, name, 'SKILL.md'), 'utf8');
      const sha = createHash('sha256').update(canonical).digest('hex');
      const sc = (await call('causality_gundam_get_skill', { skill: name })).result.structuredContent;
      expect(sc.text).toBe(canonical);
      expect(sc.sha256).toBe(sha);
      expect(sc.source).toBe(`plugins/causality-gundam/skills/${name}/SKILL.md`);
      expect(sc.notice).toMatch(/not server memory/i);
    }
  });
  test.each(['../../.env', '../atlas-continuity', 'plugins/causality-gundam/skills/semantic-gravity/SKILL.md', 'unknown-skill', ''])(
    'rejects non-allowlisted skill %p',
    async (skill) => {
      const j = await call('causality_gundam_get_skill', { skill });
      expect(j.result?.isError ?? !!j.error).toBe(true);
      expect(JSON.stringify(j)).not.toContain('## Stop conditions');
    },
  );
});

describe('client bundle', () => {
  test('no skill payload in built browser assets', () => {
    const dir = 'dist/client';
    if (!existsSync(dir)) throw new Error('run `bun run build` before this test');
    const markers = EXPECTED.map((n) => {
      const body = readFileSync(join(SKILLS_ROOT, n, 'SKILL.md'), 'utf8').split('---')[2]!;
      return body.split('\n').find((l) => l.length > 60 && !l.startsWith('#'))!.slice(0, 60);
    });
    const walk = (d: string): string[] =>
      readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
    for (const f of walk(dir)) {
      const c = readFileSync(f, 'utf8');
      for (const m of markers) expect(c.includes(m)).toBe(false);
    }
  });
});
