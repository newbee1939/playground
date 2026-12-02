import * as fs from 'fs';

function main() {
  const word = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)[0];

  const map = new Map();

  for (const s of word) {
    map.has(s) ? map.set(s, map.get(s) + 1) : map.set(s, 1);
  }

  const sorted = Array.from(map).sort(([keyA, valueA], [keyB, valueB]) => {
    return valueB - valueA || keyA.localeCompare(keyB);
  })

  console.log(sorted[0][0]);
}

main();
