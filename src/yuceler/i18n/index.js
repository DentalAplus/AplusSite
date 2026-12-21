// yucelerdis.com'dan alınan randevu sihirbazı ve tedavi planı için çeviri yardımcıları (Aplus uyarlaması).
// Sözlükler (en/de/bg) yucelerdis-web'deki ile aynıdır; anahtar Türkçe metindir.
import en from './en.js';
import bg from './bg.js';
import de from './de.js';
import { ISTEMCI } from './istemci.js';

export const TARIH_DIL = { tr: 'tr-TR', en: 'en-GB', bg: 'bg-BG', de: 'de-DE' };
const SOZLUK = { en, bg, de };

export function t(dil, metin, degerler) {
  let s = metin;
  if (dil && dil !== 'tr') s = SOZLUK[dil]?.[metin] ?? metin;
  if (degerler) s = s.replace(/\{(\w+)\}/g, (_, a) => (degerler[a] ?? ''));
  return s;
}
export const ceviri = (dil) => (metin, degerler) => t(dil, metin, degerler);

// Aplus sayfa adresleri: KVKK aydınlatma metni /{dil}/kvkk
export function yol(dil = 'tr', slug = '') {
  const s = String(slug).replace(/^\//, '');
  if (s === 'gizlilik-politikasi' || s === 'kisisel-verilerin-korunmasi') return `/${dil}/kvkk`;
  return s ? `/${dil}/${s}` : `/${dil}`;
}

// Tarayıcıdaki betiklerin yazıları (window.__SZ)
export const istemciSozlugu = (dil) => (!dil || dil === 'tr' ? null : Object.fromEntries(ISTEMCI.map((a) => [a, t(dil, a)])));
