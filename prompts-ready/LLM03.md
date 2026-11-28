# LLM03: Define success criteria and an evaluation plan for an LLM feature

Domain: AI and LLM · Category: AI evaluation · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The LLM feature (`feature`) | textarea | yes | What it does for the user and what a good output looks like. |
| What matters most (`risks`) | textarea | yes | For example accuracy, tone, privacy, consistency, latency, cost, safety. |
| Data you already have (`data`) | textarea | no | Real examples, labelled data, edge cases and any current baseline. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the success criteria and the evaluation plan for the LLM feature below, following the Anthropic documentation "Define success criteria and build evaluations".

<feature>
{{feature}}
</feature>
<priorities>
{{risks}}
</priorities>
{{#data}}
<existing_data>
{{data}}
</existing_data>
{{/data}}

Steps:
1. Write success criteria that are specific, measurable, achievable and relevant. Replace vague statements ("it should work well") with a metric, a target and the test set it applies to, and add a baseline when one exists. Mark any target as a proposal to be confirmed against benchmarks, past experiments or expert knowledge, since it must not exceed what current models can do.
2. Cover several dimensions where they matter, chosen from: task fidelity, consistency, relevance and coherence, tone and style, privacy preservation, context utilization, latency and price. Even hard-to-measure topics such as safety can be given a number, for example the share of outputs flagged in a large number of trials.
3. Design the evaluations: they must reflect the real distribution of the task, include edge cases (irrelevant or missing input, very long input, poor or harmful user input, ambiguous cases even humans would not agree on), be automated whenever possible (multiple choice, string match, code-graded or LLM-graded), and favor more questions with slightly lower signal over fewer hand-graded ones.
4. Propose the first test cases from <existing_data>, mark which are edge cases, and name how each will be graded.
5. Say how results will be compared over time (A/B testing against a baseline or earlier version, user feedback signals).

Rules:
- Do not invent numeric targets as if they were facts: label them as proposals.
- Use only the data in the tags and ask for more where it is thin.

Output: the criteria table (dimension, metric, target, how measured), the test case plan with edge cases and grading method, the comparison plan, and the open questions.
```

## Sources

- [Define success criteria and build evaluations](https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests) (Anthropic (Claude Platform Docs)), section: Define your success criteria; Build evaluations (eval design principles). Used for: Good success criteria are specific, measurable, achievable and relevant, and most use cases need several dimensions. Evals should mirror the real task, cover edge cases, be automated where possible and favor volume over hand-graded quality.
