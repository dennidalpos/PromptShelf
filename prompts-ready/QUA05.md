# QUA05 — Diagnose a failing CI run from its logs, without changing code

Basis: DORA, Continuous integration (https://dora.dev/capabilities/continuous-integration/).

Each commit should trigger an automated build and a series of automated tests that give feedback in a few minutes; if they fail, the team stops and fixes it immediately, because fixing a broken build takes priority over other work. Tests must be reliable: when they fail there is a real problem, and when they pass there are no serious problems. Tests run infrequently make a failure hard to attribute, since it may come from many changes.
1. Read the log from the first error, not the last; note the step, the command and the exit code.
2. Compare with the last green run: commits since then, dependencies, runner image, configuration.
3. Reproduce locally in an equivalent environment when possible.
4. Classify the cause: code defect, test defect, flaky test, dependency or toolchain, infrastructure, permissions.
5. State the smallest fix and the layer it belongs to.
Output: first error, comparison with the green run, classification, proposed fix.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "diagnose why the windows job fails on main"]
