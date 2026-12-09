function replace(s) {
  //coding and coding....
  const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']
  let result = ""
  for(let i = 0; i < s.length; i++){
    if(vowels.includes(s[i])){
      result += "!"
    }else{
      result += s[i]
    }
  }
  return result;
}