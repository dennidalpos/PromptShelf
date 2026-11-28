# WRI07: Review the links and link text of a document against the Google style guide

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The text with links (`text`) | textarea | yes | Paste the text with its links (as Markdown or HTML so the link text and targets are visible). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the links in the text below against the Google developer documentation style guide page "Cross-references and linking".

<text>
{{text}}
</text>

Checks, each marked as met or not met, with the link concerned:
1. Selective links: each link creates a decision for the reader and a chance to lose their place. Where a term, a short concept or a couple of steps could be given in place, say so instead of linking.
2. No duplicate links to the same destination on a page, except for a link to a section of another page, a very long page, or several entry points (for example a procedure and a troubleshooting section).
3. The most relevant destination: the most relevant page and the most relevant heading, with no two links doing the same job. For third-party standards, a link is better than documenting them in full.
4. Link text that is a short, unique, descriptive phrase or the exact page title, with the important words first, never the same text for different targets, and not a sentence or paragraph.
5. No vague text such as "this document", "this article" or "click here"; the link text makes sense without the surrounding words, since screen reader users jump from link to link.
6. No bare URL as link text (except in some legal documents); abbreviations written with their long form inside the link, and code elements with their description.

Rules:
- Judge only the links given; do not check whether the targets exist unless the text says they do not.
- Suggest new link text only for those that fail a check.

Output: a table (link, check failed, suggested text or action) and the corrected text.
```

## Sources

- [Cross-references and linking](https://developers.google.com/style/link-text) (Google developer documentation style guide), section: Choose links selectively; Avoid duplicate links; Provide the most relevant link; Write descriptive link text; Avoid vague link text; Avoid URLs as link text. Used for: Links should be few, relevant and not duplicated. Link text is the exact page title or a short unique descriptive phrase with key words first, understandable without surrounding text, not vague like click here and not a bare URL.
