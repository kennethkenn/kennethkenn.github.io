# Kenneth's Portfolio - The Mint Coder

A portfolio and journal built with Jekyll, designed as a working terminal: graphite and phosphor green, mono-led type, hard rules, and data laid out like an engineering notebook. The site is mobile-first: bottom tabs on phones, a top bar on tablets, and a persistent rail on desktop.

## Features

- **Terminal design system** - Spline Sans Mono for display, navigation, metadata, and code; Schibsted Grotesk for long-form reading. All fonts are self-hosted from `assets/fonts`.
- **Dark by default, light when asked** - a graphite "phosphor" palette with a daylight-paper alternative, persisted in `localStorage`.
- **Context-adapted navigation** - fixed bottom tabs below 768px, a horizontal top bar on tablets, and a left rail at 1024px and up. Icons reinforce the mobile and tablet tabs.
- **Visual home folio** - a terminal hero with a build preview, image-led work cards, an icon service grid, short process steps, engagement cards, and a collapsible FAQ.
- **Project archive** - live search styled as a `grep` command, with image cards and compact tech tags.
- **Journal** - sticky topic filters and a live result count without a reload.
- **Contact** - the form comes first on mobile, with async feedback, honeypot spam protection, and one-click email copying.
- **Article layout** - mono headings, a readable prose measure, styled tables and blockquotes, and copy buttons on code blocks.
- **Accessibility** - skip link, visible focus rings, 44px touch targets, ARIA state on navigation and filters, and reduced-motion support.
- **SEO** - meta descriptions, Open Graph, Twitter Cards, JSON-LD structured data, and a generated social image.

## Tech Stack

- **Jekyll** - static site generation, collections, and data files
- **SCSS** - modular partials and CSS custom properties
- **Vanilla JavaScript** - no runtime dependencies

## Design System

### Palette

| Token | Light | Dark |
| ----- | ----------- | ----------- |
| Canvas | `#F5F7F1` | `#070A08` |
| Panel | `#FFFFFF` | `#0D130F` |
| Ink | `#0A120D` | `#E9F3EC` |
| Muted | `#5F7167` | `#7E9285` |
| Signal | `#067A4A` | `#5DF2A6` |

The light theme is a daylight terminal, not a separate design. Both themes share the same tokens, rules, and layout in `_sass/_base.scss`.

### Typography

- **Display, interface, metadata** - Spline Sans Mono (OFL)
- **Long-form body copy** - Schibsted Grotesk (OFL)
- **Code** - Spline Sans Mono

Fonts are self-hosted as `woff2` in `assets/fonts` and declared in `_sass/_fonts.scss`, so there are no third-party font requests at runtime.

### Layout language

- Mobile-first CSS: base styles target 320-430px phones, then layer up at 768px and 1024px
- Bottom tab navigation on phones; the same links become a top bar on tablets and a numbered rail on desktop
- Hairline rules, a dotted technical grid on page heroes, square corners, and a single signal color
- Numbered work records, `##` section markers, and `//` metadata labels instead of cards and boxes
- The bracket-and-leaf mark is inlined from `_includes/mark.html` so its colors follow the theme tokens

## Project Structure

```
kennethkenn.github.io/
├── _includes/
│   ├── head.html
│   ├── header.html
│   ├── footer.html
│   ├── mark.html          # Inline brand mark, themed with CSS tokens
│   └── structured-data.html
├── _layouts/
│   ├── default.html
│   └── post.html
├── _sass/
│   ├── _fonts.scss       # Self-hosted @font-face declarations
│   ├── _base.scss        # Tokens, reset, typography, motion
│   ├── _chrome.scss      # Mobile tabs, desktop rail, page heroes, footer
│   ├── _home.scss        # Hero, work records, services, process, engagements, FAQ, CTA
│   ├── _pages.scss       # Work archive, journal, about, contact, 404
│   ├── _post.scss        # Article typography and code blocks
│   ├── _visual.scss      # Image cards, icon grids, and compact visual modules
│   └── _desktop.scss     # Larger desktop reading scale and label legibility
├── _data/
│   ├── projects.yml
│   └── blog_topics.yml
├── _posts/               # Journal entries
├── assets/
│   ├── css/main.scss
│   ├── js/main.js        # Filters, search, copy buttons
│   ├── js/dark-mode.js   # Theme toggle and persistence
│   ├── js/form-handler.js
│   └── images/
├── _config.yml
├── index.md
├── projects.md
├── about.md
├── blog.md
├── contacts.md
└── 404.md
```

## Running Locally

### Prerequisites

- Ruby 2.5+
- Jekyll 4.0+
- Bundler

```bash
bundle install
bundle exec jekyll serve
```

Visit `http://localhost:4000`.

### Production build

```bash
bundle exec jekyll build
```

The generated site is written to `_site/`.

## Customization

### Site details

Edit `_config.yml` for the title, email, description, and canonical URL.

### Projects

Add entries to `_data/projects.yml`:

```yaml
- title: Project Name
  description: Project description
  tech: Technology stack
  github: https://github.com/...
  demo: https://example.com
  image: /assets/images/projects/cover.webp
```

Featured projects appear as text-only numbered records on the home page. The full archive uses a compact thumbnail, description, stack tags, and links.

### Journal topics

Edit `_data/blog_topics.yml` to change the filter chips. Each topic maps a slug and label to post categories:

```yaml
- slug: systems
  label: Systems
  categories: [systems, linux, cpp]
```

### Theme tokens

All colors, type stacks, spacing, navigation heights, easing curves, and layout widths live at the top of `_sass/_base.scss`. Override the custom properties there rather than adding page-specific colors.

### Motion

There is no entrance choreography; the page settles immediately and `prefers-reduced-motion` removes the remaining transitions. `assets/js/main.js` handles journal filters, project search, email copying, and code-block copy buttons. Navigation is CSS-only, so the site remains usable without JavaScript.

## License

Open source under the [MIT License](LICENSE).

## Contact

Kenneth - [kenneth@themintcoder.org](mailto:kenneth@themintcoder.org)

Repository: [github.com/kennethkenn/kennethkenn.github.io](https://github.com/kennethkenn/kennethkenn.github.io)
