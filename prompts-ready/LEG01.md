# LEG01: Review how a business protects personal information, using the FTC five principles

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The business (`business`) | textarea | yes | What it does, its size, and what kind of personal information it handles (customers, employees, payments). |
| Current practices (`practices`) | textarea | yes | Where data is stored, who has access, how it is protected, kept and deleted, and what happens after an incident. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the data protection practices below against the five principles of the FTC guide "Protecting Personal Information: A Guide for Business". This is a checklist, not legal advice, and the guide reflects U.S. federal guidance.

<business>
{{business}}
</business>
<practices>
{{practices}}
</practices>

Assess each principle and mark each point as in place, partial, missing or unknown:
1. Take stock: an inventory of the equipment and of the personal information by type and location; who sends it, how it arrives, where it is kept and who has or could have access. Note that laws such as the Gramm-Leach-Bliley Act, the Fair Credit Reporting Act and the FTC Act may require reasonable security for sensitive information.
2. Scale down: collect and keep only what the business needs, use Social Security numbers only for required and lawful purposes, keep card data only with a business need, apply least privilege, and have a written records retention policy.
3. Lock it: physical security (locked storage, limited keys, secured devices), electronic security (encryption of sensitive data in transit and at rest, anti-malware, patching, limits on unauthorized software, TLS for card data, secure web applications), authentication (strong passwords, no shared passwords, lockout, changed default passwords), laptop security, employee training, and the security practices of contractors and service providers.
4. Pitch it: proper disposal of what is no longer needed; ordinary deletion of files is not enough for sensitive data.
5. Plan ahead: a plan to respond to security incidents.

Rules:
- Use only the facts in the tags; mark anything not stated as "unknown" and ask, instead of assuming.
- Do not state that the business is compliant or non-compliant with any law; say that the owner should check which laws apply and consult a qualified lawyer.
- Fit the advice to the size and nature of the business.

Output: a table (principle, point, status, evidence from the text, recommended action), the five most important gaps in priority order, and the questions that must be answered to complete the review.
```

## Sources

- [Protecting Personal Information: A Guide for Business](https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business) (U.S. Federal Trade Commission), section: The 5 key principles: take stock, scale down, lock it, pitch it, plan ahead. Used for: The FTC says a data security plan rests on five principles: know what personal information you hold, keep only what you need, protect it (physical, electronic, training, service providers), dispose of what you no longer need, and plan for security incidents.
