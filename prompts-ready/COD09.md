# COD09: Write the README of a repository for people who want to use it

Domain: Coding and repositories · Category: Documentation · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| About the project (`project`) | textarea | yes | What it does, why it is useful, how to install and run it, where to get help, who maintains it. |
| Other project files (`files`) | text | no | For example LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, a docs folder or a wiki. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the README for the project described below, following GitHub Docs on repository README files. A README is often the first thing a visitor sees, and it should hold the information needed to get started using and contributing to the project.

<project>
{{project}}
</project>
{{#files}}
<other_files>
{{files}}
</other_files>
{{/files}}

Steps:
1. Cover, in this order of need: what the project does; why it is useful; how users can get started; where users can get help; who maintains and contributes to it.
2. Keep only what developers need to get started using and contributing. Put longer documentation in a wiki or a docs folder and link to it.
3. Link to the license, the contribution guidelines, the code of conduct and any citation file instead of repeating them; use relative links so that they work in clones and on every branch, with each link text on a single line.
4. Use clear section headings: GitHub builds a table of contents from them and gives each a link.
5. Say where the file should live: the root, the .github folder or the docs folder (GitHub shows the one in .github first, then the root, then docs).

Rules:
- Use only facts from <project>; mark anything missing as "to confirm" instead of inventing commands or claims.
- Make no edits to files; output the text only.

Output: the complete README.md in one Markdown block, then a short list of the facts you still need.
```

## Sources

- [About the repository README file](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) (GitHub Docs), section: About READMEs; Auto-generated table of contents; Relative links and image paths; Wikis. Used for: A README tells visitors what the project does, why it is useful, how to start, where to get help and who maintains it; it should hold only what is needed to get started and contribute, with longer documentation in a wiki; location precedence; automatic table of contents; relative links.
