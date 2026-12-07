function checkPalindrome(str) {
  if (typeof str !== "string") {
    return false;
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

function runTests() {
  const result1 = checkPalindrome("Racecar");
  console.log("Result for Racecar (Expected: true):", result1);

  const result2 = checkPalindrome("Hello");
  console.log("Result for Hello (Expected: false):", result2);

  if (result1 === true && result2 === false) {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

runTests();
