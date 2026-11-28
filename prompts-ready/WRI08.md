# WRI08: Review a technical text for inclusive and objective wording against the Google style guide

Domain: Writing and documentation · Category: Plain language · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The text (`text`) | textarea | yes | Paste the documentation text, including examples and sample names. |
| The audience (`audience`) | text | no | Who reads it and where (a global audience, one country, a language you translate into). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the text below for inclusive and objective wording against the Google developer documentation style guide page "Write inclusive documentation".

<text>
{{text}}
</text>
{{#audience}}
Audience: {{audience}}
{{/audience}}

Checks, each marked as met or not met, with the quoted words concerned:
1. Gendered language: unnecessary gendered terms (for example "man-hours" for "person-hours") and gendered pronouns in narrative examples.
2. Figurative or idiomatic language and metaphors that can be misread, distracting or hard to translate; jargon not established for the target audience.
3. Ableist words such as "crazy", "insane", "blind to", "cripple", "dumb" and "sanity check", with a more accurate word in context (for example "baffling outliers", "final check for completeness and clarity", "placeholder" for "dummy variable").
4. Graphic or metaphorical terms where a more precise term exists (for example "fence failed nodes" for STONITH), keeping an industry term that has a specific technical meaning and no accurate substitute.
5. Subjective or vague words: "simple", "simply", "easy", "quick", "careful", "thorough", "proper" and similar, which assume the reader's experience; replace with a concrete instruction or a way to verify.
6. Examples: diverse names, genders, ages and places, not tied to US-specific holidays, sport or figures of speech; for older people, "older adults" and not "the elderly" or "seniors".

Rules:
- Judge only the wording given; do not change the technical content.
- Keep technical terms that are the established term in the product or standard; name them instead of replacing them.
- Suggest a replacement only for wording that fails a check, and say which check.

Output: a table (quoted words, check failed, suggested wording) and the corrected text.
```

## Sources

- [Write inclusive documentation](https://developers.google.com/style/inclusive-documentation) (Google developer documentation style guide), section: Write inclusive documentation: avoid gendered, figurative, ableist and graphic language; use precise, objective language; write diverse and inclusive examples. Used for: Inclusive documentation avoids unnecessary gendered terms, figurative or idiomatic language, ableist and graphic wording, and subjective words like simple, easy or properly, using precise terms and diverse examples suited to a global audience.
