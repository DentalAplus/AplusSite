// Randevu sihirbazı için hekimler: Aplus'un ERP'den derlenen listesinden (src/data/doktorlar.json)
import liste from '../../data/doktorlar.json';
export async function doktorlar(dil = 'tr') {
  return liste.map((d) => ({
    id: d.id,
    ad: d.isim,
    alt: d.unvan?.[dil] || d.unvan?.tr || '',
    foto: d.resim,
    klinikler: (d.calisma || d.klinikler.map((id) => ({ id, gunler: [] }))).filter((k) => k.gunler?.length || !d.calisma)
  }));
}
