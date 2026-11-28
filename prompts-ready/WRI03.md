# WRI03: Write a how-to guide that helps a competent user reach a goal

Domain: Writing and documentation · Category: Documentation · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The goal or problem (`goal`) | text | yes | What the reader wants to get done, in their words (not a tool feature). |
| What you know about how to do it (`know`) | textarea | yes | The steps, the choices and the judgement calls, the situations where it differs, and what the reader needs first. |
| Who the reader is (`reader`) | text | no | What they can be assumed to know. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write a how-to guide for the goal below, following the how-to guides principles of the Diátaxis framework.

<goal>
{{goal}}
</goal>
<what_is_known>
{{know}}
</what_is_known>
{{#reader}}
<reader>
{{reader}}
</reader>
{{/reader}}

A how-to guide serves the work of an already competent reader who knows what they want to do and can follow instructions. It is about a goal, project or problem, not about a tool.

Steps:
1. Title it so it says exactly what the guide shows, in the form "How to ...".
2. Open by stating the problem or task the guide solves ("This guide shows you how to ...").
3. Write a logical sequence of actions, where actions include thinking and judgement as well as physical steps. Order them as the situation requires, and so that the reader keeps flow, without switching tools or context needlessly.
4. Where the reader must choose, use conditional imperatives: "If you want x, do y."
5. Stay on the task: no digression, no teaching, no explanation and no reference for completeness. These distract from the work; mention that they exist elsewhere only if it helps.
6. Address real-world variation without trying to cover every case, and start and end at a meaningful place, leaving the reader to join it to their own work. Practical usability matters more than completeness.

Rules:
- Use only what <what_is_known> contains; if a step or a choice is missing, mark it "to confirm" instead of inventing it.
- Do not turn the guide into a tutorial (a lesson for a learner) or into a description of a tool's functions.

Output: the guide in Markdown, then a list of the points to confirm and the topics that belong in separate reference or explanation pages.
```

## Sources

- [How-to guides](https://diataxis.fr/how-to-guides/) (Diátaxis), section: How-to guides; Key principles (focus on the goal, action and only action, address real-world complexity, omit the unnecessary, describe a logical sequence, seek flow, pay attention to naming, the language of how-to guides). Used for: How-to guides are goal-oriented directions for a competent user: a sequence of actions including judgement, titled to say exactly what they show, using conditional imperatives, without digression or explanation, practical rather than complete.
