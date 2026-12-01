# LEG14: Screen a planned EU personal-data process for DPIA review

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Planned processing (`processing`) | textarea | yes | Describe the purpose, data categories, affected groups, scale, duration and workflow. Use descriptions rather than personal records. |
| Risk indicators and current safeguards (`evidence`) | textarea | yes | Describe relevant monitoring, profiling, dataset matching, vulnerable groups, or significant decisions, and the measures already planned. |
| National guidance or prior review (`jurisdiction`) | textarea | no | Provide the applicable Member State and any relevant authority list or previous DPIA reference, if known. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare a preliminary Data Protection Impact Assessment (DPIA) screening for the planned EU processing using the EDPB small-business guide. This supports an internal review and is not legal advice.

<processing>
{{processing}}
</processing>
<evidence>
{{evidence}}
</evidence>
{{#jurisdiction}}
<jurisdiction>
{{jurisdiction}}
</jurisdiction>
{{/jurisdiction}}

1. Summarize the purpose, scope and effects on people. Check for indicators such as evaluation or scoring, significant automated decisions, systematic monitoring, sensitive data at scale, combining datasets and vulnerable groups. Record the evidence and unknowns for relevant indicators.
2. Flag evidence that the processing is likely to present high risk to people's rights and freedoms. Treat the indicator count as a screening aid. Refer potentially applicable national lists and uncertain cases to the privacy reviewer, and do not infer an exemption from silence.
3. Outline what a DPIA would need to document: the processing and purpose, necessity and proportionality, risks to individuals and proposed safeguards. Identify evidence needed to assess residual risk, and escalate any apparently high residual risk for review of prior consultation obligations.

Use descriptions only. Do not request personal records, approve the launch or make a legal determination.

Output: a screening table of indicator, evidence, uncertainty and next action, followed by a prioritized list of questions for the privacy reviewer.
```

## Sources

- [Be compliant: Data Protection Impact Assessments](https://www.edpb.europa.eu/sme/be-compliant/be-compliant_en) (European Data Protection Board), section: How to conduct a data protection impact assessment?; When to do a DPIA?; What to include in a DPIA?; Prior consultation during a DPIA. Used for: The EDPB ties the need for a DPIA to likely high risk to people, lists factors and types of processing to examine, and describes assessing necessity, proportionality, risks and safeguards. It calls for consultation where high residual risk remains.
