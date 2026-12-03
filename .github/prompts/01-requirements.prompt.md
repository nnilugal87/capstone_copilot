---
name: requirements
agent: agent
description: Clarify a user story and write testable requirements
argument-hint: [story link or pasted story]
---
Read the supplied user story: ${input:story:Paste a story link or its text}. Ask focused questions where scope, actors, errors, privacy, or acceptance behavior is unclear. Do not invent acceptance criteria if the source cannot be accessed. After the user's answers, write `.github/docs/requirements.md` with source confidence, user story, functional and non-functional requirements, stable acceptance IDs, and out-of-scope items. Summarize unresolved questions.