function vowelIndices(word){
  const results = []
  const vowels = ["a", "e", "i", "o", "u", "y"];
  if(word.length === 0){
    return []
  }
  const lowerCase = word.toLowerCase()
  for(let i = 0; i < lowerCase.length; i++){
    if(vowels.includes(lowerCase[i])){
      results.push(i + 1)    }
  }
  return results;
}