## What and why

<!-- Describe the change and the problem it solves. -->

## Checks

- [ ] `node tools/build.mjs` runs without new WARN lines and `bundle.js` is committed
- [ ] `node tools/check-sources.mjs` passes (if sources changed)
- [ ] Translations updated in `i18n/` (or knowingly left to fall back to English)
- [ ] No secrets, tokens or private data in the diff
- [ ] README or CHANGELOG updated if behavior changed
