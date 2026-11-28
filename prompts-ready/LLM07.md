# LLM07 — Assess AI privacy, security and compliance (GDPR, AI Act, prompt injection)

Basis: OWASP GenAI, LLM01 Prompt Injection (https://genai.owasp.org/llmrisk/llm01-prompt-injection/); GDPR Article 5 principles as summarized in RSK05 (non-official mirror of Regulation (EU) 2016/679, to be verified on EUR-Lex).

Prompt injection can lead to unauthorized access and privilege escalation, and indirect injection can leak the private conversation (for example through a link or image URL). Mitigations to check: constrained behavior, validated output formats, input and output filtering, least privilege, human approval for high-risk actions, separation of external content, adversarial testing. GDPR requires lawful, fair and transparent processing, purpose limitation, data minimisation, accuracy and storage limitation.
1. Map the data flows, processors, storage locations and retention; mark personal and confidential data.
2. For each GDPR principle say how the system meets it, and where it does not.
3. Check each OWASP mitigation above: present, partial or missing, with the evidence.
4. Check whether a data protection impact assessment looks required (see RSK05).
5. List findings with severity, evidence and a fix; mark what needs legal counsel. The AI Act text was not read for this card; verify it separately in the official source.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "LLM07: assess privacy, security and compliance risks of the company chatbot"]
