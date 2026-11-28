# SIT05 — Develop the remaining features in phases with tests and accessibility checks

Basis: WCAG 2.2 (https://www.w3.org/TR/WCAG22/); Nielsen Norman Group, 10 Usability Heuristics (https://www.nngroup.com/articles/ten-usability-heuristics/).

Success criteria to check on every new screen: text contrast of at least 4.5:1 (3:1 for large text; 1.4.3, Level AA), all functionality operable through a keyboard (2.1.1, Level A), labels or instructions provided when input is required (3.3.2, Level A), a detected input error identified and described in text (3.3.1, Level A), non-text content with a text alternative (1.1.1), a visible keyboard focus (2.4.7) and a name, role and value for interface components (4.1.2). Prevent errors where possible by removing error-prone conditions or asking for confirmation before the action.
1. Take the next phase from the backlog and restate its acceptance criteria.
2. Implement each feature with its tests (unit and integration) written first or alongside.
3. For each new screen check the criteria above: keyboard use, focus, contrast, labels, error messages, text alternatives, responsive behavior.
4. Add end-to-end tests for the main journeys (see QUA02) and run the whole suite.
5. Review the basics of performance and security for the phase (inputs, authentication, headers).
6. Update documentation and the backlog; report what is done and what is deferred, and why.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "SIT05: build the next phase of features and verify tests and accessibility"]
