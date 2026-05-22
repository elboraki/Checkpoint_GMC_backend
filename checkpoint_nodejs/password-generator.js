// Task 4: Generate a random password using the generate-password package
const generator = require("generate-password");

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  return password;
}

const myPassword = generateRandomPassword();
console.log("Generated password:", myPassword);
