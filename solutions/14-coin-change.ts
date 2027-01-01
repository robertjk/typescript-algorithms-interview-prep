// 14 ★ Fewest coins that sum to amount, unlimited supply of each coin; -1 if impossible.
//   ([1,5,10,25], 63) → 6      ([1,3,4], 6) → 2   (greedy gives 3 here)
export function coinChange(coins: readonly number[], amount: number): number {
  // Dynamic programming. fewest[a] = 1 + min over coins of fewest[a - coin].
  // O(amount · coins) time, O(amount) space.
  // Say the recurrence BEFORE coding it, and show why greedy fails: [1,3,4] for 6.
  const fewest = new Array<number>(amount + 1).fill(Infinity);
  fewest[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) {
        fewest[a] = Math.min(fewest[a], fewest[a - coin] + 1);
      }
    }
  }

  return fewest[amount] === Infinity ? -1 : fewest[amount];
}
