# haby.dev roadmap

Help teams declare what an application needs, deploy it across environments and maintain each installation. The same model should make sense for an internal service, a SaaS application and software delivered to customers.

**Status** — W1a is complete. The [D1 follow-up](https://github.com/hamstix/haby.dev/issues/21) is complete. W1b is in progress. Publication requires separate approval. See [TA-1](docs/adr/0001-hugo-templates.md) for the template and local search decisions. [Site issues](https://github.com/hamstix/haby.dev/issues) track individual changes.

## Decisions for the site

- Build static English and Russian pages from Markdown in Git using Hugo and repository-owned templates. Use plain CSS and JavaScript with local fonts, icons and visual assets. Keep examples neutral and exclude private infrastructure, credentials and internal runbooks.
- Use the approved dark B3 homepage with the A2 mark, A0 mascot, Manrope and JetBrains Mono. Lead with “Declare what your app needs.” Show one application in two environments and explain Hamster Habitat in “Why Haby?”.
- Use design A for the documentation home. The reading mascot and first manifest lead into six reader goals, a four-step deployment path and quick reference links. Keep search in the header.
- Use one D1 layout throughout documentation. Keep tutorial steps and interactive examples inside the article. Keep the current branch visible, highlight the article and separate the article outline from site navigation on desktop and mobile.
- Follow IA-1. The docs home is level zero. Use up to four levels by default, with anchors for fields, methods and flags. Give each topic one canonical location. Preserve existing links when regrouping content.

| Section | Reader goal |
| --- | --- |
| Get started | Evaluate Haby, check prerequisites and complete a first run |
| Concepts | Understand the application model, lifecycle, configuration and security boundaries |
| Tutorials | Learn through guided examples, using Orders when verified |
| Tasks | Perform a specific operation or troubleshoot a symptom |
| Extend Haby | Build providers, integrate applications and automate workflows |
| Reference | Look up declarations, CLI groups, gRPC methods, runtime settings and diagnostics |

[Haby](https://github.com/hamstix/haby) owns executable behavior, contracts, builds and the canonical Orders sample. This site owns public explanations, navigation and walkthroughs. Use a matching upstream revision for related examples, contracts and commands. Distinguish source inspection from a successful walkthrough. During development, flag breaking changes and possible fresh catalog requirements. Keep unverified instructions and future capabilities out of published navigation and search.

## W0 — Reproducible foundation

- [x] Bootstrap the English site with Hugo, Docsy and a local search index.
- [x] Render a pinned manifest on the homepage and in a guided walkthrough.
- [x] Provide local preview, author guidance and checks for broken local links.
- [x] Verify Linux builds on pull requests and main, including rejection of a broken local link and a successful restored build ([#1](https://github.com/hamstix/haby.dev/issues/1)).

## W1 — First usable documentation

### W1a — Website and reading path

- [x] Approve the homepage, documentation home, article designs and IA-1.
- [x] [#2](https://github.com/hamstix/haby.dev/issues/2) Replace Docsy and the Sass build with Hugo templates and plain CSS. Deliver the shared header, brand assets and working layouts for every existing page.
- [x] [#3](https://github.com/hamstix/haby.dev/issues/3) Build the D1 shell, four-level IA-1 tree, mobile navigation and article outline from Hugo content.
- [x] [#4](https://github.com/hamstix/haby.dev/issues/4) Implement the B3 product homepage with the pinned example and links to available content.
- [x] [#5](https://github.com/hamstix/haby.dev/issues/5) Connect the D2 manifest tutorial to the D1 Binding reference. Retain the [pinned example](examples/README.md) and developer guide.
- [x] [#6](https://github.com/hamstix/haby.dev/issues/6) Build documentation home A. Compare search options with real queries, then integrate the selected local search experience.
- [x] [#7](https://github.com/hamstix/haby.dev/issues/7) Independently verify the full path, local assets, keyboard access, contrast, reduced motion, narrow screens, long code and each exposed color mode. Exclude preview controls, empty sections and placeholder articles.

The [accepted build](https://github.com/hamstix/haby.dev/actions/runs/50831235417) supports both entry points. Browser checks covered the first manifest, the Binding reference, search and return navigation at desktop and mobile widths in Edge and Chrome. Both use Chromium. Device testing and a live Haby deployment were outside this check.

### W1a follow-up — Stable documentation navigation

- [x] [#21](https://github.com/hamstix/haby.dev/issues/21) Apply the [shared D1 decision](docs/adr/0001-hugo-templates.md) to all documentation pages, including the tutorial delivered in #5. Verify stable navigation, headings and reading position during transitions on desktop and mobile.

- [x] [#24](https://github.com/hamstix/haby.dev/issues/24) Align the fluid documentation layout, header, navigation and search.
- [x] [#30](https://github.com/hamstix/haby.dev/issues/30) Illustrate runtime access checks on both homepages.

### Languages and documentation versions

- [x] Validate [ADR 0002](docs/adr/0002-languages-and-versions.md) with two private Git snapshots, English and Russian, isolated search and a shared template change ([#25](https://github.com/hamstix/haby.dev/issues/25)).
- [x] [#27](https://github.com/hamstix/haby.dev/issues/27) After #24, implement the [approved language selector](docs/adr/0002-languages-and-versions.md#language-selector-a), Russian content and localized navigation, interface and search. Track English revisions, show missing translations explicitly and verify Cyrillic on desktop and mobile. Keep Development as the only line until release.

### W1b — First deployment and local development

Use the 35 IA-1 priorities as an editorial queue. Keep one canonical page per topic. Link complete paths from the documentation home only when their targets are available. Keep the four-step deployment path hidden until all four steps work.

- [ ] **W1b.1 — Understand Haby.** Review [three model articles](https://github.com/hamstix/haby.dev/issues/33) in English and Russian before expanding the corpus — *What is Haby?*, *Architecture overview* and *How configuration reaches an application*. Agree on depth, diagrams, terminology and cross-links. Then cover supported scenarios, development limits, access and lifecycle concepts.
- [ ] **W1b.2 — Configure Haby.** Explain storage protection before catalog initialization, the first operator token, a verified habyctl context and Environment selection. Register and check the PostgreSQL and Kubernetes providers. Treat Workload placement and permissions in the target namespace separately from Kubernetes authentication. Recheck CLI examples after [Haby #455](https://github.com/hamstix/haby/issues/455).
- [ ] **W1b.3 — Develop locally.** In parallel with configuration, separate operator grant and revocation from developer sign-in, project mapping, Git exclusions and pulling Applied configuration. Verify environment-wide access, full replacement, expiry, remaining copies and local startup without operator credentials.
- [ ] **W1b.4 — Install a development build.** After [Haby #456](https://github.com/hamstix/haby/issues/456), verify prerequisites, checksums, installation, catalog compatibility, access, startup and cleanup on a clean environment using the actual artifacts. Link configuration steps in execution order. Keep source builds under future contributor guidance. Make no public alpha, distribution format or compatibility promise.
- [ ] **W1b.5 — Deploy Orders.** After [Haby #457](https://github.com/hamstix/haby/issues/457), link the matching upstream sample. Guide a reader through Plan, Commit, execution and Applied. Prove a write and read with delivered credentials, update the image and verify retained data. Verify a second environment separately and identify what cleanup retains.

#### Editorial and acceptance criteria

- Publish English and Russian together. English is authoritative. Apply factual and structural feedback to the English source first, then revise the Russian edition. Handle language-specific copy edits in that language. Keep matching anchors and track translation revisions.
- Write self-contained pages for readers and coding agents. State prerequisites, side effects, safe examples, expected results and exact diagnostic codes where verified. Use copyable commands without shell prompts. Explain diagrams in text.
- Put verified failure symptoms and recovery steps beside the relevant action. Defer standalone troubleshooting pages until repeated reports, multiple workflows, complex recovery or risk of data loss or exposure justify one.
- Record the tested Haby commit, build run, artifacts, prerequisites and results. An independent reader must complete installation, configuration, deployment and verification from the site and its linked artifacts. Source inspection and reading a manifest alone do not qualify. W2 requires separate approval.

## W2 — Publish haby.dev

- [ ] Confirm licensing and attribution for text, examples, fonts and artwork before public launch.
- [ ] Obtain approval for hosting and DNS. Evaluate Cloudflare Pages first. Set up isolated PR previews and publish successful main builds only after acceptance.
- [ ] Verify HTTPS, canonical links, sitemap, 404 handling, rollback, mobile and desktop behavior. Record deployment and DNS ownership.

## W3 — Expand operations, integrations and reference

- [ ] Cover Provision, Adopt and Reference separately from Kubernetes workload adoption. Explain exports, profiles, typed parameters, explicit reconfiguration, updates and troubleshooting.
- [ ] Verify provider authoring with a public adapter example. Add lifecycle tasks as supported behavior becomes available.
- [ ] Generate reference data from pinned JSON Schema, CLI registrations and matching help, and product Protobuf contracts. Keep usage guidance in Markdown. Group commands and RPCs by topic and link directly to anchors. Detect missing inputs and drift in CI.
- [ ] Recheck search quality and index size as the reference grows.

## W4 — Publishing and release lines

- [ ] Add a Markdown blog and release notes when there is content to publish.
- [ ] Pin reviewed content and product inputs per major.minor. Introduce Latest, numbered links and Next as needed. Preserve language and article context across switches.
