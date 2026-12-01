# LEG16: Map controller and processor roles by processing activity under the EU GDPR

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Processing activities and parties (`operations`) | textarea | yes | List the processing activities and participating organizations. Describe the data categories without records or identifiers. |
| Decisions, instructions and separate uses (`decisions`) | textarea | yes | For each activity, describe who decides why and how the data is used, who gives or follows instructions, and any separately stated purpose. |
| Agreements and outstanding evidence (`agreements`) | textarea | no | Summarize role clauses, documented instructions or approvals for other service providers. Omit confidential text. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare a preliminary GDPR role map using the EDPB guide for small businesses. Use descriptions rather than personal records. This is support for internal review, not legal advice.

<operations>
{{operations}}
</operations>
<decisions>
{{decisions}}
</decisions>
{{#agreements}}
<agreements>
{{agreements}}
</agreements>
{{/agreements}}

1. Evaluate each activity separately. Identify the evidence of who determines the purpose and how the activity is carried out, including whether parties decide together or act on another party's instructions. Compare the observed responsibilities with any contract labels.
2. Suggest a provisional role per party and activity. Flag possible joint decisions, independent purposes and processing on behalf of another party as distinct patterns. Record unknowns where the facts could support more than one role.
3. List follow-up evidence for the privacy reviewer. Where relevant, look for a documented allocation of joint responsibilities, a binding controller–processor arrangement, or written authorization and an agreement for sub-processing. Identify who should confirm each unresolved item.

Do not make a legal determination, conclude that a relationship is compliant or ask for personal data.

Output: a table of activity, party, decision or instruction evidence, provisional role and next verification step.
```

## Sources

- [Data controller or data processor](https://www.edpb.europa.eu/sme/learn-the-basics/data-controller-or-data-processor_en) (European Data Protection Board), section: What is a data controller?; What is a joint controller?; What is a data processor?; What is a sub-processor?; Checklist of responsibilities. Used for: The EDPB distinguishes roles by who determines the processing purposes and means and who acts on instructions. Its guidance also addresses allocation of responsibilities between joint controllers and written authorization and a contract for sub-processing.
