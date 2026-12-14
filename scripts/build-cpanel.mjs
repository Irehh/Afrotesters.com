import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const nextBin = path.resolve(
  process.cwd(),
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'next.cmd' : 'next'
);

const result = spawnSync(nextBin, ['build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    STATIC_EXPORT: 'true',
    NODE_ENV: 'production',
  },
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const htaccessSrc = path.resolve(process.cwd(), 'public', '.htaccess');
const htaccessDest = path.resolve(process.cwd(), 'out', '.htaccess');

if (fs.existsSync(htaccessSrc) && fs.existsSync(path.dirname(htaccessDest))) {
  fs.copyFileSync(htaccessSrc, htaccessDest);
  console.log('Copied public/.htaccess -> out/.htaccess');
}

console.log(
  '\nStatic cPanel bundle ready in ./out — upload the contents of ./out into public_html/.'
);
