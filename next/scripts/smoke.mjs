import assert from 'node:assert/strict';
import { locales, routes, legacyRedirects } from '../lib/routes.ts';
const origin=process.argv[2]||'http://127.0.0.1:3100';
let checked=0;
for(const locale of locales){
  for(const path of ['',...Object.values(routes)]){
    const response=await fetch(`${origin}/${locale}${path}`);
    assert.equal(response.status,200,`${locale}${path}`);
    const html=await response.text();
    assert.ok(html.includes(`<html lang="${locale}"`),`document language: ${locale}${path}`);
    assert.ok(html.includes('<h1'),`rendered heading: ${locale}${path}`);
    assert.ok(html.includes('rel="canonical"'),`canonical: ${locale}${path}`);
    assert.ok(html.includes('hrefLang="en"')||html.includes('hreflang="en"'),`language alternates: ${locale}${path}`);
    assert.ok(!html.includes('NEXT_HTTP_ERROR_FALLBACK;500'),`no render error: ${locale}${path}`);
    checked++;
  }
}
for(const [path,target] of Object.entries(legacyRedirects)){
  const response=await fetch(origin+path,{redirect:'manual'});
  assert.equal(response.status,308,path);
  assert.equal(response.headers.get('location'),'/en'+target,path);checked++;
}
assert.equal((await fetch(origin+'/en/not-a-real-page')).status,404);
assert.equal((await fetch(origin+'/fr')).status,404);
assert.equal((await fetch(origin+'/api/registrations',{method:'POST'})).status,503);
assert.equal((await fetch(origin+'/article/showpdf/invalid.exe')).status,404);
const image=await fetch(origin+'/_next/image?url=%2Fassets%2Fimages%2Fheader%2Flogo2026.png&w=256&q=75');
assert.equal(image.status,200,'optimized logo');
assert.match(image.headers.get('content-type')||'',/^image\//);
console.log(`Passed ${checked} page/redirect checks, missing-page checks, disabled-write check, document validation and image optimization.`);
