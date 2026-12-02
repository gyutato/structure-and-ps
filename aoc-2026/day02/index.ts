// 실행: node index.ts [입력 파일, 기본값 input.txt]
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2] ?? "input.txt";
const input = readFileSync(join(import.meta.dirname, file), "utf8").trimEnd();
const waypoints = "roygbv".split("")
const len = waypoints.length

// robot은 일직선으로 이동한다 (waypoints 순서)
// 한 번 이동 시 거리? 
// 거리 = 절댓값이므로 그냥 startIdx - targetIdx 후 절댓값... 이 아니네
// 순환점을 지나는 경우 (b >> r) 은 어떻게?

function part1(input: string): number | string {
  let distance = 0
  // 시작지점은 r
  let startIdx = 0
  let lastIdx: number;

  for (const letter of input) {
    lastIdx = waypoints.indexOf(letter);

    // 만약 start < last: 단순 직선거리 계산
    if (startIdx < lastIdx) {
      distance += (lastIdx - startIdx)

      // 그 외: 자신의 남은 거리 + 목적지의 거리
    } else {
      distance += (len - startIdx + lastIdx)
    }

    // 시작지점 업데이트
    startIdx = lastIdx;
  }
  return distance;
}

function part2(input: string): number | string {
  // 프로그램을 재배열해도 되므로, 프로그램 상 각 point의 개수를 센다.
  const hash: Record<string, number> = {};
  for (const step of input) {
    if (!hash[step]) {
      hash[step] = 0;
    }

    hash[step]++;
  }

  // 로봇의 현재 색상
  let loc = 0;
  let currIdx = 0;
  let distance = 0;

  // 현재 색을 다 쓰고, 다음 색으로 넘어간다
  for (let k = 0; k < len; k++) {
    const target = waypoints[currIdx];
    if (!hash[target]) {
      currIdx = (currIdx - 1 + len) % len
      continue;
    }

    // 로봇이 해당 색상 위치까지 도달할 거리를 더함
    const gap = (loc < currIdx) ? (currIdx - loc) : (len - loc + currIdx);
    distance += gap;
    // 로봇이 이동한 최초 1개 제외한 개수만큼 len을 곱함
    distance += len * (hash[target] - 1)
    // idx 업데이트
    loc = currIdx;
    currIdx = (currIdx - 1 + len) % len;
  }

  return distance;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
