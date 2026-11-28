# SIT09 — Control AI crawlers and bots on a website

Basis: RFC 9309 Robots Exclusion Protocol (https://www.rfc-editor.org/rfc/rfc9309), Google Search Central (https://developers.google.com/search/docs/crawling-indexing/robots/intro and https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers).

robots.txt is made of groups: one or more `user-agent` lines (the crawler's product token: letters, underscores and hyphens only, or `*`), followed by `allow` and `disallow` rules with path patterns. A last group with no rules allows everything. Google describes three kinds of clients: common crawlers (always respect robots.txt), special-case crawlers (by agreement with the site; some ignore the global `*` group), and user-triggered fetchers.
1. List the crawlers and bots you see in the server logs and the ones you want to allow or refuse.
2. For each, take the exact product token from the operator's own documentation; do not guess tokens.
3. Write one group per token with the rules you want, and a `*` group for the default.
4. Remember the limits: robots.txt manages crawling and is voluntary; it does not hide pages or protect private content, so use authentication for that. Keep `noindex` and robots rules consistent.
5. Verify by requesting `/robots.txt` and checking that the logs follow the rules over time.

Mode: may change files. Show the plan and wait for approval before editing. These sources do not list AI crawler tokens; take them from each operator.

Request: [replace this line; e.g. "SIT09: block AI training crawlers on the site and verify the rules in the logs"]
