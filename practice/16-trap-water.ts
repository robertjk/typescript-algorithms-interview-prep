// 16  Bars of width 1 with the given heights. How much rain water stays between them?
//   [0,1,0,2,1,0,1,3,2,1,2,1] → 6
//
// Time complexity: O(n)
// Space complexity: O(n)
export function trapWater(heights: readonly number[]): number {
  const [maxOnLeft, maxOnRight] = findMaxes(heights);

  let waterAmount = 0;
  heights.forEach((height, idx) => {
    const waterHeight = Math.min(maxOnLeft[idx], maxOnRight[idx]);
    waterAmount += Math.max(0, waterHeight - height);
  });

  return waterAmount;
}

function findMaxes(heights: readonly number[]): [number[], number[]] {
  const maxOnLeft = new Array<number>(heights.length);
  let leftMaxSoFar = 0;
  for (let idx = 0; idx < heights.length; idx += 1) {
    maxOnLeft[idx] = leftMaxSoFar;
    leftMaxSoFar = Math.max(leftMaxSoFar, heights[idx]);
  }

  const maxOnRight = new Array<number>(heights.length);
  let rightMaxSoFar = 0;
  for (let idx = heights.length - 1; idx >= 0; idx -= 1) {
    maxOnRight[idx] = rightMaxSoFar;
    rightMaxSoFar = Math.max(rightMaxSoFar, heights[idx]);
  }

  return [maxOnLeft, maxOnRight];
}
