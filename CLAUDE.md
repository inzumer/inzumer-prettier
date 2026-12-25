# CLAUDE.md

`@inzumer/prettier`: shared Oxfmt configuration. Everything is in `index.js`; what changes per project
(`aliases`, `tailwind`) is an option of `format()`, never a copy of the file.

- No comments, JSDoc included: names and types say it.
- An option that reformats the consumers' code goes in a `major` changeset.
- No plugins or runtime dependencies, and `pnpm audit` at 0.
- `pnpm check` passes before every PR. `pnpm format` formats.
- Branch and PR to `main`, Conventional Commits, and a changeset for every published change.
- Commit or push only when asked.
