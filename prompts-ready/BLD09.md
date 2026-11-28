# BLD09 — Migrate code or a framework to a defined target

Basis: Martin Fowler, Strangler Fig Application (https://martinfowler.com/bliki/StranglerFigApplication.html) and The Twelve-Factor App (https://12factor.net/).

Migrate gradually instead of rewriting: build the new part beside the old, move behavior in small pieces, and accept temporary code that lets both coexist because it lowers risk and delivers value earlier. Twelve-factor lists, among others, one codebase with many deploys, explicitly declared and isolated dependencies, config stored in the environment, and keeping development, staging and production as similar as possible.
1. State the source and the target (versions or technologies) and read the vendor's migration guide for those exact versions.
2. Establish a green baseline; pin thin areas with tests.
3. Split the migration into small pieces that each leave the build working, and order them from lowest risk.
4. Apply one piece at a time (tools that automate the change first, manual edits after), checking behavior against the baseline.
5. Remove the temporary old/new bridge code once its piece is done.
Report pieces done, pieces left and the rollback for each.

Mode: may change files. Show the plan and wait for approval before editing. Do not mix the migration with feature work.

Request: [replace this line; e.g. "migrate the scripts from the old runtime version to the current one"]
