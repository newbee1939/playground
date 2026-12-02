import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  const word = input[0];

  const length = word.length;

  let tmp = '';
  for (let i = length - 1; i >= 0; i--) {
    tmp += word[i];
  }

  console.log(tmp);
}

main();
