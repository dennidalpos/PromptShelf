# DAT15: Review a histogram for binning, normalization and support for its conclusions

Domain: Data and analysis · Category: Data and APIs · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Histogram, bins and counts (`histogram`) | textarea | yes | Describe the chart or provide bin bounds, counts, units, and the plotted vertical scale if available. |
| Question and intended comparison (`question`) | textarea | yes | State the decision the chart should inform and any groups or distributions you want to compare. |
| Sample sizes and exclusions (`sample`) | textarea | no | Include group sizes, filters, missing observations or out-of-range values if known. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the histogram using the NIST/SEMATECH e-Handbook. Check what its shape and vertical scale support.

<histogram>
{{histogram}}
</histogram>
<question>
{{question}}
</question>
{{#sample}}
<sample>
{{sample}}
</sample>
{{/sample}}

1. Identify the variable, measurement unit, bin boundaries and widths, and the denominator used for each group. Flag gaps, unequal widths or differences in filtering that could distort the comparison.
2. Distinguish counts, proportions and density. For a density histogram of unweighted observations, divide each bin count by the group total and the width of that bin. When density is plotted, interpret the bar area as the bin's share. Check the axis label and normalization where the inputs permit it.
3. If comparing groups, propose common bin boundaries and a vertical scale suited to the question. Explain what changes when comparing sizes versus distribution shapes. Flag interpretations that may depend on the binning, including claims about skew, peaks or outliers.

Use only the supplied values. Present distribution shape as exploratory evidence and do not infer a fitted model or missing counts from the chart alone.

Output: findings about bins and scale, a corrected chart specification, and conclusions ranked by the strength of the evidence.
```

## Sources

- [Histogram (1.3.3.14)](https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e.htm) (NIST/SEMATECH e-Handbook of Statistical Methods), section: Purpose; Definition; Questions. Used for: Histograms summarize a single variable. Counts divided by the total give per-bin proportions, while dividing by both total count and bin width gives a density with total area one. A histogram suggests distribution features but does not establish a distribution model.
