// 6. ATM Withdrawal System
// Assume account balance is ₹25,000.

// - Withdrawal amount must be positive.
// - Minimum withdrawal: ₹500.
// - Maximum withdrawal: ₹10,000.
// - Amount must be a multiple of 100.
// - Balance must be sufficient.
// - If all conditions pass, deduct the amount and display the remaining balance.


function ATM(mony){
    let ammount =  25000

    if(mony < 0){
        console.log("InvalidInput")
    }else if(mony > ammount){
        console.log("Aapke pass itne paise nahi hai")
    }else if(mony < 500){
        console.log("miimum withdrwal 500")
    }else if(mony > 1000){
        console.log("maximum withdrwa id 100000")
    }else{
        console.log("withdraw sucessfull" , mony)
    }
}
ATM(10)