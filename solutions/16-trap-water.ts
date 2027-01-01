// 16  Bars of width 1 with the given heights. How much rain water stays between them?
//   [0,1,0,2,1,0,1,3,2,1,2,1] → 6
export function trapWater(heights: readonly number[]): number {
  // Water above i = min(highest to the left, highest to the right) - height[i].
  // Step 1: precompute both maxima: O(n) time, O(n) space. Step 2: two pointers: O(1) space.
  // Why it works: the side with the lower max is the one that limits the water, whatever lies between.
  let left = 0;
  let right = heights.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (heights[left] < heights[right]) {
      leftMax = Math.max(leftMax, heights[left]);
      water += leftMax - heights[left++];
    } else {
      rightMax = Math.max(rightMax, heights[right]);
      water += rightMax - heights[right--];
    }
  }

  return water;
}
