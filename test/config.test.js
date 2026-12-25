import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const OXFMT = fileURLToPath(new URL('../bin/oxfmt.js', import.meta.url));
const PACKAGE = new URL('../index.js', import.meta.url).href;

const IMPORTS = [
  "import { a } from './a';",
  "import { b } from '@app/b';",
  "import { c } from '@/c';",
  "import { Button } from '@inzumer/ui-library';",
  "import { join } from 'node:path';",
  "import { render } from '@testing-library/react';",
  "import { useState } from 'react';",
];

const CLASSES = 'export const A = () => <a className="p-4 flex" />;\n';

describe('config', () => {
  let folder;

  const write = (file, content) => {
    const target = join(folder, file);

    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  };

  const format = (packages, code) => {
    const dependencies = Object.fromEntries(packages.map((name) => [name, '*']));

    write('package.json', JSON.stringify({ dependencies }));
    write('oxfmt.config.mts', `export { default } from '${PACKAGE}';\n`);
    write('src/a.tsx', code);

    const { status, stderr } = spawnSync(process.execPath, [OXFMT, 'src/a.tsx'], {
      cwd: folder,
      encoding: 'utf8',
    });

    assert.equal(status, 0, stderr);

    return readFileSync(join(folder, 'src/a.tsx'), 'utf8');
  };

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'inzumer-prettier-'));
  });

  afterEach(() => rmSync(folder, { recursive: true }));

  it('should use single quotes, semicolons and trailing commas', () => {
    assert.equal(format([], 'const a = "b"'), "const a = 'b';\n");
  });

  it('should sort built-ins, packages, @inzumer, aliases and relative imports', () => {
    const output = format(['react', '@testing-library/react'], IMPORTS.join('\n'));

    assert.equal(output, [4, 5, 6, 3, 2, 1, 0].map((index) => `${IMPORTS[index]}\n`).join(''));
  });

  it('should sort Tailwind classes when the project has a Tailwind stylesheet', () => {
    write('src/styles/global.css', "@import 'tailwindcss';\n");
    write('node_modules/tailwindcss/package.json', '{ "name": "tailwindcss" }');

    assert.match(format(['tailwindcss'], CLASSES), /"flex p-4"/);
  });

  it('should leave the classes as they are without Tailwind', () => {
    assert.equal(format([], CLASSES), CLASSES);
  });
});
