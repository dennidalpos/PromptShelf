# LEG15: Review an EU GDPR personal-data retention schedule

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Data categories, purposes and locations (`inventory`) | textarea | yes | List categories of personal data, their purposes and systems or copies that hold them. Use descriptions rather than records. |
| Current retention schedule (`schedule`) | textarea | yes | For each category, give the rule, the event that starts the period, the action at expiry and the responsible role, or mark gaps. |
| Obligations and exceptions to verify (`exceptions`) | textarea | no | Provide documented obligations and jurisdictions, or describe unresolved holds, archives or research uses without personal details. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the retention schedule against the European Commission's storage limitation guidance. Prepare findings for an internal privacy review.

<inventory>
{{inventory}}
</inventory>
<schedule>
{{schedule}}
</schedule>
{{#exceptions}}
<exceptions>
{{exceptions}}
</exceptions>
{{/exceptions}}

1. Link each category and copy to a documented purpose. Identify what starts the retention period, who owns the rule, and when data should be erased or reviewed. Flag open-ended rules, copies with no schedule, and periods without a stated justification.
2. Separate operational need from documented legal obligations with their jurisdiction and source. If an obligation or exception is asserted without evidence, identify what the privacy reviewer should verify. Do not invent a retention period or treat routine backup or archiving as a general exception.
3. Propose controls to apply and verify the schedule across relevant systems. Record the expected action, owner and evidence of completion. Flag technical constraints and cases that require approval before a change.

Use descriptions only. Do not request personal records, delete data or make a legal determination.

Output: a table of data category, purpose, current rule, justification, gap and next action, followed by questions for the privacy reviewer.
```

## Sources

- [Principles of the GDPR](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en) (European Commission), section: Storage limitation: For how long can data be kept?; Example and references. Used for: The Commission links retention to the processing purpose and applicable legal obligations, recommends deadlines for erasure or review, and describes limited longer-retention exceptions with safeguards.
