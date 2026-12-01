// Préposition devant les noms de ville dans les titres générés automatiquement
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aVille } from '../src/lib/partage/lieux.js';

test('aVille : article contracté en français (au, aux), « à » sinon', () => {
  assert.equal(aVille('Le Mans'), 'au Mans');
  assert.equal(aVille("Les Sables-d'Olonne"), "aux Sables-d'Olonne");
  assert.equal(aVille('La Rochelle'), 'à La Rochelle');
  assert.equal(aVille('Balangan'), 'à Balangan');
  assert.equal(aVille('  Le   Mans '), 'au Mans');
  assert.equal(aVille(''), '');
});

test('aVille : anglais et indonésien', () => {
  assert.equal(aVille('Le Mans', 'en'), 'in Le Mans');
  assert.equal(aVille('Balangan', 'id'), 'di Balangan');
});
