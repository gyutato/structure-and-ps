# Day 1: Dusty Shed

https://adventofcode.com/2026/day/1

## 유형

Hash Table, Counting, Sorting (Top K Frequent)

각 ID의 등장 빈도를 세고(counting), 빈도 순으로 위에서 3개와 아래에서 3개를 고르는 문제다. [LeetCode 347. Top K Frequent Elements](../../LeetCode/347-top-k-frequent-elements.js)와 같은 유형이다.

## 정확성

맞다.

- Part 2는 로그인해야 보여서 본문을 보지 못했다. 코드로 보면 "가장 적게 나온 3개 ID의 곱"이다.
- 3개를 자르는 경계에 같은 빈도(tie)가 있으면 답이 tie-break 방식에 따라 달라진다. 실제 입력은 위쪽이 7, 6, 6이고 4번째가 5, 아래쪽이 2, 1, 1이고 4번째가 3이라 해당이 없다.
- 언어 차원의 함정: `Record<string, number>`에 `"891"` 같은 정수 문자열 key를 넣으면 `Object.entries`는 넣은 순서가 아니라 숫자 오름차순으로 돌려준다. tie가 있으면 작은 ID가 먼저 오게 된다. 넣은 순서를 지키려면 `Map`이 안전하다.

## 복잡도

줄 수 n = 1993, 서로 다른 ID 수 k = 500일 때 시간 O(n + k log k), 공간 O(k). 충분하다.

빈도별 bucket을 쓰면 O(n), 크기 3짜리 heap을 쓰면 O(n log 3)까지 줄일 수 있지만 이 입력 규모에서는 실익이 없다.

## 코드 개선

- part1과 part2의 빈도 세기·정렬 코드가 중복된다. 함수 하나로 빼면 된다.
- 빈도 세기는 `counts.set(id, (counts.get(id) ?? 0) + 1)` 한 줄이 흔한 관용 표현이다.
- 곱셈 loop는 `reduce`로 바꿀 수 있다.
- 블록 뒤 `};`의 세미콜론은 필요 없다(동작에는 영향 없음).

## 다른 사람 풀이

2026 Day 1 Solution Megathread는 검토 시점에 검색되지 않아 참고하지 못했다. 이 유형은 Python에서는 `Counter(ids).most_common(3)` 한 줄로 끝나는 경우가 많고, TypeScript에는 `Counter`가 없어 `Map`으로 세고 정렬하는 방식이 일반적이다.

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

실제 입력으로 돌려 기존 풀이와 같은 답이 나오는 것을 확인했다.
