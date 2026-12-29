# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

BPS (Badan Pusat Statistik) survey questionnaire designers, statisticians, and software engineers who author, configure, test, and debug complex statistical survey templates, questionnaire components, and validation rules.

## Product Purpose

Provide a specialized, high-velocity developer and power-user studio for authoring, editing, inspecting, simulating, and validating Fasih survey templates. Success means questionnaire creators can design component trees, configure field properties, test complex validation rules, emulate multi-version form engine behaviors, and verify templates seamlessly without portal friction.

## Positioning

A developer-focused power-user studio offering visual component building, split-pane engine emulation (Form Engine v1 and v2), deep component hierarchy tree navigation, Monaco code editing for JSON/validation logic, and offline-friendly local caching alongside BPS Fasih server sync—capabilities not available in standard survey administrative portals.

## Operating Context

Statistical survey and census instrument authoring workflows at BPS. Interacts with hierarchical component structures (Sections, Groups, Nested Repeaters, diverse Question Inputs), JSON template schemas, test function validation logic, assignment payloads, and BPS Fasih backend API endpoints.

## Capabilities and Constraints

- Visual Question Builder & Canvas: Palette of layout, input, option, and media components with nested tree support.
- Split-Pane Live Emulation: View modes for pure builder, split view, and live form engine preview.
- Multi-Engine Emulation: Support for both Form Engine v1 and Form Engine v2 runtimes and version switching.
- High-Density Property Editor: Detailed field configuration, dataKey management, and component metadata editing.
- Monaco Editor Integration: Direct JSON inspection and validation test function scripting.
- Template Comparison & Versioning: Diffing template versions and tracking changes.
- Assignment & Principal Debugging: Testing questionnaires against real assignment payloads and principal data.
- BPS Fasih API Integration: SSO/Bearer token authentication with server sync and template compile endpoints.
- Technical Stack: React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, Monaco Editor, Lucide React, IndexedDB (`idb-keyval`).

## Brand Commitments

- Name: Fasih Form Studio (Fasih Form Template Editor)
- Voice & Tone: Precise, technical, developer-centric, reliable.
- Theme: First-class dark and light modes with high-density utility styling.

## Evidence on Hand

- Complete frontend implementation in `apps/web/src/`
- API documentation, release endpoints, and payload examples in `request-fasih-form.md`
- Core domain model and tree traversal algorithms in `packages/shared/` and `apps/web/src/lib/`

## Product Principles

1. **Speed & Local Autonomy**: Authoring and testing are snappy and locally persistent; network calls to BPS servers never freeze the editing workflow.
2. **Faithful Emulation**: The preview runtime faithfully replicates actual BPS Form Engine behavior (v1 & v2) so templates behave identically in production.
3. **High-Density Utility**: Information density, clear visual hierarchy, and keyboard navigability take precedence over generic whitespace.
4. **Visual & Code Fluidity**: Visual tree manipulation and direct JSON/code editing exist as complementary, synchronized ways to build templates.

## Accessibility & Inclusion

- Robust dark and light themes with WCAG-compliant contrast for long editing sessions.
- Keyboard-accessible dialogs, tree navigation, and focused input states across dense toolbars and panels.
