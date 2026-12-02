import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  const word = input[1];

  const ans = word.split('').map((char) => {
    switch (char) {
      case 'A':
        return 'Alpha';
      case 'B':
        return 'Bravo';
      case 'C':
        return 'Charlie';
    }
  }).join(' ');

  console.log(ans);
}

main();
