// Jazyk stránky sa určuje podľa adresy: /en/… je anglická verzia, všetko ostatné slovenská.
export type Lang = 'sk' | 'en';
export const langOf = (url: URL): Lang => (/^\/en(\/|$|\.html$)/.test(url.pathname) ? 'en' : 'sk');

// Stránky, ktoré majú v angličtine iný názov súboru.
const skToEn: Record<string, string> = { 'o-mne.html': 'about.html' };
const enToSk = Object.fromEntries(Object.entries(skToEn).map(([a, b]) => [b, a]));

/** Adresa tej istej stránky v oboch jazykoch. */
export function alternates(url: URL): Record<Lang, string> {
  const lang = langOf(url);
  let file = url.pathname.replace(/^\/en(\/|$|\.html$)/, '/').replace(/\/$/, '').split('/').pop() ?? '';
  if (file && !file.endsWith('.html')) file += '.html';
  if (file === 'index.html') file = '';
  const sk = lang === 'en' ? (enToSk[file] ?? file) : file;
  return { sk: `/${sk}`, en: `/en/${skToEn[sk] ?? sk}` };
}

export const cv: Record<Lang, string> = { sk: '/David-Hocko-CV.pdf', en: '/David-Hocko-CV-EN.pdf' };
