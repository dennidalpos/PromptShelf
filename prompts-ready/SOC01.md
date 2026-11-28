# SOC01: Prepare the disclosure of a sponsored YouTube video

Domain: Social media · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The video (`video`) | textarea | yes | What it shows and says, and how the brand appears in it. |
| The commercial relationship (`deal`) | textarea | yes | Brand, what you get (payment, free product, perks), and what you promised to do. |
| Where the audience is (`audience`) | text | no | Countries and age of your viewers, and whether the sponsor is a political actor or the topic is political. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare the disclosure of the sponsored YouTube video below, following the YouTube Help page on branded content restrictions and disclosure labels. This is a checklist, not legal advice.

<video>
{{video}}
</video>
<commercial_relationship>
{{deal}}
</commercial_relationship>
{{#audience}}
<audience>
{{audience}}
</audience>
{{/audience}}

Steps:
1. Decide whether YouTube's paid promotion setting is required: it is when the video features branded content, sponsorships, endorsements or other commercial relationships. Selecting the paid promotion button in the video details adds a disclosure label that appears at the beginning of the video.
2. Check the content against YouTube's Community Guidelines and Google Ads policies, with the exceptions that YouTube states for branded content; say which parts of the video need a closer look. The creator and the partners are also responsible for knowing and meeting all applicable legal requirements.
3. The label does not replace your own clear disclosure in the video itself: the FTC advises not to assume that a platform's disclosure tool is enough, and to place a disclosure in the video, in both audio and video if possible (see the FTC guide on disclosures for influencers). Propose the spoken and on-screen wording.
4. Say whether age or country restrictions are useful to meet local advertising laws or the brand partner's requirements. They are set in YouTube Studio on a computer and appear only when paid promotion is set to Yes.
5. Political content in the EU: since 10 October 2025 Google no longer allows political advertising in the EU, including EU political paid promotions as defined in EU Regulation 2024/900. If an EU-based creator's sponsored content might be an EU political paid promotion, YouTube must be told. This does not apply to all paid promotions: a sponsored video for a non-political product is not affected. Say whether the audience or the topic makes this relevant.

Rules:
- Rely only on the facts given; list what you need to know instead of guessing the relationship or the audience.
- Platform rules change: tell the author to check the current YouTube Help page before publishing.
- Do not state that the video is compliant or legal.

Output: a checklist (step, applies or not, what to do), the proposed disclosure wording for audio and on-screen text, the settings to choose in YouTube Studio, and the open questions.
```

## Sources

- [Add branded content restrictions & disclosure labels](https://support.google.com/youtube/answer/154235) (YouTube Help (Google)), section: Add branded content restrictions & disclosure labels (paid promotion, restrictions, EU political paid promotions). Used for: Branded content, sponsorships and endorsements must be declared with the paid promotion button, which adds a label at the start of the video; creators and partners must follow Community Guidelines, Google Ads policies and legal requirements; age and location restrictions are set in YouTube Studio; EU political paid promotions are not allowed from 10 October 2025 and must be declared by EU creators.
- [Disclosures 101 for Social Media Influencers](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) (U.S. Federal Trade Commission), section: How to Disclose. Used for: A platform's disclosure tool is not enough alone, and a video disclosure should be in the video itself, in both audio and video.
