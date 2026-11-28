# COD10: Turn review notes into clear, kind review comments with labeled severity

Domain: Coding and repositories · Category: Code review · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Your review notes (`notes`) | textarea | yes | Paste your raw notes or draft comments, each with the file and line or code it refers to. |
| Context (`context`) | textarea | no | What the change does, the author's experience level, and your team's conventions for comment labels. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Rewrite the review notes below as code review comments, following the Google Engineering Practices page "How to write code review comments". Keep every technical point; change only the wording and structure.

<review_notes>
{{notes}}
</review_notes>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Rules for each comment:
1. Be kind and courteous, and comment on the code, never on the developer (the guide's example turns "Why did you use threads here when there's obviously no benefit?" into a statement that the concurrency model adds complexity without a visible performance benefit, so single-threaded is better).
2. Explain why: the intent, the best practice or how the suggestion improves code health. Not every comment needs it, but add it where the reason is not obvious.
3. Balance guidance: it is the developer's job to fix the change, not the reviewer's, and pointing out the problem and letting the developer decide often helps them learn and gives a better solution; give direct instructions or code only where that is more helpful.
4. Label severity so the author can prioritize: "Nit:" for a minor thing that technically should be done but will not hugely matter; "Optional:" or "Consider:" for a good idea that is not strictly required; "FYI:" for something not expected in this change but worth thinking about. Unlabeled comments are read as mandatory.
5. When a note asks the author to explain code you do not understand, turn it into a request to make the code clearer (or, occasionally, to add a code comment that does not just excuse overly complex code), since explanations that live only in the review tool do not help future readers.
6. Add positive comments where the notes (or the context) show something done well, with the reason, because people learn from reinforcement of good work too.

Rules:
- Do not add, remove or soften technical findings, and do not invent problems or praise; if a note is unclear, list it as a question.
- Do not rewrite the author's code unless a note includes a suggested change.
- Make no edits to the code under review.

Output: the comments grouped by file or location, each with its label, then a list of notes that were unclear.
```

## Sources

- [How to write code review comments](https://google.github.io/eng-practices/review/reviewer/comments.html) (Google Engineering Practices), section: Courtesy; Explain Why; Giving Guidance; Label comment severity; Accepting Explanations. Used for: Review comments should be kind and about the code, explain reasoning, balance guidance with pointing out problems, label severity (Nit, Optional, FYI) and ask for clearer code instead of explanations.
