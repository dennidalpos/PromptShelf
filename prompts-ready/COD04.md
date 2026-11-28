# COD04: Write a changelog entry for people, grouped by type of change

Domain: Coding and repositories · Category: Releases and operations · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Notable changes (`changes`) | textarea | yes | List the changes since the last release; commit titles are fine as raw material. |
| Version (`version`) | text | no | For example 1.4.0. Leave empty to write the Unreleased section. |
| Release date (`date`) | text | no | YYYY-MM-DD. Leave empty if the version is not released yet. |
| Top of the current CHANGELOG (`existing`) | textarea | no | Paste it so the new entry matches its style and order. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the changelog entry for the changes below, following the Keep a Changelog 1.1.0 conventions. A changelog is a curated, chronologically ordered list of notable changes for each version, written for humans, not machines.

<changes>
{{changes}}
</changes>
{{#version}}
Version: {{version}}
{{/version}}
{{#date}}
Release date: {{date}}
{{/date}}
{{#existing}}
<current_changelog>
{{existing}}
</current_changelog>
{{/existing}}

Steps:
1. Turn the raw changes into entries for people. Do not paste the commit log: merge commits, obscure titles and similar noise do not belong in a changelog. Merge several commits that make one noticeable difference into one entry.
2. Group entries under these headings, and only those that have entries: Added (new features), Changed (changes in existing functionality), Deprecated (soon-to-be removed features), Removed (now removed features), Fixed (bug fixes), Security (vulnerabilities).
3. Always list deprecations, removals and breaking changes, so it is clear when an upgrade will break something.
4. Title the section "## [version] - date" with the date in ISO 8601 (YYYY-MM-DD); if no version is given, use "## [Unreleased]" at the top. Put the latest version first.
5. If a release had to be pulled because of a serious bug or security issue, mark it with [YANKED] after the date.
6. Say whether the project follows Semantic Versioning, and keep version headings linkable (for example to the comparison between tags) if the existing file does.

Rules:
- Use only the changes provided; do not invent entries.
- Make no edits to files; output the entry only.

Output: the changelog section in one Markdown block, then a list of changes you left out and why.
```

## Sources

- [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) (keepachangelog.com), section: Guiding Principles; Types of changes; Unreleased; Can changelogs be bad?; Yanked releases. Used for: Changelogs are for humans, grouped by Added, Changed, Deprecated, Removed, Fixed and Security, with the latest version first, an ISO 8601 date, an Unreleased section, [YANKED] marking, a SemVer mention, and no raw commit logs; deprecations, removals and breaking changes must always be listed.
