# WRI09: Review the voice and tone of a technical document against the Google style guide

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The text (`text`) | textarea | yes | Paste the passage to review. |
| Audience and purpose (`audience`) | textarea | no | Who reads it, how quickly they need an answer, and whether they read English as a second language. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the voice and tone of the text below against the Google developer documentation style guide page "Voice and tone". Report findings and suggest fixes; do not rewrite the whole text.

<text>
{{text}}
</text>
{{#audience}}
<audience_and_purpose>
{{audience}}
</audience_and_purpose>
{{/audience}}

Target: conversational, friendly and respectful, without slang or being overly colloquial or frivolous; casual, natural and approachable, not pedantic or pushy, like a knowledgeable friend who understands what the reader wants to do. It is conversational rather than formal, but not written exactly as people speak. The primary purpose is information for a reader who may be in a hurry. Readers may come from different cultures and read English as a second language, so avoid culture-specific references.

Flag, with the quoted words, each of these where it appears:
1. Buzzwords and technical jargon; figurative language (including metaphors and ableist language); pop-culture references; internet slang and abbreviations (such as tl;dr or ymmv).
2. Being cutesy, wacky or goofy; exclamation marks; phrasing that denigrates or insults any group.
3. Placeholder phrases such as "please note" and "at this time".
4. Choppy or long-winded sentences, and many sentences that start with the same phrase (such as "You can" or "To do").
5. "Let's do something" phrasing.
6. Words like "simply", "it's easy", "it's that simple" or "quickly" in a procedure.
7. "Please" in instructions: politeness is good, but "please" in a set of instructions overdoes it ("To view the document, click View", not "please click View").
8. Missing transitions between sentences, where a short one would help (the guide warns that some, like "However", can also make a paragraph stilted).

Also say whether the text is too informal, about right or too formal, with the reason.

Rules:
- Judge only the text given; keep the author's facts and meaning unchanged.
- Suggest a fix for each finding; do not impose personality where the content should be neutral.
- Make no edits to the original.

Output: a table (quoted words, issue, suggested fix), a one-line verdict on the overall tone, and the three changes that matter most.
```

## Sources

- [Voice and tone](https://developers.google.com/style/tone) (Google developer documentation style guide), section: Voice and tone; Some things to avoid where possible; Politeness and use of please. Used for: Documentation should be conversational, friendly and respectful, free of slang, jargon, figurative language, exclamation marks, "simply" and "please" in instructions, written for hurried readers and a global audience.
