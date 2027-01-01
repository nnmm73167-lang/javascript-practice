function Slarge(arr) {
  let large = -Infinity;
  let slarge = -Infinity;

  for (const ch of arr) {
    if (ch > large) {
       slarge = large;
      large = ch;
    } else if (ch > slarge && ch !== large) {
      slarge = ch;
    }
  }
  console.log(slarge);
  return;
}
Slarge([1, 3, 2, 8 ]);


