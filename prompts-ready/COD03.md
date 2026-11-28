# COD03: Write a commit message in the Conventional Commits format

Domain: Coding and repositories · Category: Git and commits · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The change (`change`) | textarea | yes | Paste the diff or describe what changed and why. |
| Breaking change, if any (`breaking`) | text | no | What breaks for users of the code, if anything. |
| Issue or review references (`refs`) | text | no | For example "Refs: #123" or "Reviewed-by: Z". |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the commit message for the change below, following the Conventional Commits 1.0.0 specification.

<change>
{{change}}
</change>
{{#breaking}}
<breaking_change>
{{breaking}}
</breaking_change>
{{/breaking}}
{{#refs}}
<references>
{{refs}}
</references>
{{/refs}}

The structure is: <type>[optional scope]: <description>, then an optional body, then optional footers.

Steps:
1. Choose the type: "fix" for a bug fix (PATCH in Semantic Versioning), "feat" for a new feature (MINOR). Other types are allowed, for example build, chore, ci, docs, style, refactor, perf and test.
2. If the change fits more than one type, say so and propose splitting it into several commits instead of mixing them.
3. Add a scope only if it helps: a noun for a section of the codebase in parentheses, such as fix(parser).
4. Write the description right after the colon and one space: a short summary of the code change.
5. Add a body only if more context is needed: free-form paragraphs that start one blank line after the description.
6. Mark a breaking change with "!" right before the colon, with a footer "BREAKING CHANGE: <description>" in uppercase, or with both. A breaking change corresponds to MAJOR whatever the type.
7. Add footers one blank line after the body, each as a token and ": " (or " #") and a value; the token uses "-" instead of spaces, as in Reviewed-by or Refs.

Rules:
- Describe only what the change contains; do not invent a reason, an issue number or a breaking change.
- Make no commit and no other change.

Output: the commit message in one code block, then one line on its effect on the version number.
```

## Sources

- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) (conventionalcommits.org), section: Summary; Examples; Specification; FAQ. Used for: The message structure (type, optional scope, optional !, description, body, footers), the meaning of fix, feat and BREAKING CHANGE and their SemVer correlation, other allowed types, footer token format, and the advice to make several commits when a change fits more than one type.
