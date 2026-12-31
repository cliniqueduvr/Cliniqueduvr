import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';

// Font Awesome ships thousands of glyph selectors. Keep the base CSS and
// only remove glyphs absent from the site's templates, scripts and content.
function usedIcons(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return usedIcons(path);
    if (!/\.(astro|json|ts|js|md)$/.test(path)) return [];
    return readFileSync(path, 'utf8').match(/fa-[a-z0-9-]+/g) ?? [];
  });
}

const icons = new Set(usedIcons('src'));
const trimIcons = {
  postcssPlugin: 'site-icon-selectors',
  Rule(rule) {
    if (!rule.source?.input.file?.endsWith('fontawesome.min.css')) return;
    const glyphs = rule.selectors.map(selector => selector.match(/^\.(fa-[a-z0-9-]+)::?before$/)?.[1]);
    if (glyphs.every(name => name && !icons.has(name))) rule.remove();
  }
};

export default defineConfig({
  site: 'https://cliniqueduvr.ca/',
  integrations: [],
  output: 'static',
  redirects: {
    '/zones/inspection-vr-outaouais/': { status: 301, destination: '/services/inspection/' },
    '/en/areas/rv-inspection-outaouais/': { status: 301, destination: '/en/services/inspection/' },
    '/zones/infiltration-eau-roulotte-laurentides/': { status: 301, destination: '/ressources/infiltration-eau-vr/' },
    '/en/areas/trailer-water-intrusion-laurentides/': { status: 301, destination: '/en/resources/rv-water-intrusion/' },
    '/services/van-life/': '/ressources/van-life/',
    '/en/services/van-life-conversion/': '/en/resources/van-life-conversion/'
  },
  vite: {
    css: { postcss: { plugins: [trimIcons] } },
    ssr: {
      external: ['svgo']
    }
  }
});
