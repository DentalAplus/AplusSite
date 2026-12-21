// Tarayıcıda çalışan betikler için çeviri: sayfadaki window.__SZ sözlüğünden okur (Türkçe sayfada yok → Türkçe kalır).
export const _ = (s, v) => {
  let x = (typeof window !== 'undefined' && window.__SZ && window.__SZ[s]) || s;
  if (v) x = x.replace(/\{(\w+)\}/g, (m, a) => (v[a] ?? ''));
  return x;
};
export const sayfaDili = () => document.documentElement.lang || 'tr';
