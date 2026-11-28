# IMG06: Review an image of text and write its text alternative, or replace it with real text

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The image of text (`image`) | textarea | yes | Paste the HTML and say what the image shows, including the exact words in it and any style that matters. |
| Where it is used (`context`) | text | yes | For example a logo, a slogan, a heading, a chart label or a math expression, and whether it is inside a link. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the image of text below and write its text alternative, following the W3C WAI tutorial on images of text.

<image>
{{image}}
</image>
Use: {{context}}

Steps:
1. Check whether real text can replace the image. The tutorial calls it good design practice to use actual text styled with CSS, because genuine text can be resized without losing clarity and its colours can be changed to suit the reader, while images distort and pixelate when resized. If CSS can produce the same effect, propose it.
2. If the image must stay, write an alt that contains the same text as the image. Do not describe decorative effects such as shadows or stylised lettering when they are irrelevant, and do not add that it is a logo.
3. If the image is a logo inside a link, the alt should give the link's purpose rather than only the text in the logo (see the tutorial on functional images).
4. If the image is a math expression, the tutorial says images should be used only in exceptional cases and that MathML is the preferred method; when an image is used, include in the alt how the expression is shown if that matters, as in "0.3333 recurring" with the line over the 3.
5. Return the corrected HTML.

Rules:
- Use only what the tags say; if the words in the image are unclear, ask for them.
- Make no edits to the page beyond this image.

Output: whether real text can replace it, the alt text and why, and the corrected HTML.
```

## Sources

- [Images of Text](https://www.w3.org/WAI/tutorials/images/textual/) (W3C Web Accessibility Initiative), section: Images of Text; Example 1 (styled text), Example 2 (unlinked logo), Example 3 (mathematical expressions). Used for: Real text styled with CSS is preferred because it can be resized and recoloured. When an image of text is unavoidable its alt contains the same text, without describing irrelevant decoration or saying it is a logo, and images of math should be exceptional with MathML preferred.
