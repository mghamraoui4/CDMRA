# Decision Making and Recursion

Six small JavaScript exercises: three on decision making (`if-else` and `switch`) and three on recursion.

**Author:** Mohamed Ghamraoui ([@mghamraoui4](https://github.com/mghamraoui4))

## Run

```bash
node decision-making.js   # asks for a year, an age and the weather
node recursion.js         # prints examples
```

No dependencies are needed.

## 1. Decision making

| Task | Function | Rule |
|---|---|---|
| Leap year checker | `isLeapYear(year)` | Divisible by 4, but not by 100 unless also divisible by 400 |
| Ticket pricing | `getTicketPrice(age)` | 12 or under: $10, 13 to 17: $15, 18 or over: $20 |
| Weather clothing adviser | `getClothingAdvice(celsius, isRaining)` | See the table below |

The brief does not give temperature limits, so I chose these, in °C:

| Temperature | Category | Advice |
|---|---|---|
| Below 5 | cold | Warm coat, scarf and gloves |
| 5 to below 15 | cool | Jacket or sweater |
| 15 to below 25 | mild | Long-sleeved shirt and light trousers |
| 25 and above | hot | T-shirt and shorts |

When it is raining, the program also advises an umbrella and waterproof shoes.

**Why both `if-else` and `switch`?** `if-else` fits ranges of numbers, such as an age or a temperature. `switch` fits a fixed list of values, such as the weather category or a yes/no answer.

If an answer is not valid, the program explains what it expects and asks again.

## 2. Recursion

Every recursive function needs a base case, which stops the recursion, and a recursive case, which moves closer to the base case.

| Function | Base case | Recursive case | Time | Space |
|---|---|---|---|---|
| `fibonacci(n)` | F(0) = 0, F(1) = 1 | F(n - 1) + F(n - 2) | O(n) | O(n) |
| `isPalindrome(text)` | The indexes meet, or two characters differ | Move one step inwards from both ends | O(n) | O(n) |
| `power(base, exponent)` | base⁰ = 1 | Square the result for half the exponent, and multiply by the base if the exponent is odd | O(log n) | O(log n) |

- **Fibonacci:** simple recursion computes the same values many times and takes exponential time. Storing each result (memoization) reduces it to O(n). The function accepts n from 0 to 78, because F(79) is above the largest safe integer in JavaScript.
- **Palindrome:** spaces, punctuation and capitalization are removed before the recursion starts. Very long texts could overflow the call stack, because there is one nested call per pair of characters.
- **Power:** negative exponents work too, since base⁻ⁿ = 1 / baseⁿ. Exponents that are not whole numbers throw an error.

## Example output

```text
First 10 numbers: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
"A man, a plan, a canal: Panama!" -> true
"Hello, world" -> false
2^10 = 1024
2^-2 = 0.25
```
