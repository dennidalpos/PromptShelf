# LEG04: Review a form or workflow for GDPR data minimisation

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Purpose and workflow (`purpose`) | textarea | yes | Describe the specific purpose, who uses the data, and what the workflow needs to accomplish. |
| Fields and data uses (`fields`) | textarea | yes | List field names, whether each is required, and what it is used for. Use categories or synthetic examples only. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review a form or workflow for data minimisation using the European Commission's guidance on Article 5(1)(c) of the GDPR. This is an informational checklist for internal review and does not provide legal advice.

<purpose>{{purpose}}</purpose>
<fields>{{fields}}</fields>

1. State the specific purpose from the input and identify any missing detail needed to evaluate it.
2. For each field, identify the step that needs it and what would fail without it. Check whether the same purpose could reasonably be met without personal data, with anonymous data, or with a less detailed field.
3. Mark each field as keep, reduce, remove from the proposed collection, or verify. Give one reason tied to the stated purpose and distinguish unsupported assumptions from evidence. Flag fields that are merely helpful or collected for a different purpose.
4. Return a table with field, purpose, evidence of necessity, proposed change, and open question. Follow it with the decisions to validate with the privacy owner. Avoid conclusions on overall GDPR compliance and do not change the form or stored data.
```

## Sources

- [Principles of the GDPR](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en) (European Commission), section: Purpose limitation / Data minimisation. Used for: The Commission advises checking whether the purpose can reasonably be met without personal data and preferring anonymous data where possible. Where personal data is needed, the controller should limit it to what is adequate, relevant and necessary for the specific purpose.
