# LEG13: Plan an EU GDPR response to a personal-data access request

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Anonymized request and receipt date (`request`) | textarea | yes | Describe the scope and date received. Use placeholders for names and identifiers. Do not include personal data or identity documents. |
| Data locations and response process (`systems`) | textarea | yes | List the types of systems and records, responsible roles, possible delivery channels and checks already in place. Do not paste records. |
| Possible complications (`issues`) | textarea | no | Describe, without personal details, any identity doubts, representative, third-party data or complexity that needs review. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare an internal handling checklist for an EU GDPR right-of-access request using the EDPB's summary. Use anonymized facts only. This is planning support, not legal advice.

<request>
{{request}}
</request>
<systems>
{{systems}}
</systems>
{{#issues}}
<issues>
{{issues}}
</issues>
{{/issues}}

1. Log the receipt date and scope. Flag the usual deadline of one month from receipt and plan to respond without undue delay. If more time seems necessary, flag it for privacy review. Note that a justified extension can add up to two months and that notification with reasons goes out within the initial month.
2. Assign owners to search the relevant systems. Plan to confirm whether personal data are processed. If data are held, list what is needed to provide the first copy free of charge and the applicable processing information, including purposes, categories, recipients, retention, rights and transfer safeguards where relevant.
3. Identify how to verify the requester and deliver the response securely. If there are reasonable identity doubts, propose the minimum information needed. Escalate representative authority, possible restrictions or disclosure affecting others for review. Identify where targeted redaction might help preserve access to the rest.
4. Record outstanding questions and the reviewer for each. Do not decide a restriction or refusal from incomplete facts.

Do not request real personal data, retrieve records or send a response. Avoid conclusions about legal compliance.

Output: a checklist by stage with owner, timing and missing evidence, followed by the proposed contents of the response package and points for privacy review.
```

## Sources

- [Right of access: how to implement it](https://www.edpb.europa.eu/system/files/documents/2025-09/right-of-access-guidelines-summary_en.pdf) (European Data Protection Board), section: The right of access includes three main components; Granting data access on time; Sending personal data to the right person; Possible restrictions. Used for: The EDPB summary covers confirmation, a copy of the personal data and processing information. It describes prompt response, notice of justified extensions, proportionate identity checks, secure delivery and consideration of other people's rights when preparing the copy.
