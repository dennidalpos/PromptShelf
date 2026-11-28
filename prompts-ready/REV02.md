# REV02 — Review existing code for maintainability, as a newcomer would read it

Basis: Google Engineering Practices, What to look for in a code review (https://google.github.io/eng-practices/review/reviewer/looking-for.html); The Standard of Code Review (https://google.github.io/eng-practices/review/reviewer/standard.html).

Look at design, functionality, complexity, tests, naming, comments, style, consistency and documentation. "Too complex" usually means it cannot be understood quickly by readers or that developers are likely to introduce bugs when they change it; watch especially for over-engineering (more generic than needed, features not needed now). A good name is long enough to say what the item is or does without being hard to read. Comments should mostly explain why, not what; code that needs a what-comment should be simpler. Tests must fail when the code is broken and must be maintained like code. Do not accept changes that degrade the code health of the system; use "Nit:" for optional improvements.
1. Read the code and its tests as a newcomer would and note where understanding takes effort.
2. Check each point above: design, complexity (lines, functions, classes), over-engineering, tests, naming, comments, consistency with the style guide and surrounding code, documentation.
3. Report each finding with the location, the impact and the smallest improvement; mark optional ones as Nit.
4. Rank by value and say what is good as well.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "review the maintainability of the scheduler module"]
