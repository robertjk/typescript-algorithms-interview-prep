// 3 ★ Index of the first character that occurs exactly once, or -1.
//   "swiss" → 1
//
// Solution complexity: O(n)
export function firstUniqueIndex(text: string): number {
  const charCounts = new Map<string, [number, number]>();

  for (let idx = 0; idx < text.length; idx += 1) {
    const char = text[idx];
    const currentCount = charCounts.get(char);
    if (currentCount) {
      currentCount[0] += 1;
    } else {
      charCounts.set(char, [1, idx]);
    }
  }

  // Relying on Map's insertion order
  for (const [, [count, idx]] of charCounts) {
    if (count === 1) {
      return idx;
    }
  }
  return -1;
}
