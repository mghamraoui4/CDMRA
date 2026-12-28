// Decision making (if-else and switch) - run with: node decision-making.js
 
const readline = require("node:readline");
 
// ---------- 1. Leap year checker ----------
 
// Divisible by 4, but not by 100 unless also divisible by 400.
function isLeapYear(year) {
  if (year % 400 === 0) {
    return true;
  } else if (year % 100 === 0) {
    return false;
  } else {
    return year % 4 === 0;
  }
}
 
// ---------- 2. Ticket pricing ----------
 
// Returns the price in dollars. The age is a whole number.
function getTicketPrice(age) {
  if (age <= 12) {
    return 10; // child
  } else if (age <= 17) {
    return 15; // teenager
  } else {
    return 20; // adult
  }
}
 
// ---------- 3. Weather clothing adviser ----------
 
// if-else fits ranges of numbers.
function getWeatherCategory(celsius) {
  if (celsius < 5) {
    return "cold";
  } else if (celsius < 15) {
    return "cool";
  } else if (celsius < 25) {
    return "mild";
  } else {
    return "hot";
  }
}
 
// switch fits a fixed list of values.
function getClothingAdvice(celsius, isRaining) {
  let advice;
  switch (getWeatherCategory(celsius)) {
    case "cold":
      advice = "Wear a warm coat, a scarf and gloves.";
      break;
    case "cool":
      advice = "Wear a jacket or a sweater.";
      break;
    case "mild":
      advice = "Wear a long-sleeved shirt and light trousers.";
      break;
    default:
      advice = "Wear a T-shirt and shorts.";
  }
 
  if (isRaining) advice += " Take an umbrella and waterproof shoes.";
  return advice;
}
 
// ---------- User input ----------
 
// Each parser returns undefined when the answer is not valid.
function parseWholeNumber(text, min, max) {
  if (!/^\d+$/.test(text)) return undefined;
  const number = Number(text);
  return number >= min && number <= max ? number : undefined;
}
 
// Accepts "21", "-3", "21.5" and "21,5".
function parseTemperature(text) {
  if (!/^[+-]?\d+([.,]\d+)?$/.test(text)) return undefined;
  const number = Number(text.replace(",", "."));
  return number >= -90 && number <= 60 ? number : undefined;
}
 
function parseYesNo(text) {
  switch (text.toLowerCase()) {
    case "y":
    case "yes":
      return true;
    case "n":
    case "no":
      return false;
    default:
      return undefined;
  }
}
 
async function main() {
  const input = readline.createInterface({ input: process.stdin });
  const lines = input[Symbol.asyncIterator]();
 
  // Asks the same question again until the answer is valid.
  async function ask(question, parse, hint) {
    while (true) {
      process.stdout.write(question);
      const { value, done } = await lines.next();
      if (done) throw new Error("Input closed before the last answer");
      const answer = parse(value.trim());
      if (answer !== undefined) return answer;
      console.log(`Invalid answer: ${hint}`);
    }
  }
 
  try {
    console.log("=== Leap year checker ===");
    const year = await ask("Year: ", (text) => parseWholeNumber(text, 1, 9999), "enter a whole number from 1 to 9999.");
    console.log(`${year} is ${isLeapYear(year) ? "a leap year" : "not a leap year"}.`);
 
    console.log("\n=== Ticket pricing ===");
    const age = await ask("Your age: ", (text) => parseWholeNumber(text, 0, 130), "enter a whole number from 0 to 130.");
    console.log(`Ticket price: $${getTicketPrice(age)}`);
 
    console.log("\n=== Weather clothing adviser ===");
    const celsius = await ask("Temperature in °C: ", parseTemperature, "enter a number from -90 to 60.");
    const isRaining = await ask("Is it raining? (yes/no): ", parseYesNo, "enter yes or no.");
    console.log(getClothingAdvice(celsius, isRaining));
  } catch (error) {
    console.error(`\n${error.message}`);
    process.exitCode = 1;
  } finally {
    input.close();
  }
}
 
module.exports = { isLeapYear, getTicketPrice, getWeatherCategory, getClothingAdvice };
 
if (require.main === module) main();
 
