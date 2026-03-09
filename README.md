# pm-workshop

a sandbox app for the PM harness workshop. Loop Health PMs and designers use this to practice making safe code changes with Claude Code.

## what it does

shows a team directory page at `/team` with profile cards. workshop participants add their own profile card using the PM harness.

## quick start (codespace)

1. open the codespace link shared in slack
2. wait for setup to complete (~2 min)
3. type `claude` in the terminal
4. run: `/change add a profile card for [your name], [your role], [a fun fact about you]`
5. check your PR on github

## local development

```bash
npm install
npm run dev     # start dev server at localhost:3000
npm run lint    # run linter
npm test        # run tests
npm run build   # production build
```

## how to add a team member

edit `src/data/team-members.ts` and add an entry to the array:

```typescript
{
  name: "Your Name",
  role: "Your Role",
  funFact: "Something fun about you",
}
```
