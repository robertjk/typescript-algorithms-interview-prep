import { describe, expect, test } from "bun:test";
import { searchRange } from "./08-search-range";

describe("searchRange", () => {
  test.each([
    [[5, 7, 7, 8, 8, 10], 8, [3, 4]],
    [[5, 7, 7, 8, 8, 10], 6, [-1, -1]],
    [[2, 2, 2], 2, [0, 2]],
    [[3], 3, [0, 0]], // match at index 0
    [[1, 2, 2], 2, [1, 2]], // match at the end
    [[1], 5, [-1, -1]],
    [[], 1, [-1, -1]],
  ])("%j, target %d → %j", (nums, target, expected) => {
    expect<number[]>(searchRange(nums, target)).toEqual(expected);
  });

  test("runs in O(log n)", () => {
    // Counts how many elements the function reads: O(log n) on 100,000 items is about 34
    let reads = 0;
    const duplicates = new Proxy(new Array<number>(100_000).fill(2), {
      get(array, property, receiver) {
        if (typeof property === "string" && /^\d+$/.test(property)) {
          reads++;
        }

        return Reflect.get(array, property, receiver);
      },
    });
    expect(searchRange(duplicates, 2)).toEqual([0, 99_999]);
    expect(reads).toBeLessThanOrEqual(100);
  });
});
