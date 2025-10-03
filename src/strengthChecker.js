const MIN_LENGTH = 12;

// Common weak passwords to check against
const COMMON_PASSWORDS = [
  "password",
  "Password123",
  "123456",
  "12345678",
  "qwerty",
  "abc123",
  "monkey",
  "1234567",
  "letmein",
  "trustno1",
  "dragon",
  "baseball",
  "iloveyou",
  "master",
  "sunshine",
  "ashley",
  "bailey",
  "passw0rd",
  "shadow",
  "123123",
  "654321",
  "superman",
  "qazwsx",
  "michael",
  "football",
  "welcome",
  "jesus",
  "ninja",
  "mustang",
  "password1",
];

export function checkPasswordStrength(password) {
  const errors = [];

  // Check minimum length
  if (password.length < MIN_LENGTH) {
    errors.push(`Too short (minimum ${MIN_LENGTH} characters)`);
  }

  // Check for uppercase letters
  if (!/[A-Z]/.test(password)) {
    errors.push("Missing uppercase letter");
  }

  // Check for lowercase letters
  if (!/[a-z]/.test(password)) {
    errors.push("Missing lowercase letter");
  }

  // Check for numbers
  if (!/[0-9]/.test(password)) {
    errors.push("Missing number");
  }

  // Check for special characters
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push("Missing special character");
  }

  // Check against common passwords
  const lowerPassword = password.toLowerCase();
  if (
    COMMON_PASSWORDS.some((common) =>
      lowerPassword.includes(common.toLowerCase())
    )
  ) {
    errors.push("Contains common password pattern");
  }

  return {
    isStrong: errors.length === 0,
    errors: errors,
  };
}
