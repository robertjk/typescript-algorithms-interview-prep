import { describe, expect, test } from "bun:test";
import { jobOrder } from "./15-job-order";

describe("jobOrder", () => {
  test("simple chain", () => {
    expect(
      jobOrder(
        ["a", "b", "c"],
        [
          ["a", "b"],
          ["b", "c"],
        ],
      ),
    ).toEqual(["c", "b", "a"]);
  });

  test("every dependency comes before its job", () => {
    const deps: [string, string][] = [
      ["d", "b"],
      ["d", "c"],
      ["b", "a"],
      ["c", "a"],
    ];
    const order = jobOrder(["d", "c", "b", "a"], deps)!;
    expect(order).toHaveLength(4);
    for (const [job, dep] of deps) {
      expect(order.indexOf(dep)).toBeLessThan(order.indexOf(job));
    }
  });

  test("cycle", () => {
    expect(
      jobOrder(
        ["a", "b"],
        [
          ["a", "b"],
          ["b", "a"],
        ],
      ),
    ).toBeNull();
  });

  test("no jobs", () => {
    expect(jobOrder([], [])).toEqual([]);
  });
});
