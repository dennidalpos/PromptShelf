# SOC02: Decide whether a YouTube video needs an AI-generated content disclosure

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The video (`video`) | textarea | yes | What it shows, whether it depicts real people, places or events, and whether it looks realistic. |
| How AI tools were used (`ai`) | textarea | yes | Each use: scripts, thumbnails, captions, voice, music, generated or altered footage, filters. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Decide whether the YouTube video below needs the AI disclosure, following the YouTube Help page "Disclosing use of GenAI content".

<video>
{{video}}
</video>
<ai_use>
{{ai}}
</ai_use>

Rule of the page: creators must disclose AI-generated or altered content that seems realistic, and meaningful changes require disclosure while non-realistic content and minor edits do not. Content that is fully or partially altered or created with any AI audio, video or image tool can count.

Steps:
1. Disclosure is required for GenAI content that: makes a real person appear to say or do something they did not do; alters footage of a real event or place; generates a realistic scene that did not occur; or creates music that is the main focus of the video.
2. Disclosure is not required for non-realistic content (for example someone riding a unicorn in a fantastical world, a green screen showing someone floating in space) or for minor edits that are primarily aesthetic and do not alter the content in a way that could mislead viewers about what happened: beauty filters, color or lighting filters, special effects filters such as background blur, production assistance such as an outline, script, thumbnail, title or infographic, captions, sharpening, upscaling or repair of video or audio, idea generation, cloning your own voice for voice-overs or dubs, game footage, and a generated or extended backdrop to simulate a moving car.
3. For each use of AI listed in <ai_use>, say whether it needs disclosure, which of the points above supports your answer, and what you are unsure about. The examples on the page are not exhaustive, so mark borderline cases and say why.
4. If disclosure is needed, say how: the "AI use" setting in YouTube Studio, on a computer or a mobile device, which labels the video as AI generated or altered for viewers.

Rules:
- Decide only from what <video> and <ai_use> say; if the facts are not enough, ask.
- Platform rules change: tell the author to check the current YouTube Help page before publishing.

Output: a table (AI use, realistic or not, meaningful or minor, disclosure needed, reason), the overall decision and how to set it, and the open questions.
```

## Sources

- [Disclosing use of GenAI content](https://support.google.com/youtube/answer/14328491) (YouTube Help (Google)), section: Disclosing use of GenAI content; examples creators do and do not have to disclose. Used for: Creators must disclose realistic AI-generated or meaningfully altered content (real person saying or doing something they did not, altered real events or places, realistic scenes that did not occur, music as the main focus), through the AI use setting in YouTube Studio; non-realistic content and minor aesthetic or production-assistance edits need no disclosure.
