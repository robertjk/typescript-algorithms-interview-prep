import { describe, expect, test } from "bun:test";
import { firstUniqueIndex } from "./03-first-unique-index";

describe("firstUniqueIndex", () => {
  test.each([
    ["swiss", 1],
    ["aabbc", 4], // unique at the end
    ["abcab", 2],
    ["aabb", -1],
    ["", -1],
  ])("%j → %d", (input, expected) => {
    expect(firstUniqueIndex(input)).toBe(expected);
  });
});
