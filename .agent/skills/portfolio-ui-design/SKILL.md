---
name: portfolio-ui-design
description: Editorial Digital Workbench UI design system and implementation guide for the Portfolio & CMS application (Next.js 16 + Tailwind CSS v4).
---

# Portfolio UI Design Skill — Editorial Digital Workbench

## 1. Aesthetic Direction
- **Theme:** Quiet, tactile editorial workbench combining architectural grid precision with warm paper textures.
- **Core Mood:** Confident, legible, unhurried, and engineered for real content (never cluttered with decorative filler).
- **Vietnamese-first Typography:** Every font must support full Vietnamese diacritics cleanly without fallback mismatches.

## 2. Typography (`next/font/google`)
- **Primary Sans (`--font-sans`):** `Be Vietnam Pro` (400, 500, 600, 700, subset `vietnamese`). Used for body copy, navigation, buttons, forms, and admin UI.
- **Editorial Serif (`--font-serif`):** `Newsreader` (400, 500, 600, italic, subset `vietnamese`). Used for hero display title, section headings (`h2`), and editorial accents.
- **Monospace (`--font-mono`):** `JetBrains Mono` (400, 500, subset `vietnamese`). Used for section indices (`01 / DỰ ÁN`), dates, slugs, badges, and overview metrics.

## 3. Color Palette & Tokens
- **Canvas (`--bg-canvas`):** `#edf1ea` — warm pale sage paper.
- **Elevated Surface (`--bg-surface`):** `#f7f9f5` — crisp card and form container paper.
- **Subtle Fill (`--bg-subtle`):** `#dfe6db` — pill backgrounds, image frames, muted callouts.
- **Primary Ink (`--ink-primary`):** `#132420` — deep forest charcoal (high contrast ≥ 12:1 on canvas).
- **Secondary Ink (`--ink-secondary`):** `#3e524a` — body paragraphs and supporting copy.
- **Muted Ink (`--ink-muted`):** `#5a6e65` — metadata, timestamps, labels (≥ 4.5:1 contrast).
- **Terracotta Accent (`--accent`):** `#b24c32` — focal markers, active states, focus rings, editorial highlights.
- **Accent Soft (`--accent-soft`):** `#f5e6e0` — tinted badges and subtle callout backgrounds.
- **Hairline Borders:** `--border-subtle: rgba(19, 36, 32, 0.12)` and `--border-strong: rgba(19, 36, 32, 0.24)`.

## 4. Layout & Component Craft
- **Header:** Sticky translucent bar (`backdrop-filter: blur(14px)`), max-width `1320px`, crisp hairline divider, balanced brand wordmark + navigation links.
- **Hero:** Asymmetric 12-column grid (7 cols editorial copy / 5 cols framed portrait or architectural monogram card), clear vertical rhythm, primary dark button + secondary bordered/text action.
- **Projects:** Elevated surface cards (`1px solid var(--border-subtle)`), `16/10` cover image with gentle `scale(1.03)` hover, featured badge when applicable, clear summary and arrow link.
- **Skills:** Grouped by `category` into structured cards with clean monospace headers and tactile skill pills.
- **Timeline (Experience & Education):** Left architectural timeline rail with circular terracotta/ink markers, monospace period labels, and clear role/organization hierarchy.
- **Case Study (`/projects/[slug]`):** Dedicated editorial article layout (`max-width: 960px` header + `68ch` reading column), structured metadata strip, cover frame, and action links.
- **Admin CMS (`/admin`):** Sticky left navigation rail on desktop + horizontally scrollable pill bar on mobile; elevated surface cards per section; collapsible `<details>` item cards so long lists stay scannable; 2-column responsive form grids; explicit danger styling for delete confirmations.

## 5. Motion, States & Accessibility
- Subtle `180ms–260ms cubic-bezier(0.22, 1, 0.36, 1)` transitions for hover lift, border shifts, and arrow nudges.
- Always honor `@media (prefers-reduced-motion: reduce)`.
- Visible `3px solid var(--accent)` focus rings on all interactive elements.
- Responsive verification required at Desktop (`1440px`) and Mobile (`375px`) with zero horizontal overflow.
