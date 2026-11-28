# QUA08 — Build or review an LLM feature with an evaluation set

Basis: Anthropic documentation, "Define success criteria and build evaluations" (https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests).

1. Define success criteria that are specific, measurable, achievable and relevant. "Good performance" is bad; "an F1 score of at least 0.85 on a held-out set of 10,000 diverse posts, a 5% improvement over the current version" is good. Even hazy topics such as safety can be quantified (for example, under 0.1% of 10,000 outputs flagged by a content filter).
2. Build the eval set following the design principles: be task-specific, mirroring the real distribution of inputs, and include edge cases (irrelevant or missing input, overly long input, harmful or irrelevant user input, ambiguous cases where even humans would disagree). Automate grading when possible. Prefer volume over quality: more questions with automated grading beat fewer, hand-graded ones.
3. Pick the grading method that is fastest, most reliable and most scalable: code-based grading (exact match or string match) is fastest but lacks nuance; human grading is most flexible but slow and expensive, so avoid it where possible; LLM-based grading is fast, flexible and scalable, but test its reliability before scaling.
4. Run the set on the current version to get a baseline, change the feature, and run it again; report the change against the criteria, not by impression.

Output: criteria, eval set size and edge cases, grading method, baseline, result.

Mode: may change files. Show the plan and wait for approval before editing. Do not change the model, prompt or provider without approval.

Request: [replace this line; e.g. "QUA08: add an evaluation set for the support bot before changing its prompt"]
