// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap'; // 1. Sitemap'i içe aktarıyoruz

// https://astro.build/config
export default defineConfig({
  // 2. Kendi alan adını buraya ekliyoruz (Sitemap linkleri için şart)
  site: 'https://www.dentalimplanttrakya.com', 
  
  integrations: [
    sitemap({
      // Kök adres dile göre yönlenir; reklam fiyat sayfaları ve yabancı klasördeki Türkçe kopya sayfalar listeye girmez
      filter: (u) => u !== 'https://www.dentalimplanttrakya.com/' && !/\/(en|de|bg)\/implantlar\/$/.test(u),
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr', en: 'en', de: 'de', bg: 'bg' } }
    }),
  ],
  
  vite: {
    plugins: [tailwindcss()]
  }
});