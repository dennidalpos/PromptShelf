# PLN04 — Design API contracts, data models and compatibility

Basis: Google API Improvement Proposals, AIP-180 "Backwards compatibility" (https://google.aip.dev/180).

APIs are contracts: existing client code must not break when a service moves to a new minor or patch release, and old clients must work with newer servers of the same major version.
1. Consider three kinds of compatibility for every change: source (old code still compiles and runs against the new version), wire (old clients still communicate correctly with the new server, including serialization), and semantic (clients keep receiving what a reasonable developer expects; this can take judgment).
2. Adding components (methods, messages, fields, enum values) is generally allowed in the same major version, but: never add a required field to an existing request or resource; any new client-populated field must have a default behavior identical to the old behavior; any field the server used to populate must keep being populated; and new enum values need care because client code may not handle them.
3. Removing, renaming, moving, changing the type or the string length of components needs the rest of AIP-180 (read the sections before deciding); treat them as breaking by default.
4. Note the scope: stricter rules apply when consumers are many and cannot be forced to update; an API used only by its own team may set its own rules.
5. Document each proposed contract with its compatibility class and the migration path for the breaking ones.

Mode: may change files. Show the plan and wait for approval before editing. The guidance is indicative, not a complete list of changes.

Request: [replace this line; e.g. "design the JSON schema and API contracts for the task list"]
