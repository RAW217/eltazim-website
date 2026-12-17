import ar from './ar.json';
import en from './en.json';

export type Lang = 'ar' | 'en';
const dict = { ar, en } as const;

export const getLang = (url: URL): Lang =>
  url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'ar';

import pAr from './pages.ar.json';
import pEn from './pages.en.json';
const pagesDict = { ar: pAr, en: pEn } as const;

export const useT = (lang: Lang) => dict[lang];
/** Copy for the inner pages (partners, about, privacy, terms). */
export const usePages = (lang: Lang) => pagesDict[lang];
export type Dict = typeof ar;

export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** Build a localized path: href('en','/partners') -> /en/partners */
export const href = (lang: Lang, p: string = '/') => {
  const clean = p === '/' ? '' : p.replace(/\/$/, '');
  return lang === 'ar' ? clean || '/' : `/en${clean}`;
};

/** Same page in the other language. */
export const switchPath = (url: URL): string => {
  const lang = getLang(url);
  const rest = lang === 'en' ? url.pathname.replace(/^\/en/, '') || '/' : url.pathname;
  return href(lang === 'ar' ? 'en' : 'ar', rest);
};
