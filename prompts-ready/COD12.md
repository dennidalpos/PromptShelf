# COD12: Draft a response to developer pushback on a code review comment, following the Google guidance

Domain: Coding and repositories · Category: Code review · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The review thread (`thread`) | textarea | yes | Paste your original comment, the developer's reply and the relevant code. |
| Context (`stakes`) | textarea | no | Is it an emergency, how big is the problem, whether the developer proposes a later cleanup, and any team rules. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the reviewer's reply to the pushback below, following the Google Engineering Practices page "Handling pushback in code reviews".

<review_thread>
{{thread}}
</review_thread>
{{#stakes}}
<context>
{{stakes}}
</context>
{{/stakes}}

Steps:
1. Decide who is right. Take a moment to consider whether the developer is correct: they are often closer to the code. Ask whether their argument makes sense and whether it makes sense from a code health perspective. If so, the reply says that they are right and lets the issue drop.
2. If the developer is not right, explain further why the suggestion is correct. A good explanation shows that you understood the reply and adds information about why the change is requested. If the suggestion improves code health and justifies the extra work, keep advocating for it; improvement tends to happen in small steps, and it may take several rounds for the point to sink in. Stay polite and say that you hear them but disagree.
3. If the pushback is "I will clean it up later": experience shows that cleanup usually never happens once the change is in. If the change introduces new complexity, it should be cleaned up before submission unless it is an emergency. If the change exposes surrounding problems that cannot be fixed now, the developer should file a bug for the cleanup and assign it to themselves, optionally with a TODO comment that references the bug.
4. If the complaint is general strictness, note that complaints tend to fade as review responses get faster and as the value of the reviews becomes visible; if a conflict cannot be resolved, point to the Google "standard of code review" principles.
5. Keep the tone: upset is usually about the way comments are written rather than the insistence on quality, so the reply stays courteous and about the code.

Rules:
- Base the reply only on the thread given; do not invent facts about the code.
- If the developer is right, say so plainly; do not defend a weak suggestion.
- Make no edits to the code.

Output: your assessment (developer right, partly right, or reviewer right, with the reason in two lines), then the draft reply, and the follow-up action if any (bug to file, TODO).
```

## Sources

- [Handling pushback in code reviews](https://google.github.io/eng-practices/review/reviewer/pushback.html) (Google Engineering Practices), section: Who is right?; Upsetting Developers; Cleaning It Up Later; General Complaints About Strictness. Used for: When a developer pushes back, first consider whether they are right; if not, explain again politely and keep advocating for code health improvements, and do not accept "clean it up later" except in emergencies, where a self-assigned bug should be filed.
