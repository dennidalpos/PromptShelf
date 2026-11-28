# REV01 — Review a change for correctness, security and tests

Basis: Google Engineering Practices, code review (https://google.github.io/eng-practices/review/).

Reviewers look at: design (is it well-designed and appropriate for the system), functionality (does it behave as the author intended and is that good for users), complexity (could it be simpler, would another developer understand it), tests (correct and well-designed automated tests), naming, comments (clear and useful), style (follows the style guides) and documentation (updated where needed).
1. Read the description and the diff, then the surrounding code.
2. Go through the eight areas in that order and note findings with file and line.
3. Mark each finding as must fix or optional, and say why.
4. Check that the change comes with tests for its behavior.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "review pull request 123"]
