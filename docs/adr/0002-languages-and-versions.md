# ADR 0002 — Languages and documentation versions

**Status** — Accepted. Production currently serves one English development line.

## Context

Readers need instructions that match their installation. A single evolving guide can give older installations incompatible manifests. Maintaining a complete site per release would duplicate design fixes. Authors need one working copy of each article per language.

## Decision

English is the source in `content/en`. Russian uses `content/ru` with matching relative paths. Keep English URLs unchanged. Prefix Russian URLs with `/ru/`. Localize navigation, interface strings and search feedback. Verify Cyrillic typography. Track the English revision behind each translation and flag stale translations for review. Offer an explicit link to English when a translation is missing.

| Line | English | Russian |
| --- | --- | --- |
| Development today, Latest after release | `/docs/` | `/ru/docs/` |
| Specific release line | `/docs/vX.Y/` | `/ru/docs/vX.Y/` |
| Upcoming changes after release | `/docs/next/` | `/ru/docs/next/` |

Keep the product homepage outside version routing. Reserve version segments under the docs root. Keep existing article suffixes. Latest follows the recommended release. Numbered links stay with their major.minor line across patches. Document patch-specific differences inline.

Switching language preserves the line. Switching version preserves the language. Keep the equivalent article when available. Otherwise explain the gap and offer the nearest available section. Scope navigation, internal documentation links and each search index to one language and line. Show selectors only for real choices.

## Language selector (A)

Place the language control between search and GitHub in the shared header. On desktop show a globe, the current language in its own script and a chevron. On mobile show the globe and EN or RU, opening a bottom sheet. List English and Русский and mark the active choice. Keep version selection separate and hidden while only Development exists.

Use ordinary links to equivalent pages, including without JavaScript. The URL determines the language on direct entry, reload and history navigation. For example, link `/docs/concepts/` to `/ru/docs/concepts/` and back. Preserve a matching fragment when possible. A visitor sharing a link should never need browser storage to convey the language.

## Content and presentation

Keep ongoing changes in `main` of the website repository. At release, tag a reviewed content snapshot and record the matching product revision, examples and reference inputs. Resolve snapshots to exact commits for builds. For a correction, pin a new reviewed revision without moving the original tag. Create a maintenance branch only when ongoing fixes justify it. Check affected lines and translations when correcting shared guidance.

Render those inputs with current shared templates and assets. Check older snapshots when changing shortcodes or templates. Verify internal links, search isolation, downloads and source links against the selected revision. Keep generated copies out of the authoring tree.

## Rollout

Validate two synthetic revisions in both languages privately, including a presentation change with unchanged inputs. Introduce localization while Development is the only line. Defer real release tags, maintenance branches and public version controls until needed. Publication remains a separate decision.
