# LEG17: Map potential GDPR data transfers outside the EEA for privacy review

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Data flows and parties (`flows`) | textarea | yes | Describe which organization makes which categories of personal data available to whom, where access takes place and any onward disclosures. Omit real records. |
| Current evidence and safeguards (`controls`) | textarea | yes | Summarize applicable contracts, documented transfer mechanisms and assessments, or mark unknowns. Do not include confidential text. |
| Planned changes and remote access (`changes`) | textarea | no | Describe potential new regions, suppliers, subprocessors or support teams with remote access. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare a preliminary inventory of potential transfers under GDPR Chapter V using the EDPB small-business guide. This is planning support for an internal privacy review.

<flows>
{{flows}}
</flows>
<controls>
{{controls}}
</controls>
{{#changes}}
<changes>
{{changes}}
</changes>
{{/changes}}

1. For each flow, check evidence for all three criteria: an exporter subject to the GDPR for the processing, personal data made available to another organization, and a recipient in a non-EEA country or an international organization. Include remote access and onward disclosures where another organization may receive or access the data. Keep unclear cases open.
2. Record any documented adequacy decision or transfer safeguard and flag its current scope, applicability and effectiveness for verification. Distinguish an exceptional derogation from a mechanism intended for recurring use. Do not guess whether a particular country or recipient is covered.
3. Where safeguards are proposed, list evidence needed about their effectiveness in the destination and any supplementary measures. Assign unresolved issues to a reviewer and flag uncertainty before a new flow is enabled.

Use descriptions only. Do not request personal data, approve a transfer, alter access or issue a legal determination.

Output: a table of flow, parties, destination, evidence for the criteria, proposed mechanism to verify and next review step.
```

## Sources

- [International data transfers](https://www.edpb.europa.eu/sme/be-compliant/international-data-transfers_en) (European Data Protection Board), section: When does a transfer of personal data outside the EEA occur?; How to transfer personal data outside the EEA?; Supplementary measures post Schrems II ruling; Data transfers on the basis of derogations. Used for: The EDPB identifies three cumulative conditions for a Chapter V transfer. It describes adequacy, safeguards and exceptional derogations, and stresses checking the effectiveness of safeguards in the destination and supplementary measures where needed.
