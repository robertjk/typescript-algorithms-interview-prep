// 14 ★ Fewest coins that sum to amount, unlimited supply of each coin; -1 if
// impossible.
//
//   ([1,5,10,25], 63) → 6
//   ([1,3,4], 6) → 2   (greedy gives 3 here)
export function coinChange(coins: readonly number[], amount: number): number {
  return coinChangeBottomUp(coins, amount);
}

function coinChangeTopDown(coins: readonly number[], amount: number): number {
  // Sorting keeps the recursion shallower
  const coinsSorted = coins.toSorted((coin1, coin2) => coin2 - coin1);
  const solutionCache = new Map<number, number>();

  function _coinChange(remainingAmount: number): number {
    const cachedSolution = solutionCache.get(remainingAmount);
    if (cachedSolution !== undefined) {
      return cachedSolution;
    }

    if (remainingAmount === 0) {
      return 0;
    }

    let bestSolution = Infinity;
    for (const coin of coinsSorted) {
      if (coin <= remainingAmount) {
        const solution = _coinChange(remainingAmount - coin) + 1;
        bestSolution = Math.min(solution, bestSolution);
      }
    }
    solutionCache.set(remainingAmount, bestSolution);

    return bestSolution;
  }

  const result = _coinChange(amount);
  return result !== Infinity ? result : -1;
}

function coinChangeBottomUp(coins: readonly number[], amount: number): number {
  const solutions = new Array<number>(amount + 1).fill(Infinity);

  solutions[0] = 0;
  for (let currentAmount = 0; currentAmount <= amount; currentAmount += 1) {
    if (solutions[currentAmount] !== Infinity) {
      for (const coin of coins) {
        if (currentAmount + coin <= amount) {
          solutions[currentAmount + coin] = Math.min(
            solutions[currentAmount + coin],
            solutions[currentAmount] + 1,
          );
        }
      }
    }
  }

  return solutions[amount] !== Infinity ? solutions[amount] : -1;
}
