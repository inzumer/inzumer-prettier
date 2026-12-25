# CLAUDE.md

`@inzumer/prettier`: shared Oxfmt format. Projects only import it: `index.js` is the configuration and
`project.js` reads what changes per project (scoped packages, Tailwind stylesheet).

- No options or named exports. A new need is detected in `project.js`.
- `oxfmt` is the only runtime dependency, so projects get one copy. `pnpm audit` at 0.
- No comments, JSDoc included: names and types say it.
- A change that reformats the consumers' code goes in a `major` changeset.
- `pnpm check` passes before every PR. `pnpm format` formats.
- Branch and PR to `main`, Conventional Commits, and a changeset for every published change.
- Commit or push only when asked.

## Avoid

- **Circular dependencies**: a file never imports something that ends up importing it.
- **Repeated packages**: one version of each package. `pnpm dedupe --check` must pass.
- **Private copies**: what the project already installs (React, TypeScript, tokens) is a peer
  dependency. Only what nobody else uses is a normal dependency.
- **Loading more than you use**: import one by one, never a whole registry or package for one piece.
- **Own lint or format setup**: import `@inzumer/eslint` and `@inzumer/prettier` as they are. A
  missing rule goes in their repository.
