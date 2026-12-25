import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { format as run } from 'oxfmt';
import config, { format } from '../index.js';

const formatted = async (code, options) => {
  const { code: output, errors } = await run('a.tsx', code, options);

  assert.deepEqual(errors, []);

  return output;
};

const IMPORTS = [
  "import { a } from './a';",
  "import { b } from '@app/b';",
  "import { Button } from '@inzumer/ui-library';",
  "import { join } from 'node:path';",
  "import { useState } from 'react';",
];

const line = (index) => `${IMPORTS[index]}\n`;

describe('format', () => {
  it('should use single quotes, semicolons and trailing commas', async () => {
    assert.equal(await formatted('const a = "b"', config), "const a = 'b';\n");
  });

  it('should sort built-ins, packages, @inzumer, aliases and relative imports', async () => {
    const output = await formatted(IMPORTS.join('\n'), format({ aliases: ['@app'] }));

    assert.equal(output, [3, 4, 2, 1, 0].map(line).join(''));
  });

  it('should keep relative imports last without aliases', async () => {
    const output = await formatted(`${line(0)}${line(4)}`, format({ aliases: [] }));

    assert.equal(output, `${line(4)}${line(0)}`);
  });

  it('should sort Tailwind classes only with a stylesheet', () => {
    assert.equal(config.sortTailwindcss, undefined);
    assert.deepEqual(format({ tailwind: './global.css' }).sortTailwindcss, {
      stylesheet: './global.css',
    });
  });

  it('should let a project change any option', () => {
    assert.equal(format({ printWidth: 80 }).printWidth, 80);
  });
});
