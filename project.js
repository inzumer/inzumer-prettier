import { existsSync, globSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';

const TAILWIND = /@import\s+['"]tailwindcss/;

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '');

const findStylesheet = (folder) =>
  globSync('src/**/*.css', { cwd: folder })
    .sort()
    .find((file) => TAILWIND.test(read(join(folder, file))));

export const readProject = (folder) => {
  const { dependencies, devDependencies, peerDependencies } = JSON.parse(
    read(join(folder, 'package.json')) || '{}',
  );
  const packages = Object.keys({ ...dependencies, ...devDependencies, ...peerDependencies });
  const stylesheet = packages.includes('tailwindcss') ? findStylesheet(folder) : undefined;

  return {
    scopedPackages: packages
      .filter((name) => name.startsWith('@') && !name.startsWith('@inzumer/'))
      .flatMap((name) => [name, `${name}/**`]),
    stylesheet: stylesheet && `./${stylesheet.split(sep).join('/')}`,
  };
};
