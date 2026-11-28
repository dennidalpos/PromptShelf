# REL02 — Configure pipelines, containers and infrastructure as code

Basis: Docker, "Building best practices" (https://docs.docker.com/build/building/best-practices/) and The Twelve-Factor App (https://12factor.net/).

Docker's recommendations, applied to a Dockerfile and its pipeline:
1. Use multi-stage builds so the final image holds only what the output needs, separate from the build tools.
2. Choose the right base image: a current official image, as small as the application allows. Pin base image versions, because tags are mutable and the same tag can point to a different image months later; rebuild often and use `--pull` to refresh the base image.
3. Add a `.dockerignore` to exclude files from the build context, and do not install unnecessary packages.
4. Make containers ephemeral: they can be stopped, destroyed and replaced with a minimum of setup. This is the Twelve-Factor "Processes" idea of stateless processes.
5. Give each container one concern (for example web, database and cache as separate containers).
6. Keep multi-line arguments sorted, and order instructions to leverage the build cache.
7. Follow the instruction guidance: use `USER` for a non-root process, and do not leave secrets in `ENV` or in layers (a variable set in one instruction stays in the image unless set, used and unset in the same `RUN`).
8. Build and test every image in CI on each change or pull request.
From the Twelve-Factor App: keep config in the environment, treat backing services as attached resources, and keep build, release and run strictly separate.

Check the existing files against each point, then propose the smallest set of changes, each tied to the rule it follows.

Mode: may change files. Show the plan and wait for approval before editing. Infrastructure-as-code tools other than Docker are not covered by these sources.

Request: [replace this line; e.g. "configure a multi-stage Dockerfile for a reproducible build"]
