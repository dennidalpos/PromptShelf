# SOC05: Review the disclosure wording and placement of an influencer post (FTC Endorsement Guides Q&A)

Domain: Social media · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The post (`post`) | textarea | yes | The caption or script, the hashtags and tags, the format (photo, Story, video, tweet) and where the disclosure currently is. |
| The connection to the brand (`connection`) | textarea | yes | Payment, free product, trip, discount, contest entry, family or employment, or none. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the influencer post below for the disclosure of a material connection, following the FTC document "FTC's Endorsement Guides: What People Are Asking". This is a checklist, not legal advice; the FTC does not mandate exact wording and the document is U.S. guidance.

<post>
{{post}}
</post>
<connection>
{{connection}}
</connection>

Checks, each marked as met, missing, unclear or not applicable, with the text that shows it:
1. Is a disclosure needed? Tagging or showing a brand is an endorsement; a disclosure is appropriate when a connection, such as payment, a free product, a discount or entry in a sweepstakes for a significant prize, could affect how much weight viewers give to the post. If there is no relationship, none is needed.
2. Is the tag or the platform tool enough? Tagging a brand is not a disclosure, and a built-in platform tool is not guaranteed to be sufficient on its own; the guide advises adding a plain disclosure of one's own. Responsibility lies with the influencer and the brand, not the platform.
3. Placement: noticed without effort. Not only in comments, not buried among many hashtags or at the end of a long caption, not in a corner of a video. On Stories or Snapchat the disclosure can be superimposed on the image, large enough and with enough contrast and time to read. An audio-only disclosure is missed by viewers without sound.
4. Wording: clear, unambiguous and plain, such as "Ad:", "#ad" or "Advertising:" at the start, or "Sponsored by [brand]". The guide says words like "#client", "#ambassador", "partner" or "Gifted" on their own are ambiguous, "thank you" to a brand does not show a gift, and a made-up hashtag such as "#coolstyllead" can go unnoticed. It says to name the brand (for example "Gifted by [brand]" or "I was given a free [product] to review") and to make "contest" or "sweepstakes" part of the hashtag for incentivised posts.
5. Every endorsement: if the connection applies to several posts, each promotional post needs its own disclosure, while a post that does not mention or promote the brand may not.

Rules:
- Judge only the post and the connection given; list unknowns instead of guessing.
- Do not state that the post is compliant or legal. Tell the author to read the FTC document and ask a qualified lawyer, and note that other countries and the platform's own rules may add requirements.

Output: a table (check, result, evidence, fix), the rewritten disclosure line and its position, and the open questions.
```

## Sources

- [FTC's Endorsement Guides: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) (U.S. Federal Trade Commission), section: Questions on disclosure wording, placement, platform tools, tagging, hashtags, "gifted" and contests. Used for: Tagging a brand is not a disclosure and platform tools may not suffice on their own. A disclosure must be easy to notice and clearly worded, naming the brand, and never only in comments. Ambiguous terms such as ambassador, partner or gifted alone are not enough. Contest posts should say contest or sweepstakes.
