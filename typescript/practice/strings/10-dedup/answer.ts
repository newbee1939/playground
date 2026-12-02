import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim();

  const seen = new Set();

  let ans = '';
  for (const char of input) {
    if (!seen.has(char)) {
      ans += char;
      seen.add(char);
    }
  }

  console.log(ans);
}

main();
