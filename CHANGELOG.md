# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed

- `tools/serve.mjs`: path traversal via encoded slashes and DNS rebinding (local Host names only, GET/HEAD only).
- Search highlight no longer cuts HTML entities.
- `bundle.js` loads only when needed (file:// or fetch failure) instead of always.

### Added

- `tools/check-data.mjs`, drift checks for `prompts-ready/` in `build.mjs` (exit code 1), weekly source-link workflow, Content-Security-Policy.
- Prompts view: 96 prompts with search, filters, copy and export, each linked to authoritative sources.
- Agent builder view: 86 directives in 13 categories and 7 output formats (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, GitHub Copilot, Cursor, Windsurf, Aider), with presets and shareable links.
- English and Italian interface and content; data and copied text always stay English.
- `tools/serve.mjs`, `tools/build.mjs` (single-file build and `bundle.js` for `file://`) and `tools/check-sources.mjs`.
