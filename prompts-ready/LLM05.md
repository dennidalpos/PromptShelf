# LLM05 — Design retrieval (RAG) over company documents with access control and evals

Basis: Anthropic, Define success criteria and build evaluations (https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests); OWASP GenAI, LLM01 Prompt Injection (https://genai.owasp.org/llmrisk/llm01-prompt-injection/).

Define success criteria that are specific and measurable, then build evaluations that mirror the real task, include edge cases (irrelevant or missing input, very long input, ambiguous cases), and are graded automatically where possible (exact or string match, code-graded, or LLM-graded with a clear rubric); more questions with automated grading beat few hand-graded ones. For security, give the application its own tokens and handle privileged functions in code rather than giving them to the model, restrict access to the minimum necessary, and separate and mark untrusted external content.
1. List the sources, exclude what must not be indexed, and leave the originals untouched.
2. Define extraction, cleaning, chunking and metadata (source, date, owner, permission).
3. Enforce permissions in code at retrieval, not in the prompt; treat retrieved text as untrusted content.
4. Plan re-indexing when documents change or are removed.
5. Write success criteria (for example retrieval and answer accuracy thresholds) and an evaluation set from real questions plus edge cases; grade automatically.
6. Run it, record the failures and the refresh procedure.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "LLM05: design retrieval over the company manuals and test it on real questions"]
