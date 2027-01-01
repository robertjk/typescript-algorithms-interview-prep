import { describe, expect, test } from "bun:test";
import { mapLimit } from "./17-map-limit";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("mapLimit", () => {
  test("limits concurrency, keeps order, and does not block on slow items", async () => {
    let active = 0;
    let peak = 0;
    const started = Date.now();
    const result = await mapLimit([100, 20, 20, 20, 20], 2, async (ms) => {
      peak = Math.max(peak, ++active);
      await sleep(ms);
      active--;
      return ms * 2;
    });
    expect(result).toEqual([200, 40, 40, 40, 40]);
    expect(peak).toBe(2);
    expect(Date.now() - started).toBeLessThan(135);
  });

  test("empty input", async () => {
    expect(await mapLimit([], 3, async (x) => x)).toEqual([]);
  });

  test("rejects as soon as one call rejects", async () => {
    await expect(
      mapLimit([1, 2], 2, async () => {
        throw new Error("boom");
      }),
    ).rejects.toThrow("boom");
  });
});
