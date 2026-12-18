import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const rootDir = process.cwd();
const salonsDir = path.resolve(rootDir, 'salons');
const distDir = path.resolve(rootDir, 'dist');
const tscBin = path.resolve(rootDir, 'node_modules', 'typescript', 'bin', 'tsc');
const viteBin = path.resolve(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

function parseArgs(argv) {
  const onlyArg = argv.find((arg) => arg.startsWith('--only='));
  const skipTypecheck = argv.includes('--skip-typecheck');
  const onlySlugs = onlyArg
    ? onlyArg
        .slice('--only='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : null;
  return { onlySlugs, skipTypecheck };
}

function discoverSalons() {
  if (!fs.existsSync(salonsDir)) {
    throw new Error(`Dossier salons introuvable : ${salonsDir}`);
  }

  const entries = fs.readdirSync(salonsDir, { withFileTypes: true });
  const slugs = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) => fs.existsSync(path.join(salonsDir, slug, 'config.ts')))
    .sort((a, b) => {
      if (a === '_exemple') return -1;
      if (b === '_exemple') return 1;
      return a.localeCompare(b, 'fr');
    });

  return slugs;
}

function buildRootPortalHtml() {
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="theme-color" content="#0B0A09" />
    <title>Maquettes de démonstration — Espaces Beauté & Coiffure</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&family=DM+Sans:wght@400;500;600&display=swap"
    />
    <style>
      :root {
        color-scheme: dark;
        --bg: #0b0a09;
        --surface: #151311;
        --fg: #f5f0e6;
        --muted: #bfb5a4;
        --accent: #d4af6a;
        --border: #2e2923;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        min-height: 100svh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: radial-gradient(circle at top, #1b1713 0%, var(--bg) 62%);
        color: var(--fg);
        font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
      }
      main {
        width: 100%;
        max-width: 640px;
        border: 1px solid var(--border);
        background: rgba(21, 19, 17, 0.92);
        padding: clamp(28px, 5vw, 52px);
      }
      .eyebrow {
        margin: 0 0 14px;
        font-size: 12px;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--accent);
      }
      h1 {
        margin: 0 0 16px;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-weight: 500;
        font-size: clamp(32px, 5vw, 46px);
        line-height: 1.08;
      }
      p {
        margin: 0 0 28px;
        font-size: 16px;
        line-height: 1.65;
        color: var(--muted);
      }
      .cta {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 14px 26px;
        border-radius: 999px;
        background: var(--accent);
        color: #0b0a09;
        text-decoration: none;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      .cta:hover {
        transform: translateY(-1px);
        opacity: 0.94;
      }
      .note {
        margin-top: 28px;
        padding-top: 20px;
        border-top: 1px solid var(--border);
        font-size: 13px;
        color: var(--muted);
      }
    </style>
  </head>
  <body>
    <main>
      <p class="eyebrow">Espace Démonstrations</p>
      <h1>Maquettes vitrine sur mesure</h1>
      <p>
        Chaque aperçu personnalisé est accessible directement via son lien privé dédié. Vous pouvez
        également consulter la maquette de référence pour découvrir la structure, les animations et
        la prise de rendez-vous mobile.
      </p>
      <a class="cta" href="./_exemple/">Voir la maquette de démonstration</a>
      <p class="note">
        Accès réservé aux démonstrations privées — indexation moteurs de recherche désactivée.
      </p>
    </main>
  </body>
</html>
`;
}

export function runMultiBuild(argv = process.argv.slice(2)) {
  const startAll = Date.now();
  const { onlySlugs, skipTypecheck } = parseArgs(argv);
  const allSalons = discoverSalons();

  if (allSalons.length === 0) {
    throw new Error('Aucun salon valide trouvé dans salons/<slug>/config.ts');
  }

  const targetSlugs = onlySlugs
    ? onlySlugs.map((slug) => {
        if (!allSalons.includes(slug)) {
          throw new Error(`Salon demandé introuvable : "${slug}". Disponibles : ${allSalons.join(', ')}`);
        }
        return slug;
      })
    : allSalons;

  if (!skipTypecheck) {
    console.log('[build:all] Vérification TypeScript (tsc --noEmit)...');
    execFileSync(process.execPath, [tscBin, '--noEmit'], {
      cwd: rootDir,
      stdio: 'inherit',
    });
  }

  if (!onlySlugs && fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });

  console.log(`[build:all] ${targetSlugs.length} salon(s) à builder : ${targetSlugs.join(', ')}`);

  for (let i = 0; i < targetSlugs.length; i += 1) {
    const slug = targetSlugs[i];
    const t0 = Date.now();
    console.log(`\n[build:all] (${i + 1}/${targetSlugs.length}) Build de "${slug}"...`);
    execFileSync(process.execPath, [viteBin, 'build'], {
      cwd: rootDir,
      env: { ...process.env, SALON: slug },
      stdio: 'inherit',
    });
    const outHtml = path.join(distDir, slug, 'index.html');
    if (!fs.existsSync(outHtml)) {
      throw new Error(`Build terminé sans ${outHtml}`);
    }
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`[build:all] ✓ ${slug} -> dist/${slug}/index.html (${elapsed}s)`);
  }

  fs.writeFileSync(path.join(distDir, 'index.html'), buildRootPortalHtml(), 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8');

  const totalSec = ((Date.now() - startAll) / 1000).toFixed(1);
  console.log(`\n[build:all] Terminé : ${targetSlugs.length} salon(s) + dist/index.html en ${totalSec}s.`);
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  runMultiBuild();
}
