// Q1. Student Grading System
// Take marks of 5 subjects and calculate the percentage.

// - 90% or above: Grade A
// - 75–89%: Grade B
// - 60–74%: Grade C
// - 40–59%: Grade D
// - Below 40%: Fail
// - If any subject has marks below 33, the student must fail.


let marks =  19 ;
if(marks >= 90){
    console.log("A")
}else if( marks >= 75 && marks <= 89){
    console.log("B")
}else if(marks >= 60 && marks <= 74){
    console.log("C")
}else if(marks >= 40 && marks <= 59){
    console.log("D")
}else{
    console.log("fail")
}