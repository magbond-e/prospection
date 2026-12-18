import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import type { SalonConfig } from './src/types/salon';
import { buildGoogleFontsUrl, resolveTheme } from './src/config/themes';

const salonSlug = process.env.SALON || '_exemple';
const rootDir = __dirname;
const salonDir = path.resolve(rootDir, 'salons', salonSlug);
const salonConfigPath = path.join(salonDir, 'config.ts');

if (!fs.existsSync(salonConfigPath)) {
  throw new Error(
    `Salon "${salonSlug}" introuvable : ${salonConfigPath} n'existe pas. Lancez "npm run new-salon ${salonSlug}".`,
  );
}

const ASSET_MARKER = '__SALON_ASSET__:';

/**
 * Charge dynamiquement la configuration TypeScript du salon actif pour injecter
 * les métadonnées SEO, Open Graph, polices Google Fonts, favicon SVG, JSON-LD
 * et robots.txt directement dans le build statique.
 */
async function loadActiveSalonConfig(): Promise<SalonConfig> {
  const { build } = await import('esbuild');
  const result = await build({
    entryPoints: [salonConfigPath],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
    plugins: [
      {
        name: 'salon-asset-marker',
        setup(buildCtx) {
          buildCtx.onResolve(
            { filter: /\.(webp|avif|png|jpe?g|gif|svg|mp4|webm)$/i },
            (args) => {
              const resolved = path.resolve(args.resolveDir, args.path);
              const rel = path.relative(salonDir, resolved).replace(/\\/g, '/');
              return {
                path: resolved,
                namespace: 'salon-asset-marker',
                pluginData: { rel },
              };
            },
          );
          buildCtx.onLoad({ filter: /.*/, namespace: 'salon-asset-marker' }, (args) => ({
            contents: `export default ${JSON.stringify(ASSET_MARKER + args.pluginData.rel)};`,
            loader: 'js',
          }));
        },
      },
    ],
  });

  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  const mod = (await import(dataUrl)) as { salonConfig?: SalonConfig; default?: SalonConfig };
  const cfg = mod.salonConfig ?? mod.default;
  if (!cfg) {
    throw new Error(`Le fichier ${salonConfigPath} doit exporter "salonConfig".`);
  }
  return cfg;
}

function buildFaviconDataUri(cfg: SalonConfig): string {
  const { palette } = resolveTheme(cfg.theme);
  const initials = (cfg.identity.logoText || cfg.identity.name || 'S')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 2);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${palette.hexBg}"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="${palette.hexAccent}" stroke-width="2"/><text x="32" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="600" fill="${palette.hexAccent}">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function mapOpeningHoursSchema(cfg: SalonConfig): string[] {
  const dayCodes: Record<string, string> = {
    lundi: 'Mo',
    mardi: 'Tu',
    mercredi: 'We',
    jeudi: 'Th',
    vendredi: 'Fr',
    samedi: 'Sa',
    dimanche: 'Su',
  };

  const specs: string[] = [];
  for (const h of cfg.hours) {
    if (h.closed || !h.open || !h.close) continue;
    const code = dayCodes[h.day.trim().toLowerCase()];
    if (!code) continue;
    if (h.breakStart && h.breakEnd) {
      specs.push(`${code} ${h.open}-${h.breakStart}`);
      specs.push(`${code} ${h.breakEnd}-${h.close}`);
    } else {
      specs.push(`${code} ${h.open}-${h.close}`);
    }
  }
  return specs;
}

function buildHairSalonJsonLd(cfg: SalonConfig, resolvedImage?: string): Record<string, unknown> {
  const sameAs = [cfg.contact.instagram, cfg.contact.facebook, cfg.contact.tiktok].filter(
    (u): u is string => Boolean(u && u.trim()),
  );

  const numericPrices = cfg.services
    .flatMap((cat) => cat.items)
    .map((item) => (typeof item.price === 'number' ? item.price : Number.NaN))
    .filter((n) => Number.isFinite(n));

  let priceRange = cfg.seo.priceRange;
  if (!priceRange && numericPrices.length > 0) {
    const avg = numericPrices.reduce((a, b) => a + b, 0) / numericPrices.length;
    priceRange = avg >= 75 ? '€€€' : avg >= 35 ? '€€' : '€';
  }

  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: cfg.identity.name,
    description: cfg.seo.description || cfg.identity.description,
    telephone: cfg.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: cfg.contact.address.street,
      postalCode: cfg.contact.address.postalCode,
      addressLocality: cfg.contact.address.city,
      addressCountry: 'FR',
    },
    openingHours: mapOpeningHoursSchema(cfg),
  };

  if (cfg.contact.email) ld.email = cfg.contact.email;
  if (resolvedImage) ld.image = resolvedImage;
  if (priceRange) ld.priceRange = priceRange;
  if (sameAs.length > 0) ld.sameAs = sameAs;

  if (cfg.reviews.length > 0) {
    const avgRating =
      cfg.reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / cfg.reviews.length;
    ld.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(avgRating.toFixed(1)),
      reviewCount: cfg.reviews.length,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return ld;
}

function salonStaticPlugin(): Plugin {
  let cachedConfig: SalonConfig | null = null;
  const imagesDir = path.join(salonDir, 'images');

  return {
    name: 'salon-static-plugin',
    enforce: 'post',
    async buildStart() {
      cachedConfig = await loadActiveSalonConfig();
    },
    configureServer(server) {
      // Sert les éventuelles images référencées en chemin relatif "./images/..."
      server.middlewares.use('/images', (req, res, next) => {
        if (!req.url || !fs.existsSync(imagesDir)) return next();
        const reqPath = decodeURIComponent(req.url.split('?')[0]);
        const target = path.resolve(imagesDir, reqPath.replace(/^\/+/, ''));
        if (!target.startsWith(imagesDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
          return next();
        }
        const ext = path.extname(target).toLowerCase();
        const mimeTypes: Record<string, string> = {
          '.webp': 'image/webp',
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.png': 'image/png',
          '.avif': 'image/avif',
          '.svg': 'image/svg+xml',
          '.mp4': 'video/mp4',
          '.webm': 'video/webm',
        };
        res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
        fs.createReadStream(target).pipe(res);
      });
    },
    async transformIndexHtml(html, ctx) {
      const cfg = cachedConfig ?? (await loadActiveSalonConfig());
      cachedConfig = cfg;

      const { palette, headingFont, bodyFont } = resolveTheme(cfg.theme);
      const fontsUrl = buildGoogleFontsUrl(headingFont, bodyFont);
      const faviconHref = buildFaviconDataUri(cfg);

      const firstGallery = cfg.gallery[0];
      const firstGallerySrc =
        typeof firstGallery === 'string' ? firstGallery : firstGallery?.src;
      const rawImg = cfg.seo.ogImage || cfg.hero?.image || firstGallerySrc;
      const ogImageRaw =
        ctx.server && rawImg?.startsWith(ASSET_MARKER)
          ? `./${rawImg.slice(ASSET_MARKER.length)}`
          : rawImg;
      const jsonLd = buildHairSalonJsonLd(cfg, ogImageRaw);

      const tags: HtmlTagDescriptor[] = [
        { tag: 'meta', attrs: { name: 'description', content: cfg.seo.description }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'theme-color', content: palette.hexBg }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'fr_FR' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:title', content: cfg.seo.title }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:description', content: cfg.seo.description }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: faviconHref }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' }, injectTo: 'head' },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
          injectTo: 'head',
        },
        { tag: 'link', attrs: { rel: 'stylesheet', href: fontsUrl }, injectTo: 'head' },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd),
          injectTo: 'head',
        },
      ];

      if (cfg.seo.noindex) {
        tags.push({
          tag: 'meta',
          attrs: { name: 'robots', content: 'noindex, nofollow' },
          injectTo: 'head',
        });
      }

      if (ogImageRaw) {
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:image', content: ogImageRaw },
          injectTo: 'head',
        });
      }

      if (cfg.analytics?.enabled && cfg.analytics.scriptUrl) {
        const scriptAttrs: Record<string, string | boolean> = {
          defer: true,
          src: cfg.analytics.scriptUrl,
        };
        if (cfg.analytics.domain) scriptAttrs['data-domain'] = cfg.analytics.domain;
        if (cfg.analytics.websiteId) scriptAttrs['data-website-id'] = cfg.analytics.websiteId;
        tags.push({ tag: 'script', attrs: scriptAttrs, injectTo: 'head' });
      }

      const withTitle = html.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${cfg.seo.title.replace(/</g, '&lt;')}</title>`,
      );

      return { html: withTitle, tags };
    },
    async generateBundle(_options, bundle) {
      const cfg = cachedConfig ?? (await loadActiveSalonConfig());

      // Copie les éventuelles images référencées en chaîne relative "./images/..."
      // (les images importées en ES module sont déjà gérées par Vite dans assets/).
      if (fs.existsSync(imagesDir)) {
        const emittedOriginals = new Set<string>();
        for (const item of Object.values(bundle)) {
          if (item.type === 'asset' && item.originalFileNames) {
            for (const orig of item.originalFileNames) {
              emittedOriginals.add(path.resolve(rootDir, orig).toLowerCase());
            }
          }
        }

        const copyNonImported = (dir: string) => {
          for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              copyNonImported(fullPath);
            } else if (!emittedOriginals.has(fullPath.toLowerCase())) {
              const rel = path.relative(salonDir, fullPath).replace(/\\/g, '/');
              this.emitFile({
                type: 'asset',
                fileName: rel,
                source: fs.readFileSync(fullPath),
              });
            }
          }
        };
        copyNonImported(imagesDir);
      }

      // Résout les éventuels marqueurs d'assets importés dans index.html
      const htmlAsset = bundle['index.html'];
      if (htmlAsset && htmlAsset.type === 'asset' && typeof htmlAsset.source === 'string') {
        let htmlStr = htmlAsset.source;
        const assetMap = new Map<string, string>();
        for (const item of Object.values(bundle)) {
          if (item.type === 'asset') {
            for (const orig of item.originalFileNames ?? []) {
              const abs = path.resolve(rootDir, orig);
              const rel = path.relative(salonDir, abs).replace(/\\/g, '/').toLowerCase();
              assetMap.set(rel, `./${item.fileName}`);
            }
            if (item.name) {
              assetMap.set(`images/${item.name.toLowerCase()}`, `./${item.fileName}`);
            }
            assetMap.set(item.fileName.toLowerCase(), `./${item.fileName}`);
          }
        }
        htmlStr = htmlStr.replace(
          new RegExp(`${ASSET_MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^"'<\\s]+)`, 'g'),
          (_m, rel: string) => assetMap.get(rel.toLowerCase()) ?? `./${rel}`,
        );
        htmlAsset.source = htmlStr;
      }

      const robotsContent = cfg.seo.noindex
        ? 'User-agent: *\nDisallow: /\n'
        : 'User-agent: *\nAllow: /\n';

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robotsContent,
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), salonStaticPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, 'src'),
      '@salon': salonDir,
    },
  },
  server: {
    fs: {
      allow: [rootDir, path.dirname(pathToFileURL(salonDir).pathname)],
    },
  },
  build: {
    outDir: path.resolve(rootDir, 'dist', salonSlug),
    emptyOutDir: true,
    assetsInlineLimit: 4096,
  },
});
