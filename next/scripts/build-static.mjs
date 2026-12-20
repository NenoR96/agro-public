import { cp, mkdir, readFile, writeFile, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { legacyRedirects } from '../lib/routes.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const staging = path.join(root, '.pages-build');
const app = path.join(staging, 'next');
const output = path.join(root, 'out');
const base = (process.env.PAGES_BASE_PATH || '').replace(/\/$/, '');
if (base && !/^\/[a-zA-Z0-9_.-]+$/.test(base)) throw new Error('PAGES_BASE_PATH must be empty or /repository-name');
// Only these fixed, generated directories are cleared; application source is preserved.
await rm(staging, { recursive: true, force: true });
await mkdir(app, { recursive: true });
for (const name of ['app', 'components', 'lib', 'public', 'tsconfig.json', 'package.json', 'next-env.d.ts']) {
  await cp(path.join(root, name), path.join(app, name), { recursive: true });
}
await cp(path.resolve(root, '../src/assets/languages'), path.join(staging, 'src/assets/languages'), { recursive: true });
await rm(path.join(app, 'app/api'), { recursive: true, force: true });
await rm(path.join(app, 'app/article'), { recursive: true, force: true });

async function edit(relative, transform) {
  const filename = path.join(app, relative);
  await writeFile(filename, transform(await readFile(filename, 'utf8')));
}
async function prefixAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await prefixAssets(filename);
    else if (/\.tsx?$/.test(entry.name)) await writeFile(filename, (await readFile(filename, 'utf8')).replace(/(['"`])\/assets\//g, (_, quote) => quote + base + '/assets/'));
  }
}
for (const name of ['app', 'components', 'lib']) await prefixAssets(path.join(app, name));
await edit('lib/content.ts', source => source
  .replace("'/' + value.slice(index)", `${JSON.stringify(base + '/')} + value.slice(index)`)
  .replace(/return `\/article\/[^;]+;/, 'return staticDocumentUrl(filename, type);')
  .replace("import english", "import { staticDocumentUrl } from './static-documents';\nimport english"));

const documentRoot = path.join(app, 'public/documents');
await mkdir(documentRoot, { recursive: true });
const documents = [];
async function collectDocuments(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) await collectDocuments(path.join(directory, entry.name), prefix + entry.name + '/');
    else if (/\.pdf$/i.test(entry.name)) documents.push(prefix + entry.name);
  }
}
await collectDocuments(documentRoot);
await writeFile(path.join(app, 'lib/static-documents.ts'), `
const files = new Set<string>(${JSON.stringify(documents)});
export function staticDocumentUrl(filename: string, type: 'pdf' | 'poster' = 'pdf') {
 const key = (type === 'poster' ? 'posters/' : '') + filename;
 return files.has(key) ? ${JSON.stringify(base + '/documents/')} + key.split('/').map(encodeURIComponent).join('/') : ${JSON.stringify(base + '/documents/unavailable/')};
}
`);
await edit('lib/html.ts', source => "import { staticDocumentUrl } from './static-documents';\n" + source.replace('return decoded;', `{
 const document = decoded.match(/^\\/article\\/(showpdf|showposter)\\/(.+)$/);
 if (document) return staticDocumentUrl(decodeURIComponent(document[2]), document[1] === 'showposter' ? 'poster' : 'pdf');
 return ${JSON.stringify(base)} + decoded;
}`));
await edit('app/[locale]/[...slug]/page.tsx', source => "export const dynamicParams = false;\n" + source.replace(".filter(path => path !== '/register')", ''));
await edit('app/[locale]/page.tsx', source => "export const dynamicParams = false;\n" + source);
for (const name of ['robots', 'sitemap']) await edit(`app/${name}.ts`, source => "export const dynamic = 'force-static';\n" + source);
await edit('lib/metadata.ts', source => source
  .replace('const canonical = `/${locale}${path}`;', 'const canonical = `${siteUrl()}/${locale}${path}`;')
  .replace('en: `/en${path}`', 'en: `${siteUrl()}/en${path}`')
  .replace("'sr-Latn': `/sr-Latn${path}`", "'sr-Latn': `${siteUrl()}/sr-Latn${path}`")
  .replace("'x-default': `/en${path}`", "'x-default': `${siteUrl()}/en${path}`"));
await writeFile(path.join(app, 'next.config.mjs'), `export default { output:'export', experimental:{workerThreads:true,useTypeScriptCli:false,cpus:2}, trailingSlash:true, basePath:${JSON.stringify(base)}, images:{unoptimized:true}, turbopack:{root:${JSON.stringify(root)}} };\n`);
const build = spawnSync(process.execPath, [path.join(root, 'node_modules/next/dist/bin/next'), 'build'], {
  cwd: app, stdio: 'inherit', env: { ...process.env, SITE_URL: process.env.SITE_URL || `http://localhost:8080${base}` },
});
if (build.status !== 0) process.exit(build.status || 1);
await rm(output, { recursive: true, force: true });
await cp(path.join(app, 'out'), output, { recursive: true });
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
async function redirect(from, to) {
  const directory = path.join(output, from);
  await mkdir(directory, { recursive: true });
  const href = escape(`${base}${to}/`);
  await writeFile(path.join(directory, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="0;url=${href}"><title>AGROSYM</title><a href="${href}">Continue to AGROSYM</a></html>`);
}
await redirect('', '/en');
for (const [from, to] of Object.entries(legacyRedirects)) await redirect(from.slice(1), '/en' + to);
await mkdir(path.join(output, 'documents/unavailable'), { recursive: true });
await writeFile(path.join(output, 'documents/unavailable/index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Document unavailable · AGROSYM</title><style>body{font:18px/1.6 Arial;margin:10vh auto;padding:24px;max-width:680px;background:#faf8f3;color:#292724}a{color:#772023}</style><h1>Document unavailable / Dokument nije dostupan</h1><p>Please contact the symposium secretariat for a copy.</p><p>Za kopiju dokumenta kontaktirajte sekretarijat simpozijuma.</p><p><a href="mailto:agrosym2026@gmail.com">agrosym2026@gmail.com</a></p><a href="${escape(base)}/en/">English</a> · <a href="${escape(base)}/sr-Latn/">Srpski</a></html>`);
await writeFile(path.join(output, '.nojekyll'), '');
console.log(`Static site exported to ${output}. ${documents.length} PDF files included. No backend required.`);
