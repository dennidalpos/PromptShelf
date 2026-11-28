# SOC08: Check a Bluesky post or account practice against the Community Guidelines

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The post or practice (`text`) | textarea | yes | Paste the post, or describe the behavior (automation, accounts, promotion, reposting of others' work). |
| Context (`context`) | textarea | no | Who is posting, whether it is commercial or sponsored, and what accounts are involved. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the post or practice below against the Bluesky Community Guidelines (safety first, respect others, be authentic, follow the rules). Report findings only; Bluesky keeps final discretion on enforcement.

<post_or_practice>
{{text}}
</post_or_practice>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Checks, each marked as ok, risky or cannot tell, with the words concerned:
1. Trust and transparency: spam or repeated posting that disrupts conversation; scams, phishing or fraudulent fundraising; artificial manipulation of engagement metrics, follower counts or other social signals; commercial or sponsored content that is not clearly identified as such.
2. Account authenticity: impersonation of people or official groups, fake accounts, identity churning, handle-squatting, coordinated deception, selling or sharing accounts. Parody, satire, fan and fictional accounts are fine when clearly labeled in both display name and bio.
3. Respect: harassment, hate or discrimination against protected characteristics, threats.
4. Privacy: home addresses, contact details, financial or medical data, identity documents, private messages shared without authorization (unless in the public interest), real-time location.
5. Intellectual property: copyright infringement, removing attribution or watermarks, impersonating brands, unauthorized streams or downloads.
6. Safety of the platform: abuse of the APIs or rate limits, ban evasion.
7. Protected expression: journalism, analysis, education, advocacy and recovery stories are welcome when appropriately labeled and framed; say if this applies.

Rules:
- Judge only what is given; mark gaps.
- Do not suggest ways to evade moderation or labeling.
- Make no edits.

Output: a table (check, status, words, fix) and a one-line verdict: post, change first, or do not post.
```

## Sources

- [Community Guidelines](https://bsky.social/about/support/community-guidelines) (Bluesky), section: 3. Be Authentic; 4. Follow the Rules; 5. Protected Expression. Used for: Bluesky prohibits spam, undisclosed sponsored content, manipulated engagement signals, impersonation, privacy violations, copyright infringement and platform abuse, while allowing clearly labeled parody and appropriately framed journalism, education and advocacy.
