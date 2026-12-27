// Q2. Leap Year Checker
// Take a year as input and check whether it is a leap year or not.

// - Divisible by 400: Leap Year
// - Divisible by 100: Not a Leap Year
// - Divisible by 4: Leap Year
// - Otherwise: Not a Leap Year


let year = 600;
if(year % 4 === 0 && year % 400 === 0 ){
    console.log("Leap year")
}else{
    console.log("Not A leap year")
}