import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)[0];
  const reveresedWork = word.split('').reverse().join('');

  console.log(word === reveresedWork ? 'Yes' : 'No');
}

main();
