# SUP06: Check an ad or reply that mentions a guarantee, satisfaction promise or lifetime warranty

Domain: Support and sales · Category: Customer communication · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The text (`text`) | textarea | yes | The ad, product page line or reply that mentions the guarantee. |
| What you really offer (`terms`) | textarea | yes | Refund conditions and time limit, who is covered, and what "lifetime" means for your product. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the text below, which mentions a guarantee or warranty, against the advertising part of the FTC "Businessperson's Guide to Federal Warranty Law" (the Warranty Advertising Guides). This is a checklist, not legal advice and it is U.S. guidance.

<text>
{{text}}
</text>
<what_we_offer>
{{terms}}
</what_we_offer>

Checks, each marked as met, missing, unclear or not applicable, with the words concerned:
1. Satisfaction guarantee: terms such as "satisfaction guaranteed" or "money back guarantee" should be used only if the business will give full refunds when customers return the merchandise for any reason, whatever the price.
2. Conditions: an ad that mentions a satisfaction guarantee or similar offer should tell consumers about material conditions or limitations, for example a 30-day period.
3. Lifetime: "lifetime" can mean the life of the product's host (for example the car), as long as the buyer owns that host, or the buyer's life. The text should say which "life" measures the duration, so the customer knows what is meant.
4. Match: the claim must not promise more than "what you really offer"; list each gap.
5. A written warranty advertised on a product is subject to other rules in the guide, so say whether a full review of the warranty (not just the advertising) is advisable.

Rules:
- Judge only the text and facts given; list what you need to know instead of guessing.
- Do not state that the text is lawful or compliant; recommend a qualified lawyer, as state law may add requirements.

Output: a table (check, result, words concerned, suggested rewrite) and the open questions.
```

## Sources

- [Businessperson's Guide to Federal Warranty Law](https://www.ftc.gov/business-guidance/resources/businesspersons-guide-federal-warranty-law) (U.S. Federal Trade Commission), section: The FTC's Warranty Advertising Guides: How to Advertise a Satisfaction Guarantee; How to Advertise a Lifetime Warranty or Guarantee. Used for: Satisfaction or money-back guarantees should be advertised only if full refunds are given for any reason, with material conditions such as time limits stated. Lifetime warranties should say whose life or which life measures the duration.
