# SIT06 — Prepare release, hosting, monitoring, backups and handover of a site or app

Basis: The Twelve-Factor App (https://12factor.net/), Build/release/run, Config, Logs, Dev/prod parity and Admin processes (https://12factor.net/build-release-run, https://12factor.net/logs).

Separate the build stage (code to an executable bundle), the release stage (build plus the deploy's config) and the run stage; keep the run stage with as few moving parts as possible because it can fail at night without developers. Every release has a unique ID, a release cannot be changed once created, and rolling back means going to a previous release. Config lives in the environment, not in code. Processes write their log events as a stream to stdout and the environment routes and stores them; an event stream sent to an analysis system allows finding past events, graphing trends and alerting on thresholds such as errors per minute. Administrative tasks run as one-off processes in the same environment.
1. Verify production config and secrets handling (nothing in the repository), certificates, headers and redirects.
2. Define build, release and run as separate steps with numbered releases and a tested rollback to the previous release.
3. Make logs a stream to stdout, send them to a place where they can be searched, and set alerts (errors per minute, availability).
4. Define backups and test one restore.
5. Run the checklist on a staging copy kept as close to production as possible; fix blockers.
6. Write the handover: runbook, accounts, costs, renewal dates, contacts and release notes (see REL01).

Mode: may change files. Show the plan and wait for approval before editing. Do not deploy to production without the explicit go-ahead.

Request: [replace this line; e.g. "SIT06: prepare the production release, monitoring and handover notes"]
