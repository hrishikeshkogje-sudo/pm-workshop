Answer a question about the codebase using the codebase-qa agent
at .claude/agents/codebase-qa.md.

Arguments: $ARGUMENTS (the question in natural language)

1. Verify ~/.claude/context/<repo>-context.json exists (derive repo name from git remote).
   If not, tell the user to run /index first.
2. Pass the question to the codebase-qa agent.
3. Present the answer in plain language, tailored to the user's me.md context.
