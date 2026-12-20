// Deletes the saved enquiries with one mobile number, when someone asks for their details to be deleted.
// On the server: sudo vanaprastha forget 9876543210
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';

const [file, number = ''] = process.argv.slice(2);
const digits = number.replace(/\D/g, '').slice(-10);
if (!file || digits.length !== 10) {
  console.error('Give the 10-digit mobile number that was used in the form.');
  process.exit(1);
}
const lines = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];
const kept = lines.filter((line) => JSON.parse(line).phone !== `+91${digits}`);
if (kept.length < lines.length) {
  // Written beside the original first, so a failure cannot lose the other enquiries.
  writeFileSync(`${file}.new`, kept.map((line) => `${line}\n`).join(''), { mode: 0o600 });
  renameSync(`${file}.new`, file);
}
console.log(`Deleted ${lines.length - kept.length}. Delete the enquiry email as well. The server's backups drop it after 7 days.`);
