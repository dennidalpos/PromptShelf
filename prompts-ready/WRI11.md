# WRI11: Make product documentation timeless by removing words that tie it to a moment

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The documentation text (`text`) | textarea | yes | Paste the product or reference documentation to check. |
| Type of content (`kind`) | text | no | Product or reference documentation, release notes, blog post, procedure. Time-based words are fine in time-stamped content. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the text below against the Google developer documentation style guide page "Timeless documentation": documentation should describe how the product works now, not how it changed from earlier versions or might change later.

<text>
{{text}}
</text>
{{#kind}}
Type of content: {{kind}}
{{/kind}}

Steps:
1. First decide whether the guidance applies. It applies to product and reference documentation. Time-based words are acceptable in time-stamped content such as press releases, blog posts and release notes, and "soon" can be fine in a procedure to stress a change of state after a step ("The VM goes offline soon after you send the shutdown command").
2. Find, with the quoted words, phrases that anchor the text to a point in time or assume knowledge of other versions: "as of this writing", "currently", "does not yet", "eventually", "existing", "future" and "in the future", "latest", "new" and "newer", "now", "old" and "older", "presently" and "at present", "soon".
3. Classify each: it makes a promise or reveals plans (for example "at present", "eventually"); it is implied because documentation is assumed to be current unless a release is named (for example "currently"); it will soon be out of date ("soon", "latest"); or it assumes prior knowledge of the product ("new").
4. Propose a timeless rewrite for each (for example "These subcommands let you interact with HTTP load balancing", not "These new subcommands..."). If a word like "new" is really needed, give a reference point such as a date or a version number.
5. Do not state or imply future features or plans in the rewrite.

Rules:
- Keep the facts of the text; do not add or remove capabilities. If a sentence only makes sense as a statement about a change, say so and ask whether it belongs in release notes instead.
- Make no edits to the original.

Output: a table (quoted words, why it is not timeless, rewrite), the sentences that should move to release notes, and the count of changes.
```

## Sources

- [Timeless documentation](https://developers.google.com/style/timeless-documentation) (Google developer documentation style guide), section: Timeless documentation; Words and phrases to avoid. Used for: Product documentation should avoid words such as now, new, currently, soon, latest and future that tie it to a moment, promise plans or assume knowledge of other versions, except in time-stamped content like release notes.
