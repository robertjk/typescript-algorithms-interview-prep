// 6 ★ Length of the longest substring without a repeated character. "abcabcbb" → 3
//   Pattern: sliding window.
export function longestUnique(text: string): number {
  // O(n) time, O(k) space. Each index enters the window once.
  // Trap: `start` must never move left, hence Math.max ("abba" breaks without it).
  const lastSeen = new Map<string, number>();
  let start = 0;
  let best = 0;

  for (let end = 0; end < text.length; end++) {
    const previous = lastSeen.get(text[end]);

    if (previous !== undefined) {
      start = Math.max(start, previous + 1);
    }

    lastSeen.set(text[end], end);
    best = Math.max(best, end - start + 1);
  }

  return best;
}
