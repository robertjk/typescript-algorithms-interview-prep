import { describe, expect, test } from "bun:test";
import { trapWater } from "./16-trap-water";

describe("trapWater", () => {
  test.each([
    [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], 6],
    [[4, 2, 0, 3, 2, 5], 9],
    [[1, 2, 3], 0],
    [[], 0],
    [[0, 10, 10, 10, 10, 10, 0], 0],
  ])("%j → %d", (heights, expected) => {
    expect(trapWater(heights)).toBe(expected);
  });
});
