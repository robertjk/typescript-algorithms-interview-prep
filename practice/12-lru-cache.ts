// 12 ★ LRU cache: get and set in O(1). Reading or overwriting a key makes it most recent.
//   When over capacity, evict the least recently used key. capacity >= 1.
export class LRUCache<K, V> {
  private cache: Map<K, V>;

  constructor(private readonly capacity: number) {
    this.cache = new Map();
  }

  // Solution complexity: O(1)
  get(key: K): V | undefined {
    let value;
    if (this.cache.has(key)) {
      // It is never undefined because we just checked that it exists
      value = this.cache.get(key)!;
      this.cache.delete(key);
      this.cache.set(key, value);
    }
    return value;
  }

  // Solution complexity: O(1)
  set(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    this.cache.set(key, value);
    if (this.cache.size > this.capacity) {
      const firstKey = this.cache.keys().next().value!;
      this.cache.delete(firstKey);
    }
  }
}
