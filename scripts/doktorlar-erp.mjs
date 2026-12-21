// Hekim listesi Yüceler ERP'deki "Doktor Profilleri"nden derleme öncesi çekilir
// (yucelerdis.com ile aynı kaynak). Yalnızca Silivri ve Çatalca'da günü olan hekimler gelir.
// ERP'ye ulaşılamazsa mevcut src/data/doktorlar.json olduğu gibi kalır; derleme durmaz.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ADRES = process.env.DOKTOR_API || 'https://dentgoo.app/api/lab-jobs?site=doctors';
const CIKTI = path.join(KOK, 'src/data/doktorlar.json');
const CEVIRI = path.join(KOK, 'src/data/doktor-ceviri.json');
const IMZA = path.join(KOK, 'src/data/erp-imza.txt');
const FOTO_KLASOR = path.join(KOK, 'public/images/doktorlar');
const KLINIKLER = ['silivri', 'catalca'];
const DILLER = ['tr', 'en', 'de', 'bg'];

const UNVAN = {
  'Diş Hekimi': { en: 'Dentist', de: 'Zahnarzt', bg: 'Зъболекар' },
  'Diş Protezi': { en: 'Prosthodontics', de: 'Zahnärztliche Prothetik', bg: 'Протетична дентална медицина' },
  'Diş Protez Uzmanı': { en: 'Prosthodontist', de: 'Facharzt für Zahnärztliche Prothetik', bg: 'Специалист по протетична дентална медицина' },
  'Ağız ve Çene Cerrahisi': { en: 'Oral and Maxillofacial Surgery', de: 'Mund-, Kiefer- und Gesichtschirurgie', bg: 'Лицево-челюстна хирургия' },
  'Ağız ve Çene Cerrahisi Uzmanı': { en: 'Oral and Maxillofacial Surgeon', de: 'Facharzt für Mund-, Kiefer- und Gesichtschirurgie', bg: 'Специалист по лицево-челюстна хирургия' },
  'Periodontoloji Uzmanı': { en: 'Periodontology Specialist', de: 'Facharzt für Parodontologie', bg: 'Специалист по пародонтология' },
  'Endodonti Uzmanı': { en: 'Endodontist', de: 'Facharzt für Endodontie', bg: 'Специалист по ендодонтия' },
  'Pedodonti Uzmanı': { en: 'Paediatric Dentist', de: 'Fachzahnarzt für Kinderzahnheilkunde', bg: 'Детски зъболекар' },
  'Ortodonti Uzmanı': { en: 'Orthodontist', de: 'Fachzahnarzt für Kieferorthopädie', bg: 'Ортодонт' }
};

// Unvanın altındaki kısa satır (sitenin mevcut düzeni)
const ALT = [
  [/Protez/, { tr: 'İmplant Üstü Protez ve Estetik', en: 'Implant Prosthetics & Aesthetics', de: 'Implantatprothetik & Ästhetik', bg: 'Протетика върху импланти и естетика' }],
  [/Cerrahi/, { tr: 'İmplant ve Çene Cerrahisi', en: 'Implant & Jaw Surgery', de: 'Implantat- & Kieferchirurgie', bg: 'Имплантна и челюстна хирургия' }],
  [/Periodont/, { tr: 'Diş Eti Hastalıkları Cerrahisi', en: 'Gum Disease Surgery', de: 'Zahnfleischchirurgie', bg: 'Хирургия на венците' }],
  [/Endodont/, { tr: 'Kanal Tedavisi', en: 'Root Canal Treatment', de: 'Wurzelbehandlung', bg: 'Лечение на коренови канали' }],
  [/Pedodont/, { tr: 'Çocuk Diş Hekimliği', en: 'Paediatric Dentistry', de: 'Kinderzahnheilkunde', bg: 'Детска дентална медицина' }],
  [/Ortodont/, { tr: 'Ortodonti', en: 'Orthodontics', de: 'Kieferorthopädie', bg: 'Ортодонтия' }],
  [/.*/, { tr: 'Genel Diş Hekimliği', en: 'General Dentistry', de: 'Allgemeine Zahnheilkunde', bg: 'Обща дентална медицина' }]
];

// ERP tedavi anahtarı → bu sitenin uzmanlık etiketleri (tedavi sayfalarındaki hekim filtreleri bunları kullanır)
const ALAN = {
  dolgu: ['dolgu'], estetik_dolgu: ['estetik-dolgular', 'inley-onley'], dis_tasi: ['dis-tasi-temizligi'],
  beyazlatma: ['beyazlatma'], kanal: ['kanal-tedavisi', 'endodonti'], apikal: ['apikal-rezeksiyon'],
  cekim: ['dis-cekimi'], gomuk: ['gomulu-dis'], cene_cerrahi: ['cene-cerrahisi'],
  implant: ['implant', 'all-on-four', 'all-on-six'], implant_ustu: ['implant-ustu-protez'],
  zirkonyum: ['zirkonyum', 'e-max'], protez: ['protez'], lamina: ['lamine', 'gulus-tasarimi'],
  dis_eti: ['periodontoloji', 'dis-eti-tedavisi'], dis_eti_estetik: ['dis-eti-estetigi'],
  frenektomi: ['frenektomi'], ortodonti: ['ortodonti'], cocuk: ['pedodonti', 'cocuk-dis-hekimligi'],
  bruksizm: ['gece-plagi']
};

const TDB = { tr: ['Türk Diş Hekimleri Birliği'], en: ['Turkish Dental Association'], de: ['Türkischer Zahnärzteverband'], bg: ['Турска дентална асоциация'] };

const UNVANLAR = /^(Prof\.|Doç\.|Dr\.|Uzm\.|Dt\.|Ş\.)$/i;
const TR = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

// "Bedirhan DÖKÜLMEZ" → "Bedirhan Dökülmez"
const adDuzelt = (s) => String(s).trim().split(/\s+/).map((k) =>
  k.length > 2 && k === k.toLocaleUpperCase('tr') && /\p{L}{3}/u.test(k)
    ? k[0] + k.slice(1).toLocaleLowerCase('tr') : k).join(' ');

const slug = (isim) => isim.split(/\s+/).filter((k) => !UNVANLAR.test(k)).join(' ')
  .toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => TR[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const sira = (isim) => (/^Prof/.test(isim) ? 0 : /^Doç/.test(isim) ? 1 : /^Uzm/.test(isim) ? 2 : /^Dr/.test(isim) ? 3 : 4);

async function al(url, ms = 15000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { signal: ac.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r;
  } finally { clearTimeout(t); }
}

async function fotoIndir(d, id) {
  const yerel = `/images/${id}.webp`;
  const yedek = fs.existsSync(path.join(KOK, 'public', yerel)) ? yerel : '/images/doktor-placeholder.webp';
  if (typeof d.photoUrl !== 'string' || !/^https:\/\//.test(d.photoUrl)) return yedek;
  try {
    const r = await al(d.photoUrl);
    const tur = r.headers.get('content-type') || '';
    const uzanti = tur.includes('png') ? 'png' : tur.includes('webp') ? 'webp' : tur.includes('jpeg') || tur.includes('jpg') ? 'jpg' : null;
    if (!uzanti) throw new Error(`beklenmeyen tür ${tur}`);
    const veri = Buffer.from(await r.arrayBuffer());
    if (veri.length < 1000) throw new Error('boş görsel');
    fs.mkdirSync(FOTO_KLASOR, { recursive: true });
    fs.writeFileSync(path.join(FOTO_KLASOR, `${id}.${uzanti}`), veri);
    return `/images/doktorlar/${id}.${uzanti}`;
  } catch (e) {
    console.warn(`[doktorlar] ${id} fotoğrafı alınamadı (${e.message}); ${yedek} kullanılıyor.`);
    return yedek;
  }
}

async function main() {
  let liste;
  try {
    liste = (await (await al(ADRES)).json()).doctors;
    if (!Array.isArray(liste)) throw new Error('liste yok');
  } catch (e) {
    console.warn(`[doktorlar] ERP'ye ulaşılamadı (${e.message}); mevcut doktorlar.json kullanılıyor.`);
    return;
  }
  const ceviri = JSON.parse(fs.readFileSync(CEVIRI, 'utf8'));
  const eski = Object.fromEntries(JSON.parse(fs.readFileSync(CIKTI, 'utf8')).map((d) => [d.id, d]));

  const secilen = liste
    .map((d) => {
      const calisma = (d.clinics || []).filter((c) => c && (c.days || []).length && KLINIKLER.includes(String(c.clinicId))).map((c) => ({ id: String(c.clinicId), gunler: c.days.map(String) }));
      return { d, calisma, klinikler: calisma.map((c) => c.id) };
    })
    .filter((x) => x.d && x.d.id && (x.d.displayName || x.d.name) && x.klinikler.length);

  const sonuc = [];
  for (const { d, klinikler, calisma } of secilen) {
    const isim = adDuzelt(d.displayName || d.name);
    const id = slug(isim);
    const unvanTr = String(d.subtitle || d.title || 'Diş Hekimi').trim();
    const unvan = { tr: unvanTr, ...(UNVAN[unvanTr] || { en: unvanTr, de: unvanTr, bg: unvanTr }) };
    const alt = ALT.find(([re]) => re.test(unvanTr))[1];
    const bio = String(d.bio || '').replace(/\r/g, '').trim();
    const c = ceviri[id];
    if (!c) console.warn(`[doktorlar] ${id}: çeviri yok, yabancı dillerde Türkçe özgeçmiş gösterilecek.`);
    else if (c.kaynak.trim() !== bio) console.warn(`[doktorlar] ${id}: ERP'deki özgeçmiş değişmiş, çeviriyi güncelleyin.`);
    const ozgecmis = Object.fromEntries(DILLER.map((l) => [l, l === 'tr' ? bio : (c?.[l] || bio)]));
    const alanlar = [...new Set((d.treatments || []).flatMap((t) => ALAN[t] || []))];
    sonuc.push({
      id, isim,
      resim: await fotoIndir(d, id),
      klinikler,
      calisma,
      uzmanlik_alanlari: alanlar,
      unvan, alt_unvan: alt, ozgecmis,
      dernekler: eski[id]?.dernekler || TDB
    });
  }
  sonuc.sort((a, b) => sira(a.isim) - sira(b.isim) || a.isim.localeCompare(b.isim, 'tr'));
  if (!sonuc.length) { console.warn('[doktorlar] ERP boş liste döndü; mevcut dosya korunuyor.'); return; }
  fs.writeFileSync(CIKTI, JSON.stringify(sonuc, null, 2) + '\n');
  // Fotoğraf dahil ERP'deki her değişiklik bu imzayı değiştirir (otomatik güncelleme bunu izler)
  fs.writeFileSync(IMZA, crypto.createHash('sha256').update(JSON.stringify(secilen)).digest('hex') + '\n');
  console.log(`[doktorlar] ${sonuc.length} hekim ERP'den alındı: ${sonuc.map((d) => d.id).join(', ')}`);
}

await main();
