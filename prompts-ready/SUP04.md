# SUP04: Check an outbound sales call script against the FTC Telemarketing Sales Rule

Domain: Support and sales · Category: Customer communication · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The call script (`script`) | textarea | yes | Paste the opening, offer, payment and closing parts of the script. |
| The offer (`offer`) | textarea | yes | What is sold, price, any free trial or automatic renewal, and how payment is taken. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the outbound sales call script below against the FTC guide "Complying with the Telemarketing Sales Rule" (TSR). This is a checklist, not legal advice, and the TSR is U.S. law with exemptions and partial exemptions, so the author must confirm that it covers the call.

<script>
{{script}}
</script>
<offer>
{{offer}}
</offer>

Checks, each marked as met, missing, unclear or not applicable, with the text that shows it:
1. Prompt oral disclosures before any sales pitch, made truthfully, clearly and conspicuously: the identity of the seller (a registered fictitious name is fine); that the purpose of the call is to sell goods or services (describing a sales call as a "courtesy call" would be untruthful); the nature of the goods or services; and, for a prize promotion, that no purchase or payment is necessary to win and that paying does not improve the chances.
2. Material information disclosed in every sale: the guide lists, among others, cost and quantity, material restrictions, limitations or conditions, and the refund, repurchase or cancellation policy when it is mentioned.
3. Negative option features (including free trials that turn into paid plans): the script must say that the account will be charged unless the customer takes an action, the date or dates of the charges (an approximate date is acceptable if it gives reasonable notice), and the specific steps to avoid the charge (saying "call a toll-free number" without giving it is not enough).
4. Express informed consent: the customer must affirmatively and unambiguously agree to buy and to be charged to the account; silence or "maybe" is not consent, and consent is only informed if the required disclosures were made first. Where pre-acquired account information is used for a free-to-pay offer, the guide requires the customer to provide at least the last four digits, an express agreement to be charged, and an audio recording of the entire transaction.
5. No misrepresentations about any material aspect of the offer.

Rules:
- Judge only the script and offer given; mark unknowns instead of guessing.
- Do not state that the script is compliant or lawful, and tell the author to read the guide, check the Do Not Call and state-law duties it describes, and consult a qualified lawyer.
- Suggest replacement wording only for the lines that fail a check.

Output: a table (check, status, evidence in the script, suggested fix), the proposed wording for the failed checks, and the open questions.
```

## Sources

- [Complying with the Telemarketing Sales Rule](https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule) (U.S. Federal Trade Commission), section: Prompt Oral Disclosures in Outbound Sales Calls; Negative Option Features; Express Informed Consent Is Required in Every Telemarketing Transaction. Used for: Outbound sales calls must promptly disclose the seller, the sales purpose, the nature of the offer and prize terms before the pitch. Negative option offers must state the charge, its dates and how to avoid it, and consent must be express and informed, with audio recording and last-four-digits rules for pre-acquired free-trial accounts.
