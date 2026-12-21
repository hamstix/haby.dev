# haby.dev roadmap

Help teams declare what an application needs, deploy it across environments and maintain each installation. The same model should make sense for an internal service, a SaaS application and software delivered to customers.

**Current focus:** W0 verification and the first W1 reading path. The design and information architecture are approved. Implementation and publication have separate acceptance checks. [Site issues](https://github.com/hamstix/haby.dev/issues) track individual changes.

## Decisions for the site

- Build static English pages with Hugo Extended, Docsy and Markdown in Git. Prefer built-in navigation and local search. Keep examples neutral and exclude private infrastructure, credentials and internal runbooks.
- Use the approved dark B3 homepage with the A2 mark, A0 mascot, Manrope and JetBrains Mono. Lead with “Declare what your app needs.” Show one application in two environments and explain Hamster Habitat in “Why Haby?”.
- Use design A for the documentation home. The reading mascot and first manifest lead into six reader goals, a four-step deployment path and quick reference links. Keep search in the header.
- Use D1 for reference and technical reading, D2 for tutorials. Keep the current branch visible, highlight the article and separate the article outline from site navigation on desktop and mobile.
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

- [x] Build the English site with Hugo Extended, Docsy and local search.
- [x] Render a pinned manifest on the homepage and in a guided walkthrough.
- [x] Provide local preview, author guidance and checks for broken local links.
- [ ] Run clean Linux checks on pull requests and main. Prove a broken internal link fails the check.

## W1 — First usable documentation

### W1a — Website and reading path

- [x] Approve the homepage, documentation home, article designs and IA-1.
- [ ] Implement the shared header, brand assets, typography, responsive navigation and search.
- [ ] Build both approved homepages. Adapt their links to available content. Omit empty sections, preview controls and placeholder articles.
- [ ] Connect the manifest walkthrough, a schema-backed Binding reference and the existing developer guide. Retain the single [pinned example](examples/README.md).
- [ ] Check keyboard access, contrast, reduced motion, narrow screens and long code samples. Review each exposed color mode and the four-level tree with representative content.

Exit when a reader can reach the first manifest from either homepage, trace a binding to its resource, find the reference through search and return through navigation. Verify this on desktop and mobile from a clean build.

### W1b — First deployment and local development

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
- [ ] Evaluate search using real reader queries before adding a search dependency.

## W4 — Publishing and localization

- [ ] Add a Markdown blog and release notes when there is content to publish.
- [ ] Add Russian translations with English source revision tracking and a visible fallback for missing pages.
- [ ] Add version selection when multiple supported builds require different instructions. Preserve stable links and redirects.
