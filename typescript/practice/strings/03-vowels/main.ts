import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim().split(/\+s/)[0];

  let counter = 0;
  for (let s of word) {
    if (['a', 'i', 'u', 'e', 'o'].includes(s)) {
      counter++;
    }
  }

  console.log(counter);
}

main();
