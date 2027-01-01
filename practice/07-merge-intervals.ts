// 7 ★ Merge overlapping intervals; touching ones merge too. Don't mutate the input.
//   [[1,3],[8,10],[2,6],[10,12]] → [[1,6],[8,12]]

// Solution complexity: O(n * log n)

export function mergeIntervals(
  intervals: readonly (readonly [number, number])[],
): [number, number][] {
  const merged: [number, number][] = [];

  const intervalSorted = intervals.toSorted(
    ([start1], [start2]) => start1 - start2,
  );

  for (const current of intervalSorted) {
    const last = merged.at(-1);
    const doesOverlap = last && doIntervalsOverlap(current, last);
    if (doesOverlap) {
      extendInterval(last, current);
    } else {
      merged.push([...current]);
    }
  }

  return merged;
}

export function doIntervalsOverlap(
  interval1: readonly [number, number],
  interval2: [number, number],
): boolean {
  const [interval1Start, interval1End] = interval1;
  const [interval2Start, interval2End] = interval2;
  return (
    (interval1Start <= interval2Start && interval2Start <= interval1End) ||
    (interval2Start <= interval1Start && interval1Start <= interval2End)
  );
}

export function extendInterval(
  target: [number, number],
  extendBy: readonly [number, number],
) {
  target[0] = Math.min(target[0], extendBy[0]);
  target[1] = Math.max(target[1], extendBy[1]);
}
