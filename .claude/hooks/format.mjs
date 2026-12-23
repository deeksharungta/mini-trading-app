import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const filePath = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;

if (filePath?.startsWith(root)) {
  execFileSync('npx', ['prettier', '--write', '--ignore-unknown', filePath], { cwd: root });
}
