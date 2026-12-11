function reverseLetter(str) {
  const filtered = str.replace(/[^a-zA-Z]/g, '')
  return filtered.split("").reverse().join("")
}
reverseLetter("ultr53o?n")