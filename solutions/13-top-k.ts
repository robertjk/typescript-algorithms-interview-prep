// 13 ★ The k most frequent items, most frequent first. Assume no ties matter.
//   Write it with sorting first, then implement MinHeap and use it. JS has no built-in heap,
//   so being able to produce one quickly is worth real points.
export class MinHeap<T> {
  private readonly items: T[] = [];

  constructor(private readonly compare: (a: T, b: T) => number) {}

  get size(): number {
    return this.items.length;
  }

  push(item: T): void {
    // O(log n): append, then bubble up.
    const a = this.items;
    a.push(item);
    let i = a.length - 1;

    while (i > 0) {
      const parent = (i - 1) >> 1;

      if (this.compare(a[parent], a[i]) <= 0) {
        break;
      }

      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
  }

  pop(): T | undefined {
    // O(log n): move the last item to the root, then sink it below its smaller child.
    const a = this.items;

    if (a.length <= 1) {
      return a.pop();
    }

    const top = a[0];
    a[0] = a.pop()!;
    let i = 0;

    while (true) {
      const left = 2 * i + 1;
      const right = left + 1;
      let smallest = i;

      if (left < a.length && this.compare(a[left], a[smallest]) < 0) {
        smallest = left;
      }

      if (right < a.length && this.compare(a[right], a[smallest]) < 0) {
        smallest = right;
      }

      if (smallest === i) {
        return top;
      }

      [a[smallest], a[i]] = [a[i], a[smallest]];
      i = smallest;
    }
  }
}

export function topK<T>(items: readonly T[], k: number): T[] {
  // O(n log k) time with the heap, against O(n log n) for sorting. O(distinct) space.
  // Say: "a MIN-heap of size k: the root is the weakest candidate, so it's the one to evict."
  const counts = new Map<T, number>();

  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  const heap = new MinHeap<[T, number]>((a, b) => a[1] - b[1]);

  for (const entry of counts) {
    heap.push(entry);

    if (heap.size > k) {
      heap.pop();
    }
  }

  const result: T[] = [];

  while (heap.size > 0) {
    result.push(heap.pop()![0]);
  }

  return result.reverse();
}
