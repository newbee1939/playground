import * as fs from 'fs';

function main() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\n+/);
  const member = new Set<number>(input[1].split(' ').map(number => Number(number)));
  const rules = input.slice(2);

  for (const rule of rules) {
    const tmp = rule.split(' ');
    const prev = tmp[0];
    const to = tmp[1];

    member.delete(Number(prev));
    member.add(Number(to));
  }

  console.log(Array.from(member).sort((a, b) => a - b).join(' '));
}

main();
