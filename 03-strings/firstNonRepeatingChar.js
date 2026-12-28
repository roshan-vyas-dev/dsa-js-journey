function firstNonRepeatingChar(str) {
  if (str.length === 0) {
    return null;
  }

  const freq = {};

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    freq[ch] = (freq[ch] || 0) + 1;
  }

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (freq[ch] === 1) {
      return ch;
    }
  }

  return null;
}

console.log(firstNonRepeatingChar(""));           // null
console.log(firstNonRepeatingChar("aabb"));       // null
console.log(firstNonRepeatingChar("swiss"));      // "w"
console.log(firstNonRepeatingChar("aabccdbe"));   // "d"

// Time Complexity: O(n)
// Space Complexity: O(k) where k is the number of unique characters (O(1) for a fixed alphabet)
