# REV07 — Audit whether documentation still matches the code

Basis: Diátaxis (https://diataxis.fr/) and Diátaxis, How-to guides (https://diataxis.fr/how-to-guides/).

Diátaxis identifies four needs and four forms of documentation: tutorials, how-to guides, technical reference and explanation. A how-to guide is goal-oriented: it helps the user get something done, correctly and safely, and is written from the perspective of the user's need, not of the tool's operations.
1. List the documentation files and classify each by form (tutorial, how-to, reference, explanation).
2. For each, check the claims against the code: commands, options, paths, examples, versions.
3. Mark each claim as correct, outdated or not verifiable, with the file and line that decide it.
4. Note where forms are mixed (a how-to that explains, a reference that instructs) and where a need has no page.
Output: table of document, claim, status, evidence, plus missing pages.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "audit the README against the current CLI"]
