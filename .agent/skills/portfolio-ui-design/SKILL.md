---
name: portfolio-ui-design
description: Carbon Enterprise System ("Productive Clarity") UI design system aligned with the Stitch project (15923493783826452447) for the Portfolio & Admin CMS (Next.js 16 + Tailwind CSS v4).
---

# Portfolio UI Design Skill — Carbon Technical System

## 1. Aesthetic Direction & North Star
- **North Star:** *"Productive Clarity"* — clean, systematic, high-contrast Swiss-grid architecture built around real engineering artifacts and CMS clarity.
- **Rules:** Follow an 8px spacing rhythm strictly, never invent fake placeholder metrics, keep borders subtle (`#e0e0e0`), use surface tone shifts (`#ffffff` vs `#f4f4f4`) for hierarchy instead of heavy drop shadows, and reserve primary `#0f62fe` strictly for interactive actions, active states, and key labels.

## 2. Typography (`next/font/google`)
- **Primary Sans (`--font-sans`):** `IBM Plex Sans` (`300`, `400`, `500`, `600`, `700`, subsets `["latin", "vietnamese"]`).
  - Use weight contrast (`font-light` paired with `font-semibold`) inside display headings for editorial technical polish.
- **Technical Monospace (`--font-mono`):** `IBM Plex Mono` (`400`, `500`, `600`, subsets `["latin", "vietnamese"]`).
  - Used for section eyebrows (`01 / HỒ SƠ`, `02 / NĂNG LỰC`), category codes (`CAT_01`), slugs, dates, KPI labels, and status telemetry.

## 3. Color Palette & Tokens (Stitch Design Theme)
- **Primary Surface (`--surface` / `--background`):** `#ffffff`
- **Surface Container / Low (`--surface-container` / `--surface-container-low`):** `#f4f4f4`
- **Surface Container High (`--surface-container-high`):** `#e0e0e0`
- **Surface Container Highest (`--surface-container-highest`):** `#c6c6c6`
- **Primary Accent (`--primary`):** `#0f62fe` (hover `#0043ce`, soft container `#d0e2ff`, text on primary `#ffffff`, text on container `#161616`)
- **Tertiary / Online / Success (`--tertiary`):** `#198038` (container `#a7f0ba`, text on container `#044317`)
- **Error / Danger (`--error`):** `#da1e28` (container `#fff1f1`, text on container `#750e13`)
- **Ink Hierarchy:** `#161616` (`--on-surface`), `#525252` (`--on-surface-variant`), `#6f6f6f` (`--secondary`)
- **Borders:** `#e0e0e0` (`--outline-variant`), `#8d8d8d` (`--outline`)
- **Roundness:** Sharp architectural corners (`2px` default, `4px` lg, `8px` xl).

## 4. Screen & Route Architecture
- **Public Header & Footer:** Fixed translucent header (`h-16 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]`) with active pill highlight (`bg-primary-container text-on-primary-container font-semibold`), linking `/` (Trang chủ), `/projects` (Dự án), `/contact` (Liên hệ), `/admin` (Quản trị).
- **Home (`/`):** Top status strip → Hero with dual CTAs + 4-col `gap-px` real KPI ribbon → `01` Profile & Career Timeline (`lg:col-span-5` / `lg:col-span-7` on `#f4f4f4`) → `02` Structured Toolchain 4-col skill category grid → `03` Featured Projects alternating 12-col split cards → `04` Transmission Gateway quick contact section.
- **Projects Archive (`/projects`):** Top technical strip with real metrics → Filter tabs + search + sort → 3-col project grid with Slide-over Case Study preview drawer + link to full `/projects/[slug]` route.
- **Contact (`/contact`):** Top `4px` `#0f62fe` accent bar → 5/7 split with Availability/Direct Telemetry/Networks cards on the left and Project Proposal & Inquiry form on the right → Operational FAQ accordion.
- **Admin CMS (`/admin`):** Persistent left sidebar (`w-64` on desktop, sticky top horizontal nav on mobile) + fixed top status header → Tabbed views: `Overview` (real KPIs + top projects table + recent inquiries), `Projects CMS` (Carbon table + bulk actions + Slide-in right CRUD drawer), `Content` (Profile, Skills, Experience, Education, Media), `Inquiries` (`contact_messages`), and `Configuration` (`site_settings`).
