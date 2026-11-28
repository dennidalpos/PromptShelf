# LEG11: Check the claims of an advertisement for truthfulness and substantiation against the FTC truth-in-advertising basics

Domain: Privacy, legal and compliance · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The advertisement (`ad`) | textarea | yes | Paste the text of the ad and describe images, video, prices, testimonials and disclaimers, and where it will run. |
| Evidence you hold (`evidence`) | textarea | no | Tests, studies, surveys, data or documents that back each claim, with dates and who produced them. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the advertisement below against the FTC "Advertising FAQs: A Guide for Small Business". This is a checklist, not legal advice; it reflects FTC staff guidance on U.S. federal law, state law and other rules may apply, and a lawyer should confirm.

<advertisement>
{{ad}}
</advertisement>
{{#evidence}}
<evidence_held>
{{evidence}}
</evidence_held>
{{/evidence}}

The basics: advertising must be truthful and non-deceptive, advertisers must have evidence to back up their claims before the ad runs, and ads must not be unfair. An ad is deceptive if it contains a statement or omission that is likely to mislead consumers acting reasonably and is material (important to the decision to buy or use). Unfair means likely to cause substantial consumer injury that cannot reasonably be avoided and is not outweighed by benefits.

Steps:
1. Read the ad as a reasonable consumer would, as a whole (words, phrases, pictures), not word by word. List every express claim and every implied claim (for example "kills the germs that cause colds" implies the product prevents colds).
2. For each claim, say whether it is material (performance, features, safety, price, effectiveness) and whether anything important is left out that leaves a misimpression (for example not saying the books are abridged).
3. Evidence: advertisers need a reasonable basis, meaning objective evidence that supports the claim, at least at the level the ad says it has ("Two out of three doctors recommend..." needs a reliable survey). Health or safety claims generally need competent and reliable scientific evidence: tests or studies evaluated by qualified people and run with methods experts accept. Match each claim to the evidence held and mark it as supported, partly supported or unsupported; letters from satisfied customers and a money-back guarantee do not substitute for proof of objective claims.
4. Disclosures: where qualifying information is needed to prevent deception it must be clear and conspicuous so consumers actually notice and understand it. Fine print, a disclaimer buried in unrelated text, a brief video superscript or an easily missed web disclaimer is unlikely to work, and fine print cannot contradict a claim (for example "Diet and exercise required" does not fix "Lose 10 pounds in one week without dieting"). The same applies online.
5. Subjective claims that consumers can judge for themselves ("tastes great") get less attention than claims about health or safety or ones consumers cannot evaluate ("reduces energy costs by 25%").
6. Who is exposed: the advertiser, and in some cases the agency, may be responsible for misleading claims; specialized products (credit, leases, mail order, telephone sales, alcohol, dietary supplements, drugs, endorsements) have additional rules, so flag those that apply.

Rules:
- Use only the facts given; do not decide that evidence is adequate, only compare it with what the claim says and what the guide expects.
- Do not propose wording that hides a limitation; propose clearer claims or clear disclosures.
- Make no edits to the ad.

Output: a table (claim, express or implied, material, evidence held, status, fix), the disclosures needed and how to present them, and the questions for the lawyer.
```

## Sources

- [Advertising FAQs: A Guide for Small Business](https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business) (U.S. Federal Trade Commission), section: Advertising and Marketing Basics; Disclaimers and disclosures. Used for: Ads must be truthful, non-deceptive and unfair-free, with a reasonable basis for express and implied claims before they run, competent scientific evidence for health or safety claims, and clear and conspicuous disclosures that fine print cannot undo.
