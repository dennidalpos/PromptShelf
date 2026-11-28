# WRI05: Review the headings and titles of a technical document against the Google style guide

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The headings (`doc`) | textarea | yes | Paste the page title and all section headings, in order, with a line on what each section contains. |
| Type of document (`type`) | text | no | For example tutorial, how-to, concept page or quickstart. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the titles and headings below against the Google developer documentation style guide page "Headings and titles".

<headings>
{{doc}}
</headings>
{{#type}}
Type of document: {{type}}
{{/type}}

Checks, each marked as met or not met, with the heading concerned:
1. Sentence case for every heading and title.
2. Descriptive and unique headings, so readers can jump between pages and sections.
3. Task-based headings (in quickstarts, how-tos and tutorials) start with a bare infinitive, for example "Create an instance" and not "Creating an instance". Conceptual headings use a noun phrase that does not start with an -ing verb, for example "Migration to Google Cloud". A task-based title is right for a document that is mainly a tutorial even if it opens with a concept section; each section heading follows the type of content in it. Mixing both styles in one document is fine.
4. One level-1 heading per page, used once, and unique across the set of documents; the exact page title is not repeated in a heading on the page.
5. A section not needed by every reader starts with "Optional:" and not "(optional)" at the end.

Rules:
- Judge only the headings given; do not rewrite the content of the sections.
- Suggest a new heading only for those that fail a check, and say which check.

Output: a table (heading, check failed, suggested heading) and the corrected outline.
```

## Sources

- [Headings and titles](https://developers.google.com/style/headings) (Google developer documentation style guide), section: Headings and titles; Heading and title text; Title phrasing; Use of -ing verb forms. Used for: Headings use sentence case and are descriptive and unique. Task-based headings start with a bare infinitive and conceptual ones are noun phrases not starting with an -ing verb. Each page has one unique h1, avoids repeating the title in a heading, and marks non-universal sections with an Optional: prefix.
