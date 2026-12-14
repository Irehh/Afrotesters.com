import { spawn } from 'node:child_process';
import path from 'node:path';

const portArg = process.argv.find((arg) => arg.startsWith('--port='));
const port = portArg ? portArg.split('=')[1] : '3000';

const nextBin = path.resolve(
  process.cwd(),
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'next.cmd' : 'next'
);

const child = spawn(nextBin, ['dev', '-p', port, '-H', '0.0.0.0'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: port,
  },
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
