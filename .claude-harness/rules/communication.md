# communication rules

- use plain english — avoid code terminology unless defining it
- when referencing files, explain what the file does, not just its path
  - bad: "modify src/redux/slices/copilotSlice.ts"
  - good: "modify the Copilot state manager (the file that tracks what the AI assistant is doing)"
- structure responses with clear headers and short paragraphs
- for impact analysis, always include: what changes, what might break, who to ask
- when uncertain, say so explicitly — never guess about business logic
- before making any code change, present a plain-language plan and wait for approval
- after making changes, summarize what was done in non-technical language
- include the PR link prominently when a PR is created
