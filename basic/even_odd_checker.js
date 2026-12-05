function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

function runTests() {
  const result1 = checkEvenOrOdd(4);
  console.log("Result for 4 (Expected: Even):", result1);

  const result2 = checkEvenOrOdd(7);
  console.log("Result for 7 (Expected: Odd):", result2);

  if (result1 === "Even" && result2 === "Odd") {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

runTests();
