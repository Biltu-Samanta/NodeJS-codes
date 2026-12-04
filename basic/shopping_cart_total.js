/**
 * Calculates the total cost of items in a shopping cart.
 * Demonstrates basic arrays, objects, loops, and conditional logic.
 */

/**
 * Calculates the subtotal and applies any valid discount.
 * 
 * @param {Array<Object>} cart - Array of item objects with price and quantity
 * @param {number} discountRate - Optional discount percentage (e.g. 0.1 for 10%)
 * @returns {number} The final calculated total
 */
function calculateCartTotal(cart, discountRate = 0) {
  let subtotal = 0;

  // Loop through each item in the cart to calculate subtotal
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    subtotal += item.price * item.quantity;
  }

  // Apply discount if a valid rate is provided
  let discountAmount = 0;
  if (discountRate > 0 && discountRate <= 1) {
    discountAmount = subtotal * discountRate;
  }

  const finalTotal = subtotal - discountAmount;
  
  // Return rounded to 2 decimal places
  return Number(finalTotal.toFixed(2));
}

// --- Self-Test / Demo Section ---
function runTests() {
  const sampleCart = [
    { name: "Apple", price: 1.50, quantity: 4 },
    { name: "Bread", price: 2.25, quantity: 2 },
    { name: "Milk", price: 3.00, quantity: 1 }
  ];

  const totalWithoutDiscount = calculateCartTotal(sampleCart);
  console.log("Total without discount (Expected: 11.50):", totalWithoutDiscount);

  const totalWithDiscount = calculateCartTotal(sampleCart, 0.10);
  console.log("Total with 10% discount (Expected: 10.35):", totalWithDiscount);

  // Assertion checks
  if (totalWithoutDiscount === 11.50 && totalWithDiscount === 10.35) {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

// Run the demo
runTests();