import { en } from './en';
import { de } from './de';
export type Locale = 'en' | 'de';
export const copy = { en, de };

/** Every indexable page except the home page, with its address in each language. */
const slugs = {
  features: { en: 'features', de: 'funktionen' },
  plan: { en: 'plan-a-novel', de: 'roman-planen' },
  editor: { en: 'work-with-an-editor', de: 'lektorat-mit-word' },
  publish: { en: 'publish-a-book', de: 'buch-veroeffentlichen' },
  faq: { en: 'faq', de: 'fragen' },
  downloads: { en: 'downloads', de: 'downloads' },
  guide: { en: 'guide', de: 'guide' },
  about: { en: 'about', de: 'about' },
} satisfies Record<string, Record<Locale, string>>;
export type Page = '' | keyof typeof slugs;
export const sitePages: readonly Page[] = ['', ...(Object.keys(slugs) as (keyof typeof slugs)[])];
export const pageUrl = (locale: Locale, page: Page = '') => `${locale === 'de' ? '/de/' : '/'}${page ? slugs[page][locale] + '/' : ''}`;
