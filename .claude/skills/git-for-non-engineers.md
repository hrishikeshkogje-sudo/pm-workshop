# git for non-engineers

this skill explains git concepts in plain language for PMs, designers, and analysts.

## core concepts

### repository (repo)
a project folder that tracks every change ever made to its files.
think of it as a google doc with unlimited version history —
except it tracks an entire project, not just one file.

### branch
your own copy of the project where you can make changes safely.
changes on your branch don't affect anyone else until you decide to share them.
- `main` is the "official" version of the project
- you always work on a separate branch (like `pm/add-feature-flag`)
- when you're done, you ask to merge your branch back into main

### commit
a save point with a description of what you changed.
every commit has a message explaining the change.
- good: `feat(flags): add doctor_management_v1 feature flag`
- bad: `updated stuff`
commits follow a format called "conventional commits":
`type(scope): description`
types: feat (new feature), fix (bug fix), docs (documentation), chore (maintenance)

### pull request (PR)
a request to merge your changes into the main project.
it's like saying "hey team, I made these changes — can someone review them?"
- the PR shows exactly what you changed
- teammates review the changes and leave comments
- automated checks (linting, tests) run to catch problems
- once approved, the changes are merged into main

### merge
combining your branch changes into the main project.
only happens after the PR is approved and checks pass.

## what happens when you use this harness

1. you describe a change you want to make
2. the agent creates a branch for you (e.g., `pm/your-change`)
3. the agent makes the changes on that branch
4. the agent runs automated checks (lint, tests)
5. the agent creates a PR for engineering to review
6. you share the PR link with your engineering team
7. engineers review, possibly suggest tweaks
8. once approved, the changes get merged into main

## what you don't need to worry about

- you don't need to know git commands
- you don't need to resolve merge conflicts (engineers handle this)
- you don't need to understand the build system
- the harness handles branching, committing, and PR creation for you

## what you should know

- your changes are always safe — they never directly affect the live product
- every change goes through engineering review before it goes live
- if something goes wrong, changes can be easily reverted
- the PR is your artifact — share it in Slack, reference it in Jira
