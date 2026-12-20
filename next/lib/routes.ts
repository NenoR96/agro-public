export const locales = ['en', 'sr-Latn'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);

// Existing UI labels and the Serbian flag indicate Latin-script Serbian.
// Confirm the public language tag during final editorial review; no redirects are deployed yet.
export const routes = {
  symposium: '/symposium', topics: '/symposium/topics', organizers: '/symposium/organizers',
  committees: '/symposium/committees', programme: '/programme', speakers: '/speakers',
  dates: '/important-dates', fees: '/registration-fees', papers: '/call-for-papers',
  instructions: '/author-instructions', accommodation: '/visit/accommodation',
  practical: '/visit/practical-information', tourism: '/visit/tourist-information',
  excursion: '/visit/excursion', fair: '/fair', sponsorship: '/sponsorship',
  gallery: '/gallery', posters: '/posters', archive: '/archive', contact: '/contact', register: '/register',
} as const;
export type PageKey = keyof typeof routes;
export function pageKey(path: string): PageKey | undefined {
  return (Object.keys(routes) as PageKey[]).find(key => routes[key] === path);
}
export const legacyRedirects = {
  '/symposium': routes.symposium, '/contact': routes.contact, '/archive': routes.archive,
  '/about/programme': routes.programme, '/about/topics': routes.topics,
  '/about/organizers': routes.organizers, '/about/committees': routes.committees,
  '/about/speakers': routes.speakers, '/info/accomodation': routes.accommodation,
  '/info/dates': routes.dates, '/info/instructions': routes.instructions,
  '/info/papers': routes.papers, '/info/registration-fee': routes.fees, '/info/register': routes.register,
  '/sidebar/excursion': routes.excursion, '/sidebar/fair': routes.fair,
  '/sidebar/gallery': routes.gallery, '/sidebar/practical-information': routes.practical,
  '/sidebar/sponsorship': routes.sponsorship, '/sidebar/tourist-information': routes.tourism,
  '/sidebar/poster-session': routes.posters,
};
