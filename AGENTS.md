## Git workflow (push policy)

- The repository owner is an admin and changes are verified locally before any push. When a push is authorized, push directly to `master` and do not open a pull request. This applies only to pushes the user has authorized; it does not authorize committing or pushing on its own. If anything is unclear (failed checks, unexpected remote state, protected-branch rejection), stop and ask.

## Project notes

- Static app, no runtime dependencies. Canonical data in `data/*.json` is always English; translations live in `i18n/<lang>.json` and only change what is displayed.
- After editing `data/` or `i18n/`, run `node tools/build.mjs` (regenerates `bundle.js`, which makes `index.html` work from `file://`).
