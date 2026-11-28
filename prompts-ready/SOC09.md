# SOC09: Check a YouTube channel name, handle and branding against the impersonation policy

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The channel (`channel`) | textarea | yes | Channel name, handle, profile picture and banner description, colors, and what the channel publishes. |
| The person, entity or channel it relates to (`related`) | textarea | no | Who or what you are close to (a creator you cover, a brand, a fan channel target) and whether you are authorized. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the channel below against the YouTube Impersonation policy. Report findings only; YouTube decides enforcement.

<channel>
{{channel}}
</channel>
{{#related}}
<related_person_or_entity>
{{related}}
</related_person_or_entity>
{{/related}}

The policy prohibits unauthorized impersonation of a person, entity or channel that may mislead viewers in a way that could harm the community, including deceptively copying branding, content or usernames and using AI to copy someone's voice or likeness so the channel seems owned or authorized by them.

Checks, each marked as fine, risky or cannot tell, with the words concerned:
1. Name or handle tricks: typos, special fonts, extra punctuation, or a name phonetically identical or visually similar to an established entity (including deceptive misspellings), used to pass as someone else.
2. Words like "Real" or "Official" in the name to pose as the authentic channel, or "Backup", "Shorts" or "Live" added to a creator's name to pose as an extra channel.
3. Copied branding: the same profile picture, banner or specific color scheme as another channel. The channel does not have to be identical if the intent to copy is clear.
4. AI likeness and voice: using someone's AI-generated voice or likeness to imply they own, authorize or endorse the channel's content or a product, or passing off a fake speech as real with false metadata.
5. Comments or messages that make people think you are another person or entity.
6. Reposting others' videos unchanged without significant original commentary.
7. Fan channels: it should be obvious, in the channel name or handle, that the channel does not represent the original creator, artist or entity. Check whether it says so.

Also note: AI disclosure does not excuse impersonation; and people can request removal of AI content that mimics their likeness without consent under YouTube's privacy process, where parody, satire and public figures are considered.

Rules:
- Judge only the facts given; mark what you cannot see.
- Do not suggest ways to resemble another channel while avoiding detection; propose clearly distinct naming and branding instead.
- This is a policy check, not legal advice about trademarks; YouTube also enforces trademark holders' rights.
- Make no edits.

Output: a table (check, status, words, fix), a verdict (fine, change first, or do not use), and suggestions for a clearly distinct name and fan-channel label if relevant.
```

## Sources

- [Impersonation policy](https://support.google.com/youtube/answer/2801947) (YouTube Help), section: What these policies mean for you; Examples. Used for: YouTube prohibits copying other channels' names, branding or content to mislead, using words like Official or Backup, AI voice or likeness that implies authorization, and requires fan channels to say so clearly in their name.
