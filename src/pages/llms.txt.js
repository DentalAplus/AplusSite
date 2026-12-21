// /llms.txt — yapay zekâ modelleri için sitenin kısa, düz metin özeti (klinikler, hekimler, tedaviler, randevu).
// Hekimler ERP'den derlenen listeden, klinik bilgileri ortak klinik verisinden gelir; elle güncellemek gerekmez.
import doktorlar from '../data/doktorlar.json';
import { klinikler as TUM } from '../yuceler/data/klinikler-tum.js';
import { SITE, MARKA, baslikYap } from '../data/seo.js';
import { FIYAT, FIYAT_TARIHI, sayi } from '../data/fiyatlar.js';

const KL = TUM.filter((k) => ['silivri', 'catalca'].includes(k.id));
const sayfalar = import.meta.glob('./{tr,en}/tedaviler/*.astro', { query: '?raw', import: 'default', eager: true });

function tedaviler(dil) {
  return Object.entries(sayfalar)
    .filter(([y]) => y.startsWith(`./${dil}/`) && !y.endsWith('/index.astro'))
    .map(([y, kod]) => {
      const slug = y.match(/([^/]+)\.astro$/)[1];
      const ham = (kod.match(/const pageTitle = (["'`])(.+?)\1;/) || [])[2] || slug;
      return `- [${baslikYap(ham).replace(` | ${MARKA}`, '')}](${SITE}/${dil}/tedaviler/${slug}/)`;
    })
    .sort()
    .join('\n');
}

const hekimler = (dil, klinik) => doktorlar
  .filter((d) => d.klinikler.includes(klinik))
  .map((d) => `- [${d.isim}](${SITE}/${dil}/doktorlar/${d.id}/) — ${d.unvan[dil]}`)
  .join('\n');

const klinikMetni = (k, dil) => {
  const sokak = `${k.adres.sokak}, ${k.adres.pk} ${k.adres.ilce}/${k.adres.il}`;
  return dil === 'tr'
    ? `### ${k.ad} şubesi\n- Adres: ${sokak}\n- Telefon / WhatsApp: ${k.telGoster} (+90 212 400 00 13)\n- Çalışma saatleri: Pazartesi–Cumartesi 09:00–19:00, Pazar kapalı\n- Sayfa: ${SITE}/tr/klinikler/${k.id}/\n\nHekimler:\n${hekimler('tr', k.id)}`
    : `### ${k.ad} clinic\n- Address: ${sokak}, Türkiye\n- Phone / WhatsApp: +90 212 400 00 13\n- Opening hours: Monday–Saturday 09:00–19:00, closed on Sunday\n- Page: ${SITE}/en/klinikler/${k.id}/\n\nDentists:\n${hekimler('en', k.id)}`;
};

const FIYATLAR = [
  ['medigma', 'Medigma implant (Almanya)', 'Medigma implant (Germany)'], ['bego', 'Bego implant (Almanya)', 'Bego implant (Germany)'],
  ['medentika', 'Medentika implant (Almanya)', 'Medentika implant (Germany)'], ['straumann', 'Straumann implant (İsviçre)', 'Straumann implant (Switzerland)'],
  ['allOn4', 'All-on-4 (4 Alman implant + 12 zirkonyum diş)', 'All-on-4 (4 German implants + 12 zirconia teeth)'],
  ['allOn6', 'All-on-6 tam ağız (12 Alman implant + 24 zirkonyum diş)', 'All-on-6 full mouth (12 German implants + 24 zirconia teeth)'],
  ['hollywood', 'Hollywood Smile (16 Alman zirkonyum)', 'Hollywood Smile (16 German zirconia crowns)'],
  ['zirkonyum', 'Zirkonyum kaplama (tek diş)', 'Zirconia crown (per tooth)'], ['implantUstuZirkonyum', 'İmplant üstü zirkonyum', 'Zirconia crown on implant'],
  ['metalPorselen', 'Metal destekli porselen', 'Porcelain fused to metal'], ['lamine', 'Lamine porselen', 'Porcelain veneer'], ['emax', 'E-max porselen', 'E-max crown'],
  ['kanal1', 'Tek kök kanal tedavisi (dolgu dahil)', 'Root canal, single root (filling included)'], ['kanal23', '2–3 kök kanal tedavisi (dolgu dahil)', 'Root canal, 2–3 roots (filling included)'],
  ['dolgu', 'Diş dolgusu', 'Filling'], ['estetikDolgu', 'Estetik dolgu', 'Aesthetic (composite) filling'], ['cekim', 'Diş çekimi', 'Tooth extraction'],
  ['cerrahiCekim', 'Cerrahi diş çekimi', 'Surgical extraction'], ['gomulu', 'Gömülü diş operasyonu', 'Impacted tooth surgery'],
  ['disTasi', 'Diş taşı temizliği', 'Scaling (tartar removal)'], ['beyazlatma', 'Diş beyazlatma', 'Teeth whitening']
];
const fiyatListesi = (dil) => FIYATLAR.map(([k, tr, en]) => `- ${dil === 'tr' ? tr : en}: ${sayi(FIYAT[k], dil)} TL`).join('\n');

export function GET() {
  const metin = `# ${MARKA}

> ${MARKA}, İstanbul'un Silivri ve Çatalca ilçelerinde iki şubesi olan ağız ve diş sağlığı polikliniğidir. İmplant, All-on-4 / All-on-6, zirkonyum ve porselen kaplama, lamina, gülüş tasarımı, kanal tedavisi, diş eti tedavisi, ortodonti ve çocuk diş hekimliği hizmetleri verir. Site Türkçe, İngilizce, Almanca ve Bulgarca'dır; yurt dışından gelen hastalara da hizmet verilir.

Bu site T.C. Sağlık Bakanlığı tanıtım yönetmeliğine uygun olarak yalnızca bilgilendirme amaçlıdır. Kesin tedavi planı ve ücret, muayene ve 3D tomografi sonrası hekimle birlikte belirlenir.

## Randevu ve tedavi planı
- Online randevu: ${SITE}/tr/randevu/ (klinik, tedavi, hekim, gün ve saat seçilir; ekip arayıp teyit eder)
- Tedavi planı aracı: ${SITE}/tr/tedavi-plani/ (diş şemasından tedaviler seçilir; kişiye özel plan WhatsApp'tan gönderilir)
- Telefon / WhatsApp: +90 212 400 00 13
- E-posta: bilgi@dentalimplanttrakya.com

## Fiyatlar (Türk lirası, ${FIYAT_TARIHI})
Muayene, panoramik röntgen ve 3D tomografi ücretsizdir. Kesin plan ve ücret muayene sonrası hekimle belirlenir. Liste: ${SITE}/tr/fiyat-listesi-en-int/
${fiyatListesi('tr')}

## Klinikler
${KL.map((k) => klinikMetni(k, 'tr')).join('\n\n')}

## Tedaviler
${tedaviler('tr')}

## Diğer sayfalar
- [Hakkımızda](${SITE}/tr/hakkimizda/)
- [İletişim](${SITE}/tr/iletisim/)
- [KVKK aydınlatma metni](${SITE}/tr/kvkk/)

---

# ${MARKA} (English)

> ${MARKA} is a dental clinic with two branches in the Silivri and Çatalca districts of Istanbul, Türkiye. Services include dental implants, All-on-4 / All-on-6, zirconia and porcelain crowns, veneers, smile design, root canal treatment, gum treatment, orthodontics and paediatric dentistry. The website is available in English, German, Bulgarian and Turkish; international patients are welcome.

The final treatment plan and fees are decided with the dentist after an examination and a 3D CT scan.

## Booking and treatment plan
- Book online: ${SITE}/en/randevu/
- Treatment plan tool: ${SITE}/en/tedavi-plani/ (choose treatments on a tooth chart; a personal plan is sent via WhatsApp)
- Phone / WhatsApp: +90 212 400 00 13
- Email: bilgi@dentalimplanttrakya.com
- Other languages: German ${SITE}/de/ · Bulgarian ${SITE}/bg/

## Prices (Turkish lira, as of ${FIYAT_TARIHI})
The examination, panoramic X-ray and 3D CT scan are free of charge. The final plan and fee are set with the dentist after the examination. Price list: ${SITE}/en/ozel-fiyat-listesi/
${fiyatListesi('en')}

## Clinics
${KL.map((k) => klinikMetni(k, 'en')).join('\n\n')}

## Treatments
${tedaviler('en')}

## Other pages
- [About us](${SITE}/en/hakkimizda/)
- [Contact](${SITE}/en/iletisim/)
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
