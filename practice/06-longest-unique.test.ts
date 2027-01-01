import { describe, expect, test } from "bun:test";
import { longestUnique } from "./06-longest-unique";

describe("longestUnique", () => {
  test.each([
    ["abcabcbb", 3],
    ["abba", 2],
    ["pwwkew", 3],
    ["dvdf", 3],
    ["bbbb", 1],
    ["", 0],
  ])("%j → %d", (input, expected) => {
    expect(longestUnique(input)).toBe(expected);
  });
});
