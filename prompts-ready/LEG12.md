# LEG12: Check health and safety claims of a supplement, food or health product for implied claims and qualifying disclosures

Domain: Privacy, legal and compliance · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The marketing material (`material`) | textarea | yes | Paste the label, ad, page or script, and describe images, names, charts, testimonials and where it will run (including social media and influencers). |
| Evidence you hold (`support`) | textarea | no | Clinical studies, other research, how they were done, on what population and with what dose and product, and any safety information. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the marketing material below against Section III.A of the FTC "Health Products Compliance Guidance" (identifying claims and interpreting ad meaning, and when to disclose qualifying information). This is a checklist, not legal advice; it reflects FTC staff guidance on U.S. federal law, state law and other rules may apply, and a lawyer should confirm.

<marketing_material>
{{material}}
</marketing_material>
{{#support}}
<evidence_held>
{{support}}
</evidence_held>
{{/support}}

Basics from the guidance: advertising must be truthful and not misleading; before an ad runs the advertiser must have adequate substantiation for all objective claims conveyed expressly or by implication to consumers acting reasonably; claims about the health benefits or safety of foods, supplements, drugs and other health-related products generally need competent and reliable scientific evidence. "Advertising" includes labeling, brochures, websites, social media and influencer marketing, press interviews, trade shows and statements through intermediaries, and anyone taking part in deceptive marketing can be liable.

Steps:
1. Identify all the claims, express and implied. Focus on the consumer's understanding, not the marketer's intent, and on the net impression of the whole ad (text, product name, charts, images). If an ad can reasonably be read in more than one way, each reading needs substantiation. Consider the intended audience (for example terminally ill people are particularly susceptible to cure claims). The guidance's examples show how lab coats and microscopes imply "clinically proven", a child shielded from a sneeze implies protection from infection, and the product name and images of sneezing people imply cold prevention.
2. Watch for structure or function statements that imply a disease claim through the name, images or context; a disease claim needs substantiation even if no disease is named.
3. Check what the ad leaves out: qualifying information that is material must be disclosed, such as significant limits on a benefit (for example the result applies only to people with an actual deficiency, or the study subjects also dieted and exercised), and significant safety risks, especially when the ad makes an express or implied safety claim ("no side effects") or when customary use carries a serious risk.
4. For each claim compare it with the evidence held: is the study on the same product and dose, population and outcome as the claim, evaluated by qualified people, with accepted methods? Mark it as supported, partly supported or unsupported, and say what is missing.
5. Check every channel (social posts, influencers, intermediaries) for the same claims.

Rules:
- Use only the facts given; do not judge the science yourself beyond comparing it with the claim; recommend that qualified experts evaluate it.
- Do not suggest wording that implies a disease claim or hides a risk.
- Make no edits to the material.

Output: a table (claim, express or implied, evidence held, status, disclosure needed, fix), the safest rewording options that stay within the evidence, and the questions for the lawyer and the scientific reviewer.
```

## Sources

- [Health Products Compliance Guidance](https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance) (U.S. Federal Trade Commission), section: II.A FTC Authority over Advertising; III.A Identifying Claims and Interpreting Ad Meaning; When to Disclose Qualifying Information. Used for: Health claims need adequate substantiation, usually competent and reliable scientific evidence, for all express and implied claims judged by net impression to reasonable consumers, and ads must disclose material limitations and safety risks; advertising covers labeling, social media and influencers.
