# MKT05: Check AI-assisted web content before publishing it

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The content (`content`) | textarea | yes | Paste the text, plus any title, meta description, alt text or structured data written with AI. |
| How it was produced (`process`) | textarea | no | Which parts the AI wrote, what a person checked or added, how many similar pages exist. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the AI-assisted content below before it is published on a website, following Google Search's guidance about using generative AI content.

<content>
{{content}}
</content>
{{#process}}
<how_it_was_produced>
{{process}}
</how_it_was_produced>
{{/process}}

Background: generative AI can help with research and with giving structure to original content, but generative models predict a likely sequence of words from training data rather than retrieve facts, so outputs can contain inaccuracies (hallucinations).

Steps:
1. Accuracy: list every factual claim (names, numbers, dates, quotes, sources, product details) and mark which ones were verified by <how_it_was_produced> or are visible in the text, and which must be fact-checked by a person before publishing. Flag any claim that looks invented.
2. Quality and relevance: say whether the content gives users real value (original information, depth, usefulness for its audience) and whether it is relevant to the topic and audience.
3. Scale: if the process describes many pages made with AI, or similar pages with little added value, warn that using generative AI tools to produce many pages that add no value for users may violate Google's spam policy on scaled content abuse.
4. Metadata: apply the same review to the title element, meta description, structured data and image alt text, if they were written with AI.
5. Context for readers: say whether it would help to tell readers how the content was created, including how automation was used, and where that information would go; for AI-generated images, suggest adding image metadata (for example the IPTC digital source type).
6. For an e-commerce site that uses Google Merchant Center, remind the author that its policies cover AI-generated content: AI-generated images should carry the IPTC DigitalSourceType TrainedAlgorithmicMedia metadata, and AI-generated product data such as titles and descriptions should be specified separately and labeled as AI-generated.

Rules:
- Judge only the text given; do not verify facts from memory and present them as verified. Mark them "to check".
- Do not promise search rankings, and do not rewrite the content.

Output: a verdict (ready, needs checks, not ready), a table of claims to check, the quality, scale and metadata findings, and a short publishing checklist.
```

## Sources

- [Google Search's guidance about using generative AI content on your website](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) (Google Search Central), section: Use of generative AI; Focus on accuracy, quality, and relevance; Give users context; Merchant Center policies. Used for: Generative AI is useful for research and structure but can hallucinate, so all AI content should be manually fact-checked; mass-producing pages without value may violate the scaled content abuse spam policy; the review also applies to titles, meta descriptions, structured data and alt text; share how content was created and add image metadata; Merchant Center requires IPTC TrainedAlgorithmicMedia metadata for AI images and labeling of AI product data.
