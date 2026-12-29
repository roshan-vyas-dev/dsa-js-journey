function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const freq = {};

  for (let i = 0; i < str1.length; i++) {
    const ch = str1[i];

    freq[str1[i]] = (freq[str1[i]] || 0) + 1;
  }

  const freq2 = {};

  for (let i = 0; i < str2.length; i++) {
    const ch = str2[i];

    freq2[str2[i]] = (freq2[str2[i]] || 0) + 1;
  }

  for (const key in freq) {
    if (freq[key] !== freq2[key]) {
      return false;
    }
  }

  return true;
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("triangle", "integral")); // true
console.log(isAnagram("rat", "car")); // false
console.log(isAnagram("aabb", "aab")); // false
console.log(isAnagram("", "")); // true

// Time Complexity: O(n)
// Space Complexity: O(k) where k is the number of unique characters (O(1) for a fixed alphabet)
