# SIT07 — Harden a website against common attacks and abuse

Basis: MDN, "Web security" core security practices (https://developer.mozilla.org/en-US/docs/Web/Security) and OWASP Secure Headers Project (https://owasp.org/www-project-secure-headers/).

MDN lists the most important practices against most threats:
1. Serve all pages and subresources over HTTPS.
2. Set a Content Security Policy. Prefer a strict one; at least disallow inline JavaScript. Set the `frame-ancestors` directive to control embedding, and `require-trusted-types-for` so content is sanitized before reaching dangerous APIs.
3. Control cross-origin requests: decide which origins may call your site and use fetch metadata to enforce it.
4. Limit access to cookies: `SameSite=Strict` if possible (otherwise `Lax`), plus `Secure` and `HttpOnly`; keep the lifetime of login cookies short.
The OWASP Secure Headers Project covers HTTP response headers that improve security.
Check each practice against the live responses (headers and cookies), list what is missing, and propose the smallest configuration change for each. Test changes in staging first, because a strict CSP can break pages.

Mode: may change files. Show the plan and wait for approval before editing. These sources do not cover rate limiting, authentication design or server hardening.

Request: [replace this line; e.g. "SIT07: harden the company website before the public launch"]
