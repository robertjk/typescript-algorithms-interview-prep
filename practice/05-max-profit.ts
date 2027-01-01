// 5 ★ One buy, then one later sell. Return the maximum profit, 0 if none is possible.
//   [7,1,5,3,6,4] → 5
//
// Solution complexity: O(n)
export function maxProfit(prices: readonly number[]): number {
  let lowestPrice = Infinity;
  let maxProfitSoFar = 0;

  for (const price of prices) {
    if (price < lowestPrice) {
      lowestPrice = price;
    } else {
      const profit = price - lowestPrice;
      if (profit > maxProfitSoFar) {
        maxProfitSoFar = profit;
      }
    }
  }

  return maxProfitSoFar;
}
