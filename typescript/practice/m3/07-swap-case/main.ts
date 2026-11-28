import * as fs from 'fs';

function main() {
  const sentence = fs.readFileSync(0, 'utf-8').trim();

  let answer = '';
  for (const char of sentence) {
    answer += /^[A-Z]$/.test(char) ? char.toLowerCase() : char.toUpperCase();
  }

  console.log(answer);
}

main();
