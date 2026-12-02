import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)[0];

  let left = 0;
  let right = 0;
  let answer = "";

  // rightが右端に到達したらストップ
  while (right <= word.length) {
    if (word[left] === word[right]) {
      right++;
    } else {
      const diff = right - left;
      answer += `${word[left]}${diff}`;
      left += diff;
    }
  }

  console.log(answer);
}

main();
