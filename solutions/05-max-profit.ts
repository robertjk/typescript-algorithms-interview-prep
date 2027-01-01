// 5 ★ One buy, then one later sell. Return the maximum profit, 0 if none is possible.
//   [7,1,5,3,6,4] → 5
export function maxProfit(prices: readonly number[]): number {
  // O(n) time, O(1) space. Brute force is every pair: O(n²).
  // Follow-up: "unlimited trades" → sum every positive day-to-day difference.
  let lowest = Infinity;
  let best = 0;

  for (const price of prices) {
    lowest = Math.min(lowest, price);
    best = Math.max(best, price - lowest);
  }

  return best;
}
