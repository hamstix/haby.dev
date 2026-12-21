# ADR-001 — Own the Hugo templates for haby.dev

**Accepted · TA-1**
Implementation starts in [#2](https://github.com/hamstix/haby.dev/issues/2).

## Context

Docsy provided a working starting point for navigation, search and article layouts. The approved Haby designs now define the header, both homepages, the article and tutorial layouts, the mobile menu and how readers move between them. Keeping Docsy would require maintaining overrides across these same surfaces and tracking the theme's markup and dependencies.

## Decision

- Keep Hugo, English Markdown and static output. Maintain layouts, partials and shortcodes directly in this repository. Use Hugo sections, page weights, heading outlines and syntax highlighting. Derive navigation from the content tree.
- Replace Docsy and its Bootstrap and Font Awesome assets with native CSS, CSS custom properties, local SVGs and small browser scripts. Remove the Sass build step. Keep fonts, images, scripts and styles on the site with their licenses. Reading and following links must work without JavaScript.
- Keep the approved B3 homepage, documentation home A, D1 technical pages, D2 tutorials and IA-1 navigation. Keep existing URLs, edit links, heading anchors and the single pinned manifest. Preserve a clear route to articles during the transition.
- Choose search separately in [#6](https://github.com/hamstix/haby.dev/issues/6). Compare a Hugo-generated local index with a static search tool on real queries. Evaluate result relevance, initial and search-time downloads, keyboard use and build complexity. Ship the simplest option that works. Serve all runtime assets locally.
- Retain the locked install, Linux checks on PRs and main, internal link checks, broken-link control and dependency review. The npm package name `hugo-extended` identifies the Hugo installer. Removing the theme does not require replacing the installer.

## Consequences

The site team owns accessible navigation, focus handling, responsive layouts, code presentation, search and regression tests. Authors can add ordinary pages through Markdown and front matter without editing a menu registry. Avoid a separate theme distribution, a client application framework or a new content format.

Accept the cutover only when the existing reading path works in a clean build without theme packages, external runtime requests or placeholder pages. Verify the complete designs and search again at [W1a acceptance](https://github.com/hamstix/haby.dev/issues/7).
