# haby.dev roadmap

The first release should help an operator understand a manifest, deploy a small application and verify its configuration. A developer should be able to run a component locally without needing operator access.

Website milestones run independently of the Haby product roadmap. The product maintainer confirms public behavior and release scope. A site coordinator tracks work here, assigns an author and arranges an independent walkthrough for each user-facing workflow. Product changes stay in [Haby](https://github.com/hamstix/haby).

## W0 — Reproducible foundation

- [x] Build an English Markdown site with Hugo Extended, Docsy, navigation and a local search index.
- [x] Render a pinned upstream manifest on the homepage and in a guided walkthrough.
- [x] Provide a local preview, a contribution guide and checks for broken local links.
- [ ] Run the same checks from a clean Linux checkout on pull requests and main. Confirm that a broken link fails the build.

## W1 — First usable documentation

- [ ] Publish a tested single-instance alpha installation guide with prerequisites, access setup and cleanup.
- [ ] Walk through one deployable application from import to Plan, Commit, execution and Applied. Explain how to inspect a failed deployment.
- [ ] Show configuration delivery to a running component and a local developer pull. Explain file replacement, access boundaries and credential handling.
- [ ] Review navigation, visual identity, search, keyboard access, mobile layouts and both color modes.
- [ ] Confirm licensing for original articles and artwork before public launch.

Exit when a new reader can complete the installation and first deployment from a clean environment using only the published instructions. Record the tested Haby version.

## W2 — Publish haby.dev

- [ ] Set up isolated branch previews and automatic publication of successful main builds. Evaluate Cloudflare Pages first.
- [ ] Verify custom domain, HTTPS, canonical links, sitemap, 404 handling and rollback to the previous successful build.
- [ ] Check the production URL on desktop and mobile. Document who owns deployment and DNS.

## W3 — Operator tasks and reference

- [ ] Cover adoption, resource import, references and exports, parameters, profiles, updates and troubleshooting. Separate shipped capabilities from proposals.
- [ ] Add provider authoring guidance and validate a public adapter example against the selected release.
- [ ] Pin one upstream release or commit for schemas, examples and CLI reference. Automate extraction and drift checks. Fail on missing inputs.
- [ ] Compare built-in search with Pagefind on real reader queries before adding a search dependency.

## W4 — Publishing and localization

- [ ] Add a Markdown blog and release notes when the first articles are ready.
- [ ] Introduce Russian translations with English source revision tracking and a visible fallback for missing pages.
- [ ] Introduce version selection when multiple supported releases require different instructions. Preserve stable links and redirects.
