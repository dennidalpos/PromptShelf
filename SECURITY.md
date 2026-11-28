# Security policy

## Supported versions

Only the latest release on `master` is supported.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use GitHub's private vulnerability reporting: **Security → Report a vulnerability** on <https://github.com/dennidalpos/PromptShelf>.

Include the version, the steps to reproduce and the impact.

## Scope and design notes

- PromptShelf is a static page: it has no server component, no accounts and sends no data anywhere. Selections are kept in the URL and in the browser's `sessionStorage`; the language choice is kept in `localStorage`.
- `tools/serve.mjs` is a local development server bound to `127.0.0.1` that serves only the app files.
- Prompts and directives are plain text. Review any prompt before running it with an agent that can change files or run commands.
