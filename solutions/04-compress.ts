// 4   Run-length encode. A run of one gets no number. "aaabccd" → "a3bc2d"
export function compress(text: string): string {
  // O(n) time and space.
  // Say: "I collect parts and join; repeated += is fine in V8, but join is the safe claim."
  const parts: string[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start;

    while (end < text.length && text[end] === text[start]) {
      end++;
    }

    const count = end - start;
    parts.push(count > 1 ? `${text[start]}${count}` : text[start]);
    start = end;
  }

  return parts.join("");
}
