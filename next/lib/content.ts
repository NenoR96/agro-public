import english from '../../src/assets/languages/eng.json';
import serbian from '../../src/assets/languages/bih.json';
import type { Locale, PageKey } from './routes';

export type Content = typeof english;
// This boundary will read published MongoDB revisions in the editor milestone.
// The first slice intentionally uses the reviewed source snapshots without mutating them.
export async function getContent(locale: Locale): Promise<Content> {
  return (locale === 'en' ? english : serbian) as unknown as Content;
}
export function pageTitle(c: Content, key: PageKey): string {
  const titles: Record<PageKey, string> = {
    symposium: c.navigation.main[1], topics: c.navigation.about[1], organizers: c.navigation.about[2],
    committees: c.navigation.about[3], speakers: c.navigation.about[4], programme: c.navigation.about[5],
    register: c.navigation.important[0], papers: c.navigation.important[1], dates: c.navigation.important[2],
    fees: c.navigation.important[3], accommodation: c.navigation.important[4], instructions: c.navigation.important[5],
    archive: c.navigation.main[4], contact: c.navigation.main[5], excursion: c.home.carousel[0],
    tourism: c.home.carousel[1], fair: c.home.carousel[2], posters: c.home.sidebar[1],
    practical: c.home.sidebar[2], sponsorship: c.home.sidebar[4], gallery: c.home.sidebar[3],
  };
  return titles[key];
}
export function assetUrl(value: string) {
  const index = value.indexOf('assets/');
  return index >= 0 ? '/' + value.slice(index) : '/assets/images/portrait-placeholder.jpg';
}
export function documentUrl(filename: string, type: 'pdf' | 'poster' = 'pdf') {
  return `/article/${type === 'pdf' ? 'showpdf' : 'showposter'}/${encodeURIComponent(filename)}`;
}
