import { defineConfig } from 'astro/config';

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
    ssr: {
      external: ['svgo']
    }
  }
});
