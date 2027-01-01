import { describe, expect, test } from "bun:test";
import { mergeIntervals } from "./07-merge-intervals";

describe("mergeIntervals", () => {
  test("merges overlapping intervals", () => {
    expect(
      mergeIntervals([
        [1, 3],
        [8, 10],
        [2, 6],
        [10, 12],
      ]),
    ).toEqual([
      [1, 6],
      [8, 12],
    ]);
  });

  test("does not mutate the input", () => {
    const input: [number, number][] = [
      [1, 3],
      [8, 10],
      [2, 6],
      [10, 12],
    ];
    const before = structuredClone(input);
    mergeIntervals(input);
    expect(input).toEqual(before);
  });

  test("contained interval", () => {
    expect(
      mergeIntervals([
        [1, 10],
        [2, 3],
      ]),
    ).toEqual([[1, 10]]);
  });

  test("sorts numerically, not as strings", () => {
    expect(
      mergeIntervals([
        [10, 11],
        [9, 9],
        [1, 2],
      ]),
    ).toEqual([
      [1, 2],
      [9, 9],
      [10, 11],
    ]);
  });

  test("touching intervals merge", () => {
    expect(
      mergeIntervals([
        [1, 2],
        [2, 3],
      ]),
    ).toEqual([[1, 3]]);
  });

  test("single interval", () => {
    expect(mergeIntervals([[5, 7]])).toEqual([[5, 7]]);
  });

  test("empty input", () => {
    expect(mergeIntervals([])).toEqual([]);
  });

  test("a later interval bridges earlier ones", () => {
    expect(
      mergeIntervals([
        [1, 2],
        [5, 6],
        [2, 5],
      ]),
    ).toEqual([[1, 6]]);
  });
});
