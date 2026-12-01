import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { transformWithEsbuild } from 'vite';

async function importTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const { code } = await transformWithEsbuild(source, path, { loader: 'ts', sourcemap: false });
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

const { getCodeGroup, codeAnchor } = await importTypeScript('../src/lib/code-groups.ts');
const { formatDate, formatDateRange } = await importTypeScript('../src/lib/format.ts');
const aotr = JSON.parse(await readFile(new URL('../src/data/aotr.json', import.meta.url), 'utf8'));

test('a cited cutoff stays in its source status through the cutoff date', () => {
  const entry = aotr.codes.find(({ code }) => code === 'MEMBERS1M200K');
  assert.equal(getCodeGroup(entry, '2026-11-14'), 'active');
  assert.equal(getCodeGroup(entry, '2026-11-15'), 'active');
  assert.equal(getCodeGroup(entry, '2026-11-16'), 'past-date');
  assert.equal(entry.status, 'active');
});

test('reported expiry does not imply a cutoff for the other spelling', () => {
  const groups = Object.fromEntries(aotr.codes.map((entry) => [entry.code, getCodeGroup(entry, '2026-12-01')]));
  assert.equal(groups.HALLOWEEN2026, 'past-date');
  assert.equal(groups.HALLOWEN2026, 'needs-check');
  assert.equal(groups.FREECODE11, 'past-date');
  assert.equal(groups.FREECODE10, 'expired');
  assert.equal(groups.WZINS, 'active');
  assert.equal(Object.values(groups).filter((group) => group === 'past-date').length, 7);
});

test('source-status anchors preserve old spellings and encode special characters', () => {
  assert.equal(codeAnchor('UPDATE2', 'active'), 'code-UPDATE2');
  assert.equal(codeAnchor('FREECODE10', 'expired'), 'expired-FREECODE10');
  assert.equal(codeAnchor(' a#% 中 ', 'needs-check'), 'code-%20a%23%25%20%E4%B8%AD%20');
});

test('source date ranges are UTC, preserve both years and reject impossible dates', () => {
  assert.equal(formatDate('2026-01-01'), '1 January 2026');
  assert.equal(formatDateRange(['2026-11-06', '2026-10-30']), '30 October – 6 November 2026');
  assert.equal(formatDateRange(['2025-12-31', '2026-01-01']), '31 December 2025 – 1 January 2026');
  assert.throws(() => formatDate('2026-02-30'), /Invalid ISO date/);
});
