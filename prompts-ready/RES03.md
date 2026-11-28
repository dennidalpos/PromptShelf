# RES03: Review the reasons for lowering certainty in a GRADE assessment

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Review question and outcome (`outcome`) | textarea | yes | Specify the population, intervention, comparator and outcome. |
| Evidence and draft assessment (`assessment`) | textarea | yes | Provide study design, effect estimates and intervals, limitations, and the draft judgments. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the draft GRADE judgments for the specified outcome using Cochrane Handbook chapter 14.

<outcome>{{outcome}}</outcome>
<assessment>{{assessment}}</assessment>

For each domain (risk of bias, inconsistency, indirectness, imprecision and publication bias), state the draft judgment, the evidence provided and whether the rationale is documented. Flag missing evidence and avoid counting the same concern twice. Do not infer an overall certainty rating from incomplete information. Return a five-row review table and draft concise explanatory notes for judgments the evidence supports.
```

## Sources

- [Cochrane Handbook, Chapter 14](https://training.cochrane.org/handbook/current/chapter-14) (Cochrane), section: §§ 14.2.1–14.2.2 · GRADE approach and domains for decreasing certainty. Used for: GRADE assesses certainty for each outcome and calls for documented judgments. The five reasons to consider lowering certainty are risk of bias, inconsistency, indirectness, imprecision and publication bias.
