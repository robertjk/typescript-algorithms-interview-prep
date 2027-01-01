import { describe, expect, test } from "bun:test";
import { topFiveAverages } from "./02-top-five-averages";

describe("topFiveAverages", () => {
  test("averages the top five scores per student", () => {
    expect(
      topFiveAverages([
        [10, 100],
        [2, 91],
        [2, 92],
        [10, 50],
        [2, 60],
        [2, 65],
        [2, 87],
        [2, 100],
      ]),
    ).toEqual([
      [2, 87],
      [10, 75],
    ]);
  });

  test("sorts numerically, not as strings", () => {
    expect(
      topFiveAverages([
        [1, 100],
        [1, 9],
        [1, 10],
        [1, 8],
        [1, 7],
        [1, 200],
      ]),
    ).toEqual([[1, 65]]);
  });

  test("single score", () => {
    expect(topFiveAverages([[3, 5]])).toEqual([[3, 5]]);
  });

  test("empty input", () => {
    expect(topFiveAverages([])).toEqual([]);
  });
});
