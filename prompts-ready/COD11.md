# COD11: Write the description of a change (what and why) that future developers can find and understand

Domain: Coding and repositories · Category: Git and commits · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The change (`change`) | textarea | yes | What the change does: the diff summary, the files touched and the behavior before and after. |
| Why and background (`why`) | textarea | no | The problem solved, decisions made that the code does not show, alternatives rejected, known shortcomings, bug numbers, benchmarks and links to design documents. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the description of the change below, following the Google Engineering Practices page "Writing good CL descriptions". The description is a permanent public record of the change that many people may read over the years.

<change>
{{change}}
</change>
{{#why}}
<why_and_background>
{{why}}
</why_and_background>
{{/why}}

Structure:
1. First line: a short summary of specifically what the change does, written as a complete sentence in the imperative ("Delete the FizzBuzz RPC and replace it with the new system", not "Deleting..."), followed by a blank line. It must stand alone in a history summary and be informative enough to distinguish this change from others.
2. Body: fill in the details so a reader understands the change as a whole: the problem being solved and why this is the best approach, any shortcomings of the approach, and relevant background such as bug numbers, benchmark results and links to design documents. The rest of the body need not be imperative.
3. Make it findable and self-contained: someone may search for it from a faint memory, and may then need to know why the change was made (reading the code shows what it does, not why it exists). Links to external resources may become inaccessible, so include enough context in the text itself.
4. For a refactoring, say what changed compared with before and the context, that the solution may not be ideal, and the direction of future steps.
5. Even small changes deserve some attention to detail and context.

Avoid inadequate descriptions such as "Fix bug", "Fix build", "Add patch", "Moving code from A to B", "Phase 1" or "Add convenience functions": say which bug, what was done to fix it, and why.

Rules:
- Use only the facts given; where the reason or context is missing, list it as a question instead of inventing it.
- Do not describe the code line by line; keep the focus on what and why.
- Make no edits to the code.

Output: the description (first line, blank line, body), then the list of questions for the author.
```

## Sources

- [Writing good CL descriptions](https://google.github.io/eng-practices/review/developer/cl-descriptions.html) (Google Engineering Practices), section: First Line; Body is Informative; Bad CL Descriptions; Good CL Descriptions. Used for: A change description should have a short imperative first line that stands alone and an informative body saying what changed and why, with context, shortcomings and background, because it becomes a permanent record future developers will search.
