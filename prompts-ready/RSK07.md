# RSK07 — Check for sensitive data before publishing, locally and on the remote

Basis: GitHub Docs, "About secret scanning" (https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) and GDPR Article 5, data minimisation (https://eur-lex.europa.eu/eli/reg/2016/679/oj).

Before anything is published, look for sensitive data everywhere it can travel. GitHub's secret scanning covers the whole Git history on all branches, plus issue and pull request titles, descriptions and comments, discussions, wikis and secret gists; sensitive data in those places is also exposed.
1. Scan the working tree, the whole history of every branch and tag, and files that are ignored locally but could be added.
2. Check issues, pull requests, wikis and attached files of the remote for the same data.
3. Look for credentials, tokens, private keys, personal data, internal hostnames and private paths; apply data minimisation: only what is necessary should be published.
4. Report findings with location and type but never the value.
5. For anything found, recommend rotation first, then removal; rewriting history is a separate decision for the owner.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "RSK07: check the commits about to be pushed, and the remote, for sensitive data"]
