# IMG07: Decide for each image on a page whether it is decorative (empty alt) or informative

Domain: Images and design · Category: Accessibility · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The images (`images`) | textarea | yes | List each image with its file name or description, the current alt text, and the text next to it (the paragraph, caption or link text). |
| Why the images are on the page (`purpose`) | textarea | no | The purpose of the page or section, so the choice between decorative and informative can be judged. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
For each image below decide whether it is decorative or informative, following the W3C WAI tutorial "Decorative Images". The decision depends on why the author included the image, so where the purpose is unclear, ask instead of guessing.

<images>
{{images}}
</images>
{{#purpose}}
<page_purpose>
{{purpose}}
</page_purpose>
{{/purpose}}

For each image:
1. Say whether it is decorative. An image may be decorative when it is visual styling (borders, spacers, corners); supplementary to link text only to improve its appearance or enlarge the clickable area; illustrative of adjacent text without adding information ("eye-candy"); or identified and described by the surrounding text.
2. If it is decorative, the markup is a null alt text (alt=""), so assistive technology ignores it. Do not leave the alt attribute out, because some screen readers then announce the file name. A text value on a decorative image adds audible clutter. role="presentation" also works but is less widely supported than empty alt, and where possible decorative images should come from CSS backgrounds. If the image marks a thematic break, an hr element may fit better.
3. If it is informative (for example it identifies a plant or conveys information rather than just improving the look), say it is not decorative and point to an alt text task for it.
4. Check the alt text already present: flag text on images that should be decorative, and empty alt on images that carry information.
5. For an image inside a link, check whether the link text already says everything; if the image only adds appearance, alt should be empty (the same anchor with adjacent image and text, combined, avoids duplicate links).

Rules:
- Use only the images and text given; do not invent what an image shows.
- Mark the ones you cannot decide as questions for the author, with what would settle them.
- Make no edits.

Output: a table (image, decision, reason, markup to use), then the questions for the author.
```

## Sources

- [Decorative Images](https://www.w3.org/WAI/tutorials/images/decorative/) (W3C WAI Web Accessibility Tutorials), section: Decorative Images; Examples 1-4. Used for: Decorative images, such as styling, link-text embellishments, eye-candy and images fully described by nearby text, should use a null alt (alt=""), never a missing alt attribute, and whether an image is decorative is a judgment only the author can make from its purpose.
