// 8 ★ Sorted array with duplicates. Return [first, last] index of target, or [-1, -1]. O(log n).
//   ([5,7,7,8,8,10], 8) → [3,4]
//
// Solution complexity: O(log n)
export function searchRange(
  sorted: readonly number[],
  target: number,
): [number, number] {
  let targetStart = -1;
  let targetEnd = -1;

  let lookupStart = 0;
  let lookupEnd = sorted.length - 1;
  while (lookupStart <= lookupEnd) {
    const lookupMiddleIdx = Math.floor((lookupStart + lookupEnd) / 2);
    const lookupMiddleValue = sorted[lookupMiddleIdx];
    if (lookupMiddleValue < target) {
      lookupStart = lookupMiddleIdx + 1;
    } else if (lookupMiddleValue > target) {
      lookupEnd = lookupMiddleIdx - 1;
    } else {
      if (lookupMiddleIdx === 0 || sorted[lookupMiddleIdx - 1] !== target) {
        targetStart = lookupMiddleIdx;
        break;
      } else {
        lookupEnd = lookupMiddleIdx - 1;
      }
    }
  }

  if (targetStart !== -1) {
    let lookupStart = targetStart;
    let lookupEnd = sorted.length - 1;
    while (lookupStart <= lookupEnd) {
      const lookupMiddleIdx = Math.floor((lookupStart + lookupEnd) / 2);
      const lookupMiddleValue = sorted[lookupMiddleIdx];
      if (lookupMiddleValue < target) {
        lookupStart = lookupMiddleIdx + 1;
      } else if (lookupMiddleValue > target) {
        lookupEnd = lookupMiddleIdx - 1;
      } else {
        if (
          lookupMiddleIdx === sorted.length - 1 ||
          sorted[lookupMiddleIdx + 1] !== target
        ) {
          targetEnd = lookupMiddleIdx;
          break;
        } else {
          lookupStart = lookupMiddleIdx + 1;
        }
      }
    }
  }

  return [targetStart, targetEnd];
}
