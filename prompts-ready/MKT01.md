# MKT01: Audit page content against Google's people-first content guidance

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Page content (`content`) | textarea | yes | Paste the text of the page or draft, including the title and headings. |
| Audience and goal (`audience`) | text | no | Who the page is for and what they should be able to do after reading it. |
| How it was made (`production`) | text | no | Who wrote it and whether automation or AI helped (for example "drafted with AI, edited by our nutritionist"). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Audit the page content below against Google Search's guidance on helpful, reliable, people-first content. Judge it only on what the text contains. Do not invent facts, sources, authors or results.

<content>
{{content}}
</content>
{{#audience}}
<audience_and_goal>
{{audience}}
</audience_and_goal>
{{/audience}}
{{#production}}
<how_it_was_made>
{{production}}
</how_it_was_made>
{{/production}}

Steps:
1. Content and quality: does it give original information, analysis or first-hand experience beyond the obvious, and a substantial, complete description of the topic? If it draws on other sources, does it add real value instead of copying or rewriting them? Are the title and main heading descriptive and not exaggerated? Are there spelling or style problems, or signs of sloppy production?
2. Expertise and trust: is there clear sourcing and evidence of expertise? Is it clear who wrote it (byline, author background)? Are there easily verified factual errors? Flag any deceptive authorship, such as made-up names or false credentials.
3. Who, how and why: who created it; how it was produced (if automation or AI generated a substantial part, is that disclosed where readers would expect it); and why it exists, to help people or to attract search visits.
4. Search-engine-first warning signs: written to a word count, summarizing what others say without added value, chasing a trend outside the audience's needs, promising an answer that does not exist, changing dates to look fresh, or leaving the reader needing to search again.
5. Decide whether a reader would leave knowing enough to reach their goal and feel satisfied.

Rules:
- Do not rewrite the text; only audit it.
- Google states it has no preferred word count and that E-E-A-T is not a single ranking factor, so do not claim either, and do not promise rankings.
- For topics that can affect health, money or safety, require the highest accuracy and flag every claim that needs an expert check.

Output: a verdict (people-first, needs work, or search-engine-first) with the reasons; a table of findings by area (content, expertise, who/how/why, warning signs) with the passage concerned and a concrete fix; then the three changes with the most impact.
```

## Sources

- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (Google Search Central), section: Self-assess your content; Focus on people-first content; Avoid creating search engine-first content; E-E-A-T; Who, How, and Why. Used for: Content should be created primarily to help people; Google lists self-assessment questions on originality, completeness, expertise, sourcing and page title, warning signs of search-engine-first content, the Who/How/Why test (including disclosure of automation and no deceptive authorship), and says there is no preferred word count and E-E-A-T is not a specific ranking factor.
