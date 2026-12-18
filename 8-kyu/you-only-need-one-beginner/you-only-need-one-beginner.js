function check(a, x) {
  let flag = 0
  for(let i = 0; i < a.length; i++){
    if(a[i] === x){
      flag++
    }
  }
  return flag !== 0
}