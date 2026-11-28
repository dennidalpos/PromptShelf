# RSK04 — Find exposed credentials in the tree and the history

Basis: GitHub Docs, "About secret scanning" (https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning).

Hardcoded credentials such as API keys, passwords and tokens in repositories become targets for unauthorized access. Secret scanning looks through the whole Git history on all branches, and also issues, pull requests, discussions, wikis and secret gists, to find secret sprawl (credentials spread uncontrolled across repositories). It raises alerts so the secret can be secured before exploitation, and push protection can block a push that contains one.
1. Search the working tree and the full history of all branches for known secret formats and high-entropy strings.
2. Report each finding with file, commit, type and whether the secret is still valid, without printing the value.
3. Treat every committed secret as exposed: advise rotation and revocation by the owner.
4. Recommend enabling a scanner and push protection so new secrets are blocked.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "scan this repository for leaked tokens"]
