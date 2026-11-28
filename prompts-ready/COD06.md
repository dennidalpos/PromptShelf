# COD06: Find and fix SQL injection with parameterized queries

Domain: Coding and repositories · Category: Security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Code that builds or runs queries (`code`) | textarea | yes | Paste the functions, including how input reaches them. |
| Language, database driver or ORM (`stack`) | text | no | For example Java with JDBC, Python with psycopg, Hibernate. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Review the code below for SQL injection and propose fixes, following the OWASP SQL Injection Prevention Cheat Sheet.

<code>
{{code}}
</code>
{{#stack}}
Stack: {{stack}}
{{/stack}}

Background: injection happens when untrusted data becomes part of a query's SQL syntax. The data can come from an HTTP request, a directory, an email, a third-party API or the database itself, so treat stored data as untrusted too.

Steps:
1. Find every place where a value reaches a query, a procedure call or an ORM query language (such as HQL or JPQL) by concatenation or formatting of strings.
2. For each one, show the unsafe line and the fix: define the SQL structure separately and bind the values through the database API with a parameterized query (also for procedure calls and ORM queries).
3. For parts that cannot be parameterized, such as table names, column names or sort direction, map the user's choice to a strict allow-list of fixed values owned by the application, and reject anything else.
4. Check stored procedures and functions: binding arguments protects the call, not dynamic SQL built inside the procedure, which must also use static SQL with parameters or bind its values.
5. Point out any manual escaping of input and replace it: it is error-prone and strongly discouraged.
6. Say that parameter binding does not decide whether the caller may access the matching data; list any authorization question the code leaves open.

Rules:
- Keep each fix minimal and behavior-preserving; do not rewrite unrelated code.
- Make no edits; show the proposed code only.
- If the code is incomplete, say what is missing instead of assuming it is safe.

Output: a list of findings (file and line, unsafe code, why, fixed code), then open questions about authorization or missing code.
```

## Sources

- [SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) (OWASP Cheat Sheet Series), section: Introduction; Examples of injections; Primary Defenses; Parameterized Queries; Allow-List Input Validation; stored procedures. Used for: Untrusted data from any source must not become SQL syntax; the primary defense is parameterized queries; structural parts use allow-lists of fixed application-owned values; ORM query languages and stored procedures need the same care; manual escaping is discouraged; binding does not decide authorization.
