function multiplicationTable(size) {
  let table = []
  for(let i = 1; i <= size; i++){
    const currentRow = []
    for(let j = 1; j <= size; j++){
      currentRow.push(i * j)
    }
    table.push(currentRow)
  }
  return table
}
​