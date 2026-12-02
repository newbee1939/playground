import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim();

  let i = 0;
  let answer = '';

  while (i < word.length) {
    let j = i;
    while (j < word.length && word[j] === word[i]) {
      j++;
    }
    answer += word[i] + (j - i);
    i = j;
  }

  console.log(answer);
}

main();
