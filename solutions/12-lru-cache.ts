// 12 ★ LRU cache: get and set in O(1). Reading or overwriting a key makes it most recent.
//   When over capacity, evict the least recently used key. capacity >= 1.
export class LRUCache<K, V> {
  private readonly entries = new Map<K, V>();

  constructor(private readonly capacity: number) {}

  get(key: K): V | undefined {
    // Map iterates in insertion order, so delete + set moves a key to the "newest" end.
    // `has`, not a truthiness check: stored values may be 0, "" or undefined.
    if (!this.entries.has(key)) {
      return undefined;
    }

    const value = this.entries.get(key) as V;
    this.entries.delete(key);
    this.entries.set(key, value);

    return value;
  }

  set(key: K, value: V): void {
    // Likely follow-up: "now without relying on Map order" → Map key→node + doubly linked list
    // with sentinel head/tail. Write that version once by hand tonight.
    this.entries.delete(key);
    this.entries.set(key, value);

    if (this.entries.size > this.capacity) {
      this.entries.delete(this.entries.keys().next().value as K);
    }
  }
}
