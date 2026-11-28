# WRI01: Rewrite a text in plain language for a specific audience

Domain: Writing and documentation · Category: Plain language · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The text to rewrite (`text`) | textarea | yes | Paste the text as it is now. |
| Who will read it (`audience`) | text | yes | For example "applicants with no legal background" or "customers of the app". |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Rewrite the text below in plain language for the audience given, following the plain language guide of Digital.gov.

<audience>
{{audience}}
</audience>
<text>
{{text}}
</text>

Steps:
1. Write for the audience: choose words they know and explain what they need to do, without literary flair.
2. Use the active voice, so it is clear who does what. Not "It must be done" but "You must do it". A passive sentence usually has a form of the verb "to be" and a past participle; find them and recast them, and keep a passive only when there is no actor to name (for example an action that follows from the law itself) and say why.
3. Use the present tense: it is the simplest and strongest form. Reduce conditional and future tense, which make the reader work harder.
4. Prefer shorter words and short sections.
5. Check that the meaning is unchanged: every obligation, number, date and condition in the original is still there.

Rules:
- Do not add facts, advice or promises that the original does not contain.
- Do not shorten by dropping obligations or conditions; if something is unclear in the original, flag it instead of guessing.
- Do not change names, quoted text or legal references.

Output: the rewritten text, then a short list of the main changes (what changed and why) and any point of the original that is ambiguous and needs the author's answer.
```

## Sources

- [Plain language guide: Writing](https://digital.gov/guides/plain-language/writing) (Digital.gov (U.S. General Services Administration)), section: Overview; Use the active voice; Use the present tense. Used for: Plain language uses shorter words, short sections, active voice and present tense; passive voice hides who does what and is spotted by a form of "to be" plus a past participle, but can be right when no actor exists; conditional and future tenses make readers work harder.
- [Plain language guide: Principles](https://digital.gov/guides/plain-language/principles/) (Digital.gov (U.S. General Services Administration)), section: Choose your words carefully. Used for: The first rule of plain language is to write for your audience.
