# PromptShelf

Dependency-free static web app with two views:

- **Prompts**: 150 ready-to-use cards in 11 domains (coding, marketing, writing, data, legal, LLM and more), searchable and filterable. Each card rests on an official source read in full; cards that need your data have fields that build the finished prompt, or a self-contained mode where the model asks for the data.
- **Agent builder**: pick directives by category and get a ready file for `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, GitHub Copilot, Cursor, Windsurf or Aider.

Source data is always English and is what gets copied and exported. Translations (EN, IT) only change what is displayed.

## Quick start

Requires [Node.js](https://nodejs.org/) 18+ (helper scripts only).

```powershell
node tools/serve.mjs          # http://127.0.0.1:8080/ (or: node tools/serve.mjs 3000)
node tools/build.mjs          # then open index.html or dist/index.html from file://
```

Re-run `build.mjs` after editing `data/` or `i18n/`.

## How it fits together

```mermaid
flowchart LR
  D["data/*.json<br/>canonical, English"] --> B[tools/build.mjs]
  I["i18n/#60;lang#62;.json<br/>translations"] --> B
  B --> BJ["bundle.js<br/>works from file://"]
  B --> DI["dist/index.html<br/>single file"]
  D --> G[tools/gen-cards.mjs]
  G --> R["prompts-ready/<br/>SOURCES.md"]
  D --> A
  I --> A
  BJ -.-> A
  A["index.html + js/ + css/"] --> P[Prompts view]
  A --> AG[Agent builder view]
```

Routes: `#/prompts`, `#/prompts/COD01`, `#/agents?f=claude&d=id,id`. The format and selected directives live in the URL, so a configuration is a shareable link. Field values stay in the tab (`sessionStorage`), never in the link.

The export menu offers Markdown, a JSON array of prompts, and **JSON with sources**. The last option includes the catalog metadata and source registry so that citations can be resolved offline.

## Layout

| Path | Role |
|---|---|
| `index.html`, `css/`, `js/` | app shell, styles, core (data, i18n, router), `template.js`, `prompts.js`, `agents.js` |
| `data/` | canonical `prompts.json` and `directives.json` |
| `i18n/<lang>.json` | `{ui, cat, prompts, directives}` for one language; missing entries fall back to English |
| `tools/` | `serve`, `build`, `gen-cards`, `check-data`, `check-sources`, `fetch-source`, `test`, `browser-test` |
| `bundle.js`, `dist/`, `prompts-ready/`, `SOURCES.md` | generated, do not edit |

## Cards

A card lives only in `data/prompts.json`: `code` (domain prefix + 2 digits), `domain`, `category`, `kind`, `effect`, `summary`, `body`, `fields`, `custom`, `sources`. The catalog's optional `labels` map adds searchable topics or jurisdictions by card code. In `body`, `{{key}}` is replaced by a field value and `{{#key}}…{{/key}}` is kept only when that field is filled.

```mermaid
flowchart LR
  S[Read source page] --> R[Register in sources<br/>with read date]
  R --> C[Write card<br/>section + paraphrased claim]
  C --> T[Add IT translation]
  T --> V["gen-cards, check-data, build"]
```

## Checks

```powershell
node tools/test.mjs           # template engine and views (stubbed DOM)
node tools/check-data.mjs     # schema, fields, sources, i18n markup
node tools/gen-cards.mjs      # regenerate prompts-ready/ and SOURCES.md
node tools/build.mjs          # coverage; exit 1 on WARN
node tools/browser-test.mjs   # real browser smoke tests (Node 24+, Chrome or Edge)
node tools/check-sources.mjs  # every distinct source URL answers 2xx
```

Set `PROMPTSHELF_BROWSER` to the browser executable if Chrome on Linux or Edge on Windows is unavailable.
The source check verifies HTTP availability. The cited sections and claims still need editorial review.

To add a language: create `i18n/<lang>.json`, add the code to `LANGS` in `js/core.js` and an `<option>` to `#lg` in `index.html`.

## Windsurf and Devin rules

- **Windsurf Cascade** reads the exported rule at `.windsurf/rules/directives.md`. Its `trigger: always_on` frontmatter makes it active for every prompt. [Windsurf Cascade rules](https://github.com/Windsurf-Samples/cascade-customizations-catalog#rules)
- **Devin CLI and Devin Local** import the Windsurf rule by default. For a Devin-native rule, save the same Markdown file under `.devin/rules/`. [Devin CLI rules](https://docs.devin.ai/cli/extensibility/rules.md) · [Devin Local rules](https://docs.devin.ai/desktop/devin-local/customizations#rules)
- **Devin Cloud** documents root-level `AGENTS.md` as the repository instruction file. Choose the `AGENTS.md` export for this setup. [AGENTS.md for Devin](https://docs.devin.ai/onboard-devin/agents-md)

## Sources and license

Every card cites an official standard, regulator or product documentation (tier 1 or 2) and the section used; see [SOURCES.md](SOURCES.md). Agent builder directives are sourced in `data/directives.json`.

[MIT](LICENSE) · [CONTRIBUTING](CONTRIBUTING.md) · [SECURITY](SECURITY.md) · [CREDITS](CREDITS.md)
