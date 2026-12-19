import { spawnSync } from 'node:child_process';

/** Runs a program, showing its output, and stops the script if it fails. */
export function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

/** Runs the AWS CLI and returns its JSON, or null when the call fails and `optional` is set. */
export function awsJson(args, { optional = false } = {}) {
  const result = spawnSync('aws', [...args, '--output', 'json'], { encoding: 'utf8' });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    if (optional) return null;
    console.error(result.stderr.trim());
    process.exit(1);
  }
  return result.stdout.trim() ? JSON.parse(result.stdout) : {};
}
