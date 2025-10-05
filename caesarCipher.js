const friend = "BRUTUS";
const shiftValue = 3;

// ## Step 1 🧩
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// ## Step 2 🧩
const firstLetter = friend[0];
const index = alphabet.indexOf(firstLetter.toLowerCase());

// ## Question 1 🤔
// Answer: JavaScript uses zero indexing - the first character of a string is always 0.

// ## Step 3 🧩
// Use the Caesar Cipher technique to shift the first letter of Caesar's friend by the given shift value, which is 3 positions. Find and store the encrypted letter in a variable.
let newIndex = index + shiftValue;
let encryptedFirstLetter = alphabet[newIndex];

// ## Question 2 🤔
// Answer: modulus operator %

// ## Step 4 🧩
// Determine the length of the alphabet.
const alphabetLength = alphabet.length;

// ## Step 5 🧩
// Use the Caesar Cipher technique to shift the first letter of Caesar's friend by the given shift value, ensuring the shift wraps around the alphabet if it exceeds.
// reuse the same variables — don’t redeclare them
newIndex = (index + shiftValue) % alphabetLength;
encryptedFirstLetter = alphabet[newIndex];

// show output
console.log("Friend:", friend);
console.log("First Letter:", firstLetter);
console.log("Index:", index);
console.log("Shift Value:", shiftValue);
console.log("Alphabet Length:", alphabetLength);
console.log("Encrypted First Letter:", encryptedFirstLetter);
