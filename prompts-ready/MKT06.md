# MKT06: Check how you collect, show and use reviews and testimonials (FTC rule)

Domain: Marketing and SEO · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Your practices (`practices`) | textarea | yes | How you ask for, pay for, publish, sort and respond to reviews and testimonials; who writes them; whether followers or likes were bought. |
| Where they appear (`where`) | text | no | Your site, a third-party review platform, social media, ads. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the review and testimonial practices below against the FTC staff Questions and Answers on the Consumer Reviews and Testimonials Rule (in force since 21 October 2024). The FTC states that its staff guidance is not definitive or comprehensive and gives no safe harbor, so this is a checklist, not legal advice.

<practices>
{{practices}}
</practices>
{{#where}}
Where they appear: {{where}}
{{/where}}

Steps: for each practice described, say which point applies, whether it looks acceptable, risky or unclear, and why.
1. Fake or false reviews and testimonials (section 465.2): a business must not write, create or sell fake or false consumer reviews, consumer testimonials or celebrity testimonials. A hired influencer's post is a celebrity testimonial, and a business can be liable if it knew or should have known that the influencer misrepresented using the product or their experience. A business that only hosts consumer reviews is not liable for reviews it did not write or buy, but one that puts testimonials on its own site is disseminating them. Look for red flags, such as someone who asks for the product after giving the testimonial.
2. Buying reviews (465.4): incentives for reviews are not prohibited, but not if there is an express or implied requirement that the reviews express a particular sentiment, even if reviewers add a disclosure. Failing to disclose incentives could violate the FTC Act.
3. Insider reviews (465.5): reviews by insiders or family must clearly and conspicuously disclose the relationship; if they materially increase the average star rating, the business could still violate the FTC Act.
4. Company-controlled review sites (465.6): a business must not misrepresent that a site or entity it controls gives independent reviews or opinions about a category that includes its own products.
5. Review suppression (465.7): a business must not use unfounded legal threats, intimidation or false accusations to stop or remove a review. Sorting reviews by helpfulness is not suppression, but ordering them so that negative ones are hard to find, asking only happy customers for reviews, paying to remove negative reviews, or featuring non-representative reviews in marketing can still be unfair or deceptive under the FTC Act. Excluding reviews by a neutral policy applied equally to positive and negative ones is allowed.
6. Fake indicators of social media influence (465.8): buying or distributing fake followers, likes or views (from bots, fake or hijacked accounts) is covered when the business knew or should have known they were fake.
7. Influencer disclosure of a brand relationship is not covered by this rule but by the FTC Act, and the FTC has separate guidance on it.

Rules:
- Rely only on the practices described; list what you need to know instead of guessing.
- Do not state that the practices are legal or compliant; tell the author to read the rule and the FTC Endorsement Guides or ask a lawyer. The rule is U.S. law; other countries have their own rules.

Output: a table (practice, point of the rule, assessment, reason, what to change), then the questions to answer before relying on the assessment.
```

## Sources

- [The Consumer Reviews and Testimonials Rule: Questions and Answers](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) (U.S. Federal Trade Commission), section: General; sections 465.2, 465.4, 465.5, 465.6, 465.7, 465.8. Used for: What counts as a review or testimonial and who can be liable; fake reviews; incentives not conditioned on sentiment; insider and family reviews with clear disclosure; company-controlled review sites; review suppression with legal threats or intimidation versus allowed sorting and neutral exclusion policies; fake social media indicators; the guidance is not a safe harbor.
