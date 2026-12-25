#!/usr/bin/env node
await import(new URL('./dist/cli.js', import.meta.resolve('oxfmt/package.json')).href);
