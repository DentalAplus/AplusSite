// Aplus'ta yalnızca Silivri ve Çatalca (adres, telefon, konum yucelerdis-web ile aynı veri)
import { klinikler as TUM, adresMetni, yolTarifi } from './klinikler-tum.js';
export const klinikler = TUM.filter((k) => ['silivri', 'catalca'].includes(k.id));
export { adresMetni, yolTarifi };
