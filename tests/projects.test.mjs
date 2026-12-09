import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveProjectImage } from '../src/utils/projectMedia.ts';
import { projects } from '../src/data/projects.ts';

test('cada captura declarada en los datos tiene su archivo', () => {
  for (const slot of projects.flatMap(project => project.media)) {
    assert.ok(['webp', 'png', 'jpg', 'jpeg'].some(extension => fs.existsSync(`src/assets/projects/${slot.key}.${extension}`)), slot.key);
  }
});

test('sin un archivo con la clave exacta no se resuelve ninguna captura', () => {
  assert.equal(resolveProjectImage('fancollector/interfaz', {}), undefined);
  assert.equal(resolveProjectImage('fancollector/interfaz', { '../../assets/projects/otro/interfaz.png': '/otro.png' }), undefined);
});

test('las capturas se resuelven por proyecto y nombre exacto, con prioridad para WebP', () => {
  const images = {
    '../../assets/projects/fancollector/interfaz.png': '/captura.png',
    '../../assets/projects/fancollector/interfaz.webp': '/captura.webp',
    '../../assets/projects/otro-fancollector/interfaz.webp': '/otra.webp',
  };
  assert.equal(resolveProjectImage('fancollector/interfaz', images), '/captura.webp');
  assert.equal(resolveProjectImage('fancollector/interfaz', { '../../assets/projects/fancollector/interfaz.jpeg': '/captura.jpeg' }), '/captura.jpeg');
});

test('cada ficha y cada hueco visual tienen una identidad única', () => {
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
  const keys = projects.flatMap(project => project.media.map(slot => slot.key));
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(projects.every(project => project.links.every(link => new URL(link.url).origin === 'https://github.com' && new URL(link.url).pathname.startsWith('/NereaTM/'))));
});
