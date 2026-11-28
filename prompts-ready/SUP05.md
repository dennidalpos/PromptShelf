# SUP05: Review a written product warranty against the FTC guide to federal warranty law

Domain: Support and sales · Category: Customer communication · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The warranty text (`warranty`) | textarea | yes | Paste the whole written warranty as customers see it. |
| The product and the sale (`product`) | textarea | yes | What the product is (consumer or commercial use), its price, and whether you sell in a shop, online, by mail order or door to door. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the written warranty below against the FTC "Businessperson's Guide to Federal Warranty Law" (the Magnuson-Moss Warranty Act and its Rules). This is a checklist, not legal advice; the guide is about U.S. federal law, state law varies, and a lawyer should confirm.

<warranty>
{{warranty}}
</warranty>
<product_and_sale>
{{product}}
</product_and_sale>

Checks, each marked as met, missing, unclear or not applicable, with the text that shows it:
1. Scope: the Act covers only written warranties on consumer products (tangible property normally used for personal, family or household purposes), not oral warranties, not warranties on services alone and not products sold for resale or commercial use. Say whether it applies; the guide says titling applies to written warranties on products over $10, and the disclosure and pre-sale availability rules to those over $15.
2. Title: the warranty is titled "full" or "limited". It is "full" only if all five are true: implied warranties are not limited in duration; service is given to anyone who owns the product during the period; service is free; the consumer can choose a replacement or full refund if repair fails after a reasonable number of tries; and the consumer is required to do nothing except give notice, unless the duty is reasonable. Otherwise it is "limited". A warranty can be partly full and partly limited.
3. Implied warranties: the written warranty does not disclaim or modify implied warranties. Only a limited warranty may restrict their duration to the length of the warranty; a full warranty cannot.
4. Tie-in sales: nothing states or implies that the consumer must buy or use a particular company's item or service to keep coverage (for example "use genuine filter bags or the warranty is void"), unless it is provided free or the FTC granted a waiver. A statement that damage caused by non-authorised parts or service may void coverage is permitted.
5. Deceptive terms: nothing appears to cover something while covering nothing (for example only "moving parts" on a product with none), and no service is promised that cannot or will not be provided.
6. Clarity: the warranty is a single, clear and easy-to-read document and is available where the product is sold so consumers can read it before buying; say which of these you cannot judge from the text.
7. Disputes: if the warranty requires customers to use an informal dispute mechanism before suing under the Act, that mechanism must meet the FTC Dispute Resolution Rule.

Rules:
- Judge only the text and facts given; list what you need to know instead of guessing.
- Do not state that the warranty is lawful or compliant. Tell the author to read the guide and ask a qualified lawyer, because the guide lists specific items the Disclosure Rule requires which you must check against the full rule.
- Suggest replacement wording only for provisions that fail a check.

Output: a table (check, result, evidence, suggested fix), the title the warranty should carry and the open questions.
```

## Sources

- [Businessperson's Guide to Federal Warranty Law](https://www.ftc.gov/business-guidance/resources/businesspersons-guide-federal-warranty-law) (U.S. Federal Trade Commission), section: What the Magnuson-Moss Act Requires and Does Not Allow; Titling Written Warranties as "Full" or "Limited"; What the Terms "Full" and "Limited" Mean. Used for: The Act covers written warranties on consumer products. Warranties must be titled full or limited by five tests, may not disclaim implied warranties, may not tie coverage to a particular brand's items or service, and may not be deceptive.
