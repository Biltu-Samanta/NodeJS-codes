function calculateFactorial(n) {
  if (typeof n !== "number" || n < 0) {
    return null;
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function runTests() {
  const result1 = calculateFactorial(5);
  console.log("Result for 5 (Expected: 120):", result1);

  const result2 = calculateFactorial(0);
  console.log("Result for 0 (Expected: 1):", result2);

  if (result1 === 120 && result2 === 1) {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

runTests();
