// 9. Number Classification
// Take an integer as input and check:

// - Positive, Negative, or Zero.
// - Even or Odd.
// - Divisible by both 3 and 5.
// - Divisible only by 3.
// - Divisible only by 5.
// - Not divisible by either 3 or 5.


function Check(num){
    if(num = 0){
        console.log("Number is 0 ")
    }else if(num > 0 && num % 2 === 0){
        console.log(" Even and positive")
    }else if( num > 0 && num % 2 !== 0){
        console.log("Number is Odd and positive")
    }else if(num < 0 && num % 2 === 0 ){
        console.log("number even and negative")
    }else if(num < 0 && num % 2 !== 0 ){
        console.log("Number negative and odd")
    }else if(num > 0 && num  % 3 === 0){
        console.log("number positve,odd and divided by 3")
    }else if(num < 0 && num % 5 === 0 ){
        console.log("Number positive , odd, divided by 5")
    }else if(num  % 3 === 0 && num % 5 === 0){
        console.log("number divide by 3 and 5")
    }
}

Check(18)