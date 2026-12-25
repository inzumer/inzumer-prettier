const DEFAULT_ALIASES = ['@components', '@themes', '@tokens', '@theme-types', '@utils', '@styles'];

const BASE = {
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
};

const aliasGroup = (aliases) => ({
  groupName: 'aliases',
  elementNamePattern: aliases.flatMap((alias) => [alias, `${alias}/**`]),
});

const sortImports = (aliases) => ({
  newlinesBetween: false,
  customGroups: [
    { groupName: 'inzumer', elementNamePattern: ['@inzumer/**'] },
    ...(aliases.length > 0 ? [aliasGroup(aliases)] : []),
  ],
  groups: [
    'builtin',
    'external',
    'inzumer',
    [...(aliases.length > 0 ? ['aliases'] : []), 'internal', 'subpath'],
    ['parent', 'sibling', 'index', 'style'],
    'unknown',
  ],
});

export const format = ({ aliases = DEFAULT_ALIASES, tailwind, ...options } = {}) => ({
  ...BASE,
  sortImports: sortImports(aliases),
  ...(tailwind && { sortTailwindcss: { stylesheet: tailwind } }),
  ...options,
});

export default format();
