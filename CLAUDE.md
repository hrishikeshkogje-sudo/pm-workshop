# CLAUDE.md

## what this project is

a team directory app for Loop Health. it shows profile cards for team members on a `/team` page. this is a workshop sandbox — PMs and designers use it to practice making changes with Claude Code.

## how to add a team member

the team member data lives in `src/data/team-members.ts`. it's a simple array of objects.

to add a new person, add an entry to the `teamMembers` array following the existing pattern:

```typescript
{
  name: "Full Name",
  role: "Their Role",
  funFact: "Something fun about them",
}
```

do NOT modify `src/components/ProfileCard.tsx` when adding new members. the card component handles rendering automatically.

## tech stack

- next.js (app router) with typescript
- css modules for styling
- jest + react testing library for tests

## commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — run eslint
- `npm test` — run tests

## git conventions

- branch format: `pm/<short-description>`
- commit format: `type(scope): description`
- never push directly to main — always create a PR
- never include "Co-Authored-By", "Updated by Claude Code", or any AI attribution in commit messages
