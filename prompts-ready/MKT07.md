# MKT07: Audit the links of a page so search engines can crawl them and anchor text makes sense

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The page HTML or the links (`html`) | textarea | yes | Paste the HTML of the page (or the part with the links), or a list of links with their anchor text. |
| The page and the site (`site`) | textarea | no | What the page is about and which other pages of the site it should lead to. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Audit the links in the material below against the Google Search Central "link best practices". Report findings only; do not rewrite the page.

<page_links>
{{html}}
</page_links>
{{#site}}
<page_and_site>
{{site}}
</page_and_site>
{{/site}}

Checks, each marked as ok, problem or cannot tell, quoting the link concerned:
1. Crawlable: a link is reliably crawlable only as an <a> element with an href attribute. Flag <a> without href, other tags acting as links through script events, and routerLink-style attributes. Links added by JavaScript are fine if they use that markup.
2. Resolvable: the href resolves to a real web address a crawler can request. Flag href values such as javascript:… that only work through script.
3. Anchor text present: the visible text sits between the <a> tags. Flag empty anchors; a title attribute is only a fallback. For an image link the alt text of the img is the anchor, so flag empty alt on image links.
4. Anchor text quality: it should be descriptive, concise and relevant to the target page. Flag generic text ("click here", "learn more", "website", "article"), anchors that are too long, and keyword stuffing. Test: read the anchor alone and see whether it makes sense on its own.
5. Context: flag several links chained next to each other, and links with no useful words around them.
6. Internal links: they should point to related pages in context, with a count that is not excessive (there is no ideal number).
7. External links: citing sources is fine. nofollow is for sources the author does not trust, not for every external link; paid links should carry sponsored or nofollow, and links added by users (comments, forums) should carry ugc or nofollow.

Rules:
- Base every finding on the pasted material; if a link is not shown, say it was not checked.
- Anchor text should read naturally; do not suggest stuffing keywords into it.
- Make no edits.

Output: a table of findings (link, check, problem, fix), then the three fixes that matter most.
```

## Sources

- [SEO link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) (Google Search Central), section: Make your links crawlable, Anchor text, Internal and External links. Used for: Google reliably crawls only <a> elements with an href that resolves to a real address; anchor text should be descriptive, concise and natural with context around it, images use alt as anchor, and paid or user-submitted links need sponsored, ugc or nofollow.
