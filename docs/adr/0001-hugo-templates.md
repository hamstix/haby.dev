# ADR-001 — Own the Hugo templates for haby.dev

**Accepted · TA-1**
Implementation starts in [#2](https://github.com/hamstix/haby.dev/issues/2).

## Context

Docsy provided a working starting point for navigation, search and article layouts. The approved Haby designs now define the header, both homepages, the article and tutorial layouts, the mobile menu and how readers move between them. Keeping Docsy would require maintaining overrides across these same surfaces and tracking the theme's markup and dependencies.

## Decision

- Keep Hugo, English Markdown and static output. Maintain layouts, partials and shortcodes directly in this repository. Use Hugo sections, page weights, heading outlines and syntax highlighting. Derive navigation from the content tree.
- Replace Docsy and its Bootstrap and Font Awesome assets with native CSS, CSS custom properties, local SVGs and small browser scripts. Remove the Sass build step. Keep fonts, images, scripts and styles on the site with their licenses. Reading and following links must work without JavaScript.
- Keep the approved B3 homepage, documentation home A, the shared D1 documentation layout and IA-1 navigation. Keep existing URLs, edit links, heading anchors and the single pinned manifest. Preserve a clear route to articles during the transition.
- Retain the Hugo-generated local search index with relevance ranking in [#6](https://github.com/hamstix/haby.dev/issues/6). The header loads the index when a reader opens search. Serve all runtime assets locally.
- Retain the locked install, Linux checks on PRs and main, internal link checks, broken-link control and dependency review. The npm package name `hugo-extended` identifies the Hugo installer. Removing the theme does not require replacing the installer.

## Consequences

The site team owns accessible navigation, focus handling, responsive layouts, code presentation, search and regression tests. Authors can add ordinary pages through Markdown and front matter without editing a menu registry. Avoid a separate theme distribution, a client application framework or a new content format.

Accept the cutover only when the existing reading path works in a clean build without theme packages, external runtime requests or placeholder pages. Verify the complete designs and search again at [W1a acceptance](https://github.com/hamstix/haby.dev/issues/7).

## One documentation layout ([#21](https://github.com/hamstix/haby.dev/issues/21))

**Accepted after W1a.** This decision supersedes the separate D2 tutorial layout in [#5](https://github.com/hamstix/haby.dev/issues/5). Switching layouts hid the navigation tree and moved the reading column when readers followed a tutorial link into the reference. Separately centering the documentation home and adding a scrollbar only on long pages also moved common landmarks.

- Use the same D1 shell for the documentation home, section indexes, tutorials, tasks and reference articles. Keep the header, navigation tree, reading column and footer aligned across routes. A missing outline must not recenter the article. Home A can use the outline space for its artwork and cards while preserving the content start.
- Keep tutorial steps, diagrams, exercises and interactive examples in the article. Place the manifest explorer immediately after the explanation in the comparison step. Use the shared outline for step navigation and the same mobile controls as other articles.
- Verify stability during navigation as well as after load. Compare short and long pages, mobile panel initialization, font loading, deep links and browser history. Preserve keyboard access, normal scrolling and reading without scripts.

## Search follow-up (#6)

The native browser search ranks exact page titles highest, then title words, prefixes and matching article terms. It keeps technical identifiers together, requires each query term to match, and covers the real documentation corpus. Control+K or Command+K opens search. Escape restores the previous focus. Ordinary links and the generated tree work without JavaScript.

The comparison used the same Hugo titles and article text for the native index and [Pagefind 1.6.0](https://pagefind.app/docs/api/). It covered the 9 published documents and a separate 210-entry private fixture built from current articles, IA-1 titles and topic descriptions. The fixture approximates the future navigation breadth. Reevaluate with full article bodies as the reference grows.

| Measure | Native index | Pagefind |
| --- | ---: | ---: |
| Search script at startup | 3,855 B | 2,644 B |
| Index data on opening, published / fixture | 9,615 / 53,768 B | 90,156 / 90,156 B |
| Additional data per cold query, published / fixture | 0 / 0 B | 64,964–68,742 / 73,341–77,993 B |
| Gzip-estimated index data on opening, published / fixture | 3,030 / 9,938 B | 25,820 / 25,820 B |
| Additional index build, published / fixture | Included in Hugo | 18 / 67 ms |

Measurements used a fresh Edge context per query over local uncompressed HTTP and excluded shared page assets. Gzip values estimate compression per resource. Pagefind fetched data for the first ten results. Both engines ranked Binding and the first manifest first on the published corpus. The native index ranked `configurationSlot` and `resourceRef` with Binding second, while Pagefind placed Binding first. On the fixture, exact Binding ranked first with the native index and fifth with Pagefind. `bind` ranked Binding third and fifth respectively. A broad `configuration` query had multiple plausible intents, and the fixture returned relevant articles before the existing developer guide. Both engines returned no results for an impossible term. Keyboard opening and Escape focus restoration passed with the same interaction shell.

The site retains its existing dependency set and one search implementation. Recheck relevance and download cost when W1b and W3 add complete articles and generated contract reference.
