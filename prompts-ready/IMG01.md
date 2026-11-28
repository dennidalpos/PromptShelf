# IMG01: Write the alt text of an image with the W3C alt decision tree

Domain: Images and design · Category: Accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The image (`image`) | textarea | yes | Describe what the image shows, or attach it to the chat and write "see attachment". |
| Where it is used (`context`) | textarea | yes | The page or message, the text around the image and what the image is for. |
| Role of the image, if you know it (`role`) | select: Informative, Link or button, Contains text, Chart or complex information, Decorative | no | Leave empty if unsure. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the text alternative (alt text) for one image, following the W3C WAI alt decision tree.

<image>
{{image}}
</image>
<context>
{{context}}
</context>
{{#role}}
Role stated by the author: {{role}}.
{{/role}}

Steps: answer these questions in order and stop at the first one that applies.
1. Does the image contain text? If the same text is also real text nearby, or the text is only for visual effect, use an empty alt (alt=""). If the text has a function, such as an icon, describe that function. If the text appears nowhere else, put that text in the alt.
2. Is the image inside a link or a button, so that it would be hard to understand what the link or button does without the image? Use alt text that gives the destination or the action.
3. Does the image add meaning to the page? If it is a simple graphic or photograph, write a brief description that conveys that meaning, which is usually not a literal description of the picture. If it is a chart or other complex information, say the information should be given in the page text and keep the alt short. If it only repeats text nearby, use an empty alt.
4. Is the image purely decorative, or not meant for users? Use an empty alt.
5. If none of these applies or the role is unclear, say so, list what you need to know and do not guess.

Rules:
- Whether an image is informative or decorative is the author's judgment, based on why it is on the page. State the reason you chose.
- The alt text should convey the meaning or content shown, in a short phrase or sentence. Use only what <image> and <context> tell you; do not invent details.
- Make no edits to the page.

Output: the question that applied and why; the final alt text (or alt=""); and, for a complex image, what text the page should contain instead.
```

## Sources

- [An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) (W3C Web Accessibility Initiative), section: Decision tree questions: text in the image, link or button, contributes meaning, decorative, not covered. Used for: The order of the questions and the resulting alt choice (empty alt, function, destination or action, brief description, information on the page).
- [Informative Images](https://www.w3.org/WAI/tutorials/images/informative/) (W3C Web Accessibility Initiative), section: Informative images; Examples 1-5. Used for: An informative image's alt conveys the meaning in a short phrase or sentence rather than a literal description, and informative versus decorative is the author's judgment based on the reason for including the image.
