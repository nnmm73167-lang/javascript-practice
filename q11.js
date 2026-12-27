// 2. Palindrome Number: Check whether a given number is a palindrome or not.
//    Example: "121 → Palindrome"

const checkPalindrom = (num) => {
  let number = String(num);
  let charcter = "";
  for (const ch of number) {
    charcter = ch + charcter;
  }
  if (charcter === number) {
    console.log("palidndrom : ", true);
  } else {
    console.log("palidndrom : ", false);
  }
  console.log(charcter);
  return charcter;
};

checkPalindrom(78955587);
