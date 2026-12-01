// 실행: node index.ts [입력 파일, 기본값 input.txt]
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2] ?? "input.txt";
const input = readFileSync(join(import.meta.dirname, file), "utf8").trimEnd();

function part1(input: string): number | string {
  let ans = 1;
  const nums = input.split("\n");
  const hash: Record<string, number> = {};

  // 현재 nums 배열에 들어 있는 각 숫자의 등장 빈도를 센다.
  for (const num of nums) {
    if (!hash[num]) {
      hash[num] = 0;
    };

    hash[num]++;
  };

  // 완성된 hash를 value 내림차순으로 정렬한다.
  const sorted = Object.entries(hash).sort((a, b) => b[1] - a[1]);

  // 상위 3개 key를 number로 변환한다.
  const top3 = sorted.slice(0, 3).map(num => Number(num[0]));

  // 3개 숫자를 곱한다.
  for (const num of top3) {
    ans = ans * num
  }

  return ans;
}

function part2(input: string): number | string {
  // ==================  part1 복붙
  let ans = 1;
  const nums = input.split("\n");
  const hash: Record<string, number> = {};

  // 현재 nums 배열에 들어 있는 각 숫자의 등장 빈도를 센다.
  for (const num of nums) {
    if (!hash[num]) {
      hash[num] = 0;
    };

    hash[num]++;
  };

  // 완성된 hash를 value 내림차순으로 정렬한다.
  const sorted = Object.entries(hash).sort((a, b) => b[1] - a[1]);

  // ==================  

  // 하위 3개 key를 number로 변환한다.
  const top3 = sorted.slice(-3).map(num => Number(num[0]));

  // 3개 숫자를 곱한다.
  for (const num of top3) {
    ans = ans * num
  }

  return ans;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
