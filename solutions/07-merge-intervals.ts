// 7 ★ Merge overlapping intervals; touching ones merge too. Don't mutate the input.
//   [[1,3],[8,10],[2,6],[10,12]] → [[1,6],[8,12]]
export function mergeIntervals(
  intervals: readonly (readonly [number, number])[],
): [number, number][] {
  // O(n log n) for the sort, O(n) space.
  // Trap: a contained interval ([1,10],[2,3]) needs Math.max on the end, not plain assignment.
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];

  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];

    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}
