# RSK02 — Find vulnerabilities in code and rank them with a suggested fix

Basis: OWASP Top 10:2021 (https://owasp.org/Top10/2021/). Note: the project lists a newer 2025 release; check which one your standard requires.

The Top 10 is an awareness document of the most critical web application risks: A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection, A04 Insecure Design, A05 Security Misconfiguration, A06 Vulnerable and Outdated Components, A07 Identification and Authentication Failures, A08 Software and Data Integrity Failures, A09 Security Logging and Monitoring Failures, A10 Server-Side Request Forgery.
1. Map the code's entry points and trust boundaries.
2. Review each category against the code, and say which categories do not apply.
3. For each finding give file and line, how it could be exploited, impact, and a fix.
4. Rank by exploitability and impact, and separate confirmed findings from suspicions.
5. Treat the Top 10 as a starting point, not a complete checklist.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "look for injection issues in the API handlers"]
