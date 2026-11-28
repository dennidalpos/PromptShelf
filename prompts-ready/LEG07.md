# LEG07: Review a children's privacy policy and the direct notice to parents against the COPPA six-step plan

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The privacy policy (`policy`) | textarea | yes | Paste the privacy policy text (or the children's section). |
| The direct notice to parents (`notice`) | textarea | no | Paste the notice or email that parents receive before collection. |
| Data practices (`practices`) | textarea | no | What is collected from children, how it is used, who else collects it (ad networks, plug-ins), and where the policy link appears. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the children's privacy policy and parent notice below against Steps 2 and 3 of the FTC COPPA six-step compliance plan. This is a checklist, not legal advice; it covers U.S. federal law, other laws may apply, and a lawyer should confirm.

<privacy_policy>
{{policy}}
</privacy_policy>
{{#notice}}
<direct_notice_to_parents>
{{notice}}
</direct_notice_to_parents>
{{/notice}}
{{#practices}}
<data_practices>
{{practices}}
</data_practices>
{{/practices}}

Privacy policy, each item marked as met, missing or unclear, with the text that shows it:
1. Clear and comprehensive, easy to read, with no unrelated or confusing information.
2. Lists all operators collecting personal information, including each third party such as an ad network or social plug-in, with name and contact information (address, telephone, email); contact information for one operator is enough if that company answers all parent inquiries, but all third parties must still be listed.
3. Describes the types of personal information collected from children, how each is used, and whether it is disclosed to third parties, with their identities or specific categories and the purposes.
4. States the retention policy: the purposes, the business need to keep the information and a deletion timeframe, not indefinitely.
5. Describes parental rights: review or delete the child's information and refuse further collection or use, with the procedures.
6. Link placement: on the homepage and wherever information is collected from children, and on the kids' section homepage if there is one; the link is clear and prominent, not fine print.

Direct notice to parents, each item marked as met, missing or unclear:
7. Says that online contact information was collected to obtain consent; that the operator wants to collect the child's personal information; and that parental consent is required for collection, use and disclosure.
8. Names the specific information to be collected, how it will be used and how and why it may be disclosed (with the third parties or categories).
9. Links to the privacy policy, explains how to give consent, and says the parent's contact information will be deleted if consent is not given within a reasonable time.
10. Offers the option to consent to collection without consenting to disclosure to third parties, unless disclosure is integral to the service; and a new notice is sent when practices materially change.

Rules:
- Base findings only on the text given; mark what could not be checked.
- Do not rewrite the policy unless the custom directives ask for it.
- Make no edits.

Output: a table (item, status, evidence, fix) and the three gaps to close first.
```

## Sources

- [Children's Online Privacy Protection Rule: A Six-Step Compliance Plan for Your Business](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business) (U.S. Federal Trade Commission), section: Step 2: Post a Privacy Policy that Complies with COPPA; Step 3: Notify Parents Directly. Used for: A COPPA privacy policy must be clear, list every collecting operator with contact details, describe data collected, use and disclosure, state retention and deletion timeframes and parental rights, with a prominent link; the direct notice to parents must carry specified items before collection.
