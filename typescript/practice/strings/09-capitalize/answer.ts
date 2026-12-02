import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

  const tmp = input.map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  }).join(' ');

  console.log(tmp);
}

main();
