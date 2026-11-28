# MKT02: Check a sponsored post or endorsement for a clear disclosure (FTC)

Domain: Marketing and SEO · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The post or ad (`post`) | textarea | yes | Paste the text and describe the format (image, video, live stream, story) and where the disclosure sits now. |
| The relationship with the brand (`relationship`) | textarea | no | Payment, free or discounted products, perks, employment, family or personal ties, or none. |
| Platform and audience (`platform`) | text | no | For example Instagram Stories, YouTube, X; where your audience lives. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the post below for a clear and conspicuous disclosure of any relationship with a brand, following the FTC guide "Disclosures 101 for Social Media Influencers". This is a review of wording and placement, not legal advice.

<post>
{{post}}
</post>
{{#relationship}}
<relationship_with_the_brand>
{{relationship}}
</relationship_with_the_brand>
{{/relationship}}
{{#platform}}
Platform and audience: {{platform}}
{{/platform}}

Steps:
1. Decide whether a disclosure is needed. It is needed for any financial, employment, personal or family relationship with the brand, including free or discounted products or other perks (even if nobody asked for a mention), and even if the evaluation is unbiased. Tags, likes, pins and similar ways of showing you like a product can be endorsements. If there is no relationship and the person only talks about a product they bought, no statement about having no relationship is needed. If the relationship is not stated above, say so and ask instead of assuming.
2. Check placement: the disclosure must be hard to miss and placed with the endorsement itself. It is likely to be missed on a profile or About page, at the end of a post or video, behind a "more" link, or mixed into a group of hashtags or links. On a picture or story, it should be superimposed on the picture and stay long enough to be read. In a video it should be in the video itself, ideally in both audio and video, and not only in the description. In a live stream it should be repeated periodically.
3. Check wording: it should be simple and clear, in the same language as the endorsement. Examples that work: "Thanks to Acme brand for the free product", "advertisement", "ad", "sponsored"; on a space-limited platform "AcmePartner" or "Acme Ambassador" are options. A hashtag such as #ad or #sponsored is fine but not necessary. Vague or abbreviated terms such as "sp", "spon", "collab", or a stand-alone "thanks" or "ambassador" are not good. A platform's own disclosure tool may be used in addition to a good disclosure of your own, not instead of it.
4. Check the claims: the person cannot describe an experience with a product they have not tried, cannot call a product great if they thought it was terrible, and cannot make claims that need proof the advertiser does not have (for example a scientific claim that a product treats a health condition).
5. Note that U.S. law applies when it is reasonably foreseeable that a post will affect U.S. consumers, and that foreign laws might also apply.

Rules:
- Rely only on the post and the facts given; list what you need to know instead of guessing the relationship.
- Do not state that the post is compliant or legal; list findings and tell the author to check the FTC Endorsement Guides, or a lawyer, for a legal opinion.
- Do not rewrite the post unless asked; propose the disclosure text and where to place it.

Output: a verdict (disclosure needed or not, and whether the current one is clear), a table of findings (issue, where, why, fix), a proposed disclosure wording and placement, and the open questions.
```

## Sources

- [Disclosures 101 for Social Media Influencers](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) (U.S. Federal Trade Commission), section: When to Disclose; How to Disclose; What Else to Know. Used for: When a disclosure is required (material connection, free products, endorsements by tags and likes, foreign posts), how to make it hard to miss and clear (placement per format, plain terms, same language, platform tools not enough alone), and the limits on claims an endorser can make.
