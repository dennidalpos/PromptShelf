# SOC07: Check a LinkedIn post or message against the Professional Community Policies

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The post or message (`text`) | textarea | yes | Paste the text (and describe any image, video or link). |
| Context (`context`) | textarea | no | Who you are, whether you were paid or got free products, who it is about, and the goal of the post. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the LinkedIn post below against the LinkedIn Professional Community Policies (be safe, be trustworthy, be professional). Report findings only; the platform decides what is allowed.

<post>
{{text}}
</post>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Checks, each marked as ok, risky or cannot tell, with the words concerned:
Be safe
1. Harassment: targeted attacks, shaming, disparagement, abusive language, revealing others' personal information, trolling.
2. Violence, restricted goods (including fake certifications, scraped data for sale, lotteries, contests, sweepstakes and giveaways) and dangerous organizations.
Be trustworthy
3. False or misleading content, and synthetic or manipulated media showing a person saying or doing something they did not, without clear disclosure.
4. Personal benefit: any payment, free product, service or relationship that motivates an endorsement must be disclosed with a clear and conspicuous notice and meet the platform advertising policies.
5. Identity and claims about yourself or your organization: qualifications, experience, affiliations and achievements must be accurate.
6. Scams, pyramid schemes, phishing, malicious software.
Be professional
7. Hateful or derogatory content, sexual innuendo or unwanted advances, and shocking or gratuitously graphic material.
8. Tone: broad conversation about the world of work is welcome, but it must be civil and respectful.

Also note: LinkedIn may limit, label or remove content, and may allow educational or newsworthy content that would otherwise break the policies.

Rules:
- Judge only the text and context given; mark what you cannot see.
- For items 4 and 5 do not invent facts; ask for what is missing.
- This is not legal advice; for paid endorsements also follow the applicable advertising law.
- Make no edits.

Output: a table (check, status, words, fix), then a clean version of the post only if the user asked for one in the custom directives.
```

## Sources

- [LinkedIn Professional Community Policies](https://www.linkedin.com/legal/professional-community-policies) (LinkedIn), section: Be safe; Be trustworthy; Be professional. Used for: LinkedIn bans harassment, violence, restricted goods and giveaways, false or manipulated media, undisclosed paid endorsements, fake identity claims, scams, hate and unwanted advances, and can limit, label or remove content, with exceptions for newsworthy or educational material.
