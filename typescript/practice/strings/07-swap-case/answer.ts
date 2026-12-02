import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim();

  let answer = '';

  for (const char of word) {
    answer += char === char.toLowerCase() ? char.toUpperCase() : char.toLowerCase();
  }

  console.log(answer);
}

main();
