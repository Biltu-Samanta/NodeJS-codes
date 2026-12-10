function checkPrime(n) {
  if (typeof n !== "number" || n <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

function runTests() {
  const result1 = checkPrime(11);
  console.log("Result for 11 (Expected: true):", result1);

  const result2 = checkPrime(4);
  console.log("Result for 4 (Expected: false):", result2);

  if (result1 === true && result2 === false) {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

runTests();
