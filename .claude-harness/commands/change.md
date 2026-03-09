Make a small, safe change to the codebase and create a PR
using the safe-contributor agent at .claude/agents/safe-contributor.md.

Arguments: $ARGUMENTS (the change description in natural language)

1. Verify ~/.claude/context/<repo>-context.json exists (derive repo name from git remote).
   If not, tell the user to run /index first.
2. Pass the change request to the safe-contributor agent.
3. The agent will present a plan before making any changes — wait for user approval.
4. After approval: branch, implement, lint, test, create PR.
5. Present the PR link to the user.
