# IMG02: Write a short and a long text description for a chart or complex image

Domain: Images and design · Category: Accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The chart or complex image (`image`) | textarea | yes | Describe it fully (type, axes, values, trends, layout), or paste its data and attach the image to the chat. |
| Where it is used (`context`) | textarea | yes | The page, the surrounding text and the point the image makes. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the two-part text alternative for the complex image below, following the W3C WAI tutorial on complex images. A complex image carries more information than a short phrase or sentence can convey, such as a graph or chart, a flow chart or organizational chart, a diagram the page text relies on, or a map.

<image>
{{image}}
</image>
<context>
{{context}}
</context>

Steps:
1. Write the short description: a brief text that identifies the image and, where appropriate, indicates where the long description is. Say what kind of image it is and its subject.
2. Write the long description: a text representation of the essential information the image conveys, such as scales, values, relationships and trends. Include the structure of the image when it matters (for example the sequence of colors or the relative heights of columns in a bar chart), in addition to the actual values and trends.
3. Suggest where to place the long description. It is best made available to everyone, for example as part of the main content, since complex images are hard to understand for many people, including those with low vision, learning disabilities and limited subject knowledge. Alternatives are a text link next to the image whose text makes its destination clear, a location named in the short description, or grouping the image and the link with the HTML5 figure and figcaption elements.
4. Write one sentence for the page text that refers to the image and points out what it is meant to show.

Rules:
- Use only the data and facts given in <image> and <context>; if numbers or relationships are missing, list what you need instead of guessing.
- Make no edits to the page.

Output: the short description (alt text), the long description, the recommended placement with a minimal HTML example, and the sentence for the page text.
```

## Sources

- [Complex Images](https://www.w3.org/WAI/tutorials/images/complex/) (W3C Web Accessibility Initiative), section: Complex images; Long descriptions; Approaches 1-3. Used for: Complex images need a two-part text alternative (short description plus long description of the essential information, including structure when relevant); long descriptions should be available to everyone; approaches include an adjacent link, a location stated in the alt, and figure with figcaption; the page text should summarize the image.
