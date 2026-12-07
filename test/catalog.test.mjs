// The starter's catalog must be the hosted one, byte for byte, and served with the same headers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import config, { catalogHeaders } from '../next.config.mjs';

const HOSTED = 'https://mcp.ai-with-me.com/.well-known/ai-catalog.json';
const local = await readFile(new URL('../public/.well-known/ai-catalog.json', import.meta.url), 'utf8');

test('the catalog is the hosted one, byte for byte', async () => {
  const res = await fetch(HOSTED);
  assert.equal(res.status, 200);
  assert.equal(local, await res.text(), 'download it again from ' + HOSTED);
});

test('the catalog points AI apps at AI With Me and names no person', () => {
  const card = JSON.parse(local).entries[0];
  assert.equal(card.identifier, 'urn:air:ai-with-me.com:mcp:ai-with-me');
  assert.equal(card.data.remotes[0].url, 'https://mcp.ai-with-me.com');
  assert.equal(card.data.websiteUrl, 'https://ai-with-me.com/');
});

test('it is served with the hosted headers', async () => {
  const rules = await config.headers();
  assert.deepEqual(rules, [{ source: '/.well-known/ai-catalog.json', headers: catalogHeaders }]);
  const res = await fetch(HOSTED);
  for (const { key, value } of catalogHeaders) {
    assert.equal(res.headers.get(key), value, key);
  }
});
