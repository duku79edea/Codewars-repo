function stringClean(s){
  // Function will return the cleaned string
  return s.split("").filter(char => /[^0-9]/.test(char)).join("")
}