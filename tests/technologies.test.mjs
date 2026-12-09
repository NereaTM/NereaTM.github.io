import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { projects } from '../src/data/projects.ts';
import { technologies } from '../src/data/technologies.ts';

test('las herramientas tienen iconos locales y relaciones válidas con proyectos', () => {
  const ids = new Set(projects.map(project => project.id));
  for (const tool of technologies.flatMap(group => group.tools)) {
    assert.ok(['svg', 'png'].some(extension => fs.existsSync(`src/assets/technologies/${tool.icon}.${extension}`)), tool.name);
    assert.ok(tool.projectIds.every(id => ids.has(id)), tool.name);
    assert.ok(tool.description.length > 0);
  }
});
