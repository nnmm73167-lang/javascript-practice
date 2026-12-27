// Prime Numbers: Print all prime numbers between 1 and 100 using loops.
function AllPrim(num){
    
for(let i = 2 ; i <= num ; i++){
    let isPrime =  true
   for( let j = 2 ; j* j <= i ; j++){
    if( i % j  === 0){
        isPrime = false
        break
    }
}
if(isPrime){
    console.log(i)
}
}
}
AllPrim(100)