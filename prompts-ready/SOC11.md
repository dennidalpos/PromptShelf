# SOC11: Check a Discord server, content or bot plan against the Discord Community Guidelines

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The server, content or plan (`plan`) | textarea | yes | What the server or bot does, what will be posted or sold, who joins (including minors), how members are recruited and how it grows. |
| Existing rules or setup (`rules`) | textarea | no | Server rules, age-restricted channels, moderation approach, bots and tools used. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the plan below against the Discord Community Guidelines (respect each other, respect Discord, follow applicable laws). Report findings only; Discord's Trust & Safety team decides enforcement.

<plan>
{{plan}}
</plan>
{{#rules}}
<existing_rules_and_setup>
{{rules}}
</existing_rules_and_setup>
{{/rules}}

Checks, each marked as fine, risky or cannot tell, with the words concerned:
Respect each other
1. Harassment, ban or block evasion, server raiding, threats, doxxing (sharing or threatening to share personal information without consent), hate speech and hate symbols, violent extremism.
2. Teen and child safety: no sexual content or conduct involving minors, no spaces that encourage or facilitate dating between teens, and sexually explicit content kept away from under-18s: channels with adult sexual content must carry an age-restricted label, and such content may not appear where it cannot be age-restricted (avatars, statuses, bios, banners, icons, emoji, stickers).
3. Non-consensual intimate media, content promoting self-harm or eating disorders, and violence, gore or animal cruelty meant to harass or shock.
Respect Discord
4. Spam and unsolicited bulk messages, and facilitating them (spambots, raid tools, account-creation tools, token generators, CAPTCHA-solving services); self-bots and user-bots (each account must be tied to a human).
5. Inauthentic use: artificially inflating server membership, manipulating engagement metrics, selling artificial engagement; selling or buying accounts, usernames, servers, permissions or invite links.
6. Misinformation that could cause physical or societal harm; impersonation and fake profiles; evading permanent enforcement; phishing, malware, denial-of-service; financial scams, fraud, forgery, counterfeit goods; false or abusive reports to Discord support.
Follow applicable laws
7. Intellectual property infringement, including game cheats or hacks; regulated or dangerous goods; illegal gambling; trafficking and sexual solicitation.

Also note the enforcement steps (warnings, content removal, suspension, permanent removal of accounts and servers, reports to law enforcement) and that off-platform behavior may be considered. Monetized content must also follow Discord's Monetization policies.

Rules:
- Judge only the facts given; mark what you cannot see.
- Do not suggest ways to avoid moderation or detection.
- Make no edits.

Output: a table (check, status, evidence, fix), a verdict (fine, change first, or do not do), and the points to put in the server's own rules.
```

## Sources

- [Discord Community Guidelines](https://discord.com/guidelines) (Discord), section: Respect Each Other; Respect Discord; Follow Applicable Laws. Used for: Discord bans harassment, hate, child safety violations, spam, platform manipulation, scams, misinformation, impersonation, security abuse and illegal goods or activity, requires age-restricted labels for adult content, and enforces from warnings to permanent removal.
