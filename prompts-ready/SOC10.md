# SOC10: Check the way a YouTube video uses third-party material against the YouTube copyright options

Domain: Social media · Category: Platform policy · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The video (`video`) | textarea | yes | What it contains and how each piece of third-party material is used (clips, music, images, text, game footage, AI content), with lengths. |
| What you rely on (`basis`) | textarea | no | Permissions or licenses you have, Creative Commons terms, public domain claims, fair use or fair dealing arguments, audio library tracks. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Check the video below against the YouTube Help page "Copyright on YouTube". This is an information check, not legal advice: copyright rules differ by country and none of the options guarantees that a claim or strike will not follow; if unsure, get legal advice before uploading.

<video>
{{video}}
</video>
{{#basis}}
<basis_relied_on>
{{basis}}
</basis_relied_on>
{{/basis}}

Steps:
1. List each piece of third-party material and say which type of work it is (audiovisual, sound recording, written, visual, dramatic, video game, software). Ideas, facts and processes are not protected by copyright.
2. For each, say which safe-use option the facts point to, and how well they support it: a copyright exception (fair use in the United States, which allows use without permission for purposes such as commentary, criticism, research, teaching or news reporting, fair dealing, or public domain); the owner's permission; a Creative Commons license used according to its terms; or, for music, the YouTube Audio Library or Creator Music. Where no option is supported, mark it as unsupported.
3. Public domain: the uploader is responsible for verifying public domain status; works expire after roughly the life of the author plus 50 to 70 years in many places, rules vary, and there is no official list. Works by U.S. government agencies are automatically in the public domain.
4. Derivative works (fan fiction, translations, spin-offs, adaptations) remain under the control of the owner of the original content.
5. AI-generated content: copyright generally protects human creations and the rules are evolving and differ by country.
6. Say what to expect if there is a problem: YouTube does not decide who owns copyright; it removes content when a valid removal request is made and forwards a valid counter notification.

Rules:
- Use only the facts given; do not conclude that something is fair use or public domain; say what facts would be needed and recommend legal advice where the risk is high.
- Do not suggest ways to evade Content ID or copyright detection.
- Make no edits.

Output: a table (material, work type, option relied on, support, risk, what to do), the items to replace or get permission for, and the questions to answer.
```

## Sources

- [Copyright on YouTube](https://support.google.com/youtube/answer/2797466) (YouTube Help), section: Options for safely using copyrighted content; Copyright concepts to know; Frequently asked questions. Used for: Safe-use options are a copyright exception such as fair use, permission, a Creative Commons license or YouTube's audio libraries; none guarantees against claims, uploaders must verify public domain status, and derivative works remain controlled by the original owner.
