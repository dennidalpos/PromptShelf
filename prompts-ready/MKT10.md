# MKT10: Check that a page's images can be found and shown in Google Search and Images

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Page HTML around the images (`html`) | textarea | yes | Paste the HTML with the image elements, picture/srcset markup, og:image and structured data. |
| The page (`page`) | textarea | no | What the page is about and which image should represent it. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the images on the page below against the Google Search Central "Google Image SEO best practices". Report findings only.

<page_html>
{{html}}
</page_html>
{{#page}}
<page>
{{page}}
</page>
{{/page}}

Discovery and indexing, each marked as ok, problem or cannot tell:
1. Images are embedded with HTML image elements (src of <img>, even inside <picture>). Google does not index CSS images, so flag CSS background images that carry content.
2. Images that would not otherwise be found are listed in an image sitemap (it may include URLs on other domains, such as a CDN).
3. Responsive images (srcset or <picture>) always include an <img> fallback with a src.
4. Formats are supported (BMP, GIF, JPEG, PNG, WebP, SVG, AVIF) and the file extension matches the type.
5. Quality and speed: sharp images, but images are often the heaviest part of a page; suggest checking with PageSpeed Insights.

Landing page, each marked as ok, problem or cannot tell:
6. Preferred image: primaryImageOfPage in schema.org, an image property on the main entity, or og:image. It should be relevant and representative, not generic (such as a logo), not an image with text, not an extreme aspect ratio, and of high resolution where possible.
7. The page title and description follow Google's title and snippet guidance.
8. Structured data for the page type follows the general and type-specific guidelines.

Rules:
- Base findings on the pasted HTML; say what was not visible.
- Google chooses previews automatically; metadata influences the choice but guarantees nothing.
- Make no edits.

Output: a table of findings (item, check, problem, fix) and the three most useful fixes.
```

## Sources

- [Google Image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) (Google Search Central), section: Help us discover and index your images; Optimize image landing pages. Used for: Use HTML img elements with a src fallback, supported formats and image sitemaps; Google ignores CSS images, and a relevant, non-generic preferred image via schema.org or og:image, with good page title, description and structured data, influences how images appear.
