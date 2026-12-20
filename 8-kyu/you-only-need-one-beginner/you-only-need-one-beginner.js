function check(a, x) {
  // your code here
  let found = false
  for(let i = 0; i < a.length; i++){
    if(x === a[i]){
      found =  true
    }
  }
  return found
}