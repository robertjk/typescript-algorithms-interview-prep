import { describe, expect, test } from "bun:test";
import { countIslands } from "./11-count-islands";

describe("countIslands", () => {
  test("mixed grid", () => {
    expect(
      countIslands([
        [1, 1, 0, 0],
        [1, 0, 0, 1],
        [0, 0, 1, 1],
        [1, 0, 0, 0],
      ]),
    ).toBe(3);
  });

  test("diagonals don't connect", () => {
    expect(
      countIslands([
        [1, 0],
        [0, 1],
      ]),
    ).toBe(2);
  });

  test("one row", () => {
    expect(countIslands([[1, 0, 1, 1]])).toBe(2);
  });

  test("one column", () => {
    expect(countIslands([[1], [0], [1]])).toBe(2);
  });

  test("ring", () => {
    expect(
      countIslands([
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1],
      ]),
    ).toBe(1);
  });

  test("only water", () => {
    expect(countIslands([[0, 0]])).toBe(0);
  });

  test("empty grid", () => {
    expect(countIslands([])).toBe(0);
  });

  test("large grid", () => {
    expect(
      countIslands(
        Array.from({ length: 300 }, () => new Array<1>(300).fill(1)),
      ),
    ).toBe(1);
  });
});
