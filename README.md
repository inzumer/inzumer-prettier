# @inzumer/prettier

Shared [Oxfmt](https://oxc.rs) format for Inzumer projects. Import it and there is nothing else to
configure. Projects still on Prettier stay on `@inzumer/prettier@1`.

## Use

```sh
pnpm add -D @inzumer/prettier
```

```ts
// oxfmt.config.mts
export { default } from '@inzumer/prettier';
```

```json
{ "scripts": { "format": "oxfmt", "format:check": "oxfmt --check" } }
```

Oxfmt comes with this package: do not install it in the project, so there is a single copy and a
single version. Needs Node 22.18 or later.

## What it does

- 100 columns, single quotes, trailing commas, LF.
- Sorts imports: built-ins, packages, `@inzumer/*`, aliases, relative. An `@name` that is not in
  `package.json` is an alias.
- Sorts Tailwind classes when the project has `tailwindcss` and a stylesheet in `src` that imports it.
- TypeScript, JSON, CSS, Markdown, MDX and Astro need no plugins.

Run it from the folder of that `package.json`.

## Moving from version 1

1. Remove `prettier` and its plugins.
2. Replace `prettier.config.mjs` or `.prettierrc.json` with the file above. `.prettierignore` still
   works.
3. `prettier --write .` is `oxfmt`, and `prettier --check .` is `oxfmt --check`.

## Releases

[Changesets](https://github.com/changesets/changesets): add one (`pnpm changeset`) with each change.
On `main`, a "Version Packages" PR publishes to npm when it is merged.
