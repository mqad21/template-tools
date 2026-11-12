---
version: alpha
name: Obsidian Engineering Console
description: High-contrast dark IDE workbench for BPS FASIH form templates, validation expressions, and live survey preview.
dial: ENERGY 1 / RHYTHM 2 / MOTION 1
colors:
  canvas: "#0B0E12"
  surface: "#12171E"
  inset: "#181F29"
  border: "#26303D"
  border-control: "#677C96"
  primary: "#ECF1F6"
  secondary: "#9AA8B8"
  tertiary: "#14B8A6"
  tertiary-hover: "#2DD4BF"
  tertiary-ink: "#041E1B"
  neutral: "#0B0E12"
  success: "#4ADE80"
  success-bg: "#0F291E"
  warning: "#FBBF24"
  warning-bg: "#2B1F0B"
  danger: "#F87171"
  danger-bg: "#2E1416"
  danger-fill: "#B91C1C"
  info: "#38BDF8"
  info-bg: "#0F2536"
typography:
  h1:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  h2:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-md:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  mono-code:
    fontFamily: "ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
spacing:
  sm: "8px"
  md: "12px"
  lg: "20px"
components:
  canvas-shell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    padding: "{spacing.md}"
  panel-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  input-field:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  divider-hairline:
    backgroundColor: "{colors.border}"
    textColor: "{colors.secondary}"
  control-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.border-control}"
    rounded: "{rounded.md}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.tertiary-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.tertiary-ink}"
  button-secondary:
    backgroundColor: "{colors.inset}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-danger:
    backgroundColor: "{colors.danger-fill}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  badge-success:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge-warning:
    backgroundColor: "{colors.warning-bg}"
    textColor: "{colors.warning}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge-danger:
    backgroundColor: "{colors.danger-bg}"
    textColor: "{colors.danger}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge-info:
    backgroundColor: "{colors.info-bg}"
    textColor: "{colors.info}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
---

## Overview

Design Read: Engineering workbench and live form inspector for BPS FASIH questionnaire developers, rendered in an Obsidian Engineering Console style (crisp obsidian surfaces, hairline borders, high-contrast slate typography, survey-teal accent matching the project favicon), dial ENERGY 1 / RHYTHM 2 / MOTION 1.

Identity Motif: Hairline `1px` pane dividers (`#26303D`), tabular component identifiers (`dataKey` in monospace), and a single Survey Teal (`#14B8A6`) active-focus cue separating interactive workbench chrome from the light paper questionnaire canvas inside the live preview frame.

## Colors

- **Core Palette (R-29):** Neutral obsidian ground (`#0B0E12`), panel surface (`#12171E`), inset well (`#181F29`), crisp text (`#ECF1F6` / `#9AA8B8`), and one deliberate accent (`#14B8A6` teal, `#2DD4BF` on hover/focus).
- **Dark Default Rationale (R-21):** This is a developer IDE for inspecting JSON schemas, writing JavaScript validation rules, and debugging form logic alongside a bright light-mode questionnaire iframe. A dark console shell reduces glare during long editing sessions and gives unambiguous figure-ground separation around the white survey viewport.
- **WCAG AA & Non-Text Contrast (R-25):** All body and muted labels (`#ECF1F6` 15.83:1, `#9AA8B8` 7.43:1 on `#12171E`) exceed 4.5:1. Interactive control boundaries (`#677C96` 3.87:1 on `#181F29`, 4.20:1 on `#12171E`) and focus rings (`#2DD4BF` 8.90:1) exceed 3.0:1.
- **Semantic Status Colors:** Emerald (`#4ADE80` on `#0F291E`), Amber (`#FBBF24` on `#2B1F0B`), Crimson (`#F87171` on `#2E1416`), and Sky (`#38BDF8` on `#0F2536`) appear only on real sync, validation, or diff states paired with explicit text labels.
- **Zero Slop Gradients or Glows (R-01, R-13):** No blue-purple gradients, no ambient blur orbs, no glowing borders.

## Typography

- **Reason (R-06):** Native system sans (`system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`) ensures crisp control legibility and zero render-blocking font downloads (R-40). Monospace (`ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace`) is used strictly for `dataKey` identifiers, JSON, and JavaScript expressions, never as decorative display headings. Minimum control/metadata font size is `12px` (`0.75rem`), avoiding unreadable micro-labels.

## Layout

- **RHYTHM 2 (Consistent IDE Shell with Purposeful Pane Rhythm, R-05, C-3):**
  - Single-row compact top bar (`header`) holding brand + template switcher on the left and primary actions (`Sync`, `Assignment`, `Tools`) on the right, collapsing cleanly below `1024px` without wrapping or clipping.
  - Non-blocking three-pane split workspace on desktop: Component Explorer (left), Inspector & JSON Workbench (center, collapsible), and Live Preview (right). Inspecting properties or editing JSON never obscures Live Preview unless the user explicitly toggles full-width Editor mode.
  - No status footer bar and no floating action buttons covering the canvas; Save Form lives directly in the Preview toolbar.
- **Responsive Reflow (R-03):**
  - Desktop (`>= 1024px`): Side-by-side Explorer, Editor/Inspector, and Live Preview with draggable dividers.
  - Tablet (`640px-1023px`): Compact header + workspace switcher (`Explorer`, `Editor`, `Preview`, or `Editor + Preview` split).
  - Mobile (`< 640px`): Single-pane switcher (`Explorer`, `Editor`, `Preview`) with `44px` minimum tap targets and zero horizontal overflow.

## Elevation & Depth

- **Flat Ground Plane (R-12, R-10):** Explorer, Editor, and Preview sit flat on `#0B0E12` separated by crisp `1px` borders (`#26303D`). Shadows (`0 16px 40px rgba(0, 0, 0, 0.45)`) are reserved strictly for modal dialogs and floating menus. Zero `backdrop-blur` glassmorphism across panes.

## Shapes

- **Intentional Radii (R-11):** `4px` (`rounded`) for buttons, inputs, tree items, and tabs; `6px` (`rounded-md`) for panels, preview viewport, and dialogs; `2px` (`rounded-sm`) for inline key/severity tags. No pill-shaped everything (`rounded-full` excluded from buttons, inputs, and cards).

## Components

- **Primary CTA (`button-primary`):** Solid Survey Teal (`#14B8A6`) with deep ink (`#041E1B`) reserved for primary actions (`Sync`, `Save`, `Load Data`). Secondary buttons use `#181F29` with `#677C96` control borders.
- **Accessible Controls (R-32, R-39):** Global `cursor: pointer` on enabled interactive elements, `cursor: not-allowed` on disabled controls, high-contrast `:focus-visible` ring (`2px solid #2DD4BF`), `Escape`-closable dialogs with focus traps, visible `<label>` on every field, and `@media (prefers-reduced-motion: reduce)` compliance.
- **Icons (R-04):** Minimal functional icons only where spatial meaning helps (tree chevron, refresh, mobile/desktop, close, eye/copy). No emoji flags, no decorative arrows on buttons, no pulsing status dots.

## Do's and Don'ts

- Do keep every displayed metric, template version, and diff count grounded in real store/API state (R-17, R-38).
- Do keep `postMessage` (`FFS_SYNC`), SSO OAuth (`?code=&state=`), Vite/Vercel proxy routes, and FasihForm engine hooks intact.
- Don't insert em dash characters anywhere in UI copy (R-02).
- Don't use fake placeholder data (`John Doe`, `johndoe`) or infinite `animate-pulse` / `animate-ping` loops (R-19, R-23, R-38).
