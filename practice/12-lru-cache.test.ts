import { describe, expect, test } from "bun:test";
import { LRUCache } from "./12-lru-cache";

describe("LRUCache", () => {
  test("evicts the least recently used key", () => {
    const cache = new LRUCache<string, number>(2);
    cache.set("a", 0);
    cache.set("b", 2);
    expect(cache.get("a")).toBe(0);
    cache.set("c", 3);
    expect(cache.get("b")).toBeUndefined(); // b was evicted
    expect(cache.get("a")).toBe(0); // a was read, so it stays
  });

  test("overwriting a key makes it most recent", () => {
    const cache = new LRUCache<string, number>(2);
    cache.set("a", 0);
    cache.set("c", 3);
    cache.set("c", 33);
    cache.set("d", 4);
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("c")).toBe(33);
  });

  test("reading a stored undefined makes it recent", () => {
    const cache = new LRUCache<string, number | undefined>(2);
    cache.set("a", undefined);
    cache.set("b", 1);
    cache.get("a");
    cache.set("c", 2);
    expect(cache.get("b")).toBeUndefined();
  });

  test("capacity 1", () => {
    const cache = new LRUCache<string, number>(1);
    cache.set("a", 1);
    cache.set("b", 2);
    expect([cache.get("a"), cache.get("b")]).toEqual([undefined, 2]);
  });
});
