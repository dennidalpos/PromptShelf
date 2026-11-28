# RES02: Draft the structured abstract of a systematic review following PRISMA 2020 for Abstracts

Domain: Research and study · Category: Research reporting · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Review facts (`facts`) | textarea | yes | Objective, eligibility criteria, sources and last search dates, risk-of-bias and synthesis methods. |
| Results (`results`) | textarea | yes | Number of included studies and participants, their characteristics, main outcomes with estimates and intervals, direction of effect. |
| Limitations, interpretation, funding, registration (`other`) | textarea | yes | Main limitations of the evidence, your interpretation, primary funding source, register name and number. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the structured abstract of the systematic review below, following the PRISMA 2020 for Abstracts checklist (Page et al., BMJ 2021).

<review_facts>
{{facts}}
</review_facts>
<results>
{{results}}
</results>
<other_information>
{{other}}
</other_information>

Write the abstract with these items, in this order:
1. Title: identify the report as a systematic review.
2. Objectives: an explicit statement of the main objective(s) or question(s).
3. Eligibility criteria: inclusion and exclusion criteria.
4. Information sources: databases and registers used, with the date each was last searched.
5. Risk of bias: methods used to assess risk of bias in the included studies.
6. Synthesis of results: methods used to present and synthesise results.
7. Included studies: total number of studies and participants and a summary of relevant characteristics.
8. Results for main outcomes, preferably with the number of studies and participants for each; for a meta-analysis, the summary estimate with its confidence or credible interval; for group comparisons, the direction of the effect (which group is favoured).
9. Limitations of the evidence, such as risk of bias, inconsistency and imprecision.
10. Interpretation: a general interpretation of the results and important implications.
11. Funding: the primary source of funding.
12. Registration: register name and registration number.

Rules:
- Use only the facts given; where an item has no information, write "[not provided: item name]" instead of inventing it.
- Report numbers exactly as given and keep interpretation within what the results support.
- Respect any word limit the user states in the custom directives; if none, keep each item to one or two sentences.

Output: the abstract with a heading for each item, then a list of the items that still lack information.
```

## Sources

- [The PRISMA 2020 statement: an updated guideline for reporting systematic reviews](https://pmc.ncbi.nlm.nih.gov/articles/PMC8005924/) (BMJ 2021;372:n71 (Page et al.), via PubMed Central), section: Table 2: PRISMA 2020 for Abstracts checklist. Used for: The abstract checklist has 12 items: title, objectives, eligibility criteria, information sources with search dates, risk of bias methods, synthesis methods, included studies, results of main outcomes, limitations of evidence, interpretation, funding and registration.
