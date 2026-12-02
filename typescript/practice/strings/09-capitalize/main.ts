import * as fs from 'fs';

function main() {
  const sentence = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

  const answer = sentence.map((word) => {
    let tmp = '';
    for (let i = 0; i < word.length; i++) {
      tmp += (i === 0 ? word[0].toUpperCase() : word[i]);
    }

    return tmp;
  }).join(' ');

  console.log(answer);
}

main();
