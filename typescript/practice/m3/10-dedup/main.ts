import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim();
  const wordMap = new Map();

  let ans = '';
  for (const char of word) {
    if (wordMap.has(char)) {
      continue;
    } else {
      wordMap.set(char, 1);
      ans += char;
    }
  }

  console.log(ans);
}

main();
