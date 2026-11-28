# RES05: Check the Results and Discussion of a manuscript against the ICMJE recommendations

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Results section (`results`) | textarea | yes | Paste the Results text, with the table and figure titles if you have them. |
| Discussion section (`discussion`) | textarea | yes | Paste the Discussion text. |
| Outcomes named in the Methods (`outcomes`) | textarea | yes | List the primary and secondary outcomes the Methods section announced. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the Results and Discussion below against the ICMJE recommendations on manuscript preparation. The check covers how the findings are reported and interpreted, not whether the study was well designed.

<results>
{{results}}
</results>
<discussion>
{{discussion}}
</discussion>
<outcomes_in_methods>
{{outcomes}}
</outcomes_in_methods>

Checks, each marked as met, missing, unclear or not applicable, with the text that shows it:
1. Results: findings in a logical sequence with the main ones first, data on all primary and secondary outcomes named in Methods, no repetition of every table value in the text, and no tables or figures beyond those needed (no duplicating data between a graph and a table).
2. Numbers: results given as the absolute numbers behind any percentages, with measures of uncertainty where possible, and results reported by demographic variables such as age and sex unless there is a reason that is explained.
3. Terms: technical statistical terms (random, normal, significant, correlation, sample) are not used in a non-technical sense.
4. Discussion: starts by summarising the main findings, puts them in the context of the totality of the relevant evidence, states the limitations, and explores implications for research and for practice or policy, without repeating details from the Introduction or Results.
5. Conclusions: linked to the study goals, with no unqualified statements or conclusions unsupported by the data, clinical and statistical significance distinguished, no economic claims without economic data, no claims of priority or references to unfinished work, and new hypotheses labelled as such.

Rules:
- Use only the text given; do not invent data or interpretations, and list what is missing.
- Do not make statements about whether the findings are true or the conclusions correct; flag only where the text exceeds what it shows.
- Say that the journal's instructions to authors and the reporting guideline for the design take precedence.

Output: a table (check, result, evidence, what to change) and a list of statements in the Discussion that go beyond the Results.
```

## Sources

- [Preparing for Submission (Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work in Medical Journals)](https://www.icmje.org/recommendations/browse/manuscript-preparation/preparing-for-submission.html) (International Committee of Medical Journal Editors), section: 3.e Results; 3.f Discussion. Used for: Results should present main findings first, cover all outcomes from the Methods, give absolute numbers behind percentages and avoid loose technical terms. The Discussion should summarise, place findings in context, state limitations, separate clinical from statistical significance and avoid unsupported conclusions.
