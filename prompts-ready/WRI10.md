# WRI10: Decide between a list and a table and review their formatting against the Google style guide

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The lists and tables (`content`) | textarea | yes | Paste the passage, with its lists and tables (plain text or Markdown or HTML). |
| Output format (`format`) | text | no | Where it is published (HTML docs, Markdown, a wiki), so the advice fits the markup. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the lists and tables in the content below against the Google developer documentation style guide pages "Lists" and "Tables". Report findings and give the corrected structure for each; do not change the meaning.

<content>
{{content}}
</content>
{{#format}}
Publishing format: {{format}}
{{/format}}

Steps:
1. Choose list or table for each set of items: a set of single units is a list (numbered if the sequence matters, bulleted if not); pairs of related data (term and definition) are a description list, or in some contexts a table; items with three or more pieces of related data (such as a parameter with name, type and description) are a table.
2. Lists: do not use a list for a single item (a single-step procedure is the exception); introduce a list with a complete sentence rather than a partial one that the items complete; use the same syntax or structure for all items (parallel syntax); begin each item with a capital letter unless case matters, and end each with a period unless the item is a single word, has no verb or is entirely code; make clear whether every bulleted item is required.
3. Tables: do not use a table for page layout or code snippets; a table with one column should be a list; do not split a long one-dimensional list into columns; use a table only for two-dimensional data; avoid tables in the middle of a numbered procedure.
4. Table introduction and captions: introduce each table with a complete sentence that describes its purpose, because not all screen readers pre-announce tables, and refer to its position ("the following table"); never put a table in the middle of a sentence; give each table a numbered caption when several tables are close together ("Table 1. Prehistoric birds", sentence case, no final period) and no caption is needed for a single table.
5. Table markup: mark headers with th rather than only using visual styling, do not merge cells (no colspan or rowspan), and do not add styling to the table element.

Rules:
- Judge only the content given; keep the author's facts and meaning unchanged.
- Give the corrected list or table where you flag a problem.
- Make no edits to the original.

Output: a table (element, problem, rule, corrected version) and a short summary.
```

## Sources

- [Lists](https://developers.google.com/style/lists) (Google developer documentation style guide), section: Types of lists; Introductory sentences for lists; Parallel syntax; Capitalization and end punctuation. Used for: Choose numbered lists for sequences and bulleted lists for non-sequential items, introduce lists with a complete sentence, keep list items parallel and apply the capitalization and end-punctuation rules.
- [Tables](https://developers.google.com/style/tables) (Google developer documentation style guide), section: Places not to use tables; Introductory sentences for tables; Table captions; Table formatting. Used for: Use tables only for two-dimensional data with three or more related pieces per item, introduce them with a complete sentence, caption when several are near each other, mark headers with th and do not merge cells.
