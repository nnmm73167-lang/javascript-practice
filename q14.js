function armstrongNumber(num) {
  let nums = 0;
  const digit =  String(num).length
  for (let i = num; i > 0; i = Math.floor(i / 10)) {
    let last = i % 10;
    nums += last ** digit ;
  }
  // console.log(nums);
  if(nums ===  num){
    console.log("armstrong")
  }else{
    console.log("not arm strong")
  }
  return  ;
}
armstrongNumber(153)