# RES08: Check whether a study needs clinical trial registration and whether its registration meets the ICMJE policy

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The study (`study`) | textarea | yes | Design, how participants are assigned, the intervention and the health outcomes measured, dates (first participant consent), and where it was done. |
| Registration details (`registration`) | textarea | no | The registry, registration number and date first submitted, when the first participant was enrolled, and the registry fields filled in. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the study below against the ICMJE policy on clinical trial registration. Report findings only; the journal decides whether to accept a registration.

<study>
{{study}}
</study>
{{#registration}}
<registration_details>
{{registration}}
</registration_details>
{{/registration}}

Steps:
1. Is it a clinical trial under the ICMJE definition? A clinical trial is any research project that prospectively assigns people or groups to an intervention, with or without comparison or control groups, to study the relationship between a health-related intervention (drugs, surgery, devices, behavioural treatments, educational programs, dietary interventions, quality improvement, process-of-care changes) and a health outcome (any biomedical or health-related measure, including pharmacokinetics and adverse events). Explain the decision with the facts given.
2. If it is, was it registered in a public registry at or before the time of first participant consent? Compare the date first submitted with the enrollment date. Retrospective registration, for example at manuscript submission, does not meet the purposes of registration (preventing selective publication and reporting, duplication of effort, informing patients and ethics boards).
3. Is the registry acceptable? A primary register of the WHO ICTRP with the minimum 24-item data set, or ClinicalTrials.gov. The registration is inadequate if any of the 24 fields is missing or uninformative, or if it is not publicly accessible (for example some device trials in a lock box, which the investigators must opt out of before approval, or phase I trials submitted to CTIS). Approval from an ethics committee or review board does not replace registration.
4. Secondary analyses of a parent trial are not registered separately; they cite the parent registration number.
5. Results and reporting: authors must meet their funders' and regulators' requirements for reporting aggregate results in the registry and explain any discrepancy between registry and publication; the registration number should appear at the end of the abstract and at the first use of a trial acronym.
6. If it is not a trial (observational or other designs), say that registration is encouraged but not required by the ICMJE.

Rules:
- Use only the facts given; ask for dates and numbers that are missing.
- Do not advise how to disguise a late registration; recommend explaining the circumstances to the editor.
- Make no edits.

Output: a table (question, answer, facts relied on), the verdict (registration required and met, required and not met, not required), and the next steps.
```

## Sources

- [Clinical Trial Registration](https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/clinical-trial-registration.html) (ICMJE Recommendations), section: 1. Registration; Results Reporting. Used for: The ICMJE requires prospective registration of clinical trials, as defined, in a WHO ICTRP primary registry or ClinicalTrials.gov with the full 24-item data set before first participant enrollment; ethics approval does not substitute, and non-trial designs are encouraged but not required.
