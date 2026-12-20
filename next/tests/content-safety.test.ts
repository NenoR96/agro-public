import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeHref, plainText } from '../lib/html.ts';
import { legacyRedirects, routes, pageKey, isLocale } from '../lib/routes.ts';
test('rejects active, protocol-relative and disguised external links',()=>{
  for(const value of ['javascript:alert(1)','jav&#x61;script:alert(1)','data:text/html,test','//example.com','/\\example.com','/\n/example.com']) assert.equal(safeHref(value),undefined);
  assert.equal(safeHref('/article/showpdf/file.pdf'),'/article/showpdf/file.pdf');
  assert.equal(safeHref('mailto:contact@example.com'),'mailto:contact@example.com');
});
test('legacy markup becomes text without executing markup',()=>{
  assert.equal(plainText('Fee: 150 &euro;<br><strong>Registration</strong>'),'Fee: 150 €\nRegistration');
  assert.equal(plainText('<script>alert(1)</script>Hello'),'Hello');
});
test('all existing public route redirects have an implemented destination',()=>{
  // Snapshot of the original Angular public routes. Keep independent of the
  // redirect implementation without requiring Angular source in the public repo.
  const expected = [
    '/symposium', '/contact', '/archive',
    '/about/programme', '/about/committees', '/about/topics',
    '/about/organizers', '/about/speakers',
    '/info/accomodation', '/info/dates', '/info/instructions',
    '/info/papers', '/info/registration-fee', '/info/register',
    '/sidebar/excursion', '/sidebar/fair', '/sidebar/gallery',
    '/sidebar/practical-information', '/sidebar/sponsorship',
    '/sidebar/tourist-information', '/sidebar/poster-session',
  ];
  assert.deepEqual(Object.keys(legacyRedirects).sort(),expected.sort());
  for(const target of Object.values(legacyRedirects)) assert.ok(pageKey(target),target);
  assert.equal(new Set(Object.values(routes)).size,Object.keys(routes).length);
  assert.equal(isLocale('en'),true);assert.equal(isLocale('sr-Latn'),true);assert.equal(isLocale('bih'),false);
});
