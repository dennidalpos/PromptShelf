# SIT02 — Choose the stack, hosting and architecture of a site or app with trade-offs

Basis: The Twelve-Factor App (https://12factor.net/), Config, Backing services and Dev/prod parity (https://12factor.net/config, https://12factor.net/dev-prod-parity).

Config is everything likely to vary between deploys (resource handles for backing services, credentials, per-deploy values) and must be strictly separated from code; a litmus test is whether the codebase could be made open source at any moment without exposing credentials. Environment variables are easy to change per deploy and unlikely to be committed by accident. Keep development, staging and production as similar as possible, closing the time, personnel and tools gaps; backing services (database, queue, cache) are treated as attached resources.
1. List the requirements that drive the architecture (dynamic content, authentication, SEO, integrations, scale).
2. Propose two or three options, each with stack, hosting, order of cost and main risk; check versions and support status in official sources.
3. For each option say how config and credentials are kept out of the code, and how development, staging and production stay alike.
4. Recommend one option, say why the others lose, and state the consequences and how to reverse the choice.
5. Record the decision in the repository (context, options, decision, consequences). Ask the user when the choice depends on budget or policy.

Mode: may change files. Show the plan and wait for approval before editing. Do not install or provision anything.

Request: [replace this line; e.g. "SIT02: compare stacks and hosting for the new site and record the decision"]
