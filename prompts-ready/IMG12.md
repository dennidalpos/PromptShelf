# IMG12: Decide whether an image of text can be replaced with real text or fits a WCAG 1.4.5 exception

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The images of text (`images`) | textarea | yes | Each image that contains text: what the text says, how it is styled, why it was made as an image, and where it appears (heading, logo, banner, menu, chart). |
| Available technology (`tech`) | textarea | no | The CSS and fonts you can use, the font licensing, and whether users can resize or restyle the image. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
For each image of text below, decide whether it should be real text or fits an exception, following WCAG 2.2 Success Criterion 1.4.5 Images of Text (Understanding document). Report findings only.

<images_of_text>
{{images}}
</images_of_text>
{{#tech}}
<available_technology>
{{tech}}
</available_technology>
{{/tech}}

The reason for the criterion: people need to adjust the font size, foreground and background color, font family, line spacing or alignment of text; text in an image cannot be restyled this way. Benefits go to people with low vision, visual tracking problems and cognitive disabilities that affect reading.

For each image:
1. Is it really an image of text? Text that is part of a picture with significant other visual content (graphs, screenshots, diagrams that convey information through more than text) is not covered.
2. If the same visual effect can be achieved with text and the technology you use, use real text; styled headings, quotes and navigation items done with CSS are the guide's examples.
3. Exceptions that allow an image of text: a particular presentation of the text is essential to the information (type samples, logotypes and branding, a depiction of an original letter); the effect cannot be achieved reliably in the available user agents, or achieving it with text would interfere with meeting another criterion such as resizing text; a font that is not widely deployed or that cannot be redistributed; ensuring the text is anti-aliased in all user agents; or users can customize the image of text to match their needs (for example a generated image whose size and colors the user controls).
4. Images of text used in addition to the same text, both presented to users, meet this criterion.
5. Every image of text that stays needs a text alternative with the same words. Mention that the stricter criterion 1.4.9 allows fewer exceptions.

Rules:
- Use only the facts given; ask for the reason an image was made when it is not stated.
- Do not claim an exception applies without the facts that support it.
- Make no edits.

Output: a table (image, decision: replace with text, keep under exception, or not an image of text; reason; replacement suggestion), and the questions to answer.
```

## Sources

- [Understanding Success Criterion 1.4.5: Images of Text](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html) (W3C WAI), section: Intent; Benefits; Examples. Used for: Text should be real text so users can restyle it; images of text are acceptable where the presentation is essential (logos, type samples), cannot be achieved reliably, uses unavailable fonts or can be customized by the user, and must have a text alternative.
