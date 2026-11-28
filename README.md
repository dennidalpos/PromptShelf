# PromptShelf

A dependency-free static web app with two views:

- **Prompts**: 96 ready-to-copy prompts for coding agents, searchable and filterable, each linked to authoritative sources.
- **Agent builder**: pick directives by category and get a ready file for `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, GitHub Copilot, Cursor, Windsurf or Aider.

Source data is always English and is what gets copied, downloaded and exported. The page can be shown in other languages (EN and IT included); translations only change what is displayed.

## Quick start

Requires [Node.js](https://nodejs.org/) 18 or later (only for the helper scripts).

```powershell
node tools/serve.mjs
```

Open http://127.0.0.1:8080/. To use another port: `node tools/serve.mjs 3000`.

No server needed: run the build once, then open `index.html` (or `dist/index.html`) by double-click.

```powershell
node tools/build.mjs
```

Other commands:

```powershell
node tools/build.mjs          # regenerate bundle.js and dist/index.html, report translation coverage
node tools/check-data.mjs     # structural checks on data/*.json
node tools/check-sources.mjs  # check that every source URL answers with HTTP 2xx
```

Run `node tools/build.mjs` again after editing anything in `data/` or `i18n/` if you open the page from `file://`.

## Routes

`#/prompts`, `#/prompts/UND01`, `#/agents?f=claude&d=id,id`. The chosen file and the selected directives live in the URL, so a configuration can be shared as a link.

## Project layout

```
index.html            app shell: header, language switch, views
css/app.css           styles
js/core.js            data loading, centralized i18n, hash router
js/prompts.js         prompts view
js/agents.js          agent builder view
js/main.js            startup
data/                 canonical data, always English: prompts.json, directives.json
i18n/<lang>.json      all translations of one language: {ui, cat, prompts, directives}
bundle.js             generated: the same JSON as a script, so file:// works
tools/                serve.mjs, build.mjs, check-data.mjs, check-sources.mjs
prompts-ready/        prompt cards in Markdown (editorial source), SOURCES.md
dist/                 generated single-file build of the whole app
```

## Translations

- `i18n/<lang>.json` has `ui` (interface texts), `cat` (category names, keyed by the English name), `prompts` (`CODE: {summary, requires, example, body}`) and `directives` (`id: {text}`). A missing entry falls back to English.
- To add a language: create `i18n/<lang>.json`, add the code to `LANGS` in `js/core.js` and an `<option>` to `#lg` in `index.html`.
- When you change a prompt or directive in English, update its translations by hand; `build.mjs` reports coverage, orphan keys and missing `ui` keys, not stale text.

## Sources

Every prompt and directive is linked to public, authoritative references (OWASP, Google Engineering Practices, 12-factor, official docs of each agent tool and others). See [SOURCES.md](SOURCES.md).

## License

[MIT](LICENSE). See also [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CREDITS.md](CREDITS.md).
