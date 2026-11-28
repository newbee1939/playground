import * as fs from 'fs';

function main() {
  const sentence = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

  let answer = '';
  const { length } = sentence;
  for (let i = 0; i < length; i++) {
    if (i !== length - 1) {
      answer += `${sentence[length - 1 - i]} `
    } else {
      answer += sentence[length - 1 - i];
    }
  }

  console.log(answer);
}

main();
