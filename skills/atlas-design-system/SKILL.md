---
name: atlas-design-system
description: "Atlas, the ASYST (PT. Aero Systems Indonesia) design system. Use for frontend UI work (React/Next.js/Vite pages, components, forms, dashboards, mockups) when the user mentions Atlas, ASYST, Aero Systems, or wants UI in the project's brand style."
---

# Atlas

Components and tokens live in this skill's `assets/atlas/`, copied into the project (no Atlas package, no fetch from another repo). Never restyle a copied component, never add another UI library (shadcn, MUI, ...), never invent an Atlas rule. Spec: `references/design.md`.

## Setup (once per project, from the root; skip what exists)

Needs React, TypeScript, Tailwind v4, Next.js (App Router) or Vite.

1. Copy `assets/atlas/` to `src/atlas/`.
2. `npm install @radix-ui/react-dropdown-menu @radix-ui/react-popover @radix-ui/react-toast @radix-ui/react-tooltip clsx tailwind-merge`.
3. Global CSS, this order: `@import "./atlas/styles/atlas.css";` then `@import "tailwindcss";` (fix the path to `src/atlas`).
4. Fonts `Inter` and `Manrope` via a Google Fonts `<link>` (not `next/font`, it renames families).
5. Dark theme: `data-theme="dark"` on `<html>`.

## Build

1. Read `src/atlas/index.ts`, then the component file you use: the authority on props and values. Do not guess props.
2. Import from `src/atlas` (`@/atlas` if the project has that alias). No raw `<button>`, `<input>`, `<textarea>`, `<select>`. Icon props take icon components (`leadingIcon={Plus}`); lucide-react works if the project installs it. `<Toaster>` for `useToast()`, `TooltipProvider` for tooltips. Next.js event handlers need `"use client"`.
   - Link as button: `<Link className={buttonClasses({ variant: "secondary" })}>`.
   - Toggles, tabs, filters, removable tags: `Chip`. Labels: `label`/`helperText`/`error` props. Hints: `Tooltip`, not `title=`. Loading: `Spinner`/`Progress`. Dates: `DatePicker`. Files: `Uploader` with a real `onUpload`, never `demo`.
3. Everything else: tokens as CSS variables from `styles/*.css`: semantic first (`var(--text-primary)`, `var(--surface-danger-weak)`), then primitives (`var(--primary500)`), `[font:var(--bodySm)]`, `--spacing*`, `--level1..4`. Never hex, `rgb()` or Tailwind palette colors. Values: `references/foundations.md`.

## Gaps

- Component exists in `index.ts`: use it.
- Layout (grids, cards, tables, empty states): plain elements and tokens.
- Missing interactive component (Modal, Stepper: no design yet) or brand choice: smallest accessible version / closest token, listed under "Needs UI/UX decision".
- Data-viz hex with no token: mark the line `atlas-ignore`.
- Token changes: edit `references/design.md`, run `scripts/sync-semantic.mjs`.

## Done

1. `node <this skill's folder>/scripts/check.mjs` from the project root until `OK`.
2. By hand: one Brand Primary button per view, no `href="#"`, visible focus, every prop exists in the component.
3. Final message: check passed, what you could not satisfy and why, "Needs UI/UX decision" items.
