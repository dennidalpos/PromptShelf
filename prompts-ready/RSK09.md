# RSK09 — Move secrets and configuration to managed storage

Basis: OWASP Secrets Management Cheat Sheet (https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

The cheat sheet asks to centralize and standardize secrets, control access, automate management, audit, and manage the whole lifecycle: creation, rotation, revocation and expiration.
1. Inventory every secret with its consumers and where it lives today; never print values.
2. Decide where each belongs: in the CI/CD tooling's secret store, in a secrets management system, or not touched by CI/CD at all. For tool-stored secrets limit the blast radius (no broad long-lived credentials), review who can read them, and prevent leakage through forks or copied job definitions.
3. Move each secret, give each workload least privilege, and fail clearly when one is missing.
4. Treat any secret that was ever committed as exposed: ask the owner to rotate and revoke it, and verify the old value stopped working.
5. Plan rotation and expiry, and keep audit logs of access without logging the values.
6. Harden the pipeline that handles secrets, and add a scanner that blocks new ones.

Mode: may change files. Show the plan and wait for approval before editing. Never print or commit a secret; do not rotate or delete credentials without confirmation.

Request: [replace this line; e.g. "RSK09: move the database and API keys out of the repo into CI secrets"]
