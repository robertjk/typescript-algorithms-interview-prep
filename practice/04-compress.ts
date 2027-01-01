// 4   Run-length encode. A run of one gets no number. "aaabccd" → "a3bc2d"
//
// Time complexity: O(n)
// Space complexity: O(n)
export function compress(text: string): string {
  let compressedText = "";

  let previousChar: string | undefined;
  let charCount = 0;
  for (let idx = 0; idx < text.length; idx += 1) {
    const char = text[idx];
    if (char !== previousChar) {
      compressedText += encodeCharacter(previousChar, charCount);
      previousChar = char;
      charCount = 1;
    } else {
      charCount += 1;
    }
  }
  compressedText += encodeCharacter(previousChar, charCount);

  return compressedText;
}

function encodeCharacter(char: string | undefined, count: number): string {
  const maybeCount = count > 1 ? count : "";
  return char ? `${char}${maybeCount}` : "";
}
