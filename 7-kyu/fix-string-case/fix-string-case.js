function solve(s){
  const low = []
  const upper  = []
  for(let i = 0; i < s.length; i++){
    if(s[i] !== s[i].toLowerCase()){
      upper.push(s[i])
    }else{
      low.push(s[i])
    }
  }
  if(low.length >= upper.length){
    return s.toLowerCase()
  }
  return s.toUpperCase()
}