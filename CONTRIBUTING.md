# Contributing

PromptShelf is a small, dependency-free static web app (plain HTML, CSS and JavaScript) with Node.js 18+ helper scripts. Keep it that way: do not add runtime dependencies.

## Set up

```sh
node tools/serve.mjs   # http://127.0.0.1:8080/
node tools/build.mjs   # regenerate bundle.js, check translation coverage
```

## Before opening a pull request

```sh
node tools/check-data.mjs     # structural checks on data/*.json
node tools/build.mjs          # exit code 1 on WARN lines (translation gaps, prompts-ready drift)
node tools/check-sources.mjs  # every source URL must answer with HTTP 2xx
```

- Canonical data in `data/` is English. Add or update the matching entries in `i18n/<lang>.json`; a missing entry falls back to English.
- Every prompt and directive needs at least one public, authoritative source (see `SOURCES.md`). Paraphrase sources, do not copy long passages.
- Commit the regenerated `bundle.js` together with changes to `data/` or `i18n/`.
- New third-party components or assets need their license listed in `CREDITS.md`.
- Never commit keys, tokens, `.env` files or personal data.

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
