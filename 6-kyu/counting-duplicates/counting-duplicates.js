function duplicateCount(str) {
  const lower = str.toLowerCase();
  const counts = {};
  const result = {};
​
  for (const char of lower) {
    counts[char] = (counts[char] || 0) + 1;
    if (counts[char] >= 2) {
      result[char] = counts[char];
    }
  }
  return Object.keys(result).length;
}
​