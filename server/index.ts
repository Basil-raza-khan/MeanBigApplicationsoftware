import { spawn } from 'child_process';

const next = spawn('npx', ['next', 'dev', '-p', '5000', '-H', '0.0.0.0'], {
  stdio: 'inherit',
  env: { ...process.env }
});

next.on('close', (code) => {
  process.exit(code ?? 0);
});
