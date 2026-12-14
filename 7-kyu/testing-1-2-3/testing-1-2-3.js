function number(array){
//   if(array.length === 0){
//     return []
//   }
  const mapped = array.map((char, index) => String(index + 1 + ": " + char))
  return mapped
} 