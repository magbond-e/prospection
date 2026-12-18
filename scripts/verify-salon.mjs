import fs from 'node:fs';
import path from 'node:path';

const slug = process.env.SALON || '_exemple';
const salonDir = path.resolve(process.cwd(), 'salons', slug);
const configPath = path.join(salonDir, 'config.ts');

if (!fs.existsSync(configPath)) {
  console.error(`\n[erreur] Salon introuvable : "${slug}"`);
  console.error(`Fichier attendu : ${configPath}`);
  console.error('Créez-le avec : npm run new-salon ' + slug + '\n');
  process.exit(1);
}

console.log(`[build] Salon actif : ${slug}`);

