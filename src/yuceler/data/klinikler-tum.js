// Adresler ve gbpAd: Google İşletme Profili (12.12.2026). Sitedeki adres GBP ile birebir aynı tutulmalı.
// Ünit sayıları kullanıcıdan (12.12.2026). Telefon/WhatsApp numaraları canlı sitedeki güncel numaralar.
// Çalışma saatleri kullanıcıdan (13.12.2026): tüm klinikler Pazartesi–Cumartesi 09:00–19:00, Pazar kapalı.
const SAAT = [['Pazartesi – Cumartesi', '09:00 – 19:00'], ['Pazar', 'Kapalı']];
const IST = { saat: SAAT, tel: '+902124000013', telGoster: '0212 400 00 13', wa: '902124000013' };
const TRAKYA = { saat: SAAT, tel: '+902827250059', telGoster: '0282 725 00 59', wa: '902827250059' };
const EDR = { saat: SAAT, tel: '+902845942222', telGoster: '0284 594 22 22', wa: '902845942222' };
export const klinikler = [
  { id: 'buyukcekmece', placeId: 'ChIJTafuIUxftRQR_YqvF-2zatI', konum: [41.0224005, 28.5838433], adres: { sokak: '19 Mayıs Mah. D-100 Karayolu Cad. No:1087 D', ilce: 'Büyükçekmece', il: 'İstanbul', pk: '34500' }, gbpAd: 'YÜCELER Ağız ve Diş Sağlığı Polikliniği Büyükçekmece', ad: 'Büyükçekmece', saglikTurizmi: { belge: { src: '/img/saglik-turizmi/buyukcekmece-yetki-belgesi.webp', w: 1363, h: 986, no: 'ST-2342' } },
    unit: 6, ...IST },
  { id: 'silivri', placeId: 'ChIJRYCBc5kVtRQRJIOOWrpX2QI', konum: [41.0736146, 28.2471883], adres: { sokak: 'Piri Mehmet Paşa Mah. Yemeniciler Sok. No:13', ilce: 'Silivri', il: 'İstanbul', pk: '34570' }, gbpAd: 'Dental Implant Clinic A Plus', baslik: 'Dental Implant Clinic A Plus Silivri', ad: 'Silivri', saglikTurizmi: { belge: { src: '/img/saglik-turizmi/silivri-yetki-belgesi.webp', w: 1656, h: 1164, no: 'ST-2370' } }, unit: 8, not: 'Dental Implant Clinic A Plus', ...IST },
  { id: 'catalca', placeId: 'ChIJW6WPbBdFtRQREnEbPWkomRE', konum: [41.1454475, 28.4591838], adres: { sokak: 'Karadeniz Cad. No:14B', ilce: 'Çatalca', il: 'İstanbul', pk: '34540' }, gbpAd: 'Dental Implant Clinic Trakya', baslik: 'Dental Implant Clinic Trakya Çatalca', ad: 'Çatalca', unit: 5, not: 'Dental Implant Clinic A Plus', ...IST },
  { id: 'corlu', placeId: 'ChIJlalvRZnntBQRTNbk3Pt6J2E', konum: [41.157965, 27.784294], adres: { sokak: 'Ali Osman Çelebi Bulvarı No:25', ilce: 'Çorlu', il: 'Tekirdağ', pk: '59850' }, gbpAd: 'YÜCELER Ağız ve Diş Sağlığı Polikliniği Çorlu', ad: 'Çorlu', unit: 12, ...TRAKYA },
  { id: 'cerkezkoy', placeId: 'ChIJCQVjjaEntRQRPRGHP0dd_8g', konum: [41.2823004, 28.0093382], adres: { sokak: 'Fatih Mah. Şehit Teğmen Akın Akın Cad. No:19A', ilce: 'Çerkezköy', il: 'Tekirdağ', pk: '59500' }, gbpAd: 'YÜCELER Ağız ve Diş Sağlığı Polikliniği Çerkezköy', ad: 'Çerkezköy', unit: 8, ...TRAKYA },
  { id: 'edirne', placeId: 'ChIJVUkZry8lsxQRuh1G24OWyKU', konum: [41.653129, 26.5893957], adres: { sokak: 'İstasyon Mah. Atatürk Bulvarı Sirena Park No:189 İç Kapı No:66', ilce: 'Merkez', il: 'Edirne', pk: '22100' }, gbpAd: 'YÜCELER Ağız ve Diş Sağlığı Polikliniği Edirne', ad: 'Edirne', saglikTurizmi: { belge: { src: '/img/saglik-turizmi/edirne-yetki-belgesi.webp', w: 1656, h: 1224, no: '20260220156100800000545761', tarih: '19.08.2026', dogrulamaKodu: '0ECB02BA-1E64-478A-B709-58F8017E265F' } }, unit: 10, ...EDR },
];

export const adresMetni = (k) => `${k.adres.sokak}, ${k.adres.pk} ${k.adres.ilce}/${k.adres.il}`;
// Google İşletme Profili kayıtları (place_id), 13.12.2026'da Google Places ile bulundu.
export const haritaLinki = (k) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(k.gbpAd)}&query_place_id=${k.placeId}`;
export const yolTarifi = (k) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(k.gbpAd)}&destination_place_id=${k.placeId}`;
export const klinikBaslik = (k) => k.baslik || `Yüceler Diş ${k.ad}`;
export const haritaGomme = (k) => `https://www.google.com/maps?q=${k.konum[0]},${k.konum[1]}&z=17&output=embed`;

// Kliniklerin sosyal medya hesapları (kullanıcıdan, 15.12.2026). YouTube tüm kliniklerde ortak (site.sosyal);
// Edirne'de Türkçe ve Bulgarca hesaplar ayrı.
export const klinikSosyal = {
  buyukcekmece: [{ ad: 'Facebook', url: 'https://www.facebook.com/YucelerDisBuyukcekmece/' }, { ad: 'Instagram', url: 'https://www.instagram.com/yucelerdis/' }],
  // Silivri ve Çatalca aynı Facebook ve Instagram hesabını kullanıyor
  silivri: [{ ad: 'Facebook', url: 'https://www.facebook.com/DentalClinicAplus' }, { ad: 'Instagram', url: 'https://www.instagram.com/dentaltrakya' }],
  catalca: [{ ad: 'Facebook', url: 'https://www.facebook.com/DentalClinicAplus' }, { ad: 'Instagram', url: 'https://www.instagram.com/dentaltrakya' }],
  corlu: [{ ad: 'Facebook', url: 'https://www.facebook.com/YucelerDisCorlu/' }, { ad: 'Instagram', url: 'https://www.instagram.com/yucelerdiscorlu' }],
  cerkezkoy: [{ ad: 'Facebook', url: 'https://www.facebook.com/YucelerDisCerkezkoy/' }, { ad: 'Instagram', url: 'https://www.instagram.com/yucelerdiscerkezkoy' }],
  edirne: [
    { ad: 'Facebook', url: 'https://www.facebook.com/YucelerDisEdirne/' },
    { ad: 'Instagram', url: 'https://www.instagram.com/yuceler.dis.edirne' },
    { ad: 'Facebook BG', url: 'https://www.facebook.com/YucelerDentalClinicBg/', etiket: 'Facebook (Bulgarca)' },
    { ad: 'Instagram BG', url: 'https://www.instagram.com/yucelerdentalbg', etiket: 'Instagram (Bulgarca)' },
  ],
};
