// Q3. Electricity Bill Calculator
// Calculate the electricity bill based on units consumed:

// - 0–100 units: ₹5/unit
// - 101–200 units: ₹7/unit
// - 201–300 units: ₹10/unit
// - Above 300 units: ₹15/unit

// If the bill exceeds ₹2,000, add a 5% surcharge. Use slab-based calculation.

function calculateUnit(units) {
  let bill = 0;
  if (units <= 100) {
    bill += units * 5;
  } else if (units >= 101 && units <= 200) {
    bill = 100 * 5 + (units - 100) * 7;
  } else if (units >= 201 && units <= 300) {
    bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
  } else if (units > 300) {
    bill = 100 * 5 + 100 * 7 + 100 * 10(units - 300) * 15;
  }

  if (bill > 2000) {
    bill += (bill * 5) / 100;
  }
  console.log(bill);
  return bill;
}

calculateUnit(300);
