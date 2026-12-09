function minValue(values){
  const sortedNums = [... new Set(values)]
  sortedNums.sort((a, b) => a - b)
  return Number(sortedNums.join(''))
}
minValue([3, 6, 5, 5, 9, 8, 7, 6, 3, 5, 9])