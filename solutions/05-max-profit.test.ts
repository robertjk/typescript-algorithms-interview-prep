import { describe, expect, test } from "bun:test";
import { maxProfit } from "./05-max-profit";

describe("maxProfit", () => {
  test.each([
    [[7, 1, 5, 3, 6, 4], 5],
    [[5, 4, 3], 0],
    [[], 0],
    [[4], 0], // single price
    [[3, 9, 1, 4], 6], // lowest price comes after the best trade
  ])("%j → %d", (prices, expected) => {
    expect(maxProfit(prices)).toBe(expected);
  });
});
