# RSK03 — Fix a confirmed vulnerability at its root, with a failing test first

Basis: OWASP Cheat Sheet Series, SQL Injection Prevention (https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) and NIST SP 800-218 SSDF v1.1 (https://csrc.nist.gov/pubs/sp/800/218/final).

The SSDF aims to address the root causes of vulnerabilities to prevent future recurrences. The cheat sheet's primary defenses against SQL injection are parameterized queries (define the SQL structure separately from the data and bind the values; concatenating untrusted values defeats this) and, for parts that cannot be parameterized such as table names or sort direction, a strict allow-list of fixed values owned by the application. Manual escaping is strongly discouraged as error-prone; least privilege for the application's database account limits the damage. Other classes of vulnerability have their own cheat sheets.
1. Reproduce the issue safely with a failing test.
2. Find the root cause and every similar occurrence.
3. Fix at the root with the primary defense for that class (for injection: parameterization or allow-list, not escaping), not only on one path.
4. Run the new test and the full suite.
5. Assess whether the issue could have been exploited, and which credentials to rotate.
Report the cause, the fix, the other occurrences and the exposure.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "fix the path traversal reported in the upload handler"]
