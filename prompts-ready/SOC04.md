# SOC04: Check the label of a sponsored post or native ad against the FTC native advertising guide

Domain: Social media · Category: Advertising and disclosure · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The sponsored content (`ad`) | textarea | yes | Headline, thumbnail or image, short description, and where it appears (feed, article page, video channel). |
| The label you plan to use (`label`) | textarea | yes | The exact wording, where it sits (above or below the headline, on the image), size and colour. |
| Who made and paid for it (`who`) | text | no | Who paid, who wrote it, and whether the publisher or the advertiser controlled the message. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the label of the sponsored content below against the FTC guide "Native Advertising: A Guide for Businesses". This is a checklist, not legal advice, and the guide is informal staff guidance on U.S. law with no safe harbor.

<ad>
{{ad}}
</ad>
<label>
{{label}}
</label>
{{#who}}
<origin>
{{who}}
</origin>
{{/who}}

Steps:
1. Decide whether the content is an ad: does it promote the benefits or attributes of the sponsor's goods or services? A "Presented by" article that promotes no product is not itself an ad. Say what in the content makes it commercial.
2. Judge whether it could be taken for independent content by looking at the whole: overall appearance, how closely the style and subject match the surrounding non-ad content, and how easy it is to tell apart. The more it resembles the publisher's own content, the more a disclosure is needed. Say whether a disclosure is needed at all, since some ads are so clearly commercial that none is required.
3. Check the label: it should use clear and unambiguous language such as "Ad", "Advertisement", "Paid Advertisement" or "Sponsored Advertising Content". The guide says "Promoted" and "Promoted Stories" are at best ambiguous, and "Presented by", "Brought to you by", "Promoted by" or "Sponsored by" can be read as only funding content the sponsor did not create.
4. Check placement and prominence: near the focal point and in front of or above the headline; on the thumbnail itself when the focal point is an image; not to the right of or below the headline; large, with strong contrast and a visible background; for video, on screen long enough to be read and, if spoken, delivered at an easy cadence and shortly before the advertising message.
5. Check the click-through and reuse: the click-into page needs its own disclosure near the headline unless it is obviously an ad; a single label for several items needs visual cues showing that it applies to each, and mixed groups should label each ad; the disclosure should travel when the ad is republished (for example at the start of the title tag or shared URL).

Rules:
- Use only what the tags say; list what you need to know instead of guessing.
- Do not declare the content compliant or legal; the guide judges disclosures by whether consumers notice and understand them, so recommend that the author test the label with real readers and ask a qualified lawyer.

Output: a table (check, result, evidence, fix), two or three alternative label wordings with their placement, and the open questions.
```

## Sources

- [Native Advertising: A Guide for Businesses](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses) (U.S. Federal Trade Commission), section: II. Examples of when businesses should disclose; III. How to make clear and prominent disclosures (A. Proximity and placement; B. Prominence). Used for: Content that promotes the sponsor's products must not be mistaken for independent content. The label should use clear terms like Ad or Advertisement rather than ambiguous ones like Promoted, sit near the focal point and above the headline, stand out, repeat on the click-through page and travel when republished.
