// Q7. Employee Bonus Calculator
// Take salary and years of experience as input.

// - Below 1 year: No bonus.
// - 1–3 years: 5% bonus.
// - 4–6 years: 10% bonus.
// - 7–10 years: 15% bonus.
// - Above 10 years: 20% bonus.
// - Salary below ₹10,000: Not eligible for bonus.
// - Negative values: Invalid Input.

// Display bonus amount and final salary.

function bonus(sal, year) {
  let salary = 0;
  bonusA = 0;
  if (year < 1) {
    bonusA += 0;
    salary = sal;
  } else if (year >= 1 && year <= 3) {
    bonusA += (sal * 5) / 100;
    salary = bonusA + sal;
  } else if (year >= 4 && year <= 6) {
    bonusA += (sal * 10) / 100;
    salary = bonusA + sal;
  } else if (year >= 7 && year <= 10) {
    bonusA += (sal * 15) / 100;
    salary = bonusA + sal;
  } else if (year > 10) {
    bonusA += (sal * 20) / 100;
    salary = bonusA + sal;
  } else if (sal < 10000) {
    console.log("Not eligibel to bonus");
  } else if (sal <= 0 && year <= 0) {
    console.log("Invalid Input");
  } else {
    console.log("mdm");
  }
  console.log("salary = ", salary, "Bonus = ", bonusA);
  return salary;
}

bonus(100000, 4);
