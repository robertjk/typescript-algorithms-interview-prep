// 3 ★ Index of the first character that occurs exactly once, or -1.
//   "swiss" → 1
export function firstUniqueIndex(text: string): number {
  // Two passes: O(n) time, O(k) space, k = alphabet size.
  // Follow-up: "it's a stream" → keep a Map char→count plus a queue; drop repeated chars off its front.
  const counts = new Map<string, number>();

  for (const ch of text) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }

  for (let i = 0; i < text.length; i++) {
    if (counts.get(text[i]) === 1) {
      return i;
    }
  }

  return -1;
}
