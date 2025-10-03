import crypto from "crypto";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

export function generatePassword(length = 16, includeSymbols = true) {
  if (length < 16 || length > 24) {
    throw new Error("Length must be between 16 and 24");
  }

  let charset = UPPERCASE + LOWERCASE + NUMBERS;
  if (includeSymbols) {
    charset += SYMBOLS;
  }

  // Make sure we have at least one of each required character
  let password = "";
  password += getRandomChar(UPPERCASE);
  password += getRandomChar(LOWERCASE);
  password += getRandomChar(NUMBERS);

  if (includeSymbols) {
    password += getRandomChar(SYMBOLS);
  }

  // Fill the rest randomly
  const remaining = length - password.length;
  for (let i = 0; i < remaining; i++) {
    password += getRandomChar(charset);
  }

  // Shuffle the password to avoid predictable patterns
  return shuffleString(password);
}

function getRandomChar(charset) {
  const randomIndex = crypto.randomInt(0, charset.length);
  return charset[randomIndex];
}

function shuffleString(str) {
  const array = str.split("");

  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array.join("");
}
