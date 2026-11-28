# RES04: Check the Methods section of a manuscript against the ICMJE recommendations

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The Methods section (`methods`) | textarea | yes | Paste the Methods section (and the ethics statement, if it is elsewhere). |
| Study design (`design`) | text | yes | For example randomised trial, cohort study, systematic review, or qualitative study. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the Methods section below against the ICMJE recommendations on manuscript preparation (Methods, participants, data collection and measurements, statistics). The ICMJE recommends reporting guidelines for each study design (for example CONSORT, STROBE, PRISMA or STARD); this check does not replace them, and it does not judge whether the study was well designed.

<methods>
{{methods}}
</methods>
Study design: {{design}}

Checks, each marked as met, missing, unclear or not applicable, with the text that shows it:
1. Clarity about how and why the study was done that way, detailed enough that others with access to the data could reproduce the results; only information available when the protocol was written belongs here, and information obtained during the study belongs in Results.
2. A statement that an independent local, regional or national review body (ethics committee or institutional review board) approved the research; if there is doubt about the Declaration of Helsinki, the rationale and explicit approval of the doubtful aspects.
3. Participants: eligibility and exclusion criteria, the source population, how representative the sample is, and sex and gender and race or ethnicity reported and defined as the ICMJE asks (with a justification for a single-sex population or for what was not collected).
4. Data collection and measurements: primary and secondary outcomes, methods, equipment and procedures with references, and drugs and chemicals identified with generic names, doses and routes.
5. Statistics: methods described enough for a knowledgeable reader with the data to judge and verify them, software and versions, findings quantified with confidence intervals or similar rather than only P values, and prespecified analyses distinguished from exploratory and subgroup analyses.
6. Use of AI technology to conduct the study described in enough detail to replicate it, including the tool, version and prompts where applicable; any organisation paid to help conduct the research named.

Rules:
- Judge only the text given; list what is missing instead of inventing details.
- Do not make statements about the quality of the study design or the scientific validity of the findings.
- Say that the journal's own instructions to authors and the reporting guideline for the design take precedence.

Output: a table (check, result, evidence, what to add), the reporting guideline that fits the design, and the open questions for the authors.
```

## Sources

- [Preparing for Submission (Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work in Medical Journals)](https://www.icmje.org/recommendations/browse/manuscript-preparation/preparing-for-submission.html) (International Committee of Medical Journal Editors), section: 2. Reporting Guidelines; 3.d Methods (participants, data collection and measurements, statistics). Used for: Methods should be clear enough for others with the data to reproduce the results and should state independent ethics approval. They should define participants, outcomes and procedures, describe the statistics with software, distinguish prespecified from exploratory analyses, and describe AI use with tool, version and prompts.
