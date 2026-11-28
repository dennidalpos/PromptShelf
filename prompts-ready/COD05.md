# COD05: Choose the next version number with Semantic Versioning

Domain: Coding and repositories · Category: Releases and operations · Kind: analyze · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Current version (`current`) | text | yes | For example 1.4.2, or 0.9.0 if the project is in initial development. |
| Changes since that version (`changes`) | textarea | yes | List the changes; say which ones touch the public API. |
| What is the public API (`api`) | textarea | no | Functions, endpoints, commands or formats that others depend on. Leave empty if it is not declared. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Decide the next version number for the changes below, following Semantic Versioning 2.0.0.

Current version: {{current}}
<changes>
{{changes}}
</changes>
{{#api}}
<public_api>
{{api}}
</public_api>
{{/api}}

Steps:
1. Software using Semantic Versioning must declare a public API. If none is declared above, say so and propose what it should be before deciding.
2. Classify each change: incompatible change to the public API (MAJOR); new functionality added in a backward compatible way (MINOR); backward compatible bug fix (PATCH). Marking public API functionality as deprecated also calls for MINOR.
3. Take the highest class found. A version 0.y.z is initial development: anything may change at any time and the API should not be considered stable, and version 1.0.0 is the one that defines the public API; say if this applies.
4. Remember that once a version is released its contents must not be modified; any fix goes out as a new version.
5. If a pre-release is wanted, show the version with a hyphen and dot-separated identifiers, for example 2.0.0-rc.1.

Rules:
- Base the decision only on the changes and the API provided; if a change cannot be classified, say what you need to know.
- Make no edits and do not create tags or releases.

Output: the next version number; a table of each change with its class and why; any open question.
```

## Sources

- [Semantic Versioning 2.0.0](https://semver.org/) (semver.org), section: Summary; Semantic Versioning Specification items on public API, released versions, 0.y.z, PATCH, MINOR (deprecation), MAJOR, pre-release. Used for: The MAJOR.MINOR.PATCH rules, the need to declare a public API, that a released version must not be modified, that 0.y.z is initial development, that deprecating public API calls for a MINOR increment, and the hyphen syntax for pre-release versions.
