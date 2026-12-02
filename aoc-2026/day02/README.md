# Day 2: Fulminating Farmland

https://adventofcode.com/2026/day/2

> 이 문서는 Claude Opus 5.5에 의해 검토된 결과입니다. 아래 내용은 전부 AI의 평가로 작성되었습니다.

## 유형

**Simulation, Math (Modular Arithmetic), Counting, Greedy**

`roygbv`가 반복되는 원형 길 위에서 robot이 이동한 거리를 구하는 문제입니다. Part 1은 program 순서대로 따라가며 원형 배열에서의 거리를 더하는 simulation입니다. Part 2는 program을 재배열할 수 있으니 순서는 버리고 색별 개수만 세면 되고, 지문이 정해 준 greedy 규칙(가장 멀리 가는 색부터)을 그대로 적용하면 됩니다. 이 규칙대로라면 r에서 출발해 cycle을 거꾸로 한 바퀴만 돌면 끝납니다.

원형 배열에서 두 index 사이 거리를 구하는 부분은 [LeetCode 2515. Shortest Distance to Target String in a Circular Array](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/)와 같은 계열입니다. 저장소 `LeetCode/`에는 아직 이 유형의 풀이가 없습니다.

## 정확성

두 part 모두 맞게 풀었습니다. 실행 결과가 AoC에서 정답으로 인정된 값과 일치하고, 지문에 나온 예시 8개(Part 1 4개, Part 2 4개)도 전부 맞습니다.

- 실제 입력에는 **g가 한 번도 나오지 않습니다**. `hash`에는 g key 자체가 없어서 `hash["g"]`가 `undefined`인데, line 58의 `!hash[target]`이 `undefined`도 0과 똑같이 걸러 주기 때문에 문제없이 건너뜁니다. 개수를 `hash[target] === 0`으로 비교했다면 g를 건너뛰지 못하고 `NaN`이 섞였을 겁니다.
- program에 r이 없는 경우(`gyb` 같은 입력)도 확인했습니다. robot 위치(`loc`)와 지금 보고 있는 색(`currIdx`)을 나눠 둔 덕분에 r을 건너뛰어도 첫 이동 거리가 맞게 계산됩니다.
- line 64의 `gap`은 `loc === currIdx`일 때 `len`이 나와서, 처음 r에서 r로 가는 경우(거리 6)도 맞습니다.

## 복잡도

program 길이를 n(실제 입력 1057), 색의 수를 6이라고 하면 두 part 모두 시간 복잡도 O(n), 공간 복잡도 O(1)입니다. Part 2는 개수를 세는 데 O(n)이 들고, 그 뒤 loop는 6번만 돕니다. 더 줄일 여지는 없습니다.

## 코드 개선

모두 동작에는 영향이 없는 내용입니다.

- **거리 계산이 두 번 반복됩니다.** Part 1의 line 25-31과 Part 2의 line 64가 "from에서 to 색까지의 거리"라는 같은 계산입니다. 함수 하나로 빼면 두 part가 같은 식을 쓴다는 게 드러나고, 한쪽만 고치는 실수도 막을 수 있습니다.
- **분기 없이 `%` 한 줄로 쓸 수 있습니다.** `((to - from - 1 + len) % len) + 1`이면 같은 색일 때 `len`, 바로 다음 색일 때 1이 나와서 `if / else`가 필요 없습니다. 끝의 `- 1`과 `+ 1`은 결과를 0..5가 아니라 1..6 범위로 옮기기 위한 것입니다.
- **`currIdx` 갱신이 두 곳에 있습니다.** line 59와 line 70이 같은 코드입니다. `continue` 대신 `if (hash[target]) { ... }`로 감싸거나, loop 변수 k에서 바로 `(len - k) % len`을 계산하면 한 곳으로 모입니다.
- **개수 세기는 한 줄로 쓸 수 있습니다.** line 43-47은 `hash[step] = (hash[step] ?? 0) + 1`과 같습니다. 이름도 `hash`보다 `counts`처럼 무엇을 담는지가 드러나는 편이 읽기 쉽습니다.
- line 10-13의 주석은 풀면서 남긴 메모라서, 정리할 때 지워도 됩니다.

## 다른 사람 풀이

검토 시점에는 2026 Day 2 Solution Megathread가 검색되지 않아 참고하지 못했습니다. 이 유형은 원형 거리를 `%`로 한 줄에 계산하고, Part 2는 `Counter` 같은 빈도표를 만든 뒤 cycle을 거꾸로 도는 방식이 가장 흔할 것으로 보입니다. 순서가 정해져 있으니 `"rvbgyo"`처럼 도는 순서를 문자열로 적어 두고 앞에서부터 도는 풀이도 많이 나올 만합니다.

## 모범답안

```ts
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2] ?? "input.txt";
const input = readFileSync(join(import.meta.dirname, file), "utf8").trimEnd();

const COLORS = "roygbv";
const N = COLORS.length;

// from에서 to 색의 다음 waypoint까지의 거리 (같은 색이면 N)
const dist = (from: number, to: number) => ((to - from - 1 + N) % N) + 1;

function part1(input: string): number {
  let pos = 0;
  let total = 0;
  for (const c of input) {
    const next = COLORS.indexOf(c);
    total += dist(pos, next);
    pos = next;
  }
  return total;
}

function part2(input: string): number {
  const counts = new Array<number>(N).fill(0);
  for (const c of input) counts[COLORS.indexOf(c)]++;

  // 가장 먼 색은 항상 "현재 색 자신, 그다음 cycle에서 바로 앞 색" 순서이므로
  // r에서 출발해 cycle을 거꾸로 한 바퀴 돌면 된다.
  let pos = 0;
  let total = 0;
  for (let k = 0; k < N; k++) {
    const color = (N - k) % N; // 0, 5, 4, 3, 2, 1
    if (counts[color] === 0) continue;
    total += dist(pos, color) + N * (counts[color] - 1);
    pos = color;
  }
  return total;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
```

색별 개수를 index로 다루는 배열에 미리 0으로 채워 두었기 때문에, 입력에 없는 색도 `=== 0` 비교로 안전하게 건너뜁니다. 실제 입력과 지문의 예시 8개로 실행해 기존 풀이와 같은 답이 나오는 것을 확인했습니다.
