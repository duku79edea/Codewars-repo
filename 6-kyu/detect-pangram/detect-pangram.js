function isPangram(string){
  const filtered = string.toLowerCase().replace(/[^a-z]/g, "")
  return new Set(filtered).size === 26
}