function findUnique(numbers) {
    let unique = 0
    for(let num of numbers){
      unique ^= num
    }
    return unique;
}
​