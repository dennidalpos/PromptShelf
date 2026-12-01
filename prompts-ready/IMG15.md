# IMG15: Review raster image resolution at its final print size

Domain: Images and design · Category: Print production · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Raster artwork (`artwork`) | textarea | yes | List each file and its width and height in pixels. If cropped, include the usable pixel dimensions after cropping. |
| Printed placement (`placement`) | textarea | yes | Give the actual width and height each image occupies in the layout, with units. Indicate any crop or scaling still planned. |
| Print provider specifications (`printer`) | textarea | no | Provide the minimum or target PPI supplied for this job, and any restrictions on scaling or resampling. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the raster images at their planned dimensions in the print layout, using Adobe's guidance on image size and resampling.

<artwork>
{{artwork}}
</artwork>
<placement>
{{placement}}
</placement>
{{#printer}}
<printer>
{{printer}}
</printer>
{{/printer}}

1. Convert each printed dimension to inches. Divide the usable pixel count by the corresponding physical dimension to calculate effective PPI on both axes at the stated placement size. Show the calculation. Flag missing crop dimensions or a mismatch between the crop and placement aspect ratios before drawing a conclusion.
2. Compare the lower effective PPI with the print provider's requirement if supplied. If it is absent, give the calculated value and ask for the job specification. Do not treat 300 PPI as a universal threshold.
3. For each shortfall, compare using a higher-resolution original, reducing the placement size or checking a proof with the print provider. Explain that editing the resolution setting without resampling adds no pixels, and upsampling cannot recover original detail.

Use only the supplied dimensions and specifications. Do not edit the artwork or certify the output.

Output: a table of file, usable pixels, placement, effective PPI, requirement and next action.
```

## Sources

- [Image size, resolution, and resampling](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (Adobe Photoshop Help), section: Relationship between the parameters; Resizing without resampling; Upsampling; Practical implications. Used for: Print resolution is determined by the available pixels and the physical placement size. Changing metadata without resampling leaves pixel dimensions intact, while upsampling estimates new pixels without recovering original detail.
