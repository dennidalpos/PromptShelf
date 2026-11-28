# SIT08 — Verify and update site indexing: sitemap, robots, webmaster tools, schema

Basis: Google Search Central, "Build and submit a sitemap", "Introduction to robots.txt" and "Introduction to structured data" (https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

1. Sitemap: a file listing the pages and files you consider important, with details such as last update and alternate language versions. It helps discovery but does not guarantee crawling or indexing, and leaving a URL out does not stop Google from crawling it. Formats: XML (most versatile, extensible for images, video, news and localized versions), RSS/Atom, or text (URLs only). A single sitemap is limited to 50 MB uncompressed or 50,000 URLs; split larger ones and use a sitemap index. Check location and that only the URLs you want indexed are listed.
2. robots.txt manages crawler traffic; it is not a way to keep a page out of Google. A blocked URL can still appear in results without a description. To keep a page out of search use `noindex` or password protection, and do not block a page you want `noindex` to be read on.
3. Structured data gives Google explicit clues about page content and can enable rich results. Add the type that matches the page, and validate the markup.
Check each item against the live site, then list fixes in order of impact.

Mode: may change files. Show the plan and wait for approval before editing. Webmaster-tool submissions need the owner's confirmation.

Request: [replace this line; e.g. "SIT08: verify what is indexed and update sitemap, robots and webmaster tools"]
