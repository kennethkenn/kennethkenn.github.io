# Plan: Visually elevate UI (keep theme, add icons/illustrations)

## Goal
Keep the existing terminal/Mint Coder theme but improve visual appeal by adding inline SVG icons and lightweight generated SVG illustrations, without introducing raster images or animations beyond existing micro-interactions.

## Scope
- Site-wide icon system (inline SVG sprite) used in nav, buttons, section heads, footer.
- Hero abstract SVG illustration (geometric grid/graph motif) behind/right of hero.
- Section accent icons for services, process, engagements, FAQ.
- Decorative dividers/background patterns already present; enhance with subtle SVG shapes.

## Affected files
- `_includes/icons.html` (new) — SVG sprite + helper macro.
- `_includes/head.html` — include sprite once.
- `_layouts/default.html` — inject icons in header/nav/footer.
- `_sass/_base.scss`, `_sass/_home.scss`, `_sass/_chrome.scss` — icon sizing, illustration container, responsive placement.
- Page templates/content (index.md, about.md, projects.md, contacts.md) — add icon classes where needed.
- `assets/illustrations/*.svg` (new) — hero + section illustrations.

## Implementation tasks
1. Create SVG sprite with icons: arrow, github, mail, external, chevron, plus, minus, menu, sun/moon, code, database, layout, rocket.
2. Add `{% include icons.html %}` in default layout near body start; expose usage via `{% include icon name="..." %}`.
3. Replace text arrows (`→`, `+`) in buttons/nav/FAQ with icon includes; keep aria-hidden.
4. Add hero illustration container `.hero-illustration` with an inline SVG (abstract grid + waveform) positioned absolutely on desktop, hidden on mobile to avoid clutter.
5. Add section icons next to `.section-head` headings via `.section-icon` utility.
6. Style icons: `width/height: 1em`, `stroke: currentColor`, `fill: none`, align baseline; ensure no layout shift.
7. Add subtle hover color transition on icons matching links.
8. Validate build with `bundle exec jekyll build` and check no broken includes.

## Risks
- Jekyll include syntax; ensure sprite IDs unique.
- Icon size in mono text; keep consistent 14-16px.
- Avoid overloading mobile; hide large illustrations on small screens.

## Validation
- `bundle exec jekyll build` succeeds.
- Visual check: icons render, hero illustration visible on desktop, no overflow.
- Accessibility: icons `aria-hidden`, focus outlines preserved.

## Open questions
- None; proceed with recommended icon set.