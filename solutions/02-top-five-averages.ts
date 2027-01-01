import { groupBy } from "./01-group-by";

// 2 ★ Input: [traderId, score] pairs, unordered. Return [traderId, average of their best five
//   scores, rounded down], sorted by traderId ascending. A trader with fewer than five scores is
//   averaged over what they have.
export function topFiveAverages(
  scores: readonly [id: number, score: number][],
): [number, number][] {
  // O(n log n) time, O(n) space.
  // Follow-up: "n is huge, few traders?" → keep a size-5 min-heap per trader: O(n log 5) = O(n).
  const byId = groupBy(scores, ([id]) => id);

  return [...byId]
    .map(([id, rows]): [number, number] => {
      const best = rows
        .map(([, s]) => s)
        .sort((a, b) => b - a)
        .slice(0, 5);

      return [
        id,
        Math.floor(best.reduce((sum, s) => sum + s, 0) / best.length),
      ];
    })
    .sort(([a], [b]) => a - b);
}
