# IMG05: Write the alt text for a group of images that work together, such as a star rating or a gallery

Domain: Images and design · Category: Accessibility · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The images (`group`) | textarea | yes | Paste the HTML or describe each image and how they are shown together. |
| What they mean together (`meaning`) | textarea | yes | The one thing the images show as a whole (for example a rating of 3.5 out of 5), or how the images relate if they are separate pictures. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write the text alternatives for the group of images below, following the W3C WAI tutorial on groups of images.

<images>
{{group}}
</images>
<meaning>
{{meaning}}
</meaning>

Steps:
1. Decide which case applies. In the first, several images together convey one piece of information (for example star icons that make up a rating): one image gets a text alternative describing the whole group and the other images get an empty alt (alt="") so assistive technology ignores them. In the second, the group is a collection of related, separate images: each image needs its own text alternative that describes it and its relationship in the group.
2. For the first case, write one alt that states the whole meaning, such as "Rating: 3.5 out of 5 stars", and say which image carries it (the tutorial puts it on the first).
3. For the second case, write an individual alt for each image. If it helps, group the images in a figure element with a figcaption for each, and a caption for the whole collection; the tutorial adds role="group" and aria-labelledby for this and notes that browser and assistive technology support varies.
4. Return the corrected HTML.

Rules:
- Use only what the tags say; if the meaning of the group is unclear, ask.
- Make no edits to the page beyond the images and captions given.

Output: the case that applies and why, the alt text of each image, and the corrected HTML.
```

## Sources

- [Groups of Images](https://www.w3.org/WAI/tutorials/images/groups/) (W3C Web Accessibility Initiative), section: Groups of Images; Example 1 (multiple images conveying a single piece of information); Example 2 (a collection of images). Used for: When images together convey one piece of information, one image carries the text alternative for the whole and the others get an empty alt. When they are related separate images, each gets its own alternative describing it and its relation to the group, optionally with figure and figcaption.
