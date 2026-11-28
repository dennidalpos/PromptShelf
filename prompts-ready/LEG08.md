# LEG08: Review parental consent, parental rights and security and retention procedures against COPPA

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Consent and parent flow (`flow`) | textarea | yes | Describe how you get parental consent, how parents review, revoke and delete, and what happens when consent is withdrawn. |
| Security, retention and vendors (`security`) | textarea | no | Your written security program, retention and deletion policy, and the service providers or third parties that receive children's data. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the parental consent flow and the security and retention procedures below against Steps 4, 5 and 6 of the FTC COPPA six-step compliance plan. This is a checklist, not legal advice; it covers U.S. federal law, other laws may apply, and a lawyer should confirm.

<consent_and_parent_flow>
{{flow}}
</consent_and_parent_flow>
{{#security}}
<security_retention_vendors>
{{security}}
</security_retention_vendors>
{{/security}}

Each item marked as met, missing or unclear, with the text that shows it:
Step 4, verifiable parental consent
1. Consent is obtained before collecting, using or disclosing a child's personal information, by a method reasonably designed to make sure the person consenting is the child's parent. Accepted examples: a signed form returned by fax, mail or scan; a card or online payment system that notifies the account holder of each transaction; a call to a toll-free number with trained staff; a video conference with trained staff; a government ID checked against a database and then deleted; knowledge-based challenge questions; a photo ID matched to a second photo with facial recognition, with the photos deleted afterwards.
2. If the information is used only internally and never disclosed, an email or text reply from the parent may be enough, followed by a confirmation by the same method, a letter or a phone call, and notice that consent can be revoked at any time.
3. Parents can allow collection and use without agreeing to disclosure to third parties, and separate verifiable consent is obtained for disclosure unless it is integral to the service; changes to practices trigger a new notice and consent.
4. Any use of the narrow exceptions (for example responding to a specific request from the child) is identified, with the notice duties that remain.
Step 5, ongoing parental rights
5. On request, parents can review the information collected, revoke consent and refuse further collection or use, and have it deleted; the operator takes reasonable steps to confirm it is dealing with the parent without making access unduly burdensome. Ending a child's service after revocation is allowed only if the information is reasonably necessary for that activity.
Step 6, security, retention and deletion
6. A written information security program with safeguards appropriate to the sensitivity of the data and the size and activities of the operator.
7. Information is released only to providers and third parties able to keep it confidential, secure and intact, with written assurances.
8. A written retention and deletion policy: collect as little as possible, keep it only as long as reasonably necessary for the purpose, delete it securely afterwards, and include the policy in the privacy policy.

Rules:
- Base findings only on the text given; mark what could not be checked.
- Do not choose a consent method for the user; compare the given one with the accepted examples and say if it is reasonably designed.
- Make no edits.

Output: a table (item, status, evidence, fix) and the three gaps to close first.
```

## Sources

- [Children's Online Privacy Protection Rule: A Six-Step Compliance Plan for Your Business](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business) (U.S. Federal Trade Commission), section: Step 4: Get Parents' Verifiable Consent; Step 5: Honor Parents' Ongoing Rights; Step 6: Implement Reasonable Procedures to Protect the Security of Kids' Personal Information. Used for: Before collecting a child's data operators need verifiable parental consent by a method reasonably designed to identify the parent, must honor review, revocation and deletion requests, and keep a written security program and retention and deletion policy with written assurances from vendors.
