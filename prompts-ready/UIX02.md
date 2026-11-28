# UIX02 — Verify accessibility and keyboard and assistive-technology use

Basis: W3C WCAG 2.2 (https://www.w3.org/TR/WCAG22/, principles at https://www.w3.org/WAI/WCAG22/Understanding/intro) and W3C WAI-ARIA Authoring Practices Guide (https://www.w3.org/WAI/ARIA/apg/).

WCAG rests on four principles. Content must be: Perceivable (information and interface components presentable in ways users can perceive), Operable (interface and navigation operable), Understandable (information and operation understandable), Robust (interpreted reliably by a wide range of user agents, including assistive technologies). The APG gives design patterns and examples, landmarks and rules for accessible names and descriptions.
1. Pick the flows and pages to verify.
2. For each principle, check the flow: text alternatives and contrast; keyboard-only operation, focus order and visible focus; clear labels, instructions and error messages; valid markup with correct names, roles and states.
3. Use the APG pattern for each custom widget and compare keyboard behavior and ARIA use with it.
4. Run an automated checker and a keyboard-only pass, and say which criteria no tool can prove (screen reader use needs a human).
5. Report each failure with the principle, the element and the fix.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "verify ARIA conformance and accessibility"]
