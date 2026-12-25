import { readProject } from './project.js';

const { scopedPackages, stylesheet } = readProject(process.cwd());

export default {
  semi: true,
  singleQuote: true,
  jsxSingleQuote: false,
  trailingComma: 'all',
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  endOfLine: 'lf',
  proseWrap: 'preserve',
  htmlWhitespaceSensitivity: 'css',
  sortPackageJson: false,
  ...(stylesheet && { sortTailwindcss: { stylesheet } }),
  sortImports: {
    newlinesBetween: false,
    customGroups: [
      { groupName: 'inzumer', elementNamePattern: ['@inzumer/**'] },
      ...(scopedPackages.length > 0
        ? [{ groupName: 'scoped', elementNamePattern: scopedPackages }]
        : []),
      { groupName: 'aliases', elementNamePattern: ['@*', '@*/**'] },
    ],
    groups: [
      'builtin',
      ['external', ...(scopedPackages.length > 0 ? ['scoped'] : [])],
      'inzumer',
      ['aliases', 'internal', 'subpath'],
      ['parent', 'sibling', 'index', 'style'],
      'unknown',
    ],
  },
  ignorePatterns: ['CHANGELOG.md', 'pnpm-lock.yaml', '**/vendor/**'],
};
