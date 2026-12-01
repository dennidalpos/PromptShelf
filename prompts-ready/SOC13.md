# SOC13: Check the AI disclosure for a TikTok post before publishing

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The planned TikTok post (`post`) | textarea | yes | Describe the visuals, sound and captions. Indicate which people, places or events appear real. |
| AI generation or edits (`changes`) | textarea | yes | List each AI-generated or altered element and whether it came from TikTok tools or external tools. |
| Label and provenance evidence (`label`) | textarea | no | Describe any creator label you plan to use, platform label already visible or Content Credentials known to be present. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check how to disclose AI-generated content in the planned TikTok post. Use TikTok's published guidance on labeling realistic AI-generated content.

<post>
{{post}}
</post>
<changes>
{{changes}}
</changes>
{{#label}}
<label_evidence>
{{label}}
</label_evidence>
{{/label}}

1. List which parts are AI-generated or substantially altered and which may be perceived as real, including sound as well as images and video. If realism or the use of AI is unclear, name the detail that needs checking.
2. Apply TikTok's requirement to label realistic AI-generated content. Separate a label controlled by the creator from labels or signals involving TikTok's AI tools, platform detection or C2PA Content Credentials. Record an automatic label as present only if the input confirms it. If disclosure is required and unconfirmed, ask the creator to verify the label before publishing.
3. Flag separate policy concerns such as a misleading depiction or impersonation for human review before publishing. Treat disclosure as transparency rather than evidence that the underlying post is allowed.
4. Suggest a short factual disclosure if the creator needs wording, and list the final checks for the posting screen. Mark uncertain cases for review against the current Community Guidelines.

Use only supplied facts. Do not upload, publish or change the post.

Output: a table of affected element, realism, disclosure decision, evidence and next step, followed by optional disclosure wording and any reason to pause publication.
```

## Sources

- [More ways to spot, shape and understand AI-generated content](https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-content?lang=en) (TikTok Newsroom), section: Bolstering our AI-generated content labeling; Continuing to evolve our labeling approach. Used for: TikTok requires labeling realistic AI-generated content and distinguishes creator labeling, labels associated with TikTok AI tools and the platform's own detection. TikTok can read C2PA provenance metadata and also maintains separate policies for harmful AI-generated content.
