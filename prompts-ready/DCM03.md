# DCM03 — Create a diagram from the real code and check it against the code

Basis: The C4 model (https://c4model.com/).

C4 describes software architecture with hierarchical abstractions - software systems, containers, components and code - and hierarchical diagrams for them: system context, containers, components and code. Supporting diagrams are system landscape, dynamic and deployment. The model is notation- and tooling-independent.
1. Read the real code, build files and deployment files to find the system boundary, the deployable units (containers) and the main components inside them.
2. Draw the system context first, then containers, then components only where they help; stop before code level unless asked.
3. Label every element with its name, type and technology, and every relationship with its purpose.
4. Check each element and relationship against a real file or configuration, and mark anything you could not confirm.
5. Add a dynamic or deployment diagram only when the question needs it.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "draw the request flow of the API as a sequence diagram"]
