// Sayfa başlığı/açıklaması olmayan sayfalar için her dilde başlık ve açıklama (arama motorları ve yapay zekâ için).
// Anahtar: dil kökünden sonraki yol ('' = ana sayfa).
export const SITE = 'https://www.dentalimplanttrakya.com';
export const MARKA = 'Dental Implant Clinic A Plus';

export const SAYFA = {
  '': {
    tr: ['Silivri ve Çatalca Diş Kliniği | İmplant ve Zirkonyum', "Dental Implant Clinic A Plus: Silivri ve Çatalca'da implant, zirkonyum, gülüş tasarımı ve tüm diş tedavileri. Online randevu alın ya da tedavi planınızı oluşturun."],
    en: ['Dental Clinic in Silivri & Çatalca, Istanbul | Implants', 'Dental Implant Clinic A Plus in Silivri and Çatalca, Istanbul: dental implants, zirconia crowns, smile design and all dental treatments. Book online or create your treatment plan.'],
    de: ['Zahnklinik in Silivri & Çatalca, Istanbul | Implantate', 'Dental Implant Clinic A Plus in Silivri und Çatalca, Istanbul: Zahnimplantate, Zirkonkronen, Smile Design und alle Zahnbehandlungen. Online-Termin vereinbaren oder Behandlungsplan erstellen.'],
    bg: ['Дентална клиника в Силиври и Чаталджа, Истанбул', 'Dental Implant Clinic A Plus в Силиври и Чаталджа, Истанбул: зъбни импланти, циркониеви корони, дизайн на усмивка и всички дентални лечения. Запазете час онлайн или създайте план за лечение.']
  },
  randevu: {
    tr: ['Online Randevu | Silivri ve Çatalca', 'Silivri ya da Çatalca kliniğimizden online randevu alın: tedavinizi, hekiminizi, gününüzü ve saatinizi seçin; ekibimiz sizi arayıp randevunuzu teyit etsin.'],
    en: ['Book a Dental Appointment Online | Silivri & Çatalca', 'Book online at our Silivri or Çatalca clinic: choose your treatment, dentist, day and time, and our team will contact you to confirm your appointment.'],
    de: ['Online-Zahnarzttermin | Silivri & Çatalca', 'Vereinbaren Sie online einen Termin in Silivri oder Çatalca: Behandlung, Zahnarzt, Tag und Uhrzeit wählen – unser Team meldet sich zur Bestätigung.'],
    bg: ['Онлайн час при зъболекар | Силиври и Чаталджа', 'Запазете час онлайн в клиниката ни в Силиври или Чаталджа: изберете лечение, лекар, ден и час, а екипът ни ще се свърже с вас за потвърждение.']
  },
  'tedavi-plani': {
    tr: ['Tedavi Planı Oluşturun | Diş Şeması', 'Diş şemasında dişlerinize dokunarak ihtiyacınız olan tedavileri seçin; size özel tedavi planınız WhatsApp’ınıza gelsin. Kesin plan muayene sonrası belirlenir.'],
    en: ['Create Your Dental Treatment Plan | Tooth Chart', 'Tap your teeth on the chart to choose the treatments you need and receive your personal plan with fees on WhatsApp. The final plan is set after an examination.'],
    de: ['Zahnbehandlungsplan erstellen | Zahnschema', 'Wählen Sie im Zahnschema die benötigten Behandlungen und erhalten Sie Ihren persönlichen Plan mit Kosten per WhatsApp. Der endgültige Plan folgt nach der Untersuchung.'],
    bg: ['Създайте план за дентално лечение', 'Изберете нужните лечения върху зъбната схема и получете личния си план с цени в WhatsApp. Окончателният план се определя след преглед.']
  },
  tedaviler: {
    tr: ['Diş Tedavileri | Silivri ve Çatalca', 'Silivri ve Çatalca kliniklerimizde uygulanan tüm diş tedavileri: implant, All-on-4, zirkonyum, lamina, gülüş tasarımı, kanal tedavisi, ortodonti ve çocuk diş hekimliği.'],
    en: ['All Dental Treatments | Silivri & Çatalca', 'All treatments at our Silivri and Çatalca clinics: implants, All-on-4, zirconia, veneers, smile design, root canal treatment, orthodontics and paediatric dentistry.'],
    de: ['Alle Zahnbehandlungen | Silivri & Çatalca', 'Alle Behandlungen in unseren Kliniken in Silivri und Çatalca: Implantate, All-on-4, Zirkon, Veneers, Smile Design, Wurzelbehandlung, Kieferorthopädie und Kinderzahnheilkunde.'],
    bg: ['Всички дентални лечения | Силиври и Чаталджа', 'Всички лечения в клиниките ни в Силиври и Чаталджа: импланти, All-on-4, цирконий, фасети, дизайн на усмивка, кореново лечение, ортодонтия и детска дентална медицина.']
  },
  implantlar: {
    tr: ['Dental İmplant | Silivri ve Çatalca', "Eksik dişler için dental implant tedavisi: Silivri ve Çatalca'da çene cerrahları ve protez uzmanlarıyla planlama, 3D tomografi ve implant üstü protez."]
  }
};

// Site genelinde varsayılan açıklama (sayfa kendi açıklamasını vermezse)
export const VARSAYILAN = Object.fromEntries(Object.entries(SAYFA[''].tr ? SAYFA[''] : {}).map(([d, v]) => [d, v[1]]));

// Başlığı kısaltır: eski marka ekleri ("Yüceler A+ Klinik" vb.) atılır, sığarsa sonuna marka eklenir (≤ 65 karakter)
export function baslikYap(ham) {
  const parcalar = String(ham || '').split(' | ').map((p) => p.trim())
    .filter((p) => p && p !== MARKA && !/Y[uü]celer A\+/i.test(p));
  const ek = ` | ${MARKA}`;
  const hepsi = parcalar.join(' | ');
  if (!hepsi) return MARKA;
  if ((hepsi + ek).length <= 65) return hepsi + ek;
  if (parcalar.length > 1 && (parcalar[0] + ek).length <= 65) return parcalar[0] + ek;
  if (hepsi.length <= 65) return hepsi;
  const ilk = parcalar[0];
  return ilk.length <= 65 ? ilk : ilk.slice(0, 65).replace(/\s+\S*$/, '');
}

// Açıklama en fazla 160 karakter: cümle sonunda, yoksa kelime sınırında kesilir
export function aciklamaYap(ham) {
  const t = String(ham || '').replace(/\s+/g, ' ').trim();
  if (t.length <= 160) return t;
  const kes = t.slice(0, 160);
  const nokta = Math.max(kes.lastIndexOf('. '), kes.lastIndexOf('! '), kes.lastIndexOf('? '));
  if (nokta >= 90) return kes.slice(0, nokta + 1);
  return kes.replace(/\s+\S*$/, '').replace(/[,;:–-]$/, '') + '…';
}
