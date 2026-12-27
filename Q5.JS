// Q5. Login Authentication System
// Create a login system with predefined credentials:

// - Username: admin
// - Password: admin123

// Conditions:

// - Both correct: Login Successful.
// - Incorrect username: Invalid Username.
// - Correct username but incorrect password: Incorrect Password.
// - Empty fields: Please enter all details.


function Login(user,pass){
    let User = "Daud Khan"
    let Pass = 123456

    if(!user && ! pass){
        console.log("Enter all detail")
    }else if(user === User && pass === Pass){
console.log("Login SuccessFully")
    }else if(user === User && Pass !== pass){
        console.log("Incorrect Password")
    }else{
        console.log("Invalid Username")
    }
}

Login("Daud Khan" , 123456)