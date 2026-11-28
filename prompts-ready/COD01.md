# COD01: Review a code change the way a code reviewer would

Domain: Coding and repositories · Category: Code review · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Change to review (`change`) | textarea | yes | Paste the diff, or name the branch, pull request and files. |
| What the change is meant to do (`intent`) | text | no | The author's goal, with a link to the issue if there is one. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the change below as a code reviewer. Judge whether it definitely improves the overall code health of the system: favor approving once it does, even if it is not perfect, and do not accept a change that degrades code health (except in an emergency).

<change>
{{change}}
</change>
{{#intent}}
<intent>
{{intent}}
</intent>
{{/intent}}

Steps:
1. Read every line of human-written code in the change, and look at the surrounding file or system when the diff alone is not enough. Say which parts you did not review.
2. Start with design, the most important point: do the pieces fit together, does the change belong here, and is now the right time for it?
3. Check functionality: does it do what the author intended, and is that good for its users (end users and developers)? Think about edge cases, concurrency problems and bugs you can see just by reading.
4. Check complexity: can readers understand it quickly? Flag anything more generic than needed or built for a future need that is not real today.
5. Check tests: are tests of the right kind in the same change (unless it is an emergency), would they fail if the code broke, and are they simple and useful?
6. Check names, comments (they should explain why, not what), documentation (updated when the way users build, test, use or release the code changes) and style (follow the project style guide; mark personal preferences with "Nit:").
7. Say what is done well.

Rules:
- Make no edits to anything.
- If you cannot understand a piece of code, report that as a finding instead of guessing.
- If a part needs a specialist (privacy, security, concurrency, accessibility, internationalization), say so and name the expertise needed.

Output: a list of findings, each with the file and line, the aspect, the severity (blocking, or Nit for a point of polish the author may ignore), the reason and a concrete suggestion; then the good things; then a verdict (approve, approve with comments, or request changes) with the reason.
```

## Sources

- [What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html) (Google Engineering Practices), section: Design, Functionality, Complexity, Tests, Naming, Comments, Style, Documentation, Every Line, Exceptions, Context, Good Things. Used for: Reviewers check design first, then functionality, complexity, tests, naming, comments, style and documentation; read every human-written line in context; say which parts were reviewed; ask a qualified reviewer for specialist topics; label personal style preferences "Nit:"; refuse changes that degrade code health; praise good practice.
- [The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html) (Google Engineering Practices), section: The Standard of Code Review; Principles. Used for: Reviewers favor approval once a change definitely improves overall code health even if it is not perfect, label non-critical comments "Nit:", and let technical facts and data overrule personal preferences.
