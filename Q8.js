// Q8. Online Shopping Discount System
// Take cart amount and membership type as input.

// - Regular membership (₹5,000+): 5% discount.
// - Silver membership (₹3,000+): 10% discount.
// - Gold membership (₹3,000+): 15% discount.
// - Platinum membership (₹3,000+): 20% discount.
// - Cart amount ₹10,000 or above: Additional 5% discount.
// - Negative amount: Invalid Input.

// Display the final payable amount.


function shop(cart, mem){
    let discount  = 0 ;
    let price = 0 ;
    if (mem === "  Regular membership" && cart > 5000) {
      discount += (cart * 5) / 100;
      price -= discount;
    } else if (mem === " Silver  membership" && cart > 3000) {
      discount += (cart * 10) / 100;
      price -= discount;
    }
     else if (mem === " Gold  membership" && cart > 3000) {
       discount += (cart * 15) / 100;
       price -= discount;
     }
     else if (mem === " Platinum  membership" && cart > 3000) {
       discount += (cart * 20) / 100;
       price = price - discount;
     }else{
        price = cart ;
     }


     if(cart > 10000){
        price = price - (cart * 5) / 100
     }
     console.log(price)
     return price
}


shop(100000, " Platinum  membership");