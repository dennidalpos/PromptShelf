# WRI04: Write or improve an error message that helps users recover

Domain: Writing and documentation · Category: Interface and accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What went wrong (`situation`) | textarea | yes | The error, where it appears in the interface and what the user was doing. |
| The current message (`draft`) | text | no | Paste the message as it is now, if there is one. |
| Product voice and audience (`voice`) | text | no | Who the users are and the tone rules you follow. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write, or improve, the error message for the situation below, following the Nielsen Norman Group error-message guidelines.

<situation>
{{situation}}
</situation>
{{#draft}}
<current_message>
{{draft}}
</current_message>
{{/draft}}
{{#voice}}
<voice_and_audience>
{{voice}}
</voice_and_audience>
{{/voice}}

Steps:
1. Communication: use human-readable language without jargon; describe the exact problem concisely and precisely (not "An error occurred"); offer constructive advice on what to do next; keep a positive tone and do not blame the user, avoiding words such as "invalid", "illegal" or "incorrect".
2. Efficiency: say whether the error could be prevented with a safeguard before the user makes the mistake; keep the user's input so they can edit it instead of starting over; if you can guess the fix, offer it as a choice; if more explanation is needed, keep the message short and link to it.
3. Visibility: say where the message should appear (close to the source of the error), how it should be shown (noticeable, redundant and accessible indicators, not by color alone: the message must contain text), how its design should reflect severity (a warning that lets the user go on differs from an error that blocks them), and when it should appear (not before the user has had a chance to answer).
4. If the situation is a total failure with no recourse but to wait, say so plainly and consider a lighter tone only for that case.

Rules:
- Use only the facts in <situation>; do not invent causes, times or remedies. If a fact is missing, say what you need to know.
- Make no edits to the product.

Output: the proposed message (title and body if the interface has both), where and how to show it, the safeguards or shortcuts to add, and, if a current message was given, a short list of what you changed and why.
```

## Sources

- [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) (Nielsen Norman Group), section: Visibility Guidelines; Communication Guidelines; Efficiency Guidelines; Mitigate Failure with Novelty in Dire Situations. Used for: Error messages should be near their source, noticeable and accessible, designed by impact and not shown prematurely; written in human-readable, concise and precise language with constructive advice and a non-blaming tone; protect user effort by safeguarding, preserving input, reducing correction effort and briefly educating; novelty may soften a total failure.
