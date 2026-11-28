# SOC03: Check whether a YouTube video delivers what its title and thumbnail promise

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Draft title, description and thumbnail (`metadata`) | textarea | yes | Paste the text and describe the thumbnail, including any text in it. |
| Video content (`video`) | textarea | yes | Provide the transcript or a time-coded outline of what viewers will see. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the proposed YouTube metadata for malicious clickbait under YouTube's spam policy.

<metadata>{{metadata}}</metadata>
<video>{{video}}</video>

List what each element leads viewers to expect and point to where the video delivers it, if the input shows that. Mark promises as supported, missing from the supplied material, or unclear. Flag the gaps that could mislead viewers and suggest specific wording or imagery that matches the video. Do not infer intent or predict an enforcement outcome. Return a table with element, expectation, evidence and proposed change.
```

## Sources

- [Spam policy](https://support.google.com/youtube/answer/2801973?hl=en-eu) (YouTube Help), section: Examples · Malicious clickbait. Used for: YouTube bars maliciously misleading titles, thumbnails, descriptions and imagery that draw viewers to a video that fails to deliver its promise.
