// Q4. Triangle Validator
// Take three sides as input.

// - Check whether a valid triangle can be formed.
// - If valid, identify whether it is Equilateral, Isosceles, or Scalene.
// - Otherwise, print Invalid Triangle.

function checkTri(A, B, C) {
  let tri = "";
  if (A === B && B === C) {
    tri = "Equilateral";
  } else if (A === B || B === C || C === A) {
    tri = "Isosceles";
  } else if (A !== B && B !== C && C !== A) {
    tri = "Scalene";
  } else {
    tri = " Invalid Triangle";
  }
  console.log(tri);
  return tri;
}
checkTri(10, 30, 10);
