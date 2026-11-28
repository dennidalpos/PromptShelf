# COD07: Split a large change into small, self-contained changes

Domain: Coding and repositories · Category: Git and commits · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| The large change (`change`) | textarea | yes | Describe it, list the files or modules involved and the rough size. |
| Constraints (`limits`) | text | no | Reviewer availability, branch rules, release deadlines, what must stay working. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Plan how to split the change below into small changes that can each be reviewed, merged and rolled back on its own, following the Google Engineering Practices guidance on small changes.

<large_change>
{{change}}
</large_change>
{{#limits}}
<constraints>
{{limits}}
</constraints>
{{/limits}}

A good size is one self-contained change: a minimal change that addresses just one thing, usually one part of a feature rather than the whole feature.

Steps:
1. For each proposed change check that: it includes its related tests; everything a reviewer needs is in the change, its description, the existing code or an earlier change; the system keeps working well after it is merged; it is not so small that its implications are unclear (a new API should arrive together with a use of it).
2. Keep refactorings in separate changes from feature changes and bug fixes, for example moving or renaming a class apart from fixing a bug in it.
3. Pick the splitting strategies that fit: stacking changes on top of each other, splitting by groups of files that need different reviewers, splitting horizontally by layer (with shared code or stubs between layers), splitting vertically into full-stack sub-features, or a mix.
4. Use as a guide that about 100 lines is usually reasonable and about 1000 is usually too large, and that the number of files counts too. Deleting a whole file counts as little, and a change from an automatic refactoring tool you fully trust may be larger.
5. Order the changes, say which depend on which, and which can be reviewed in parallel. When in doubt, choose smaller changes than you think you need.

Rules:
- Make no edits and do not create branches or commits.
- Do not invent files or sizes that were not given; mark estimates as estimates.

Output: an ordered table with, for each change, a title, the files, its tests, its dependencies and how it would be rolled back; then the order of review and the risks of the split.
```

## Sources

- [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) (Google Engineering Practices), section: Why Write Small CLs?; What is Small?; When are Large CLs Okay?; Splitting CLs; Separate Out Refactorings. Used for: A change should be one self-contained change including its tests and leaving the system working; guideline sizes; strategies for splitting (stacking, by files, horizontal, vertical); refactorings separate from features and fixes; exceptions for whole-file deletion and trusted automated refactoring.
