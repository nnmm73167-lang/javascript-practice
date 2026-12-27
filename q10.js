// 1. Reverse a Number: Write a program to reverse a given number without converting it into a string.
//    Example: "12345 → 54321"

const reverse = (num) => {
  let nums = 0;
  for (let i = num; i >0; i = Math.floor(i / 10)) {
    let last = i % 10;
 nums  = nums * 10 + last 
  }
  console.log(nums);
  return nums 
};

reverse(567);
