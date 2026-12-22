# haby.dev

The public website and documentation for [Haby](https://github.com/hamstix/haby). Hugo builds the site from Markdown. [TA-1](docs/adr/0001-hugo-templates.md) records the transition to repository-owned Hugo templates, plain CSS and vanilla JavaScript. [Project roadmap](ROADMAP.md).

## Preview locally

Use Node.js 24 and npm 11. The first install downloads Hugo through the `hugo-extended` npm package, which retains its original name. Since Hugo 0.170, the unified Hugo binary provides the former Extended capabilities except LibSass. Keep the nested install strategy in `.npmrc` for consistency with CI. Styles, fonts and illustrations are served locally. See [asset provenance](docs/assets.md).

```sh
npm ci
npm run dev
```

Open [localhost:1313](http://localhost:1313/). Run `npm run check` before submitting changes. This builds the site in `public/` and checks local HTML links and the example walkthrough. Generated files stay out of Git. Hosting and DNS are separate launch steps.

## Write a guide

1. Add a Markdown file under `content/en/docs/tasks/`. Use [the developer guide](content/en/docs/tasks/local-configuration.md) as a template. Set a short title and numeric weight.
2. Start with the reader's goal. Include prerequisites, steps, expected results and a recovery hint. Use safe example values. Keep secrets and private deployment details out of screenshots and snippets.
3. Link to other pages with Hugo's `relref`. Cite the matching product revision for behavior. Follow the [example provenance rules](examples/README.md).
4. Preview the page, run the checks and open a small pull request. Have another reader verify commands against the referenced product version.

Haby owns executable contracts, CLI behavior, tests and architecture decisions. This site owns public explanations, navigation, tutorials and articles. Report product gaps upstream. Keep planned features out of current task instructions.

## Translate a guide

English is the source. Create the Russian article under the same relative path in `content/ru`. Preserve command lines, technical identifiers, source revisions, example bytes and the English heading anchors (explicit Markdown heading IDs in the Russian article). Use `{{< localized-link "/docs/concepts" "Основные понятия" >}}` for Russian links to documentation (add `"code"` as the third argument for code labels); when an article has no translation, the link explicitly identifies the English destination. Keep the shared strings in `i18n/en.yaml` and `i18n/ru.yaml` aligned.

Record the Git blob ID of the reviewed English article in the Russian article's `englishSource` front matter. Obtain the ID with `git hash-object --path=content/en/docs/example.md content/en/docs/example.md` after reviewing the current English file. The site check reports missing translations and rejects stale source IDs. Update the translation and its ID together when English content changes. A page may remain English-only until its translation is ready.
