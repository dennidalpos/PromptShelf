# REV08 — Detect breaking changes in a public API between two versions

Basis: Semantic Versioning 2.0.0 (https://semver.org/).

Compare the public API of two versions. A backward-incompatible change to the declared public API requires a MAJOR bump; new backward-compatible functionality or a deprecation requires MINOR; compatible bug fixes are PATCH. A released version's content must never change.
1. Find the declared public API (in code or documentation); if there is none, report it.
2. Diff exported names, signatures, types, defaults, errors, configuration and file formats between the two versions.
3. Classify each difference as breaking, compatible addition, deprecation or internal.
4. Compare the highest class found with the version number actually chosen, and report any mismatch.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "compare the public API of v2.3 and v3.0"]
