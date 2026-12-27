function series(num){
    let rows = ""
  for(  let i = num ; i > 0 ; i--){
    rows += String(i).padStart(4)
}
console.log(rows)
return
}
series(20)