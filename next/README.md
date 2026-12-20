# AGROSYM Next.js migration

The new application lives beside the existing Angular app. Run commands **from this directory**; the parent package remains Angular. No deployment or production database changes have been made.

## Run locally

Requires Node 24 LTS (Node 22.18+ also supports the test runner's TypeScript stripping).

```powershell
cd agrosym-frontend/next
npm ci
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/sr-Latn`. The second language tag is provisional pending final editorial confirmation. Language switching keeps the current page.

`predev` and `prebuild` copy existing image assets from `../src/assets/images` into ignored `public/assets/images`. Source images and Angular files are not changed. The frontend's repository root is the build context because the server content loader currently imports the original translation snapshots.

## Implemented foundation

- Next.js 16 App Router, React 19 and strict TypeScript, with pinned dependencies and a separate lockfile.
- Burgundy/cream/gold design tokens, official branding, responsive shared navigation/footer, and rebuilt homepage.
- Bilingual server-rendered public route families, legacy GET redirects, metadata, canonical/language links, sitemap/robots configuration, and 404 handling.
- Programme, scientific topics, speakers, organizers, committees, dates, fees, accommodation, archive, documents, contact, and sidebar pages using the existing content.
- Registration form layout, accessible labels, country-prefix validation, conservative Word-file checks, and explicit unavailable state.
- A read-only public-document proxy, restricted to PDF filenames and the two document endpoints. It returns an unavailable status when the document backend has not been configured. This checkout does not include the production PDF/poster files.

## GitHub Pages (static, no backend)

The repository includes `.github/workflows/pages.yml`. It publishes only the exported HTML, CSS, JavaScript and assets; no Node server or backend is needed at runtime.

1. Commit and push the **agrosym-frontend repository**, including `next/`, `.github/`, and the existing `src/assets/` source assets, to GitHub. The workflow must be on the default branch for its manual trigger to appear.
2. In the repository, open **Settings → Pages → Build and deployment** and choose **GitHub Actions** as the source.
3. Open **Actions → Deploy static site to GitHub Pages → Run workflow**. The workflow determines the repository URL prefix automatically, builds and verifies the export, then publishes it. Its deployment result contains the website URL.
4. Run the workflow again after pushing future updates. Publishing is manual, not triggered by every push.

The workflow currently sets `SITE_INDEXABLE: 'false'` for preview use. Change it to `'true'` and rebuild when the site should be indexed by search engines. Static hosting uses the exported metadata and robots file; Next.js server headers do not apply.

To build locally in PowerShell:

```powershell
$env:PAGES_BASE_PATH='/your-repository-name'
$env:SITE_URL='https://your-username.github.io/your-repository-name'
npm run build:static
npm run test:static
```

Use an empty `PAGES_BASE_PATH` for a root-domain site. The deployable files are in `next/out/`; do not commit `out/` or `.pages-build/`. The build uses an isolated generated copy and preserves the normal development application.

Registration is displayed with submission disabled; choosing files does not upload them. This checkout contains no PDFs. Add PDFs to `next/public/documents/` and posters to `next/public/documents/posters/`, with the exact filenames referenced by the content, before rebuilding. Missing documents link to an explanatory page with the secretariat email. API routes and backend document proxies are excluded from the export.

## Server configuration (development or server hosting)

Copy `.env.example` to `.env.local` if needed. Never commit credentials.

- `SITE_URL`: canonical public origin; defaults to local development.
- `SITE_INDEXABLE`: defaults to false. Preview builds send noindex headers and disallow crawling. Set to true only at the approved production launch and rebuild.
- `BACKEND_URL`: optional server-only origin for public PDF/poster reads. No legacy admin/write endpoints are forwarded.

Registration POST always returns 503 in this milestone, and the submit button is disabled. There is no simulated success. Connecting registration requires the planned durable persistence, idempotency, safe upload handling and notification jobs. Frontend checks are **not** a server-side upload security boundary.

## Verification

```powershell
npm test
npm run typecheck
npm run build
npm run start -- --port 3100
# In another terminal:
npm run test:smoke -- http://127.0.0.1:3100
```

Unit tests cover required phone prefixes, modern email suffixes, upload count/size/extensions, safe links and coverage of the original Angular route definitions. HTTP smoke tests check both locales, redirects, rendered markup, metadata, 404s, disabled registration and image optimization.

The test runner uses same-process isolation to work in restricted development environments. Browser-based mobile, keyboard and visual QA must still be run: automated Chrome launch was blocked by this environment's process permissions during the initial implementation.

## Content and editing roadmap

`lib/content.ts` is the public content access boundary. It currently reads the checked-in English and `bih` JSON snapshots; these are **not dynamically editable yet**. New interface text lives in `lib/ui.ts`. The upcoming editor milestone replaces the source adapter with validated published MongoDB revisions, authentication, draft preview, history, publish and cache refresh.

Legacy rich text is rendered conservatively as React text and allowlisted links, with line breaks and entity decoding. Raw HTML is never injected. Some original emphasis/inline styling is intentionally not reproduced; structured rich-text editing comes with the editor milestone.

Poster ranges and event facts are preserved provisionally. Final editorial reconciliation, published file inventory, registration availability, production origin and language tag confirmation remain prelaunch gates. No production PDF availability or email delivery has been asserted.

The original Angular application, both existing translation files and the backend are preserved for subsequent migration work. See the workspace-level `DESIGN_DOCUMENT.md` and `EXECUTION_PLAN.md` for the complete migration scope.
