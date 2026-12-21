// /llms.txt — yapay zekâ modelleri için sitenin kısa, düz metin özeti (klinikler, hekimler, tedaviler, randevu).
// Hekimler ERP'den derlenen listeden, klinik bilgileri ortak klinik verisinden gelir; elle güncellemek gerekmez.
import doktorlar from '../data/doktorlar.json';
import { klinikler as TUM } from '../yuceler/data/klinikler-tum.js';
import { SITE, MARKA, baslikYap } from '../data/seo.js';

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

export function GET() {
  const metin = `# ${MARKA}

> ${MARKA}, İstanbul'un Silivri ve Çatalca ilçelerinde iki şubesi olan ağız ve diş sağlığı polikliniğidir. İmplant, All-on-4 / All-on-6, zirkonyum ve porselen kaplama, lamina, gülüş tasarımı, kanal tedavisi, diş eti tedavisi, ortodonti ve çocuk diş hekimliği hizmetleri verir. Site Türkçe, İngilizce, Almanca ve Bulgarca'dır; yurt dışından gelen hastalara da hizmet verilir.

Bu site T.C. Sağlık Bakanlığı tanıtım yönetmeliğine uygun olarak yalnızca bilgilendirme amaçlıdır. Kesin tedavi planı ve ücret, muayene ve 3D tomografi sonrası hekimle birlikte belirlenir.

## Randevu ve tedavi planı
- Online randevu: ${SITE}/tr/randevu/ (klinik, tedavi, hekim, gün ve saat seçilir; ekip arayıp teyit eder)
- Tedavi planı aracı: ${SITE}/tr/tedavi-plani/ (diş şemasından tedaviler seçilir; kişiye özel plan WhatsApp'tan gönderilir)
- Telefon / WhatsApp: +90 212 400 00 13
- E-posta: bilgi@dentalimplanttrakya.com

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
