# LEG10: Check a "Made in USA" or U.S. origin claim against the FTC all-or-virtually-all standard

Domain: Privacy, legal and compliance · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The claim and where it appears (`claim`) | textarea | yes | The exact wording, labels, logos or flags, and where it appears (product label, packaging, website, ad, social media). |
| How the product is made (`sourcing`) | textarea | yes | Where final assembly and processing happen, where each major part and ingredient is made and sourced, the share of manufacturing cost, and what foreign content is essential to function. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the origin claim below against the FTC guide "Complying with the Made in USA Standard". This is a checklist, not legal advice; it reflects FTC staff guidance on U.S. federal law, state law and other rules may apply, and a lawyer should confirm.

<claim>
{{claim}}
</claim>
<how_it_is_made>
{{sourcing}}
</how_it_is_made>

Steps:
1. Is it a U.S. origin claim? Express claims ("Made in USA", "American-made", "Built in USA", "Manufactured in USA") and implied ones count: U.S. flags, map outlines or references to U.S. headquarters or factories can convey origin alone or with other wording; the FTC looks at the overall impression. A U.S. brand name or trademark by itself, or a non-prominent U.S. address on a label, is ordinarily not treated as a claim. Claims about a whole product line must not suggest more than the products that really qualify.
2. Is it qualified or unqualified? An unqualified claim has no conditions; a qualified claim describes the extent, amount or type of domestic content or processing (for example "60% U.S. content" or "Made in USA of U.S. and imported parts").
3. Unqualified claims need "all or virtually all": final assembly or processing in the United States (the 50 states, D.C. and territories), all significant processing in the United States, and all or virtually all ingredients or components made and sourced in the United States, with no or negligible foreign content. Consider the share of total manufacturing costs from U.S. parts and processing, how far the foreign content is from the finished product and how important it is to form or function (an essential foreign part can make an unqualified claim deceptive even if it is cheap). The Labeling Rule applies this standard to labels, including online and catalog labels, with civil penalties.
4. Qualified claims: appropriate only where there is a significant amount of U.S. content or processing, since even qualified claims can imply more; they must be truthful and substantiated; claims about a specific process or part must clearly refer to that process or part and not to the general manufacture of the product; be careful with general words like "produced", "created" or "manufactured"; if the claim refers to "U.S. parts", those parts must themselves be all or virtually all made in the U.S.
5. Substantiation: the marketer must have and rely on a reasonable basis, meaning competent and reliable evidence, before making the claim, and must review it on an ongoing basis (for example when sourcing changes). The FTC does not pre-approve claims.
6. Other rules: products of foreign origin must be marked with the country of origin under U.S. Customs and Border Protection requirements; automobiles, textile, wool and fur products have their own origin disclosure laws; other countries may have their own requirements for exports.

Rules:
- Use only the facts given; ask for the missing sourcing facts instead of assuming.
- Do not state that a claim is lawful; say whether the facts support it, and what would need to change.
- Make no edits to the label or the ad.

Output: a table (question, answer, facts relied on), a verdict (unqualified claim supported, only a qualified claim supported, or no claim supported), safer wording options, and the questions for the lawyer.
```

## Sources

- [Complying with the Made in USA Standard](https://www.ftc.gov/business-guidance/resources/complying-made-usa-standard) (U.S. Federal Trade Commission), section: The Standard for Unqualified Made in USA Claims; Qualified Claims; Basic Information. Used for: An unqualified Made in USA claim needs final assembly and all significant processing in the U.S. and all or virtually all components made and sourced there, backed by evidence; qualified claims must be truthful, substantiated and specific, and overall impression and symbols can create an implied claim.
