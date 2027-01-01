// 13 ★ The k most frequent items, most frequent first. Assume no ties matter.
//   Write it with sorting first, then implement MinHeap and use it. JS has no built-in heap,
//   so being able to produce one quickly is worth real points.
// Time complexity: O(n * log k)
// Space complexity: O(n + k)

export class MinHeap<T> {
  private readonly heap: T[] = [];

  constructor(private readonly compare: (a: T, b: T) => number) {}

  // Time complexity: O(1)
  get size(): number {
    return this.heap.length;
  }

  // Time complexity: O(log n)
  push(item: T): void {
    this.heap.push(item);

    let insertedIdx = this.size - 1;
    while (insertedIdx > 0) {
      const parentIdx = Math.floor((insertedIdx - 1) / 2);
      const inserted = this.heap[insertedIdx];
      const parent = this.heap[parentIdx];
      if (this.compare(inserted, parent) < 0) {
        this.heap[parentIdx] = inserted;
        this.heap[insertedIdx] = parent;
        insertedIdx = parentIdx;
      } else {
        break;
      }
    }
  }

  // Time complexity: O(log n)
  pop(): T | undefined {
    const firstElement = this.heap[0];
    const lastElement = this.heap.pop();

    if (this.size > 0) {
      this.heap[0] = lastElement!;

      let currentIdx = 0;
      while (true) {
        const currentValue = this.heap[currentIdx];

        const childLeftIdx = currentIdx * 2 + 1;
        const childRightIdx = currentIdx * 2 + 2;
        // currentValue used as empty value, which will exclude that child
        const childLeftValue =
          childLeftIdx < this.size ? this.heap[childLeftIdx] : currentValue;
        const childRightValue =
          childRightIdx < this.size ? this.heap[childRightIdx] : currentValue;

        if (
          this.compare(currentValue, childLeftValue) <= 0 &&
          this.compare(currentValue, childRightValue) <= 0
        ) {
          break;
        } else {
          const [smallerChildIdx, smallerChildValue] =
            this.compare(childLeftValue, childRightValue) <= 0
              ? [childLeftIdx, childLeftValue]
              : [childRightIdx, childRightValue];
          this.heap[currentIdx] = smallerChildValue;
          this.heap[smallerChildIdx] = currentValue;
          currentIdx = smallerChildIdx;
        }
      }
    }

    return firstElement;
  }
}

export function topK<T>(items: readonly T[], k: number): T[] {
  const itemCounts = new Map<T, number>();
  for (const item of items) {
    const itemCount = itemCounts.get(item) ?? 0;
    itemCounts.set(item, itemCount + 1);
  }

  const minHeap = new MinHeap<[T, number]>(
    ([, count1], [, count2]) => count1 - count2,
  );
  for (const [item, count] of itemCounts) {
    minHeap.push([item, count]);
    if (minHeap.size > k) {
      minHeap.pop();
    }
  }

  const kMostFrequent = [];
  while (minHeap.size > 0) {
    const [item] = minHeap.pop()!;
    kMostFrequent.push(item);
  }

  return kMostFrequent.toReversed();
}
