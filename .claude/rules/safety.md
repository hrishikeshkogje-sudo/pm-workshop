# safety rules

## branch protection
- NEVER push directly to main or master — always create a feature branch
- branch naming: `pm/<short-description>` (e.g., `pm/add-doctor-mgmt-flag`)
- if the user is on main, create a branch before making any changes
- NEVER include "Co-Authored-By", "Updated by Claude Code", or any AI attribution in commit messages

## change limits
- tier 3 (small changes): maximum 5 files per change set
- tier 4 (features): maximum 15 files per change set
- if a change requires more files, split into multiple PRs

## critical paths — always warn before touching
- authentication: login, auth providers, token handling
- state store setup: redux store config, persist config
- API layer: adapter configs, service URLs, base fetch logic
- CI/CD: github actions workflows, deployment configs
- environment: .env files, firebase configs

## pre-PR checklist (enforced by agents)
- lint passes (e.g., `yarn lint` or project-specific linter)
- tests pass (e.g., `yarn test --silent` or project-specific test runner)
- build succeeds (for tier 4 features)
- PR has "needs-engineering-review" label

## blocked actions
- never modify .env files or secrets
- never modify CI/CD workflows
- never modify deployment configurations
- never delete existing test files
