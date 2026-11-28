# LEG06: Decide whether the COPPA Rule applies to a website, app or connected product

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The website, app or product (`service`) | textarea | yes | What it does, who it is for, how it looks and sounds (characters, themes, ads), what age data you have, and the platform (web, mobile app, game, connected toy...). |
| Data collected (`data`) | textarea | yes | What data is collected from users, by you and by third parties (ad networks, plug-ins, analytics), including cookies, device IDs, photos, voice and location. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Assess whether the COPPA Rule applies to the service below, following Step 1 of the FTC guide "Children's Online Privacy Protection Rule: A Six-Step Compliance Plan for Your Business". This is a checklist, not legal advice; it covers U.S. federal law, other laws may apply, and a lawyer should confirm.

<service>
{{service}}
</service>
<data_collected>
{{data}}
</data_collected>

Steps:
1. Is it a website or online service as the Rule defines it? This includes mobile apps that send or receive information online, internet-enabled gaming platforms, plug-ins, advertising networks, internet-enabled location-based services, VoIP services, and connected toys or other Internet of Things devices.
2. Is it directed to children under 13? The FTC considers subject matter, visual and audio content, animated characters and child-oriented activities or incentives, the age of models, child celebrities or celebrities who appeal to kids, ads directed to children, and evidence of the actual or intended audience (marketing plans, representations, reviews, ages of users on similar services). Say whether it is a general audience or a mixed audience service, and explain what the mixed audience option requires (collecting age information or another reasonable means before collecting personal information).
3. Does it collect personal information? List each item collected against the Rule's list: names, addresses, online contact information, screen names that work as contact information, phone numbers, government identifiers, persistent identifiers (cookies, IP addresses, device IDs), photos, video and audio with a child's image or voice, geolocation precise enough to identify a street and town, biometric identifiers, and other information combined with these.
4. Does it "collect" as the Rule defines it? That includes requesting or encouraging the submission of information even if optional, letting information be made public (open chat or posting) without deleting virtually all personal information first, and passively tracking a child online.
5. Check each covered route: directed to children and collects; directed to children and lets others collect; general audience with actual knowledge of collecting from children under 13; an ad network or plug-in with actual knowledge of collecting from users of a child-directed service. Note that a service is responsible for collection by third parties through its child-directed service.
6. Conclude: covered, not covered, or unclear, with the facts that decide it and the facts that are missing.

Rules:
- Use only the facts given; ask for what is missing instead of assuming.
- If covered, point to the next steps (privacy policy, direct notice, verifiable parental consent, parental rights, security and retention) without doing them here.
- Make no edits.

Output: a table (question, answer, facts relied on), the conclusion, and the open questions to settle with a lawyer.
```

## Sources

- [Children's Online Privacy Protection Rule: A Six-Step Compliance Plan for Your Business](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business) (U.S. Federal Trade Commission), section: Step 1: Determine if Your Company is a Website or Online Service that Collects Personal Information from Kids Under 13. Used for: COPPA applies to operators of child-directed online services that collect personal information from under-13s, to general-audience services with actual knowledge, and to ad networks or plug-ins with actual knowledge; covered services, directed-to-children factors, the personal information list and the meaning of collect are defined.
