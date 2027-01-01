import { describe, expect, test } from "bun:test";
import { MinHeap, topK } from "./13-top-k";

describe("MinHeap", () => {
  test("pops in ascending order", () => {
    const heap = new MinHeap<number>((a, b) => a - b);
    const input = [5, 3, 8, 1, 9, 2, 7, 1];
    input.forEach((n) => heap.push(n));
    expect(heap.size).toBe(8);
    expect(input.map(() => heap.pop())).toEqual([1, 1, 2, 3, 5, 7, 8, 9]);
    expect(heap.size).toBe(0);
  });

  test("pop on an empty heap", () => {
    expect(new MinHeap<number>((a, b) => a - b).pop()).toBeUndefined();
  });
});

describe("topK", () => {
  test("strings", () => {
    expect(topK(["x", "y", "x", "z", "y", "x"], 2)).toEqual(["x", "y"]);
  });

  test("numbers", () => {
    expect(topK([4, 5, 7, 9, 5, 7, 4, 4, 5, 4, 1], 3)).toEqual([4, 5, 7]);
  });

  test("fewer distinct values than k", () => {
    expect(topK([4, 4, 4, 4], 3)).toEqual([4]);
  });
});
