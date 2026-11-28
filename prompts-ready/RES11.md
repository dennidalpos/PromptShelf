# RES11: Check ethics approval and patient privacy consent for a manuscript against the ICMJE protection of research participants

Domain: Research and study · Category: Research reporting · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The study (`study`) | textarea | yes | Design, where it was done, who the participants are, the review body and approval, and any animal work. |
| Identifying material (`identifying`) | textarea | no | Descriptions, photographs, images, pedigrees or data in the manuscript that could identify a patient, and the consent obtained. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the study below against the ICMJE section "Protection of Research Participants". Report findings only; editors form their own judgment on whether the research was conducted appropriately.

<study>
{{study}}
</study>
{{#identifying}}
<identifying_material>
{{identifying}}
</identifying_material>
{{/identifying}}

Checks, each marked as met, missing or unclear, with the evidence:
1. Planning, conduct and reporting follow the Declaration of Helsinki as revised in 2024.
2. Approval to conduct the research was obtained from an independent local, regional or national review body (ethics committee or institutional review board), with documentation available when editors ask. If there is doubt about conformity with the Declaration, the authors must explain their rationale and show that the review body explicitly approved the doubtful aspects. Approval does not stop editors from forming their own judgment.
3. Privacy: identifying information (names, initials, hospital numbers) must not appear in text, photographs or pedigrees unless essential for scientific purposes and the patient, parent or guardian gives written informed consent for publication, which requires showing the identifiable patient the manuscript and telling them whether the material may be online as well as in print. The consent should be written and archived with the journal, the authors or both according to local law; some journals prefer the author to archive it and attest in writing.
4. Nonessential identifying details are omitted; informed consent is obtained whenever anonymity is in doubt (masking the eye region in photographs is not enough); if details are deidentified, the authors assure that the change does not distort scientific meaning.
5. The published article states when informed consent was obtained.
6. Animal experiments say whether institutional and national standards for the care and use of laboratory animals were followed.

Rules:
- Use only the facts given; ask for the approval reference and consent status when they are missing.
- Do not state that consent or approval exists unless the facts say so; local laws vary, so say that the journal and a lawyer should confirm the consent requirements.
- Make no edits.

Output: a table (check, status, evidence, action), a draft ethics and consent statement built only from the facts, and the open questions.
```

## Sources

- [Protection of Research Participants](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/protection-of-research-participants.html) (ICMJE Recommendations), section: Protection of Research Participants. Used for: Research must follow the Declaration of Helsinki with independent ethics approval, patients' identifying information needs written informed consent unless unnecessary, nonessential details are omitted, and animal work states the care standards followed.
