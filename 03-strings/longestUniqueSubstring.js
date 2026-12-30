function longestUniqueSubstring(str) {
  if (str.length === 0) {
    return 0;
  }

  const seen = new Set();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < str.length; right++) {
    while (seen.has(str[right])) {
      seen.delete(str[left]);
      left++;
    }

    seen.add(str[right]);
    const currentLen = right - left + 1;
    if (currentLen > maxLen) {
      maxLen = currentLen;
    }
  }

  return maxLen;
}

console.log(longestUniqueSubstring(""));          // 0
console.log(longestUniqueSubstring("a"));         // 1
console.log(longestUniqueSubstring("abcabcbb"));  // 3
console.log(longestUniqueSubstring("bbbbb"));     // 1
console.log(longestUniqueSubstring("pwwkew"));    // 3

// Time Complexity: O(n)
// Space Complexity: O(k) where k is the number of unique characters
