// 2 ★ Input: [traderId, score] pairs, unordered. Return [traderId, average of their best five
//   scores, rounded down], sorted by traderId ascending. A trader with fewer than five scores is
//   averaged over what they have.
//
// Solution complexity: O(n * log n)
export function topFiveAverages(
  scores: readonly [id: number, score: number][],
): [number, number][] {
  const tradersFiveBest = new Map<number, number[]>();

  for (const [traderId, score] of scores) {
    const fiveBest = tradersFiveBest.get(traderId);
    if (!fiveBest) {
      tradersFiveBest.set(traderId, [score]);
    } else {
      fiveBest.push(score);
      fiveBest.sort((score1, score2) => score1 - score2);
      if (fiveBest.length > 5) {
        fiveBest.shift();
      }
    }
  }

  const tradersAverage: [number, number][] = [...tradersFiveBest].map(
    ([traderId, fiveBest]) => {
      const sum = fiveBest.reduce(
        (sumSoFar: number, score: number) => sumSoFar + score,
        0,
      );
      const average = sum / fiveBest.length;
      return [traderId, Math.floor(average)];
    },
  );
  return tradersAverage.sort(
    ([traderId1], [traderId2]) => traderId1 - traderId2,
  );
}
