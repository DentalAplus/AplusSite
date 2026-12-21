// Aplus sitesindeki TÜM fiyatlar buradan gelir (Türkçe fiyat sayfası /tr/fiyat-listesi-en-int esas alındı, 22.12.2026).
// Bir fiyat değişince yalnızca bu dosya güncellenir: fiyat sayfaları, ana sayfalar, implant sayfası ve
// arama motoru / yapay zekâ için yapılandırılmış veri birlikte değişir.
export const FIYAT_TARIHI = '22.12.2026'; // fiyat değişince bu tarih de güncellenir
export const FIYAT = {
  hollywood: 107200, // 16 Alman zirkonyum
  allOn4: 111200, // 4 Alman implant + 12 zirkonyum
  allOn6: 253000, // 12 Alman implant + 24 zirkonyum
  medigma: 7700, bego: 9500, medentika: 14000, straumann: 40000,
  zirkonyum: 6700, implantUstuZirkonyum: 6900, metalPorselen: 5500, implantUstuMetalPorselen: 5700, lamine: 15000, emax: 15000,
  kanal1: 6000, kanal23: 6900, dolgu: 2800, estetikDolgu: 4000, cekim: 1500, komplikasyonluCekim: 3000, cerrahiCekim: 4000,
  gomulu: 6000, disTasi: 2250, beyazlatma: 6000,
  muayene: 0 // muayene, röntgen ve 3D tomografi ücretsiz
};
// 7700 → "7.700" (tr/de/bg) ya da "7,700" (en)
export const sayi = (n, dil = 'tr') => n.toLocaleString(dil === 'en' ? 'en-US' : 'de-DE');
