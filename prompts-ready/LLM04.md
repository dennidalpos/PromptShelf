# LLM04 — Build a local-AI chatbot to embed in an existing website

Basis: OWASP GenAI, LLM01 Prompt Injection (https://genai.owasp.org/llmrisk/llm01-prompt-injection/); Anthropic, Define success criteria and build evaluations (https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests).

Prompt injection can make a chatbot ignore its guidelines, reach private data and act, directly (the user's prompt) or indirectly (hidden instructions in content the model reads). There is no known fool-proof prevention, so reduce the impact: constrain the model's role and scope in the system prompt, define and validate output formats in code, filter input and output, apply least privilege with the application's own tokens, require human approval for high-risk actions, mark external content as untrusted, and run adversarial tests treating the model as an untrusted user. Define success criteria (accuracy, latency, safety rates) before testing.
1. Choose the least invasive integration point on the site (script, component or iframe).
2. Build a thin backend that holds the credentials, limits the rate and logs without personal data; the model gets no more access than the answers need.
3. Write the system prompt with scope, tone and refusal rules, and validate outputs in code.
4. Build the widget with accessibility, mobile layout, a disclosure that it is an AI and a way to reach a person.
5. Test with real questions and with adversarial prompts (direct and indirect injection, off-topic, personal data); record the results against the success criteria.
6. Document deployment, monitoring and how to switch the bot off.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "LLM04: add a local-AI chatbot widget to our existing website"]
