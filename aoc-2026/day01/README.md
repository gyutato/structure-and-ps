# Day 1: Dusty Shed

https://adventofcode.com/2026/day/1

> 이 문서는 Claude Opus 5.5에 의해 검토된 결과입니다. 풀이 코드(`index.ts`)를 뺀 피드백과 모범답안은 모두 AI가 작성했습니다.

## 유형

**Hash Table, Counting, Sorting (Top K Frequent)**

각 ID가 몇 번 나왔는지 센 다음, 빈도 순으로 위에서 3개와 아래에서 3개를 고르는 문제입니다. [LeetCode 347. Top K Frequent Elements](../../LeetCode/347-top-k-frequent-elements.js)와 같은 유형입니다.

## 정확성

문제없이 맞게 풀었습니다. Part 1은 가장 많이 나온 3개 ID의 곱, Part 2는 가장 적게 나온 3개 ID의 곱을 구하는 문제이고, 두 part 모두 풀이를 실행한 결과가 AoC에서 정답으로 인정된 값과 일치합니다.

- 3개를 자르는 경계에 같은 빈도(tie)가 있으면 tie를 어떻게 처리하느냐에 따라 답이 달라질 수 있습니다. 실제 입력을 확인해 보니 위쪽은 7, 6, 6에 4번째가 5이고, 아래쪽은 2, 1, 1에 4번째가 3이라 이 경우에는 해당하지 않습니다.
- TypeScript에서 주의할 점이 하나 있습니다. `Record<string, number>`에 `"891"`처럼 정수 형태의 문자열을 key로 넣으면, `Object.entries`는 넣은 순서가 아니라 숫자 오름차순으로 돌려줍니다. 그래서 tie가 있으면 작은 ID가 앞에 오게 됩니다. 넣은 순서를 그대로 유지하고 싶다면 `Map`을 쓰는 편이 안전합니다.

## 복잡도

줄 수 n = 1993, 서로 다른 ID 수 k = 500일 때 시간 복잡도는 O(n + k log k), 공간 복잡도는 O(k)입니다. 이 정도면 충분합니다.

빈도별 bucket을 쓰면 O(n), 크기 3짜리 heap을 쓰면 O(n log 3)까지 줄일 수 있습니다. 다만 이 입력 규모에서는 체감할 만한 차이가 없습니다.

## 코드 개선

- part1과 part2에서 빈도를 세고 정렬하는 코드가 똑같이 반복됩니다. 이 부분을 함수 하나로 빼면 두 함수가 훨씬 짧아집니다.
- 빈도를 셀 때는 `counts.set(id, (counts.get(id) ?? 0) + 1)`처럼 한 줄로 쓰는 방식이 흔합니다.
- 곱을 구하는 loop는 `reduce`로 바꿀 수 있습니다.
- 블록 뒤 `};`에 붙은 세미콜론은 없어도 됩니다. 동작에는 영향이 없습니다.

## 다른 사람 풀이

검토 시점에는 2026 Day 1 Solution Megathread가 검색되지 않아 참고하지 못했습니다. 이런 유형은 Python에서 `Counter(ids).most_common(3)` 한 줄로 끝내는 경우가 많고, TypeScript에는 `Counter`가 없어서 `Map`으로 세고 정렬하는 방식이 일반적입니다.

## 모범답안

```ts
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2] ?? "input.txt";
const input = readFileSync(join(import.meta.dirname, file), "utf8").trimEnd();

function sortedByCount(input: string): [string, number][] {
  const counts = new Map<string, number>();
  for (const id of input.split("\n")) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
}

const product = (entries: [string, number][]) =>
  entries.reduce((acc, [id]) => acc * Number(id), 1);

const part1 = (input: string) => product(sortedByCount(input).slice(0, 3));
const part2 = (input: string) => product(sortedByCount(input).slice(-3));

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
```

실제 입력으로 실행해 기존 풀이와 같은 답이 나오는 것을 확인했습니다.
