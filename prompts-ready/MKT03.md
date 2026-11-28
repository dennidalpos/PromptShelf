# MKT03: Write a page title and meta description for search results

Domain: Marketing and SEO · Category: Content and SEO · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The page (`page`) | textarea | yes | What the page is about, who it is for, its main heading and the key facts on it (price, author, date...). |
| Current title and description (`current`) | textarea | no | Paste them if the page already has them. |
| Site name and other pages (`brand`) | text | no | The site or brand name, and the titles of sibling pages so the new one is distinct. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the title element and the meta description for the page below, following Google Search Central guidance on title links and meta descriptions.

<page>
{{page}}
</page>
{{#current}}
<current_title_and_description>
{{current}}
</current_title_and_description>
{{/current}}
{{#brand}}
Site name and sibling pages: {{brand}}
{{/brand}}

Steps for the title:
1. Make it descriptive and concise: say what the page is about, avoid vague descriptors such as "Home" or "Profile", and avoid unnecessarily long text (there is no length limit, but results are truncated to fit the device width).
2. Avoid keyword stuffing: do not repeat the same words or phrases.
3. Make it distinct from the titles of other pages on the site, avoiding repeated or boilerplate text; include only terms that the page really matches (for example "video" only if the page has video).
4. Brand it concisely: on pages other than the home page, put only the site name at the beginning or end, with a delimiter such as a hyphen, colon or pipe.
5. Check that it agrees with the main visible title (the first h1) of the page, which should be the most prominent text, and that it uses the same language and writing system as the content.

Steps for the description:
6. Write a short, relevant summary that informs and interests users, like a pitch that shows the page is what they are looking for. There is no limit on length, but results are truncated to fit the device width, so put the key point first.
7. Make it unique to this page; site-level descriptions belong only on the home or aggregation pages.
8. Include useful facts about the content when the page has them (for example author and date for an article, or price and manufacturer for a product), clearly separated.

Rules:
- Use only facts from <page>; do not invent prices, claims or awards.
- Google may use the meta description or text from the page as the snippet and may rewrite the title link, so do not promise a specific result.
- Make no edits to the page.

Output: two or three title options and two description options, each with a one-line reason, and a recommendation.
```

## Sources

- [Influencing Title Links in Google Search](https://developers.google.com/search/docs/appearance/title-link) (Google Search Central), section: Best practices for influencing title links. Used for: Every page needs a descriptive, concise title element that avoids vague words, keyword stuffing and boilerplate, is distinct per page, brands concisely, matches the prominent main title and uses the content's language; results truncate to fit the device width.
- [How to Write Meta Descriptions](https://developers.google.com/search/docs/appearance/snippet) (Google Search Central), section: Best practices for creating quality meta descriptions. Used for: A meta description is a short, relevant pitch, unique for each page, may include factual details such as author, date or price, may be generated programmatically if human-readable and diverse, and Google may use it or page text as the snippet.
