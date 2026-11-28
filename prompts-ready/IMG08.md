# IMG08: Write the text alternatives for an image map: the image and each clickable area

Domain: Images and design · Category: Accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The image map (`map`) | textarea | yes | Describe the image, paste the map HTML if you have it (the img and map/area elements), and say where each clickable area links to or what action it starts. |
| Context (`context`) | textarea | no | What the page says around the image and what visitors use the map for. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the text alternatives for the image map below, following the W3C WAI tutorial "Image Maps".

<image_map>
{{map}}
</image_map>
{{#context}}
<context>
{{context}}
</context>
{{/context}}

Steps:
1. Write the alt text for the img element itself: it conveys the informative context of the whole image (for the tutorial's organization chart, "Board of directors and related staff:").
2. Write an alt text for every area element: it conveys the link destination or the action that will start if the link is followed, and where it matters the relationship in the picture (the tutorial's example is a name with a role and who they report to).
3. Keep each text short, specific and different from the others; do not start with "link to" or "image of".
4. Check the markup: each map is used only once (duplicate the map with a different id if the same image appears again), and the map element is a direct sibling of the img.
5. Mobile: image maps may fail on some mobile devices if the area coordinates are not scaled in the same proportion as the image, so recommend redundant text links on the same page.
6. If the same information could be a normal list of links, say so as an alternative.

Rules:
- Use only the details given; do not invent destinations, names or coordinates.
- Make no edits to the page; give the proposed alt values and a markup sketch.

Output: the alt text for the img, a table of areas (area or coordinates, destination, alt text), the markup notes, and the questions you could not answer from the input.
```

## Sources

- [Image Maps](https://www.w3.org/WAI/tutorials/images/imagemap/) (W3C WAI Web Accessibility Tutorials), section: Image Maps; Example 1. Used for: An image map needs a text alternative on the img for its context and one on each area for its destination or action, with each map used once as a sibling of the img and redundant text links for mobile.
