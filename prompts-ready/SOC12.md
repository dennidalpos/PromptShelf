# SOC12: Draft the rules and moderation approach for a Discord community, aligned with the Community Guidelines

Domain: Social media · Category: Platform policy · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The community (`community`) | textarea | yes | Its topic, audience, size, whether minors may join, and the channels you plan (general, voice, adult-only, trading, support...). |
| Tone and special rules (`tone`) | textarea | no | The tone you want and anything specific to your community (self-promotion, language, spoilers, trading). |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft the server rules and moderation approach for the Discord community below. The rules must not conflict with the Discord Community Guidelines and should remind members of the points that matter most for this community. Discord's own Guidelines and Terms of Service always apply on top of server rules.

<community>
{{community}}
</community>
{{#tone}}
<tone_and_special_rules>
{{tone}}
</tone_and_special_rules>
{{/tone}}

Steps:
1. Write a short list of numbered server rules in plain language, each with a one-line reason, covering: respect (no harassment, threats, hate, doxxing or sharing personal information without consent); age and safety (nothing sexual involving minors, adult content only in age-restricted channels, nothing that facilitates dating between teens, no content promoting self-harm); honest conduct (no spam or unsolicited bulk messages, no self-bots, no fake or impersonating accounts, no artificial inflation of membership or engagement, no selling accounts or invites, no scams or phishing, no misinformation that could cause harm); and the law (no copyright infringement, cheats or hacks, regulated or dangerous goods, or illegal gambling).
2. Add the rules specific to this community from the tone and special rules, making sure none permits what the Guidelines forbid.
3. Describe the moderation approach: how members report, who reviews, graduated actions (warning, content removal, timeout, removal), how ban or block evasion is handled, and how moderators avoid vigilantism and report serious violations to Discord instead.
4. Describe the channel setup that follows from the rules: which channels need an age-restricted label, where adult content must never appear (avatars, statuses, bios, banners, icons, emoji, stickers).
5. Add a line that violations may also lead to Discord-level action.

Rules:
- Use only the facts given; do not promise enforcement outcomes that depend on Discord.
- Keep the rules short enough to read in a minute.
- Make no changes to the server.

Output: the rules text ready to paste, the moderation approach in a short list, and the channel and labeling checklist.
```

## Sources

- [Discord Community Guidelines](https://discord.com/guidelines) (Discord), section: Respect Each Other; Respect Discord; Follow Applicable Laws; enforcement and reporting. Used for: Server rules should not conflict with Discord's Guidelines on harassment, child safety, age-restricted content, spam, platform manipulation, scams and legality, and Discord discourages vigilantism in favor of reporting violations.
