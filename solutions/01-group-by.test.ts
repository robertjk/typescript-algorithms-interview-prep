import { describe, expect, test } from "bun:test";
import { groupBy } from "./01-group-by";

describe("groupBy", () => {
  test("groups by key and keeps order inside groups", () => {
    expect(
      groupBy<number, string>([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even")),
    ).toEqual(
      new Map([
        ["odd", [1, 3]],
        ["even", [2, 4]],
      ]),
    );
  });

  test("empty input", () => {
    expect(groupBy([] as number[], (n) => n)).toEqual(new Map());
  });

  test("prototype-like keys are ordinary keys", () => {
    expect(groupBy(["constructor", "x"], (s) => s).size).toBe(2);
  });

  test("falsy key 0", () => {
    expect(groupBy([0, 1, 2], (n) => n % 2)).toEqual(
      new Map([
        [0, [0, 2]],
        [1, [1]],
      ]),
    );
  });
});
