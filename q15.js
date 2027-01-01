// Write a function that finds the missing number from an array containing numbers from 1 to N.

function findMissing(arr) {
  let arrSum = 0;
  let loopSum = 0;

  for (let i = 1; i < arr.length + 2; i++) {
    // console.log(i)
    loopSum += i;
   
}
for (let ch of arr) {
  arrSum += ch;
//   console.log(ch)
}
//   console.log(arrSum);
//   console.log(loopSum);

let missingNumber = loopSum - arrSum
console.log(missingNumber)
  return;
}

findMissing([1, 2,3 ,4, 5,7]);
