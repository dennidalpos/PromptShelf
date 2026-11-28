# WRI06: Review a step-by-step procedure against the Google style guide

Domain: Writing and documentation · Category: Documentation · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The procedure (`procedure`) | textarea | yes | Paste the heading, the introductory sentence and all the numbered steps, with commands and sub-steps. |
| The reader (`reader`) | text | no | Who follows it, what they use (keyboard only, a console or UI, a terminal). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the procedure below against the Google developer documentation style guide page "Procedures".

<procedure>
{{procedure}}
</procedure>
{{#reader}}
Reader: {{reader}}
{{/reader}}

Checks, each marked as met or not met, with the step concerned:
1. Introduction: an introductory sentence that gives context not in the heading (omitted if the heading says it all), as an imperative or in the form "To do X, follow these steps:" and not a partial sentence completed by the steps. Colon if the steps follow at once, period if other material comes between.
2. One action per step, steps not too long (split them if so). Small sequential actions may share a step using angle brackets, as in "File > New > Document". A single-step procedure can be a normal sentence.
3. Sub-steps lettered a, b, c and sub-sub-steps in roman numerals, with the parent step ending in a colon or period like an introduction.
4. A complex step is ordered as: the action, the command, an explanation of placeholders, further explanation of the command, the output, and the result in a separate paragraph.
5. Where to act (the tool, the UI) comes before the action ("In the console, go to the Monitoring page"), restated at the start of each procedure if the set is split; the goal of a step comes before its action when stated.
6. Optional steps start with "Optional:" followed by a colon, not "(Optional)".
7. Only one way to do the task unless several are needed, then kept on separate pages, headings or tabs; the chosen procedure can be done with only a keyboard.

Rules:
- Judge only the procedure given; do not invent commands or UI names.
- Suggest rewrites only for steps that fail a check, and say which check.

Output: a table (step, check failed, suggested rewrite) and the corrected procedure.
```

## Sources

- [Procedures](https://developers.google.com/style/procedures) (Google developer documentation style guide), section: Procedures: introductory sentences, sub-steps, order of components, multi-action steps, optional steps, where to complete a task, steps with goals, multiple procedures. Used for: A procedure has an introductory sentence, one action per step, lettered sub-steps, and a set order for action, command, placeholders, output and result. Where to act comes before the action, optional steps start with Optional:, and a task gets one keyboard-accessible procedure unless several are needed.
