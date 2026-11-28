# SOC06: Check a YouTube channel growth plan or comment campaign against the spam policy

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The plan or content (`plan`) | textarea | yes | Describe or paste what you intend to do: videos, comments, polls, posts, links, giveaways, tools you will use. |
| The channel (`channel`) | textarea | no | Topic, size and how you make videos today (original footage, clips, AI tools). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the plan below against the YouTube Spam Policy. Report findings only; this is a review of intent, not a prediction of how YouTube will act.

<plan>
{{plan}}
</plan>
{{#channel}}
<channel>
{{channel}}
</channel>
{{/channel}}

For each practice below, mark: fine, risky or not covered, and quote the part of the plan:
1. Engagement manipulation: bots, coercion, or rewards in exchange for likes, views or subscribers, and "sub-for-sub" schemes. Asking viewers to like, comment or subscribe is allowed.
2. Fake engagement: using polls or image posts to force engagement, such as many low-effort repeated polls a day.
3. Comment spam: high-volume, repetitive or deceptive comments, live chat messages or other messages that drive traffic, such as the same "check out my channel" text across many videos.
4. Off-platform diversion: content made only to send people to external sites, especially ones hosting malware, adult content or illegal goods.
5. Detection evasion: technical manipulation such as sped-up audio, heavy filters, cropping or mirroring to bypass abuse detection.
6. Automated or synthetic mass production: using tools or AI to churn out many near-identical videos. Testing tools or posting a few variations is fine; flooding the platform is not.
7. Scraped content: re-posting others' material without adding original commentary, educational value or unique editing.
8. Scams: get-rich-quick schemes, fake job offers, fake customer support contacts, or pretending to be a company to steal data.
9. Malicious clickbait: titles, thumbnails or descriptions that mislead viewers about what the video delivers.

Also note: the policy applies to all content types (comments, links, posts, thumbnails, unlisted and private content, coordinated networks of channels), AI content should be disclosed but disclosure does not excuse a violation, and consequences can include warnings, strikes, loss of monetization or termination.

Rules:
- Judge only what the plan says; mark gaps as not covered.
- Do not suggest ways to avoid detection.
- Make no edits.

Output: a table (practice, status, evidence, safer alternative), then a short verdict: go, change, or do not do.
```

## Sources

- [Spam policy](https://support.google.com/youtube/answer/2801973) (YouTube Help), section: What this policy means for you. Used for: YouTube prohibits engagement manipulation, fake engagement, comment spam, off-platform diversion, detection evasion, mass-produced or scraped content, scams and malicious clickbait; violations can bring warnings, strikes, demonetization or termination.
