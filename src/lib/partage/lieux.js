// Préposition devant un nom de ville, pour les titres générés automatiquement :
// « au Mans », « aux Sables-d'Olonne », « à La Rochelle », « à Balangan » ;
// « in » en anglais, « di » en indonésien.

/** « au Mans », « à Balangan »… selon l'article du nom de ville. */
export function aVille(ville, langue = 'fr') {
  const v = String(ville ?? '').trim();
  if (!v) return '';
  if (langue === 'en') return `in ${v}`;
  if (langue === 'id') return `di ${v}`;
  if (/^le\s+/i.test(v)) return `au ${v.replace(/^le\s+/i, '')}`;
  if (/^les\s+/i.test(v)) return `aux ${v.replace(/^les\s+/i, '')}`;
  return `à ${v}`;
}
