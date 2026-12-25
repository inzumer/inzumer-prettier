# @inzumer/prettier

Shared [Oxfmt](https://oxc.rs) configuration for Inzumer projects. Oxfmt is written in Rust and
formats like Prettier; projects still on Prettier stay on `@inzumer/prettier@1`.

## Install

```sh
pnpm add -D @inzumer/prettier oxfmt
```

Needs Node 22.18 or later.

## Usage

```ts
// oxfmt.config.ts (oxfmt.config.mts without "type": "module")
import { format } from '@inzumer/prettier';

export default format({
  aliases: ['@components', '@utils'],
  tailwind: './src/styles/global.css',
});
```

| Option           | What it does                                                                        |
| ---------------- | ----------------------------------------------------------------------------------- |
| `aliases`        | The project's import aliases, sorted after `@inzumer/*`. `[]` when it has none      |
| `tailwind`       | Path of the Tailwind 4 stylesheet; sorts the classes. Leave it out without Tailwind |
| Any Oxfmt option | Replaces the shared one (`printWidth`, `ignorePatterns`, `overrides`…)              |

With no options, `export { default } from '@inzumer/prettier'` is enough.

- 100 columns, single quotes, trailing commas, LF.
- Imports: built-ins, packages, `@inzumer/*`, aliases, relative.
- TypeScript, JSON, CSS, Markdown, MDX and Astro need no plugins.

## Moving from version 1

1. Remove `prettier` and its plugins; add `oxfmt`.
2. Replace `prettier.config.mjs` or `.prettierrc.json` with `oxfmt.config.ts`. `.prettierignore` still
   works.
3. `prettier --write .` is `oxfmt`, and `prettier --check .` is `oxfmt --check`.

## Releases

[Changesets](https://github.com/changesets/changesets): add one (`pnpm changeset`) with each change.
On `main`, a "Version Packages" PR publishes to npm when it is merged.
