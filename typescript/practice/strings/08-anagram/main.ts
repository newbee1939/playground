import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\n+/);

  // sortすれば簡単にできるが...
  const a = input[0].split('').sort().join('');
  const b = input[1].split('').sort().join('');

  console.log(a === b ? 'Yes' : 'No');
}

main();
