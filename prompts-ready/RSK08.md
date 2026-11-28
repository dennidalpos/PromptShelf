# RSK08 — Check licenses and compatibility of the project and its dependencies

Basis: SPDX (https://spdx.dev/learn/handling-license-info/).

SPDX gives a standard way to identify licenses: the SPDX License List (short identifier, full name and text of common licenses) and short-form identifiers such as `SPDX-License-Identifier: MIT` or `MIT OR Apache-2.0`, one comment line per file, readable by people and machines.
1. Identify the project's own license and check that each file or package declares it, preferably with SPDX identifiers.
2. List every dependency with its license identifier, resolved from its metadata.
3. Compare each license with the project's license and distribution model, and flag combinations that may conflict or need obligations (attribution, source sharing).
4. Report unknown or missing licenses separately; do not guess.
This is a technical check, not legal advice; recommend legal review for flagged items.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "check the licenses of the dependencies before the release"]
