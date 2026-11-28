# MKT04: Check a product or service review against Google's review guidance

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The review (`review`) | textarea | yes | Paste the full review or the outline of it. |
| Your first-hand experience (`evidence`) | textarea | no | What you tested or used, how, for how long, what evidence you have (photos, measurements, notes). |
| Affiliate or sponsor relationships (`links`) | text | no | Whether you earn from links or received the product. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the review below against Google Search Central's guidance on writing high quality reviews, and say how to improve it.

<review>
{{review}}
</review>
{{#evidence}}
<first_hand_experience>
{{evidence}}
</first_hand_experience>
{{/evidence}}
{{#links}}
Links and relationships: {{links}}
{{/links}}

Steps: for each point say whether the review meets it, with the passage, and what to add or change.
1. It is evaluated from the user's perspective, and shows that the author is knowledgeable about the subject.
2. It gives evidence of the author's own experience (visuals, audio or links) that supports its expertise and authenticity.
3. It shares quantitative measurements of how the product performs in various categories, and explains what sets it apart from competitors.
4. It covers comparable alternatives, or says which is best for which uses or circumstances.
5. It discusses benefits and drawbacks based on the author's original research, how the product has evolved from earlier models, and the key design choices and their effect on users beyond what the manufacturer says.
6. It focuses on the most important decision-making factors, based on experience or expertise.
7. It links to other useful resources and, where it makes sense, to several sellers so the reader can buy from the merchant they prefer.
8. If it recommends something as the best overall or for a purpose, it explains why, with first-hand evidence; a ranked list has enough useful content to stand on its own.
9. Judge it on the quality and originality of the review, not on its length. If it uses affiliate links (the author is rewarded by the seller when readers buy through them), point the author to Google's position on affiliate programs.

Rules:
- Judge only what the review and the evidence given contain; never invent test results, measurements or experiences, and flag any claim the author cannot support with first-hand evidence.
- Do not rewrite the review; list changes to make.

Output: a table (point, met or not, passage, what to add), the claims lacking evidence, and the three most valuable improvements.
```

## Sources

- [How To Write Reviews](https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-product-reviews) (Google Search Central), section: Write high quality reviews: the list of best practices. Used for: Reviews should be evaluated from the user's perspective, show expertise with first-hand evidence, give quantitative measurements, explain differences from competitors, cover alternatives, benefits and drawbacks from original research, focus on key decision factors, link to useful resources and sellers, justify any "best" claim with evidence, focus on quality and originality rather than length, and see Google's position on affiliate programs for reviews that use affiliate links.
