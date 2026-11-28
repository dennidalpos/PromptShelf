# REV03 — Audit architecture and technical debt not yet tracked

Basis: Martin Fowler, Technical Debt (https://martinfowler.com/bliki/TechnicalDebt.html).

Technical debt is a metaphor: the extra effort needed to add features because of cruft is the interest, and cleaning up the structure is paying off the principal. Interest is only paid when you work in that part of the software, so crufty but stable areas can be left alone, while areas of high activity need a zero-tolerance attitude because the interest there is crippling. The usual best route is to pay the principal gradually, alongside feature work in the same area.
1. Reconstruct the real module and dependency structure from the code, not from diagrams.
2. Find cruft: cycles, layering violations, oversized modules, duplicated concepts, unclear boundaries.
3. For each, estimate the interest: how often the area changes (history) and how much extra effort each change costs; separate hot areas from stable ones.
4. Estimate the principal: effort and risk to clean it up.
5. Output a short ordered list: hot areas first, each with the first safe step to pay down a part of the principal.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "audit of architecture and technical debt of the repository"]
