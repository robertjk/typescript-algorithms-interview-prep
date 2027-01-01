import { describe, expect, test } from "bun:test";
import { compress } from "./04-compress";

describe("compress", () => {
  test.each([
    ["aaabccd", "a3bc2d"],
    ["abc", "abc"], // no runs
    ["", ""],
    ["zzzzzzzzzzzz", "z12"],
  ])("%j → %j", (input, expected) => {
    expect(compress(input)).toBe(expected);
  });
});
