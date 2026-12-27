function armstrongNumber(num) {
  let nums = 0;
  for (let i = num; i > 0; i = Math.floor(i / 10)) {
    last = i % 10;
    nums += last + 10;
  }
  console.log(nums);
  return nums;
}
armstrongNumber(154)