# LEG09: Review how a business selects, contracts and oversees service providers that handle personal data

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The service providers (`providers`) | textarea | yes | List the vendors that handle or can access personal information (hosting, payment, support, developers, transcription...) and what each receives. |
| Contracts and oversight (`contracts`) | textarea | no | What your contracts say about security, how you check compliance, and how you update software and handle vulnerability reports. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review how the business below chooses and oversees service providers that handle personal information, following the FTC guide "Start with Security". This is a checklist, not legal advice; it reflects FTC guidance, other laws may apply, and a lawyer should confirm.

<service_providers>
{{providers}}
</service_providers>
{{#contracts}}
<contracts_and_oversight>
{{contracts}}
</contracts_and_oversight>
{{/contracts}}

Per provider, each item marked as met, missing or unclear, with the evidence:
1. Selection: the business was candid about its security expectations before hiring, and took reasonable steps to choose providers able to implement appropriate security measures.
2. In writing: the contract requires appropriate security standards (for example encryption), not only a general promise.
3. Verified: there is oversight and not "take our word for it": questions asked, follow-up during development, checks that what the provider built matches the business's own privacy and security policies and the contract terms.
4. Data minimisation: the provider receives only the personal information it needs, and the business keeps only what it has a legitimate need for.
5. Third-party software: updates and patches are applied as issued, prioritized by severity, ideally with automated tracking of versions.
6. Vulnerability reports: there is a process for receiving and acting on credible security warnings quickly, not routed through a general customer service queue where they get lost.

Rules:
- Base findings only on the text given; mark what could not be checked.
- Do not invent contract clauses or vendor facts.
- Make no edits.

Output: a table (provider, item, status, evidence, fix), then the three oversight actions to put in place first.
```

## Sources

- [Start with Security: A Guide for Business](https://www.ftc.gov/business-guidance/resources/start-security-guide-business) (U.S. Federal Trade Commission), section: Make sure your service providers implement reasonable security measures; Put procedures in place to keep your security current. Used for: Businesses should state security expectations before hiring providers, put security standards in contracts, verify compliance, patch third-party software and act quickly on credible vulnerability reports, as FTC cases show.
