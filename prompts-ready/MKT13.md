# MKT13: Review third-party pages against Google Search's site reputation policy

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Third-party pages or sections (`pages`) | textarea | yes | List representative URLs or describe the pages, who creates them and what they offer readers. |
| Publishing purpose and editorial evidence (`oversight`) | textarea | yes | Describe why the host publishes them, who reviews and owns the work, how users reach them and whether equivalent copies exist elsewhere. Mark unknowns. |
| Search audiences and notifications (`markets`) | textarea | no | List relevant markets and any Search Console notices, omitting account details. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the pages below against the site reputation policy in Google Search Central's spam policies.

<pages>
{{pages}}
</pages>
<oversight>
{{oversight}}
</oversight>
{{#markets}}
<markets>
{{markets}}
</markets>
{{/markets}}

1. Identify who creates the content and who hosts it. For each page or section, assess whether the evidence suggests that the primary publishing purpose is to benefit from the host's existing search ranking signals. A commercial relationship or the presence of third-party content alone is insufficient evidence.
2. Examine documented editorial involvement, stated authorship, consistency with the host's standards, how readers discover the pages and whether near-identical copies appear elsewhere. Weigh these factors together and state what remains unknown.
3. Classify each case as lower concern, needs more evidence, or priority for editorial review. Propose concrete steps to clarify responsibility or correct issues that affect readers. Treat the classification as a review judgment, not a prediction of Google's decision.
4. If search audiences or notifications are supplied, distinguish results shown to users inside the European Economic Area, where relevant pages may be assessed independently of the host, from results outside it, where relevant pages may face manual action under this policy.

Base the review on supplied evidence. Do not visit or change pages, submit anything in Search Console or make ranking guarantees.

Output: a table of page or section, publisher and author, evidence, assessment and next step, followed by open questions and regional notes if applicable.
```

## Sources

- [Spam policies for Google web search – Site reputation policy](https://developers.google.com/search/docs/essentials/spam-policies) (Google Search Central), section: Site reputation policy; More detailed guidance; FAQ. Used for: Google evaluates whether third-party pages are hosted mainly to benefit from the host's established ranking signals. Editorial input and integration help assess that purpose. The policy describes different search consequences inside and outside the EEA.
