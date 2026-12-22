# haby.dev roadmap

Help teams declare what an application needs, deploy it across environments and maintain each installation. The same model should make sense for an internal service, a SaaS application and software delivered to customers.

**Status** — W1a is complete. The [D1 follow-up](https://github.com/hamstix/haby.dev/issues/21) is complete. W1b is next. Publication requires separate approval. See [TA-1](docs/adr/0001-hugo-templates.md) for the template and local search decisions. [Site issues](https://github.com/hamstix/haby.dev/issues) track individual changes.

## Decisions for the site

- Build static English pages from Markdown in Git using Hugo and repository-owned templates. Use plain CSS and JavaScript with local fonts, icons and visual assets. Keep examples neutral and exclude private infrastructure, credentials and internal runbooks.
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

### Languages and documentation versions

- [x] Validate [ADR 0002](docs/adr/0002-languages-and-versions.md) with two private Git snapshots, English and Russian, isolated search and a shared template change ([#25](https://github.com/hamstix/haby.dev/issues/25)).
- [ ] [#27](https://github.com/hamstix/haby.dev/issues/27) After #24, implement the [approved language selector](docs/adr/0002-languages-and-versions.md#language-selector-a), Russian content and localized navigation, interface and search. Track English revisions, show missing translations explicitly and verify Cyrillic on desktop and mobile. Keep Development as the only line until release.

### W1b — First deployment and local development

- [ ] Complete the documentation home A paths as their articles are ready. The current home links to the first manifest, Concepts, local developer configuration, application manifest structure and Binding. Add What is Haby?, development limits, setup from source, connecting an existing database, provider authoring and troubleshooting when supported. Show the complete Describe / Prepare / Deploy / Maintain route once the PostgreSQL provider, plan and impact-preview guides are ready. Add Kubernetes workload and the command-line and gRPC reference groups when their target articles exist.
- [ ] Use the 35 IA-1 priority topics as an editorial queue. Cover prerequisites, source setup, access, environments, PostgreSQL, configuration, deployment and troubleshooting. Publish complete, verified paths with their reference targets.
- [ ] Verify single-instance setup from a clean environment. Record the revision, supported prerequisites, catalog compatibility, access setup and cleanup.
- [ ] After [Haby #456](https://github.com/hamstix/haby/issues/456), verify the actual development artifacts, checksums and source run before documenting downloads. No public alpha or stable release promise.
- [ ] After [Haby #457](https://github.com/hamstix/haby/issues/457), link the matching upstream Orders example. Walk through Plan, Commit, execution and Applied. Verify a database write and read using delivered configuration, then retained data after an image update. Verify a second environment separately.
- [ ] Demonstrate local developer pull without operator credentials. Explain environment-wide access, ignored files, full replacement, revocation and remaining copies. Include failure diagnosis.

Exit when an independent reader can complete the installation, deployment and checks using the site and its linked artifacts. Record the tested build and expected results. A manifest walkthrough alone does not qualify a deployment.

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
