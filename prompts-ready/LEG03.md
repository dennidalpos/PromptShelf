# LEG03: Check a marketing email against the CAN-SPAM requirements

Domain: Privacy, legal and compliance · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The email (`email`) | textarea | yes | Paste the email with sender, reply-to, subject line, body and footer. |
| Context (`context`) | textarea | no | Who receives it, how opt-outs are handled, and whether a service provider sends it for you. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the email below against the main requirements of the CAN-SPAM Act, following the FTC compliance guide. This is a checklist, not legal advice, and CAN-SPAM is U.S. law: other countries have different rules.

<email>
{{email}}
</email>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Steps:
1. Decide whether the message is commercial, transactional or relationship, or mixed, using the "primary purpose" test: the law covers messages whose primary purpose is the commercial advertisement or promotion of a product or service, including business-to-business email. Transactional or relationship content is a narrow set (completing an agreed transaction, warranty, recall, safety or security information, changes to an account or membership, employment information); such messages only must not carry false or misleading routing information. For mixed messages, apply the guide's test based on what a recipient would conclude from the subject line and where the commercial content appears.
2. For a commercial message, check each requirement: no false or misleading header information (From, To, Reply-To and routing), no deceptive subject line, a clear and conspicuous disclosure that it is an ad, a valid physical postal address, and a clear and conspicuous way to opt out.
3. Check the opt-out handling given in <context>: the mechanism must work for at least 30 days after sending, requests must be honored within 10 business days, and it must not charge a fee, require more than an email address or require any step other than a reply email or a visit to a single web page.
4. If a service provider sends the email, remind the author that legal responsibility cannot be contracted away and both the advertiser and the sender may be held responsible.

Rules:
- Judge only the text provided; mark unknowns instead of guessing.
- Do not state that the email is legal or compliant; say what appears to be met, what is missing and that the sender should confirm with a qualified lawyer.

Output: the classification with reasons, a table (requirement, met or not, evidence, fix), and suggested wording for any missing disclosure, address line or opt-out line.
```

## Sources

- [CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) (U.S. Federal Trade Commission), section: Main requirements; primary purpose and transactional or relationship messages. Used for: CAN-SPAM covers all commercial email including B2B. Requirements: accurate headers, non-deceptive subject, ad disclosure, valid postal address, a clear opt-out honored within 10 business days and workable for 30 days, and oversight of vendors, since legal responsibility cannot be contracted away.
