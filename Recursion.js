// Recursion - run with: node recursion.js

// ---------- 1. Fibonacci sequence ----------

// Base cases: F(0) = 0 and F(1) = 1. Recursive case: F(n) = F(n - 1) + F(n - 2).
// The memo stores each result, so no value is computed twice.
// Time O(n), space O(n). Without the memo, the time would be exponential.
function fibonacci(n, memo = new Map()) {
  // F(78) is the last value in the safe integer range of JavaScript numbers.
  if (!Number.isInteger(n) || n < 0 || n > 78) throw new RangeError("n must be a whole number from 0 to 78");
  if (n <= 1) return n;
  if (!memo.has(n)) memo.set(n, fibonacci(n - 1, memo) + fibonacci(n - 2, memo));
  return memo.get(n);
}

// ---------- 2. Palindrome checker ----------

// Keeps only letters and digits, in lower case, then starts the recursion.
// Time O(n), space O(n)
function isPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return isMirrored(cleaned, 0, cleaned.length - 1);
}

// Base cases: the indexes meet (palindrome) or two characters differ (not one).
// Recursive case: move one step inwards from both ends.
function isMirrored(text, left, right) {
  if (left >= right) return true;
  if (text[left] !== text[right]) return false;
  return isMirrored(text, left + 1, right - 1);
}

// ---------- 3. Power function ----------

// Base case: base^0 = 1. Recursive case: base^n = (base^(n / 2))^2,
// multiplied once more by the base when n is odd.
// Time O(log n), space O(log n)
function power(base, exponent) {
  if (!Number.isInteger(exponent)) throw new RangeError("The exponent must be a whole number");
  if (exponent < 0) return 1 / power(base, -exponent);
  if (exponent === 0) return 1;
  const half = power(base, Math.floor(exponent / 2));
  return exponent % 2 === 0 ? half * half : half * half * base;
}

// ---------- Demo ----------

function demo() {
  console.log("=== Fibonacci sequence ===");
  console.log("First 10 numbers:", Array.from({ length: 10 }, (_, n) => fibonacci(n)).join(", "));
  console.log("F(50) =", fibonacci(50));

  console.log("\n=== Palindrome checker ===");
  for (const text of ["A man, a plan, a canal: Panama!", "Was it a car or a cat I saw?", "Hello, world"]) {
    console.log(`"${text}" -> ${isPalindrome(text)}`);
  }

  console.log("\n=== Power function ===");
  for (const [base, exponent] of [[2, 10], [5, 0], [-3, 3], [2, -2]]) {
    console.log(`${base}^${exponent} = ${power(base, exponent)}`);
  }
}

module.exports = { fibonacci, isPalindrome, power };

if (require.main === module) demo();
