# Project status

Base: `7abe4f7` on `main`. This document describes the changes on `feat/portfolio-cms-foundation`; obtain the exact current commit with `git rev-parse HEAD`.

## Completed in this branch

- Added CI for npm ci, lint, TypeScript, unit tests and build.
- Separated public database reads and error UI: missing configuration or query failure is not displayed as an empty portfolio.
- Added explicit JWT session strategy and pure allowlist/verified-email checks, with unit tests. Every existing project write action checks authorization on the server.
- Added project edit, case-study content, status, featured and ordering fields; published case-study route and metadata. The public query filters published status.
- Added server-authorized profile editing and skill create/update/delete with Zod validation. URL fields accept only HTTP(S).
- Added experience and education create/update/delete forms with Zod date validation, server-side authorization and five unit tests on a separate follow-up branch.
- Added migration 0001 with database checks for project/message status, media type and file size, and project dates. The initial migration is unchanged.

## Verification and blockers

- `npm ci`: PASS (4 moderate development dependency advisories reported).
- Unit tests: PASS, 6 tests; these test validation and authorization predicates, not the live OAuth or server-action boundary.
- Lint: PASS with an existing image optimization warning. Typecheck: PASS after build. Production webpack build: PASS. Check current PR CI for remote results.
- Database migration: two migrations applied to Neon production with explicit user approval; 14 tables and the empty public homepage were verified read-only. CRUD, unique constraints, rollback and visibility integration: SKIPPED; no isolated PostgreSQL URL is configured and Docker daemon is unavailable.
- Google OAuth configuration is present and the user reports successful sign-in. Expired sessions, CSRF and live action authorization: SKIPPED. JWT remains in place; there is no demonstrated need to migrate sessions to Drizzle Adapter. Existing adapter tables are unused.
- Mobile, WebGL fallback and Hallmark render audit: SKIPPED on this branch; 3D has not been changed. Previous Hallmark Hero review reported failures.
- Never use production for write tests; review existing data before migration 0001, back up and test restore, and get explicit authorization before any production migration.

## Remaining work / next agent

- Finish project pagination, images, skills association, transactions and clear mutation error UI; complete profile, skills, experience and education usability/integration tests; add CRUD for media, settings and contact messages. No public contact endpoint exists yet; implement shared, durable rate limiting before adding one.
- Add isolated PostgreSQL integration tests and CI service, including migration from empty, constraint checks, rollback and authorization/visibility. Provide disposable `DATABASE_URL` and OAuth test credentials separately.
- Add backup/restore drills, storage provider integration, SEO settings, project images, accessibility/performance checks, Hallmark fixes and responsive testing. Do not seed invented portfolio data.
- `updated_at` is maintained by Drizzle's `$onUpdate` for ORM updates, not arbitrary SQL. Consider a database trigger if other writers are introduced.

## Admin integration branch (based on PR #2)

- Added admin navigation and overview counts based on live projects, skills, experiences and education, plus loading and error states. The dashboard has no activity feed because no audit log exists.
- User reported successful Google sign-in using an allowlisted account. Logout, expiry, rejection and server-action HTTP authorization still need direct verification.
- Neon production read-only check: 14 tables and two migrations; it contains a profile and no projects. No production writes or migrations were performed in this phase. Integration tests requiring writes remain blocked until an isolated test database is provided.
- Local checks on this branch: 11 unit tests pass; lint has one existing image warning. Check PR CI for the final build result. Responsive dashboard and authenticated browser testing remain outstanding.
- Next: test dashboard with a real authenticated browser session, complete module error feedback and deletion confirmation, then project pagination and relations. Do not use production for test writes. PR #3 depends on PR #2, which depends on PR #1.

## Media metadata follow-up

- Added authorized create, edit and confirmed delete of media metadata with validation, feedback and empty state. Only existing local paths or HTTPS URLs are stored; no binaries are uploaded or deleted. Allowed MIME types and declared file size are validated, but the remote file itself is not inspected.
- Unit tests validate accepted paths and MIME/size rejection. Production write/CRUD and authorization integration tests remain SKIPPED until an isolated test database is configured.
- Next: test authenticated media CRUD against a disposable database, add a storage provider if upload is required, connect asset selection to projects/profile, then implement settings and contact with durable rate limiting.

## Site settings follow-up

- Added authenticated settings editing for SEO title/description, HTTPS GitHub and LinkedIn links, project/about visibility and 3D enablement; public homepage consumes these settings. Unknown JSON settings keys are retained during updates.
- Defaults preserve existing behavior when no settings row exists. The editor refuses to save when multiple rows already exist; an existing database-wide singleton constraint is not present, so concurrent writers outside this action may still create duplicates. Theme, contact and broader 3D configuration remain TODO.
- Unit tests cover form parsing and invalid URLs. Database writes, authenticated save, and rendered visibility tests are SKIPPED until an isolated database is available. No production writes or migrations were performed.

## Project list follow-up

- Added authenticated server-side title search, status filter and pagination (10 per page), with stable ordering and separate unfiltered overview count. Added explicit confirmation checked by the server before project deletion.
- Unit tests cover filter normalization and encoded pagination links. The database-backed filtered list, delete authorization/confirmation and authenticated responsive UI remain untested against a separate test database. A direct CLI attempt to import the server-only query was blocked by module resolution; this is not counted as an integration pass. No production records were modified.
- Project image associations, skills relations, edit error feedback and integration testing remain TODO.

## Hero visibility and content inventory

- Reproduced the original missing 3D: browser/OS `prefers-reduced-motion: reduce` made the old Hero disable Canvas and render only `</>`. With `no-preference`, WebGL Canvas rendered; mobile canvas overlapped the CTA. No page errors were observed in the tested Chrome environment. Existing database settings did not disable the model.
- Replaced the placeholder with a workstation fallback, added a real R3F workstation with a code texture and device quality cap, corrected mobile stacking, and retained an accessible reduced-motion/static fallback. Missing/unavailable database now displays a distinct data-unavailable message while the generic Hero can still render. Added 3D preview and validated quality/motion settings to Admin.
- Browser checks with software WebGL: desktop and 375px mobile Canvas rendered; reduced motion and simulated missing WebGL displayed fallback. Missing DATABASE_URL retained Hero. Real-device GPU performance, full Canvas context loss handling, Admin preview/save and authenticated settings writes remain unverified.
- Hero Hallmark render audit: 0 FAIL, 2 REFLEX (44c/79). The final whitespace is intentional around the Canvas artwork and documented in the CSS waiver; the audit cannot evaluate the object bounds inside Canvas. Full-page Hallmark/accessibility audit remains outstanding.
- Read-only production inventory recorded in `docs/CONTENT_INVENTORY.md`. No seed, data writes or migrations performed. Project image and skill associations, case study preview and integration CRUD tests remain TODO.

## Static portfolio and admin navigation

- At the owner's request, removed the interactive 3D Hero and 3D frontend dependencies, and replaced it with a static portfolio layout using existing profile, skills, published projects, experience and education data. Existing database schema and stored model settings remain untouched.
- Admin sidebar is sticky on desktop and becomes a sticky horizontally scrollable menu on mobile.
- Owner will provide real content; no unverified portfolio facts were invented or written to production.
- Existing project/media association, preview, upload, isolated database CRUD tests and UI feedback work remain outstanding.

## Editorial UI completion

- Added local design system skill `.agent/skills/portfolio-ui-design/SKILL.md` defining Vietnamese-first typography (`Be Vietnam Pro`, `Newsreader`, `JetBrains Mono` via `next/font/google`), Tailwind v4 tokens, Pale Sage + Deep Forest Ink + Terracotta Rust palette, spacing rhythm, and responsive rules.
- Redesigned public homepage (`/`), dedicated Case Study page (`/projects/[slug]`), Admin CMS (`/admin`) with collapsible item disclosures and responsive 2-column form grids, and error/loading/setup views.
- Verified with `npm run lint`, `npm run typecheck`, `npm test` (17/17 pass), and `npm run build` (production webpack build pass).

## Stitch Carbon UI alignment & CMS enhancements

- Updated `.agent/skills/portfolio-ui-design/SKILL.md`, `src/app/layout.tsx`, and `src/app/globals.css` to match Stitch project `15923493783826452447` ("Carbon — Enterprise System"): `IBM Plex Sans` + `IBM Plex Mono` (`vietnamese` subset), `#ffffff` / `#f4f4f4` layered surfaces, `#0f62fe` IBM Blue primary actions, `#198038` status indicators, `#da1e28` error tokens, and `#e0e0e0` structural hairlines.
- Built `/projects` archive page with category/role filter tabs, search, sort, and slide-over Case Study preview drawer, plus updated `/projects/[slug]` detail layout and `/` home layout using real PostgreSQL data (no invented placeholder metrics).
- Built `/contact` engagement page and quick contact gateway form wired to `contact_messages` via `submitContact` with Zod validation, honeypot field, and durable PostgreSQL-backed rate limiting.
- Upgraded `/admin` into a persistent Carbon sidebar workspace with `Tổng quan` (Overview), `Dự án CMS` (Carbon table, bulk actions, slide-in CRUD drawer with project skill associations and media quick-pick), `Hồ sơ & Nội dung`, `Tin nhắn liên hệ` (Inquiries inbox), and `Cấu hình`.
- Verified with `npm run lint` (0 errors/warnings), `npm run typecheck`, `npm test` (21/21 pass), and `npm run build`.

## Project image upload follow-up

- Added authenticated, same-origin server upload for project cover images. JPEG/PNG/WebP up to 4 MiB are decoded, size-limited and converted to WebP before upload to a configured Vercel Blob public store; uploaded URLs are recorded in the media library and selected in the project editor. The project must be saved separately.
- Added a project description field to the editor and validation, preserving existing values when the field is omitted. Existing role, dates, skills, demo and repository links remain editable.
- Upload requires BLOB_READ_WRITE_TOKEN and a public Blob store. Blob URLs are public even for draft projects; uploaded files remain in the library if the editor is canceled. Metadata deletion does not delete Blob files. No storage service was provisioned.
- Unit tests exercise image decoding, rejection and description validation. Live upload, authenticated browser interaction and database integration are not verified without configured storage and an isolated database; no production test writes were performed.

## Local project image storage

- At the owner's request, project images are stored under `public/uploads/projects` on a persistent local/server filesystem and served through a read-only route. Upload is explicitly disabled on Vercel because runtime files are ephemeral. Deployment requires committing desired public images and redeploying, or using a persistent server. Database metadata and uploaded files need to be backed up together.
- Authentication, same-origin checks, image decoding and file size restrictions are retained. Production upload/CRUD is untested.

## UI and interface content (12/12/2026)

- Added a full-screen minimum-height Hero with two outlined JavaScript layers, shared spacing and restrained hover/focus states. Missing images use text layouts; empty sections and their Hero CTA are hidden. Removed unsupported availability/status/metric claims.
- Added typed, validated interface content editing, FAQ and section controls under Settings. Migration 0002 adds site_settings.content; not applied to production. Public reads remain compatible with the old schema. See docs/UI_CONTENT.md.
- Preserved the existing uncommitted local image upload work. Production personal data was not modified. Database write/authorization integration remains SKIPPED pending an isolated database; storage work has separate tests.

### UI verification results

- Local lint, typecheck, production build and 31 tests PASS. Migration 0002 was generated only. No database writes or migration were run in this phase.
- Browser: home, project archive, contact and published project detail checked at 320/375/768/1024/1440/1920 px without horizontal overflow. Hero has two outline layers and minimum viewport height. Tests with name-only/full/long/error fixtures confirmed sections hide and long content expands the Hero.
- Hover transform, reduced-motion suppression and keyboard focus verified. CSS zoom 200% checked; native browser zoom was not independently verified. Browser fixture checks use SSR markup with actual compiled CSS, not a live test database.
- Logged-in Admin save, authorization over HTTP and database read/write round-trip remain SKIPPED: no isolated test database configured. Existing menu positioning was retained.
- Source images already present in public/uploads are left untouched and uncommitted. Upload code is preserved separately in commit 6649fd8. UI screenshots are in docs/screenshots.
