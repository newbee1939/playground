import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim();
  const wordMap = new Map<string, number>();

  for (const char of word) {
    wordMap.set(char, (wordMap.get(char) ?? 0) + 1);
  }

  let max = '';
  let maxCount = 0;
  for (const [char, count] of wordMap) {
    if (count > maxCount || (count === maxCount && char < max)) {
      max = char;
      maxCount = count;
    }
  }

  console.log(max);
}

main();
