# change patterns

common patterns for making safe changes to a codebase.
these are generic patterns — repo-specific locations come from the context graph.

## copy and text changes

the simplest, safest type of change.

1. find the component that displays the text (search for the current text string)
2. update the string literal to the new text
3. verify no state or logic depends on the specific text value
4. if the text is used in a constant, update the constant instead of the component

risk: very low. text changes rarely break anything.
gotcha: some text may be used for matching/comparison (e.g., error codes) — check first.

## feature flag changes

adding or modifying feature flags to control feature rollout.

1. find the feature flags definition file (from context graph: change_safety.safe_change_zones)
2. add a new flag following the existing naming pattern
3. the flag should default to `false` (off) for safety
4. if the flag controls UI, wrap the relevant component in a conditional

risk: low. flags are designed to be toggled safely.
gotcha: ensure the flag name is descriptive and follows the existing naming convention.

## configuration and constant changes

updating values that control behavior without changing logic.

1. find the constants or config file (from context graph)
2. update the value following the existing pattern
3. if adding a new constant, place it in the same file as related constants
4. update any type definitions if the constant's type changes

risk: low to medium. depends on what the constant controls.
gotcha: some constants may be used across multiple features — check for cross-references.

## form field additions

adding a new field to an existing form, following the established pattern.

1. find an existing form field in the same component as a reference
2. add the new field's type to the form's type definition
3. add the field to the form's initial state/default values
4. add the JSX for the field, following the reference field's pattern exactly
5. add validation rules if the reference field has them
6. add the field to any API submission payload if applicable

risk: medium. requires touching types, state, JSX, and possibly API payload.
gotcha: always check if there's a shared form component or pattern — don't build from scratch.

## styling and theme changes

updating visual appearance using the design system.

1. find the component's styles file (styles.ts or styled-components)
2. use design tokens from the theme (never hardcode colors, spacing, fonts)
3. if adding a new styled component, follow the naming pattern in the file
4. test responsiveness if the change affects layout

risk: low. styling changes are visually verifiable.
gotcha: never use inline styles. always use the styles file and theme tokens.

## adding a new component (following existing pattern)

creating a new component that mirrors an existing one.

1. find the most similar existing component as your template
2. copy its directory structure exactly (index.tsx, styles.ts, types.ts, test file)
3. rename everything to match the new component
4. modify the copied code to implement the new behavior
5. register the new component where needed (routing, parent component, exports)
6. write at least one test following the template component's test pattern

risk: medium to high. new files affect the project structure.
gotcha: don't invent new patterns — replicate what exists. check review_conventions first.

## general rules for all changes

- always find a reference example in the codebase before making changes
- match the reference exactly — same structure, same naming, same patterns
- check the context graph's review_conventions to avoid known rejection patterns
- present the plan to the user before making any modifications
- run lint and tests after every change to catch issues early
