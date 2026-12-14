function duplicateEncode(word){
    const strLower = word.toLowerCase();
    const counts = {}
    let results = ''
    
    for(let char of strLower){
      counts[char] = (counts[char] || 0) + 1
    }
  
    for(let char of strLower){
      if(counts[char] === 1){
        results = results + "("
      }else{
        results = results + ")"
      }
    }
  
    return results;
}
​