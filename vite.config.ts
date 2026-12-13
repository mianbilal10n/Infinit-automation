import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  buildSchemaGraph,
  SEO_ROUTES,
  SITE_DOMAIN,
  type RouteSeoDefinition,
} from './src/data/seoRoutes.ts';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRouteHtml(baseHtml: string, route: RouteSeoDefinition): string {
  const canonicalUrl = `${SITE_DOMAIN}${route.path}`;
  const schemaJson = JSON.stringify(buildSchemaGraph(route));

  let html = baseHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );

  // Replace canonical URL
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  // Replace OG tags
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtml(route.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtml(route.ogImage)}" />`
  );

  // Inject hero preload on homepage + route-specific JSON-LD inside <head>
  const heroPreload = route.preloadHeroWebp
    ? `\n    <link rel="preload" as="image" type="image/webp" href="/src/assets/images/hero_devices_showcase_1797074473949.webp" />`
    : '';
  const headInsert = `${heroPreload}\n    <script id="infinit-jsonld-schema" type="application/ld+json">${schemaJson}</script>\n  </head>`;
  html = html.replace('</head>', headInsert);

  // Inject clean semantic crawlable content inside <div id="root">...</div>
  // React 19 createRoot().render(<App />) replaces this cleanly on mount.
  const semanticShell = `<div id="root"><main style="max-width:72rem;margin:0 auto;padding:3rem 1.5rem;font-family:sans-serif;color:#202020"><h1>${escapeHtml(
    route.h1
  )}</h1><p>${escapeHtml(
    route.introText
  )}</p><nav aria-label="Site Navigation"><a href="/">Home</a> · <a href="/website-development">Website Development Faisalabad</a> · <a href="/local-seo">Local SEO Services Faisalabad</a> · <a href="/ai-automation">AI Automation Services Pakistan</a> · <a href="/portfolio">Portfolio</a> · <a href="/about">About Infinit Automation</a> · <a href="/contact">Contact Us</a></nav></main></div>`;

  html = html.replace('<div id="root"></div>', semanticShell);

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates route-specific static HTML
      // files for Cloudflare Workers Static Assets SEO crawlability.
      {
        name: 'copy-unbundled-src-assets-and-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            for (const route of Object.values(SEO_ROUTES)) {
              const routeHtml = renderRouteHtml(baseHtml, route);
              const outFile = path.resolve(distDir, route.htmlFilename);
              fs.writeFileSync(outFile, routeHtml, 'utf-8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
