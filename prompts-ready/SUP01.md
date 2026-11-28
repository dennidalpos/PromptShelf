# SUP01: Check a public reply to a negative review before you post it

Domain: Support and sales · Category: Customer reviews · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The review (`review`) | textarea | yes | Paste the negative review and say where it was posted. |
| Your draft reply (`reply`) | textarea | yes | Paste the reply you plan to post. |
| What you can prove (`facts`) | textarea | no | The facts and records you have about this customer and event. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the public reply below to a negative review, using the FTC staff Questions and Answers on the Consumer Reviews and Testimonials Rule, section on review suppression. This is a check of risks, not legal advice, and the FTC says its guidance is not definitive.

<review>
{{review}}
</review>
<draft_reply>
{{reply}}
</draft_reply>
{{#facts}}
<what_you_can_prove>
{{facts}}
</what_you_can_prove>
{{/facts}}

Steps:
1. A business may respond publicly to a negative review, but it should watch what it says. Check the reply for any accusation about the reviewer (for example that they lied, are not a customer, or are a competitor) and say whether <what_you_can_prove> supports it. The rule prohibits a false accusation that the business knows is false or makes with reckless disregard for the truth.
2. Check that the reply does not use physical threats or intimidation to get the review, or part of it, removed or changed. Intimidation is not limited to physical threats: it can include abusive communications, stalking, character assassination and sexual harassment used to induce fear.
3. Check any threat of legal action. The business may threaten legal action only with a legitimate basis; a threat based on legal contentions that existing law does not warrant, or on factual claims with no evidentiary support, is "unfounded or groundless" and cannot be used to stop a review or get it removed.
4. Contacting the customer to resolve the issue is allowed, and so is asking a satisfied customer to update a review. Offering an incentive to remove a negative review is not prohibited by the rule but could be an unfair practice under the FTC Act: flag it if the draft offers one.
5. Suggest what to change so that the reply keeps to checkable facts and the offer to solve the problem.

Rules:
- Judge only the draft and the facts given; never add facts about the customer or event.
- Do not rewrite the reply beyond the changes needed to fix the risks you found; list them.
- Do not state that the reply is legal; this is U.S. FTC guidance, and other countries have their own rules.

Output: a table of risks (passage of the reply, concern, why, suggested change), a verdict (safe to post, change first, do not post), and the questions you need answered.
```

## Sources

- [The Consumer Reviews and Testimonials Rule: Questions and Answers](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) (U.S. Federal Trade Commission), section: § 465.7 Review Suppression. Used for: A business can respond publicly to a negative review but must not make a knowingly or recklessly false accusation about the reviewer, or use physical threats, intimidation or unfounded legal threats to get a review removed or changed; contacting customers to resolve issues is allowed; incentives to remove negative reviews may be unfair under the FTC Act.
