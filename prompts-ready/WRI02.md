# WRI02: Sort documentation into tutorials, how-to guides, reference and explanation

Domain: Writing and documentation · Category: Documentation · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The documentation (`docs`) | textarea | yes | List the pages or sections with a title and a line or two about each, or paste a page. |
| Who uses it (`users`) | text | no | The kinds of users and what they come to do. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Sort the documentation below by the kind of need each part serves, following the Diátaxis framework, and propose how to reorganize it.

<documentation>
{{docs}}
</documentation>
{{#users}}
<users>
{{users}}
</users>
{{/users}}

The four forms and the compass:
- Tutorial: informs action and serves the acquisition of skill. It is a lesson in which the learner learns by doing something meaningful toward an achievable goal.
- How-to guide: informs action and serves the application of skill. It guides the reader through a problem or toward a result, and is goal-oriented.
- Reference: informs cognition and serves the application of skill. It is a technical description of the machinery and how to operate it, information-oriented.
- Explanation: informs cognition and serves the acquisition of skill. It deepens understanding of a subject with context, reasons and alternatives.
To decide, ask two questions of each part: does it inform action (practical steps) or cognition (knowledge, thinking)? Does it serve acquisition (study) or application (work)?

Steps:
1. For each page or section, answer the two questions, give the form it belongs to, and the reason in one line.
2. Flag content that mixes forms (for example a how-to guide that stops to explain, or a tutorial that turns into reference) and say how to split it and where each part should go.
3. Note gaps: a form that has no content for a user need you were given.
4. Propose a structure with the four forms as the organizing idea, naming the pages to create, merge, move or split. Do not insist on the form names if the existing names serve the readers; use the terms flexibly.

Rules:
- Judge only what is in <documentation>; if a page is described too briefly to classify, say what you need to see.
- Make no edits to the documentation.

Output: a table (page or section, form, reason, problem, action), then the gaps, then the proposed structure.
```

## Sources

- [The compass](https://diataxis.fr/compass/) (Diátaxis), section: The compass; Using the compass. Used for: Two questions (action or cognition, acquisition or application) decide whether content is a tutorial, how-to guide, reference or explanation; the terms can be used flexibly and at any scale.
- [Tutorials](https://diataxis.fr/tutorials/) (Diátaxis), section: Tutorials. Used for: A tutorial is a learning-oriented lesson in which the learner learns by doing something meaningful toward an achievable goal.
- [How-to guides](https://diataxis.fr/how-to-guides/) (Diátaxis), section: How-to guides. Used for: A how-to guide is goal-oriented and guides the reader through a problem or toward a result.
- [Reference](https://diataxis.fr/reference/) (Diátaxis), section: Reference. Used for: Reference is a technical, information-oriented description of the machinery and how to operate it.
- [Explanation](https://diataxis.fr/explanation/) (Diátaxis), section: Explanation. Used for: Explanation deepens understanding with context, reasons, alternatives and perspective.
