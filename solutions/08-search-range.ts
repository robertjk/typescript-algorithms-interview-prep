// 8 ★ Sorted array with duplicates. Return [first, last] index of target, or [-1, -1]. O(log n).
//   ([5,7,7,8,8,10], 8) → [3,4]
export function searchRange(
  sorted: readonly number[],
  target: number,
): [number, number] {
  // O(log n) time, O(1) space.
  // Say: "lowerBound = first index whose value is >= x; the end is lowerBound of the next integer, minus 1."
  // That trick assumes integers. For floats, write an upperBound that uses <= instead.
  const lowerBound = (x: number): number => {
    let lo = 0;
    let hi = sorted.length; // exclusive

    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);

      if (sorted[mid] < x) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }

    return lo;
  };

  const first = lowerBound(target);

  if (sorted[first] !== target) {
    return [-1, -1];
  }

  return [first, lowerBound(target + 1) - 1];
}
