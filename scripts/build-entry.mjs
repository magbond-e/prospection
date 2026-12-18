import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { runMultiBuild } from './build-all.mjs';

const rootDir = process.cwd();
const explicitSalon = process.env.SALON?.trim();

if (explicitSalon) {
  const verifyScript = path.resolve(rootDir, 'scripts', 'verify-salon.mjs');
  const tscBin = path.resolve(rootDir, 'node_modules', 'typescript', 'bin', 'tsc');
  const viteBin = path.resolve(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

  execFileSync(process.execPath, [verifyScript], { cwd: rootDir, stdio: 'inherit' });
  execFileSync(process.execPath, [tscBin, '--noEmit'], { cwd: rootDir, stdio: 'inherit' });
  execFileSync(process.execPath, [viteBin, 'build'], { cwd: rootDir, stdio: 'inherit' });
} else {
  runMultiBuild(process.argv.slice(2));
}
