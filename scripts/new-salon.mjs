import fs from 'node:fs';
import path from 'node:path';

const rawArg = process.argv[2];

if (!rawArg) {
  console.error('Usage : npm run new-salon <slug>');
  console.error('Exemple : npm run new-salon salon-clara-lyon');
  process.exit(1);
}

const slug = rawArg
  .trim()
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug || slug === '_exemple') {
  console.error('Slug invalide. Utilisez uniquement des lettres minuscules, chiffres et tirets (ex. salon-clara-lyon).');
  process.exit(1);
}

const rootDir = process.cwd();
const sourceDir = path.resolve(rootDir, 'salons', '_exemple');
const targetDir = path.resolve(rootDir, 'salons', slug);

if (!fs.existsSync(sourceDir)) {
  console.error(`Dossier modèle introuvable : ${sourceDir}`);
  process.exit(1);
}

if (fs.existsSync(targetDir)) {
  console.error(`Le dossier salons/${slug}/ existe déjà.`);
  process.exit(1);
}

fs.cpSync(sourceDir, targetDir, { recursive: true });

console.log(`\nSalon "${slug}" créé dans salons/${slug}/`);
console.log('Prochaines étapes :');
console.log(`  1. Éditez salons/${slug}/config.ts et placez vos photos dans salons/${slug}/images/`);
console.log(`  2. Prévisualisation locale : SALON=${slug} npm run dev`);
console.log(`  3. Build statique          : SALON=${slug} npm run build  -> dist/${slug}/\n`);

