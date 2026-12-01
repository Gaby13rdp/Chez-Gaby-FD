// Site en plusieurs langues : guillemets selon la langue, fichiers de
// traduction mal placés, traduction de guide masquée.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { markdownVersHtml } from '../scripts/lib/markdown.mjs';
import { siteTemporaire } from './site-temporaire.mjs';

const executer = promisify(execFile);
const env = { ...process.env, GITHUB_ACTIONS: '', GITHUB_STEP_SUMMARY: '' };

test('guillemets typographiques selon la langue du texte', () => {
  assert.equal(markdownVersHtml('Le "Propriétaire" et l\'autre'), '<p>Le « Propriétaire » et l’autre</p>\n');
  assert.equal(markdownVersHtml('The "Owner" and the guest\'s \'own\'', 2, 'en'), '<p>The “Owner” and the guest’s ‘own’</p>\n');
});

test('build : traduction mal placée ou sans version française -> avertissement clair, site construit ; guide anglais masqué', async () => {
  const { dossier, nettoyer } = siteTemporaire();
  try {
    // Dossier créé par erreur depuis la rubrique « Anglais · Logements »
    mkdirSync(join(dossier, 'content/logements/english-name'), { recursive: true });
    writeFileSync(join(dossier, 'content/logements/english-name/index.en.md'), '---\nnom: "Studio"\n---\n');
    // Page anglaise sans page française
    writeFileSync(join(dossier, 'content/pages/inconnue.en.md'), '---\ntitre: "Unknown"\n---\n');
    // Guide traduit, mais version anglaise décochée (« Publié »)
    writeFileSync(join(dossier, 'content/guides-locaux/guide-test.md'), '---\ntitre: "Guide test"\ndate: 2026-12-01\nresume: "Résumé du guide"\n---\n\nTexte.\n');
    writeFileSync(join(dossier, 'content/guides-locaux/guide-test.en.md'), '---\ntitre: "Test guide"\nresume: "Guide summary"\npublie: false\n---\n\nText.\n');
    const { stdout } = await executer(process.execPath, ['scripts/preparer.mjs'], { cwd: dossier, env, timeout: 120000 });
    assert.match(stdout, /Le dossier « content\/logements\/english-name » ne contient qu'une traduction \(index\.en\.md\) : il est ignoré/);
    assert.match(stdout, /La traduction « content\/pages\/inconnue\.en\.md » n'a pas de version française/);
    const D = JSON.parse(readFileSync(join(dossier, 'src/genere/donnees.json'), 'utf8'));
    assert.ok(D.langues.includes('en'), 'le site de test doit publier l’anglais');
    const routesGuide = D.routes.filter((r) => r.type === 'guide' && r.id === 'guide-test').map((r) => r.langue);
    assert.deepEqual(routesGuide, ['fr']);
  } finally {
    nettoyer();
  }
});
