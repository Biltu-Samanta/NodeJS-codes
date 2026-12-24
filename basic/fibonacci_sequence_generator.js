function generateFibonacci(n) {
  if (typeof n !== "number" || n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

function runTests() {
  const result1 = generateFibonacci(5);
  console.log("Result for 5 (Expected: [0, 1, 1, 2, 3]):", JSON.stringify(result1));

  const result2 = generateFibonacci(1);
  console.log("Result for 1 (Expected: [0]):", JSON.stringify(result2));

  if (JSON.stringify(result1) === JSON.stringify([0, 1, 1, 2, 3]) && JSON.stringify(result2) === JSON.stringify([0])) {
    console.log("All tests passed successfully!");
  } else {
    console.error("Some tests failed.");
  }
}

runTests();
