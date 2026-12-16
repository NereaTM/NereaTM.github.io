import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { technologies } from '../src/data/technologies.ts';

test('las herramientas tienen iconos locales', () => {
  for (const tool of technologies.flatMap(group => group.tools)) {
    assert.ok(['svg', 'png'].some(extension => fs.existsSync(`src/assets/technologies/${tool.icon}.${extension}`)), tool.name);
  }
});

test('no hay herramientas repetidas', () => {
  const names = technologies.flatMap(group => group.tools.map(tool => tool.name));
  assert.equal(new Set(names).size, names.length);
});
