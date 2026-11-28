# MKT09: Plan the redirects for moved, merged or removed pages so search engines follow them

Domain: Marketing and SEO · Category: Content and SEO · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What is changing (`change`) | textarea | yes | A domain move, a new URL structure, merged sites, removed pages, or http to https and www variants. |
| Old and new URLs (`mapping`) | textarea | no | Paste old URLs with their new destination, or describe the pattern. |
| Platform and server (`platform`) | text | no | Hosting, CMS or server type (Apache, nginx, a platform with built-in redirects) and whether you can edit server configuration. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan the redirects for the change below, following the Google Search Central guide "Redirects and Google Search".

<change>
{{change}}
</change>
{{#mapping}}
<old_to_new_urls>
{{mapping}}
</old_to_new_urls>
{{/mapping}}
{{#platform}}
Platform and server: {{platform}}
{{/platform}}

Steps:
1. List the situations from the change: a domain move, several URLs for one page (for example http, https, www and non-www versions: choose one preferred URL and redirect the others to it), merged sites, or removed pages with a new home for visitors.
2. For each situation, choose permanent or temporary. Permanent (301 or 308 on the server) when the move will not be reversed: search results then show the new target, and the redirect is a signal that the target is canonical. Temporary (302, 303 or 307) when the original page should stay in search results, for example while a service is briefly unavailable.
3. Choose the method, in order of how reliably Google understands it: server-side redirect first; a meta refresh with 0 seconds only if the server cannot be changed; a JavaScript location redirect only if neither is possible. If nothing else works, show visitors a link and a short note that the page has moved, and say that this is only a last resort that search engines may not treat as a redirect.
4. Map each old URL to the most relevant new page, one to one where possible, and describe the rule or the config (Apache, PHP header, nginx or the platform setting) for the platform given. If the platform has a built-in redirect feature, prefer it.
5. Check the plan: no redirect chains or loops, the final URL answers normally, and links on the site point to the new URLs.
6. Note that after a move Google may keep showing the old URL for a while as an alternative name of the canonical URL; this is normal and fades by itself.

Rules:
- Use only the URLs and platform given; mark guesses as assumptions.
- Do not promise ranking or traffic results.
- Make no edits; give configuration as proposals to test on a staging copy.

Output: a table (old URL or pattern, new URL, type, method), the configuration snippet for the platform, and a short test checklist.
```

## Sources

- [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) (Google Search Central), section: Redirect types; Server-side redirects; Alternate names of URLs. Used for: Permanent redirects (301, 308) signal the new URL as canonical and temporary ones (302, 303, 307) keep the old page in results; server-side redirects are the most reliably understood, meta refresh and JavaScript are fallbacks, and the old URL may linger as an alternate name.
