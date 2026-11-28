# MKT08: Review a site's URL structure and spot parameters or patterns that waste crawling

Domain: Marketing and SEO · Category: Content and SEO · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Example URLs (`urls`) | textarea | yes | Paste a representative list of URLs: main pages, filters, search results, sorting, calendars, pages with session or tracking parameters. |
| The site (`site`) | textarea | no | What the site is (shop, blog, hotel search...), whether it is multi-regional, and any faceted navigation or filtering it has. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the URLs below against the Google Search Central "URL structure best practices". Report findings and propose a better structure; do not touch the site.

<urls>
{{urls}}
</urls>
{{#site}}
<site>
{{site}}
</site>
{{/site}}

Crawlability requirements, each marked as ok or problem:
1. The URLs follow IETF STD 66, and reserved characters are percent encoded.
2. Content is not changed by URL fragments (https://example.com/#/potatoes); a script that changes content should use the History API instead.
3. Parameters use the common encoding: "=" between key and value and "&" between parameters; several values for one key are separated by a character such as a comma, not by colons, brackets or double commas.

Readability practices, each marked as ok or could improve:
4. Descriptive words rather than long ID numbers, in the language of the audience.
5. Non-ASCII characters percent encoded in the links (href).
6. Hyphens, not underscores, between words; words not joined together.
7. As few parameters as possible: parameters that do not change the content are removed.
8. Consistent letter case, because URLs are case sensitive: if the server treats upper and lower case the same, convert to one case.
9. For a multi-regional site, a structure that is easy to geotarget (a country domain or a country subdirectory).

Crawl-waste patterns to look for: additive filters that multiply views of the same items, referral or tracking parameters, sorting parameters, session IDs (use cookies instead), infinite calendars (add nofollow to links to dynamically generated future pages), and parent-relative links placed on the wrong page (use root-relative links).

Rules:
- Only judge the URLs given; say which patterns you could not see.
- Blocking URLs in robots.txt is an option for search results, filters and infinite spaces, but say that it must be tested, and do not claim it removes pages already indexed.
- Make no edits.

Output: a list of problems with the example URL, the rule and the fix; a proposed URL pattern; and the order in which to fix them.
```

## Sources

- [URL structure best practices for Google Search](https://developers.google.com/search/docs/crawling-indexing/url-structure) (Google Search Central), section: Requirements for a crawlable URL structure; Best practices; Avoid common issues related to URLs. Used for: URLs must follow IETF STD 66, avoid fragments for content and use = and & for parameters; descriptive, hyphenated, consistently cased URLs with few parameters are easier to understand, while filters, session IDs, calendars and tracking parameters create excess URLs that waste crawling.
