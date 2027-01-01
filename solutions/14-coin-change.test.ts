import { describe, expect, test } from "bun:test";
import { coinChange } from "./14-coin-change";

describe("coinChange", () => {
  test.each([
    [[1, 5, 10, 25], 63, 6],
    [[1, 3, 4], 6, 2], // greedy fails here
    [[2], 3, -1],
    [[1], 0, 0],
  ])("coins %j, amount %d → %d", (coins, amount, expected) => {
    expect(coinChange(coins, amount)).toBe(expected);
  });
});
