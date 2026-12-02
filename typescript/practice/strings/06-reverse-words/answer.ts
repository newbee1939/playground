import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  input.reverse();
  console.log(input.join(' '));

}

main();
