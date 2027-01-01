// 6 ★ Length of the longest substring without a repeated character. "abcabcbb" → 3
//   Pattern: sliding window.
//
// Solution complexity: O(n)
export function longestUnique(text: string): number {
  let maxLength = 0;
  const substringChars = new Set();
  let substringStart = 0;

  for (let idx = 0; idx < text.length; idx += 1) {
    const char = text[idx];
    if (substringChars.has(char)) {
      while (text[substringStart] !== char) {
        substringChars.delete(text[substringStart]);
        substringStart += 1;
      }
      substringStart += 1;
    }
    substringChars.add(char);

    let length = idx - substringStart + 1;
    if (length > maxLength) {
      maxLength = length;
    }
  }

  return maxLength;
}
